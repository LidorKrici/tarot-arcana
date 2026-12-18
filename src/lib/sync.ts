import { supabase } from './backend';
import { db, kvGet, kvSet, type Reading } from './db';

/** Keys of the learning progress that travel with the account. */
export const STATE_KEYS = ['lessons.done', 'srs', 'daily', 'spreads.custom', 'profile.birth'] as const;
const BUCKET = 'reading-photos';

let running: Promise<SyncResult> | null = null;

export interface SyncResult {
  pushed: number;
  pulled: number;
}

/** Call after changing learning progress, so the next sync knows the local copy is newer. */
export async function touchState(): Promise<void> {
  await kvSet('state.updatedAt', Date.now());
}

function toRow(r: Reading, userId: string) {
  const { dirty: _dirty, ...data } = r;
  return { id: r.id, user_id: userId, data, created_at: r.createdAt, updated_at: r.updatedAt, deleted: Boolean(r.deleted) };
}

async function pushReadings(userId: string): Promise<number> {
  const dirty = (await db.readings.where('dirty').equals(1).toArray()).filter((r) => !r.sample);
  if (!dirty.length) return 0;
  const { error } = await supabase!.from('readings').upsert(dirty.map((r) => toRow(r, userId)));
  if (error) throw error;
  await db.transaction('rw', db.readings, async () => {
    for (const r of dirty) {
      // Only clear the flag if the row did not change again while the upload was in flight.
      const cur = await db.readings.get(r.id);
      if (cur && cur.updatedAt === r.updatedAt) await db.readings.update(r.id, { dirty: 0 });
    }
  });
  return dirty.length;
}

async function pullReadings(): Promise<number> {
  const since = await kvGet<number>('sync.pulledAt', 0);
  const { data, error } = await supabase!
    .from('readings')
    .select('id, data, updated_at, deleted')
    .gt('updated_at', since)
    .order('updated_at', { ascending: true })
    .limit(1000);
  if (error) throw error;
  let applied = 0;
  let newest = since;
  for (const row of data ?? []) {
    newest = Math.max(newest, row.updated_at);
    const local = await db.readings.get(row.id);
    if (local && local.updatedAt >= row.updated_at) continue;
    await db.readings.put({ ...(row.data as Reading), deleted: row.deleted, dirty: 0 });
    if (row.deleted) await db.photos.delete(row.id);
    applied++;
  }
  if (newest > since) await kvSet('sync.pulledAt', newest);
  return applied;
}

async function syncPhotos(userId: string): Promise<void> {
  const storage = supabase!.storage.from(BUCKET);
  const toUpload = await db.photos.where('dirty').equals(1).toArray();
  for (const p of toUpload) {
    const reading = await db.readings.get(p.readingId);
    if (!reading || reading.sample) continue;
    const { error } = await storage.upload(`${userId}/${p.readingId}.jpg`, p.blob, { upsert: true, contentType: 'image/jpeg' });
    if (!error) await db.photos.update(p.readingId, { dirty: 0 });
  }
  // Readings that say they have a photo, but the photo is not on this device yet.
  const withPhoto = await db.readings.filter((r) => r.hasPhoto && !r.deleted && !r.sample).toArray();
  for (const r of withPhoto) {
    if (await db.photos.get(r.id)) continue;
    const { data } = await storage.download(`${userId}/${r.id}.jpg`);
    if (data) await db.photos.put({ readingId: r.id, blob: data, updatedAt: r.updatedAt, dirty: 0 });
  }
}

async function syncState(userId: string): Promise<void> {
  const localAt = await kvGet<number>('state.updatedAt', 0);
  const { data, error } = await supabase!.from('user_state').select('data, updated_at').eq('user_id', userId).maybeSingle();
  if (error) throw error;
  const remoteAt = data?.updated_at ?? 0;
  if (remoteAt > localAt && data) {
    for (const key of STATE_KEYS) {
      if (key in (data.data as object)) await kvSet(key, (data.data as Record<string, unknown>)[key]);
    }
    await kvSet('state.updatedAt', remoteAt);
  } else if (localAt > remoteAt) {
    const blob: Record<string, unknown> = {};
    for (const key of STATE_KEYS) blob[key] = await kvGet<unknown>(key, null);
    const { error: upErr } = await supabase!.from('user_state').upsert({ user_id: userId, data: blob, updated_at: localAt });
    if (upErr) throw upErr;
  }
}

/** Two-way sync for the signed-in user. Safe to call often: overlapping calls share one run. */
export function syncNow(userId: string): Promise<SyncResult> {
  if (!supabase) return Promise.resolve({ pushed: 0, pulled: 0 });
  if (running) return running;
  running = (async () => {
    try {
      const pushed = await pushReadings(userId);
      const pulled = await pullReadings();
      await syncPhotos(userId);
      await syncState(userId);
      await kvSet('sync.lastAt', Date.now());
      return { pushed, pulled };
    } finally {
      running = null;
    }
  })();
  return running;
}
