import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import type { Reading } from './db';
import { buildSession, review } from './srs';
import { seeded, shuffle } from './shuffle';
import { byMonth, cardCounts, coOccurrence, layoutGraph, recurring, topCards, topicCards, totals, type CardFacts } from './stats';

const FACTS: Record<string, CardFacts> = {
  a: { id: 'a', arcana: 'major', element: 'fire' },
  b: { id: 'b', arcana: 'minor', suit: 'cups', element: 'water' },
  c: { id: 'c', arcana: 'minor', suit: 'swords', element: 'air' },
};
const lookup = (id: string) => FACTS[id];

function reading(id: string, date: string, cards: [string, boolean][], topic: Reading['topic'] = null): Reading {
  return {
    id,
    createdAt: new Date(date).getTime(),
    updatedAt: 0,
    question: '',
    topic,
    spreadId: 'three-time',
    cards: cards.map(([cardId, reversed], position) => ({ cardId, reversed, position })),
    notes: '',
    source: 'physical',
    hasPhoto: false,
  };
}

const READINGS = [
  reading('1', '2026-09-10T10:00:00', [['a', false], ['b', true]], 'love'),
  reading('2', '2026-11-02T10:00:00', [['a', true], ['b', false], ['c', false]], 'love'),
  reading('3', '2026-11-20T10:00:00', [['a', false]], 'career'),
];

describe('reading statistics', () => {
  it('counts appearances and reversals per card', () => {
    const counts = cardCounts(READINGS);
    assert.partialDeepStrictEqual(counts.get('a'), { count: 3, reversed: 1 });
    assert.partialDeepStrictEqual(counts.get('b'), { count: 2, reversed: 1 });
    assert.equal(topCards(READINGS, 1)[0].cardId, 'a');
  });

  it('totals arcana, elements and distinct cards', () => {
    const t = totals(READINGS, lookup);
    assert.partialDeepStrictEqual(t, { readings: 3, cards: 6, major: 3, minor: 3, reversed: 2, distinct: 3 });
    assert.deepEqual(t.element, { fire: 3, water: 2, air: 1, earth: 0 });
    assert.equal(t.suit.cups, 2);
  });

  it('groups by month without leaving gaps', () => {
    const months = byMonth(READINGS, lookup);
    assert.deepEqual(months.map((m) => m.month), ['2026-09', '2026-10', '2026-11']);
    assert.equal(months[1].cards, 0);
    assert.partialDeepStrictEqual(months[2], { readings: 2, cards: 4, major: 2 });
  });

  it('counts each pair once per reading', () => {
    const edges = coOccurrence(READINGS);
    assert.deepEqual(edges[0], { a: 'a', b: 'b', weight: 2 });
    assert.equal(edges.length, 3);
  });

  it('links cards to the topics they came up in', () => {
    const map = topicCards(READINGS);
    assert.equal(map.get('love')?.get('a'), 2);
    assert.equal(map.get('career')?.get('b'), undefined);
  });

  it('finds cards that keep returning in a recent window', () => {
    const now = new Date('2026-11-25').getTime();
    assert.deepEqual(recurring(READINGS, now, 30, 2).map((c) => c.cardId), ['a']);
    assert.deepEqual(recurring(READINGS, now, 30, 3), []);
  });

  it('lays a graph out deterministically inside the unit box', () => {
    const nodes = ['a', 'b', 'c', 'd'].map((id, i) => ({ id, weight: i + 1 }));
    const edges = [{ a: 'a', b: 'b', weight: 2 }, { a: 'b', b: 'c', weight: 1 }];
    const one = layoutGraph(nodes, edges);
    assert.deepEqual(one, layoutGraph(nodes, edges));
    for (const n of one) {
      assert.ok(n.x >= 0 && n.x <= 1, 'x in range');
      assert.ok(Number.isFinite(n.y), 'y is a number');
    }
    assert.deepEqual(layoutGraph([], []), []);
  });
});

describe('spaced repetition', () => {
  it('moves a known card up and a missed card back to the first box', () => {
    let deck = review({}, 'x', true, '2026-12-01');
    assert.deepEqual(deck.x, { box: 1, due: '2026-12-02', seen: 1 });
    deck = review(deck, 'x', true, '2026-12-02');
    assert.partialDeepStrictEqual(deck.x, { box: 2, due: '2026-12-04' });
    deck = review(deck, 'x', false, '2026-12-04');
    assert.partialDeepStrictEqual(deck.x, { box: 1, due: '2026-12-05', seen: 3 });
  });

  it('puts due cards before new ones and respects the session size', () => {
    const deck = { later: { box: 3, due: '2026-12-20', seen: 2 }, due: { box: 2, due: '2026-12-01', seen: 1 } };
    assert.deepEqual(buildSession(deck, ['later', 'new1', 'due', 'new2'], '2026-12-05', 2), ['due', 'new1']);
  });
});

describe('shuffling', () => {
  it('keeps every card exactly once', () => {
    const items = Array.from({ length: 78 }, (_, i) => i);
    const out = shuffle(items, seeded('test'));
    assert.deepEqual([...out].sort((a, b) => a - b), items);
    assert.notDeepEqual(out, items);
  });
});
