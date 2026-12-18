import type { Element, Suit } from '../data/types';
import type { Reading, Topic } from './db';

/** The minimum a card lookup must provide, so the stats can be tested without the full deck. */
export interface CardFacts {
  id: string;
  arcana: 'major' | 'minor';
  suit?: Suit;
  element: Element;
}

export type CardLookup = (id: string) => CardFacts | undefined;

export interface CardCount {
  cardId: string;
  count: number;
  reversed: number;
  /** Timestamp of the latest appearance. */
  last: number;
}

export function cardCounts(readings: Reading[]): Map<string, CardCount> {
  const map = new Map<string, CardCount>();
  for (const r of readings) {
    for (const c of r.cards) {
      const cur = map.get(c.cardId) ?? { cardId: c.cardId, count: 0, reversed: 0, last: 0 };
      cur.count++;
      if (c.reversed) cur.reversed++;
      cur.last = Math.max(cur.last, r.createdAt);
      map.set(c.cardId, cur);
    }
  }
  return map;
}

export function topCards(readings: Reading[], n: number): CardCount[] {
  return [...cardCounts(readings).values()]
    .sort((a, b) => b.count - a.count || b.last - a.last)
    .slice(0, n);
}

export interface Totals {
  readings: number;
  cards: number;
  major: number;
  minor: number;
  reversed: number;
  element: Record<Element, number>;
  suit: Record<Suit, number>;
  distinct: number;
}

export function totals(readings: Reading[], lookup: CardLookup): Totals {
  const t: Totals = {
    readings: readings.length,
    cards: 0,
    major: 0,
    minor: 0,
    reversed: 0,
    element: { fire: 0, water: 0, air: 0, earth: 0 },
    suit: { wands: 0, cups: 0, swords: 0, pentacles: 0 },
    distinct: 0,
  };
  const seen = new Set<string>();
  for (const r of readings) {
    for (const c of r.cards) {
      const f = lookup(c.cardId);
      if (!f) continue;
      t.cards++;
      seen.add(c.cardId);
      if (c.reversed) t.reversed++;
      if (f.arcana === 'major') t.major++;
      else t.minor++;
      t.element[f.element]++;
      if (f.suit) t.suit[f.suit]++;
    }
  }
  t.distinct = seen.size;
  return t;
}

export function monthKey(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export interface MonthRow {
  month: string;
  readings: number;
  cards: number;
  major: number;
  element: Record<Element, number>;
}

/** One row per calendar month, oldest first, with no gaps between the first and last month. */
export function byMonth(readings: Reading[], lookup: CardLookup): MonthRow[] {
  if (!readings.length) return [];
  const rows = new Map<string, MonthRow>();
  const blank = (month: string): MonthRow => ({ month, readings: 0, cards: 0, major: 0, element: { fire: 0, water: 0, air: 0, earth: 0 } });
  let min = Infinity;
  let max = -Infinity;
  for (const r of readings) {
    min = Math.min(min, r.createdAt);
    max = Math.max(max, r.createdAt);
    const key = monthKey(r.createdAt);
    const row = rows.get(key) ?? blank(key);
    row.readings++;
    for (const c of r.cards) {
      const f = lookup(c.cardId);
      if (!f) continue;
      row.cards++;
      if (f.arcana === 'major') row.major++;
      row.element[f.element]++;
    }
    rows.set(key, row);
  }
  const out: MonthRow[] = [];
  const cur = new Date(min);
  cur.setDate(1);
  cur.setHours(0, 0, 0, 0);
  const end = monthKey(max);
  for (let guard = 0; guard < 600; guard++) {
    const key = monthKey(cur.getTime());
    out.push(rows.get(key) ?? blank(key));
    if (key === end) break;
    cur.setMonth(cur.getMonth() + 1);
  }
  return out;
}

export interface Edge {
  a: string;
  b: string;
  weight: number;
}

/** How often each pair of cards turned up in the same reading. */
export function coOccurrence(readings: Reading[]): Edge[] {
  const map = new Map<string, Edge>();
  for (const r of readings) {
    const ids = [...new Set(r.cards.map((c) => c.cardId))].sort();
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const key = `${ids[i]}|${ids[j]}`;
        const e = map.get(key) ?? { a: ids[i], b: ids[j], weight: 0 };
        e.weight++;
        map.set(key, e);
      }
    }
  }
  return [...map.values()].sort((x, y) => y.weight - x.weight);
}

/** For each topic, how often each card came up in a reading about it. */
export function topicCards(readings: Reading[]): Map<Topic, Map<string, number>> {
  const out = new Map<Topic, Map<string, number>>();
  for (const r of readings) {
    if (!r.topic) continue;
    const m = out.get(r.topic) ?? new Map<string, number>();
    for (const id of new Set(r.cards.map((c) => c.cardId))) m.set(id, (m.get(id) ?? 0) + 1);
    out.set(r.topic, m);
  }
  return out;
}

/** Cards that keep coming back: at least `min` appearances within the last `days`. */
export function recurring(readings: Reading[], now: number, days = 45, min = 3): CardCount[] {
  const since = now - days * 86_400_000;
  return topCards(readings.filter((r) => r.createdAt >= since), 78).filter((c) => c.count >= min);
}

export interface GraphNode {
  id: string;
  x: number;
  y: number;
  weight: number;
}

/**
 * Lay out a small graph with a force simulation. Deterministic: the same input gives the same picture.
 * Coordinates come back in a 0-1 box.
 */
export function layoutGraph(nodes: { id: string; weight: number }[], edges: Edge[], iterations = 320): GraphNode[] {
  const n = nodes.length;
  if (!n) return [];
  const pos = nodes.map((node, i) => {
    const angle = (i / n) * Math.PI * 2;
    const radius = 0.32 + 0.1 * ((i * 7919) % 5) / 5;
    return { id: node.id, weight: node.weight, x: 0.5 + Math.cos(angle) * radius, y: 0.5 + Math.sin(angle) * radius, vx: 0, vy: 0 };
  });
  const index = new Map(pos.map((p, i) => [p.id, i]));
  const maxW = Math.max(1, ...edges.map((e) => e.weight));
  const k = 1.5 / Math.sqrt(n);

  for (let step = 0; step < iterations; step++) {
    const cool = 1 - step / iterations;
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        let dx = pos[i].x - pos[j].x;
        let dy = pos[i].y - pos[j].y;
        let d2 = dx * dx + dy * dy;
        if (d2 < 1e-6) {
          dx = 0.001 * (i - j);
          dy = 0.001;
          d2 = dx * dx + dy * dy;
        }
        const d = Math.sqrt(d2);
        const f = (k * k) / d2;
        pos[i].vx += (dx / d) * f;
        pos[i].vy += (dy / d) * f;
        pos[j].vx -= (dx / d) * f;
        pos[j].vy -= (dy / d) * f;
      }
    }
    for (const e of edges) {
      const i = index.get(e.a);
      const j = index.get(e.b);
      if (i === undefined || j === undefined) continue;
      const dx = pos[i].x - pos[j].x;
      const dy = pos[i].y - pos[j].y;
      const d = Math.sqrt(dx * dx + dy * dy) || 1e-3;
      const f = ((d * d) / k) * (0.35 + 0.65 * (e.weight / maxW)) * 0.28;
      pos[i].vx -= (dx / d) * f;
      pos[i].vy -= (dy / d) * f;
      pos[j].vx += (dx / d) * f;
      pos[j].vy += (dy / d) * f;
    }
    for (const p of pos) {
      p.vx += (0.5 - p.x) * 0.06;
      p.vy += (0.5 - p.y) * 0.06;
      const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy) || 1e-6;
      const limit = 0.06 * cool + 0.002;
      const s = Math.min(speed, limit) / speed;
      p.x += p.vx * s;
      p.y += p.vy * s;
      p.vx = 0;
      p.vy = 0;
    }
  }

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const p of pos) {
    minX = Math.min(minX, p.x);
    maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y);
    maxY = Math.max(maxY, p.y);
  }
  const w = maxX - minX || 1;
  const h = maxY - minY || 1;
  return pos.map((p) => ({ id: p.id, weight: p.weight, x: (p.x - minX) / w, y: (p.y - minY) / h }));
}
