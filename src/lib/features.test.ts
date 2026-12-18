import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { BIRTH_THEME, birthReading, cardSequence, roleOf } from './birth';
import { validateSpread } from './customSpreads';
import type { Spread } from '../data/types';

describe('birth card numerology', () => {
  it('reduces a date to a chain of major arcana', () => {
    // 18 + 12 + 1990 = 2020, 2+0+2+0 = 4: The Emperor alone.
    assert.deepEqual(cardSequence(18 + 12 + 1990), [4]);
    // 25 + 7 + 1985 = 2017, 2+0+1+7 = 10: Wheel of Fortune, then 1+0 = The Magician.
    assert.deepEqual(cardSequence(25 + 7 + 1985), [10, 1]);
    // 19 stays, then 10, then 1: the Sun, the Wheel, the Magician.
    assert.deepEqual(cardSequence(19), [19, 10, 1]);
    // 22 is the Fool, and 2+2 gives The Emperor.
    assert.deepEqual(cardSequence(22), [0, 4]);
  });

  it('reads a birth date and the card of a given year', () => {
    const r = birthReading(new Date(1985, 6, 25), 2026);
    assert.deepEqual(r.cards, [10, 1]);
    // 25 + 7 + 2026 = 2058, 2+0+5+8 = 15: The Devil.
    assert.equal(r.year, 15);
    assert.equal(r.yearNumber, 2026);
  });

  it('has a theme for every major card and names every role', () => {
    for (let n = 0; n <= 21; n++) assert.ok(BIRTH_THEME[n]?.he && BIRTH_THEME[n]?.en, `theme ${n}`);
    assert.equal(roleOf(0, 1).en, 'Personality and soul card');
    assert.equal(roleOf(0, 3).en, 'Personality card');
    assert.equal(roleOf(1, 3).en, 'Hidden factor');
    assert.equal(roleOf(2, 3).en, 'Soul card');
  });
});

describe('custom spreads', () => {
  const base: Spread = {
    id: 'custom-test',
    name: { he: 'ירח חדש', en: 'ירח חדש' },
    description: { he: '', en: '' },
    level: 'intermediate',
    aspect: 1.6,
    cardWidth: 16,
    positions: [{ x: 50, y: 50, label: { he: 'לב', en: 'לב' }, meaning: { he: 'לב', en: 'לב' } }],
  };

  it('accepts a named spread with places', () => {
    assert.deepEqual(validateSpread(base), []);
  });

  it('refuses a spread without a name, without places, or with places off the cloth', () => {
    assert.ok(validateSpread({ ...base, name: { he: ' ', en: '' } }).includes('name'));
    assert.ok(validateSpread({ ...base, positions: [] }).includes('empty'));
    assert.ok(validateSpread({ ...base, positions: [{ ...base.positions[0], x: 140 }] }).includes('outside'));
  });
});
