/**
 * Spaced repetition for the flashcards: a five-box Leitner system.
 * A right answer moves the card up a box (seen less often), a miss sends it back to box 1.
 */
export interface SrsState {
  box: number;
  /** Day key (YYYY-MM-DD) when the card is next due. */
  due: string;
  seen: number;
}

export type SrsDeck = Record<string, SrsState>;

/** Days to wait after landing in each box. */
export const BOX_INTERVAL = [0, 1, 2, 4, 9, 21];
export const MAX_BOX = 5;

function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number);
  const date = new Date(y, m - 1, d + n);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function review(deck: SrsDeck, cardId: string, correct: boolean, today: string): SrsDeck {
  const prev = deck[cardId] ?? { box: 0, due: today, seen: 0 };
  const box = correct ? Math.min(MAX_BOX, prev.box + 1) : 1;
  return { ...deck, [cardId]: { box, due: addDays(today, BOX_INTERVAL[box]), seen: prev.seen + 1 } };
}

/** Cards to practise now: due cards first (lowest box first), then cards never seen. */
export function buildSession(deck: SrsDeck, allIds: readonly string[], today: string, size: number): string[] {
  const due = allIds
    .filter((id) => deck[id] && deck[id].due <= today)
    .sort((a, b) => deck[a].box - deck[b].box || (deck[a].due < deck[b].due ? -1 : 1));
  const fresh = allIds.filter((id) => !deck[id]);
  return [...due, ...fresh].slice(0, size);
}

export function masteredCount(deck: SrsDeck): number {
  return Object.values(deck).filter((s) => s.box >= 4).length;
}

export function dueCount(deck: SrsDeck, today: string): number {
  return Object.values(deck).filter((s) => s.due <= today).length;
}
