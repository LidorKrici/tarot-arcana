import type { CardProse, Lang, TarotCard } from '../types';
import { CARD_BASE } from './base';
import { prose as majorA } from './prose/major-a';
import { prose as majorB } from './prose/major-b';
import { prose as wands } from './prose/wands';
import { prose as cups } from './prose/cups';
import { prose as swords } from './prose/swords';
import { prose as pentacles } from './prose/pentacles';

const PROSE: Record<string, CardProse> = { ...majorA, ...majorB, ...wands, ...cups, ...swords, ...pentacles };

/** All 78 cards with their full content, in the traditional order. */
export const CARDS: TarotCard[] = CARD_BASE.map((base) => ({ ...base, ...PROSE[base.id] }));

const BY_ID = new Map(CARDS.map((c) => [c.id, c]));
const BY_SLUG = new Map(CARDS.map((c) => [c.slug, c]));

export function getCard(id: string): TarotCard {
  const c = BY_ID.get(id);
  if (!c) throw new Error(`Unknown card id: ${id}`);
  return c;
}

export function findCard(id: string): TarotCard | undefined {
  return BY_ID.get(id);
}

export function getCardBySlug(slug: string): TarotCard | undefined {
  return BY_SLUG.get(slug);
}

export function thumb(card: { id: string }): string {
  return `${import.meta.env.BASE_URL}cards/thumb/${card.id}.webp`;
}

function norm(s: string): string {
  return s.toLowerCase().replace(/[\u0591-\u05C7'"״׳]/g, '').trim();
}

/** Search by name or keyword, in either language. */
export function searchCards(query: string, lang: Lang, pool: TarotCard[] = CARDS): TarotCard[] {
  const q = norm(query);
  if (!q) return pool;
  const starts: TarotCard[] = [];
  const contains: TarotCard[] = [];
  const keyword: TarotCard[] = [];
  for (const c of pool) {
    const names = [norm(c.name.he), norm(c.name.en)];
    if (names.some((n) => n.startsWith(q))) starts.push(c);
    else if (names.some((n) => n.includes(q))) contains.push(c);
    else if ([...c.keywords.upright[lang], ...c.keywords.reversed[lang]].some((k) => norm(k).includes(q))) keyword.push(c);
  }
  return [...starts, ...contains, ...keyword];
}
