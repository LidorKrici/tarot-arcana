import { useEffect } from 'react';
import type { Spread } from '../data/types';
// Only the storage layer is imported here: the spread data module depends on this file and must stay light.
import { db, kvGet, kvSet, uid, useLive } from './db';

const KEY = 'spreads.custom';
export const MAX_POSITIONS = 12;

// Kept in memory so spreads can be looked up synchronously anywhere (getSpread).
let cache: Spread[] = [];

export async function initCustomSpreads(): Promise<void> {
  try {
    cache = await kvGet<Spread[]>(KEY, []);
  } catch {
    cache = [];
  }
}

export function customSpreads(): Spread[] {
  return cache;
}

async function write(list: Spread[]): Promise<void> {
  cache = list;
  await kvSet(KEY, list);
  // Marks learning state as changed, so the next sync uploads it.
  await kvSet('state.updatedAt', Date.now());
}

export function newSpreadId(): string {
  return `custom-${uid().slice(0, 8)}`;
}

export async function saveCustomSpread(spread: Spread): Promise<void> {
  const list = cache.filter((s) => s.id !== spread.id);
  await write([...list, spread]);
}

export async function deleteCustomSpread(id: string): Promise<void> {
  await write(cache.filter((s) => s.id !== id));
}

/** Problems that stop a spread from being saved, or an empty list. */
export function validateSpread(spread: Spread): string[] {
  const problems: string[] = [];
  if (!spread.name.he.trim() && !spread.name.en.trim()) problems.push('name');
  if (spread.positions.length === 0) problems.push('empty');
  if (spread.positions.length > MAX_POSITIONS) problems.push('too-many');
  for (const p of spread.positions) {
    if (p.x < 0 || p.x > 100 || p.y < 0 || p.y > 100) problems.push('outside');
  }
  return problems;
}

/** Live list of the user's own spreads. */
export function useCustomSpreads(): Spread[] {
  const list = useLive<Spread[]>(async () => ((await db.kv.get(KEY))?.value as Spread[]) ?? [], [], cache);
  useEffect(() => {
    cache = list;
  }, [list]);
  return list;
}
