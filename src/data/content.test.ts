import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { CARDS, findCard, getCardBySlug, searchCards } from './cards';
import { LESSONS } from './lessons';
import { SPREADS, freeSpread, getSpread } from './spreads';
import type { L } from './types';

const DASHES = /[\u2013\u2014]/;
const both = (v: L) => [v.he, v.en];

describe('the deck', () => {
  it('has 78 cards with unique ids and slugs', () => {
    assert.equal(CARDS.length, 78);
    assert.equal(new Set(CARDS.map((c) => c.id)).size, 78);
    assert.equal(new Set(CARDS.map((c) => c.slug)).size, 78);
    assert.equal(CARDS.filter((c) => c.arcana === 'major').length, 22);
    for (const suit of ['wands', 'cups', 'swords', 'pentacles']) {
      assert.equal(CARDS.filter((c) => c.suit === suit).length, 14, suit);
    }
  });

  it('has complete written content for every card, in both languages', () => {
    for (const c of CARDS) {
      const texts: L[] = [c.name, c.summary, c.description, c.upright, c.reversed, c.love?.upright, c.love?.reversed, c.career?.upright, c.career?.reversed, c.growth, c.advice, c.question, c.deeper, c.astrology, c.kabbalah, c.numerology];
      for (const text of texts) {
        assert.ok(text, `${c.id} is missing a field`);
        for (const s of both(text)) {
          assert.ok(s.trim().length > 1, `${c.id} has an empty string`);
          assert.ok(!DASHES.test(s), `${c.id} contains a long dash: ${s}`);
        }
      }
      for (const side of ['upright', 'reversed'] as const) {
        for (const lang of ['he', 'en'] as const) {
          assert.ok(c.keywords[side][lang].length >= 3, `${c.id} keywords ${side} ${lang}`);
        }
      }
      assert.ok(c.symbols.length >= 3, `${c.id} symbols`);
      assert.ok(['yes', 'no', 'maybe'].includes(c.yesNo), `${c.id} yesNo`);
    }
  });

  it('only pairs cards with other real cards', () => {
    for (const c of CARDS) {
      assert.ok(c.combos.length >= 2, `${c.id} combos`);
      for (const combo of c.combos) {
        assert.ok(findCard(combo.with), `${c.id} pairs with unknown card ${combo.with}`);
        assert.notEqual(combo.with, c.id);
      }
    }
  });

  it('finds cards by slug and by search in either language', () => {
    assert.equal(getCardBySlug('the-fool')?.id, 'major-00');
    assert.equal(searchCards('שוטה', 'he')[0].id, 'major-00');
    assert.equal(searchCards('queen of cups', 'en')[0].id, 'cups-13');
    assert.equal(searchCards('', 'he').length, 78);
  });
});

describe('lessons', () => {
  it('has both tracks, in order, with valid cards and quiz answers', () => {
    assert.ok(LESSONS.filter((l) => l.track === 'beginner').length >= 10);
    assert.ok(LESSONS.filter((l) => l.track === 'advanced').length >= 8);
    assert.equal(new Set(LESSONS.map((l) => l.id)).size, LESSONS.length);
    for (const l of LESSONS) {
      assert.ok(l.sections.length >= 3, `${l.id} sections`);
      for (const s of l.sections) {
        for (const text of [...both(s.heading), ...both(s.body)]) assert.ok(!DASHES.test(text), `${l.id} contains a long dash`);
        for (const id of s.cardIds ?? []) assert.ok(findCard(id), `${l.id} shows unknown card ${id}`);
      }
      assert.ok(l.quiz.length >= 3, `${l.id} quiz`);
      for (const q of l.quiz) {
        assert.ok(q.correct >= 0 && q.correct < q.options.length, `${l.id} quiz answer index`);
      }
    }
  });
});

describe('spreads', () => {
  it('keeps every position inside the layout', () => {
    for (const s of [...SPREADS, freeSpread(1), freeSpread(5), freeSpread(12)]) {
      for (const p of s.positions) {
        assert.ok(p.x > 0 && p.x < 100, `${s.id} x`);
        assert.ok(p.y > 0 && p.y < 100, `${s.id} y`);
      }
    }
  });

  it('resolves free layouts by id', () => {
    assert.equal(getSpread('free-7').positions.length, 7);
    assert.equal(getSpread('celtic').positions.length, 10);
    assert.equal(getSpread('unknown').id, 'three-time');
  });
});
