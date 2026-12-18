import { useEffect, useState } from 'react';
import { db, uid, useLive, type Reading, type ReadingCard, type Topic } from './db';
import type { L } from '../data/types';

export const TOPICS: { id: Topic; name: L }[] = [
  { id: 'love', name: { he: 'אהבה וזוגיות', en: 'Love' } },
  { id: 'career', name: { he: 'עבודה וקריירה', en: 'Work' } },
  { id: 'money', name: { he: 'כסף', en: 'Money' } },
  { id: 'self', name: { he: 'אני והדרך שלי', en: 'Self' } },
  { id: 'family', name: { he: 'משפחה וחברים', en: 'Family & friends' } },
  { id: 'wellbeing', name: { he: 'שגרה ואיזון', en: 'Wellbeing' } },
  { id: 'decision', name: { he: 'החלטה', en: 'A decision' } },
  { id: 'spirit', name: { he: 'רוח ומשמעות', en: 'Spirit' } },
];

export function topicName(id: Topic | null): L | null {
  return TOPICS.find((t) => t.id === id)?.name ?? null;
}

export interface NewReading {
  /** Set when the id had to exist before saving (the AI calls are keyed by it). */
  id?: string;
  question: string;
  topic: Topic | null;
  spreadId: string;
  cards: ReadingCard[];
  notes?: string;
  source: Reading['source'];
  photo?: Blob | null;
  createdAt?: number;
  sample?: boolean;
}

export async function createReading(input: NewReading): Promise<Reading> {
  const now = Date.now();
  const reading: Reading = {
    id: input.id ?? uid(),
    createdAt: input.createdAt ?? now,
    updatedAt: now,
    question: input.question.trim(),
    topic: input.topic,
    spreadId: input.spreadId,
    cards: input.cards,
    notes: input.notes ?? '',
    source: input.source,
    hasPhoto: Boolean(input.photo),
    sample: input.sample,
    dirty: 1,
  };
  await db.transaction('rw', db.readings, db.photos, async () => {
    await db.readings.put(reading);
    if (input.photo) {
      await db.photos.put({ readingId: reading.id, blob: input.photo, updatedAt: now, dirty: 1 });
    }
  });
  return reading;
}

export async function updateReading(id: string, patch: Partial<Reading>): Promise<void> {
  await db.readings.update(id, { ...patch, updatedAt: Date.now(), dirty: 1 });
}

/** Soft delete: the row stays (hidden) so the deletion reaches the cloud, the photo goes now. */
export async function deleteReading(id: string): Promise<void> {
  await db.transaction('rw', db.readings, db.photos, async () => {
    await db.readings.update(id, { deleted: true, updatedAt: Date.now(), dirty: 1, hasPhoto: false });
    await db.photos.delete(id);
  });
}

export async function restoreReading(id: string): Promise<void> {
  await db.readings.update(id, { deleted: false, updatedAt: Date.now(), dirty: 1 });
}

export async function deleteSampleReadings(): Promise<void> {
  const samples = await db.readings.filter((r) => Boolean(r.sample)).primaryKeys();
  await db.readings.bulkDelete(samples);
  const { removeSampleDaily } = await import('./samples');
  await removeSampleDaily();
}

async function listReadings(): Promise<Reading[]> {
  const all = await db.readings.orderBy('createdAt').reverse().toArray();
  return all.filter((r) => !r.deleted);
}

/** All readings, newest first. `undefined` while loading. */
export function useReadings(): Reading[] | undefined {
  return useLive<Reading[] | undefined>(listReadings, [], undefined);
}

export function useReading(id: string | undefined): Reading | null | undefined {
  return useLive<Reading | null | undefined>(
    async () => {
      if (!id) return null;
      const r = await db.readings.get(id);
      return r && !r.deleted ? r : null;
    },
    [id],
    undefined,
  );
}

export function usePhotoUrl(readingId: string | undefined, hasPhoto: boolean | undefined): string | null {
  const blob = useLive<Blob | null>(
    async () => {
      if (!readingId || !hasPhoto) return null;
      return (await db.photos.get(readingId))?.blob ?? null;
    },
    [readingId, hasPhoto],
    null,
  );
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!blob) {
      setUrl(null);
      return;
    }
    const u = URL.createObjectURL(blob);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [blob]);
  return url;
}
