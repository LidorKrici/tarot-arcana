import Dexie, { liveQuery, type Table } from 'dexie';
import { useEffect, useState } from 'react';

export type Topic = 'love' | 'career' | 'money' | 'self' | 'family' | 'wellbeing' | 'decision' | 'spirit';

export interface ReadingCard {
  cardId: string;
  reversed: boolean;
  /** Index into the spread's positions. */
  position: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  at: number;
}

export interface Reading {
  id: string;
  createdAt: number;
  updatedAt: number;
  question: string;
  topic: Topic | null;
  spreadId: string;
  cards: ReadingCard[];
  notes: string;
  source: 'physical' | 'digital' | 'daily';
  hasPhoto: boolean;
  interpretation?: string;
  chat?: ChatMessage[];
  /** Example data the user loaded to try the maps. */
  sample?: boolean;
  /** Soft delete, so the deletion can sync. */
  deleted?: boolean;
  /** 1 = changed locally since the last sync. */
  dirty?: 0 | 1;
}

export interface Photo {
  readingId: string;
  blob: Blob;
  updatedAt: number;
  dirty?: 0 | 1;
}

export interface KV {
  key: string;
  value: unknown;
}

class TarotDB extends Dexie {
  readings!: Table<Reading, string>;
  photos!: Table<Photo, string>;
  kv!: Table<KV, string>;

  constructor() {
    super('tarot-arcana');
    this.version(1).stores({
      readings: 'id, createdAt, updatedAt, dirty',
      photos: 'readingId, dirty',
      kv: 'key',
    });
  }
}

export const db = new TarotDB();

export async function kvGet<T>(key: string, fallback: T): Promise<T> {
  const row = await db.kv.get(key);
  return row ? (row.value as T) : fallback;
}

export async function kvSet(key: string, value: unknown): Promise<void> {
  await db.kv.put({ key, value });
}

/** Subscribe a component to a Dexie query. Re-runs when the underlying tables change. */
export function useLive<T>(query: () => Promise<T> | T, deps: unknown[], initial: T): T {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    const sub = liveQuery(query).subscribe({
      next: (v) => setValue(v),
      error: (e) => console.error('live query failed', e),
    });
    return () => sub.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return value;
}

export function uid(): string {
  return crypto.randomUUID();
}
