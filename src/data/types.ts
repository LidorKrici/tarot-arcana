export type Lang = 'he' | 'en';

/** A string in both languages. */
export type L = Record<Lang, string>;
/** A list of strings in both languages. */
export type LList = Record<Lang, string[]>;

export type Suit = 'wands' | 'cups' | 'swords' | 'pentacles';
export type Element = 'fire' | 'water' | 'air' | 'earth';
export type Arcana = 'major' | 'minor';
export type YesNo = 'yes' | 'no' | 'maybe';

/** Facts about a card that never change: identity and traditional correspondences. */
export interface CardBase {
  /** 'major-00' .. 'major-21', 'wands-01' .. 'wands-14', 'cups-..', 'swords-..', 'pentacles-..' */
  id: string;
  /** URL slug, e.g. 'the-fool', 'ace-of-wands'. */
  slug: string;
  arcana: Arcana;
  suit?: Suit;
  /** Major: 0-21. Minor: 1-10, then 11 page, 12 knight, 13 queen, 14 king. */
  number: number;
  name: L;
  image: string;
  element: Element;
  astrology: L;
  kabbalah: L;
  numerology: L;
  /** Major arcana only. */
  hebrewLetter?: { char: string; name: L };
}

/** The written content of a card. */
export interface CardProse {
  /** One sentence that captures the card. */
  summary: L;
  keywords: { upright: LList; reversed: LList };
  /** What the picture shows and what the card is about. */
  description: L;
  upright: L;
  reversed: L;
  love: { upright: L; reversed: L };
  career: { upright: L; reversed: L };
  /** Inner life and personal growth. */
  growth: L;
  symbols: { name: L; meaning: L }[];
  /** One line of practical advice. */
  advice: L;
  /** A reflection question for the journal. */
  question: L;
  yesNo: YesNo;
  /** Advanced layer: notes for experienced readers. */
  deeper: L;
  /** Advanced layer: notable pairings with other cards (by card id). */
  combos: { with: string; meaning: L }[];
}

export type TarotCard = CardBase & CardProse;

export interface SpreadPosition {
  /** Position on a 0-100 canvas (percent of width / height), centre of the card. */
  x: number;
  y: number;
  /** Degrees. 90 = laid across. */
  rotate?: number;
  label: L;
  meaning: L;
}

export interface Spread {
  id: string;
  name: L;
  description: L;
  level: 'beginner' | 'intermediate' | 'advanced';
  /** Width / height of the layout canvas. */
  aspect: number;
  /** Card width as a percent of the canvas width. */
  cardWidth: number;
  positions: SpreadPosition[];
}

export interface LessonSection {
  heading: L;
  /** Paragraphs separated by a blank line. */
  body: L;
  /** Cards to show next to this section. */
  cardIds?: string[];
}

export interface QuizQuestion {
  prompt: L;
  options: L[];
  /** Index into options. */
  correct: number;
  explain: L;
}

export interface Lesson {
  id: string;
  track: 'beginner' | 'advanced';
  order: number;
  title: L;
  intro: L;
  minutes: number;
  sections: LessonSection[];
  takeaways: LList;
  quiz: QuizQuestion[];
}
