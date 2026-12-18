import { CARDS } from '../data/cards';
import { db, kvGet, kvSet, useLive } from './db';
import { dayKey, randomInt } from './shuffle';
import { review, type SrsDeck } from './srs';
import { touchState } from './sync';

export interface DailyDraw {
  cardId: string;
  reversed: boolean;
  /** The reading saved from this draw, if the user kept it. */
  readingId?: string;
}

export type DailyLog = Record<string, DailyDraw>;

/** Live value of a key in the key-value table. */
export function useKv<T>(key: string, fallback: T): T {
  return useLive<T>(async () => ((await db.kv.get(key))?.value as T) ?? fallback, [key], fallback);
}

export function useLessonsDone(): string[] {
  return useKv<string[]>('lessons.done', []);
}

export async function markLessonDone(id: string): Promise<void> {
  const done = await kvGet<string[]>('lessons.done', []);
  if (done.includes(id)) return;
  await kvSet('lessons.done', [...done, id]);
  await touchState();
}

export function useSrs(): SrsDeck {
  return useKv<SrsDeck>('srs', {});
}

export async function recordReview(cardId: string, correct: boolean): Promise<void> {
  const deck = await kvGet<SrsDeck>('srs', {});
  await kvSet('srs', review(deck, cardId, correct, dayKey()));
  await touchState();
}

export function useDaily(): DailyLog {
  return useKv<DailyLog>('daily', {});
}

/** Draw today's card. The draw is made once and kept, so it stays the same all day. */
export async function drawDaily(allowReversed: boolean): Promise<DailyDraw> {
  const log = await kvGet<DailyLog>('daily', {});
  const today = dayKey();
  if (log[today]) return log[today];
  const draw: DailyDraw = {
    cardId: CARDS[randomInt(CARDS.length)].id,
    reversed: allowReversed ? randomInt(4) === 0 : false,
  };
  await kvSet('daily', { ...log, [today]: draw });
  await touchState();
  return draw;
}

export async function linkDailyReading(readingId: string): Promise<void> {
  const log = await kvGet<DailyLog>('daily', {});
  const today = dayKey();
  if (!log[today]) return;
  await kvSet('daily', { ...log, [today]: { ...log[today], readingId } });
  await touchState();
}
