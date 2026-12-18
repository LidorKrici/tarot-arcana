import type { Spread, SpreadPosition } from './types';
import { customSpreads } from '../lib/customSpreads';

/** Card image ratio (width / height). */
export const CARD_RATIO = 600 / 1030;

export const SPREADS: Spread[] = [
  {
    id: 'one',
    name: { he: 'קלף אחד', en: 'One card' },
    description: { he: 'קלף יחיד למיקוד: מה חשוב לראות עכשיו.', en: 'A single card for focus: what matters to see right now.' },
    level: 'beginner',
    aspect: 1.25,
    cardWidth: 30,
    positions: [
      { x: 50, y: 50, label: { he: 'המסר', en: 'The message' }, meaning: { he: 'מה שמבקש תשומת לב עכשיו.', en: 'What is asking for attention now.' } },
    ],
  },
  {
    id: 'three-time',
    name: { he: 'עבר, הווה, עתיד', en: 'Past, present, future' },
    description: { he: 'שלושה קלפים שמספרים איך הגענו לכאן ולאן זה נוטה.', en: 'Three cards that tell how we got here and where it leans.' },
    level: 'beginner',
    aspect: 1.75,
    cardWidth: 22,
    positions: [
      { x: 20, y: 50, label: { he: 'עבר', en: 'Past' }, meaning: { he: 'מה שהוביל למצב הנוכחי.', en: 'What led to the present situation.' } },
      { x: 50, y: 50, label: { he: 'הווה', en: 'Present' }, meaning: { he: 'איפה הדברים עומדים עכשיו.', en: 'Where things stand now.' } },
      { x: 80, y: 50, label: { he: 'עתיד', en: 'Future' }, meaning: { he: 'לאן זה נוטה אם ממשיכים באותו כיוון.', en: 'Where it leans if the course holds.' } },
    ],
  },
  {
    id: 'three-advice',
    name: { he: 'מצב, מכשול, עצה', en: 'Situation, obstacle, advice' },
    description: { he: 'שלושה קלפים מעשיים לשאלה שדורשת צעד.', en: 'Three practical cards for a question that needs a step.' },
    level: 'beginner',
    aspect: 1.75,
    cardWidth: 22,
    positions: [
      { x: 20, y: 50, label: { he: 'המצב', en: 'Situation' }, meaning: { he: 'התמונה כפי שהיא.', en: 'The picture as it is.' } },
      { x: 50, y: 50, label: { he: 'המכשול', en: 'Obstacle' }, meaning: { he: 'מה שעומד בדרך או מסבך.', en: 'What stands in the way or complicates.' } },
      { x: 80, y: 50, label: { he: 'העצה', en: 'Advice' }, meaning: { he: 'כיוון פעולה שכדאי לשקול.', en: 'A direction worth considering.' } },
    ],
  },
  {
    id: 'cross-5',
    name: { he: 'צלב של חמישה', en: 'Five-card cross' },
    description: { he: 'מבט רחב יותר: מה גלוי, מה נסתר, מאיפה ולאן.', en: 'A wider look: what is seen, what is hidden, from where and to where.' },
    level: 'intermediate',
    aspect: 0.86,
    cardWidth: 19,
    positions: [
      { x: 50, y: 50, label: { he: 'הלב', en: 'The heart' }, meaning: { he: 'עיקר העניין.', en: 'The core of the matter.' } },
      { x: 22, y: 50, label: { he: 'עבר', en: 'Past' }, meaning: { he: 'מה שמשפיע מאחור.', en: 'What still acts from behind.' } },
      { x: 78, y: 50, label: { he: 'עתיד', en: 'Future' }, meaning: { he: 'מה שמתקרב.', en: 'What is approaching.' } },
      { x: 50, y: 16.5, label: { he: 'גלוי', en: 'Conscious' }, meaning: { he: 'מה שכבר ידוע וברור.', en: 'What is already known and clear.' } },
      { x: 50, y: 83.5, label: { he: 'נסתר', en: 'Hidden' }, meaning: { he: 'מה שפועל מתחת לפני השטח.', en: 'What works beneath the surface.' } },
    ],
  },
  {
    id: 'relationship',
    name: { he: 'פריסת קשר', en: 'Relationship' },
    description: { he: 'שישה קלפים על קשר בין שני אנשים: כל צד, מה שביניהם, ולאן זה הולך.', en: 'Six cards on a bond between two people: each side, what lies between, and where it heads.' },
    level: 'intermediate',
    aspect: 1.02,
    cardWidth: 17.5,
    positions: [
      { x: 21, y: 27, label: { he: 'אני', en: 'Me' }, meaning: { he: 'מה שאני מביא לקשר.', en: 'What I bring to the bond.' } },
      { x: 50, y: 27, label: { he: 'מה שבינינו', en: 'Between us' }, meaning: { he: 'טבע החיבור עצמו.', en: 'The nature of the connection itself.' } },
      { x: 79, y: 27, label: { he: 'הצד השני', en: 'The other' }, meaning: { he: 'מה שהצד השני מביא.', en: 'What the other side brings.' } },
      { x: 21, y: 73, label: { he: 'מה תומך', en: 'Support' }, meaning: { he: 'מה שמחזק את הקשר.', en: 'What strengthens the bond.' } },
      { x: 50, y: 73, label: { he: 'מה מאתגר', en: 'Challenge' }, meaning: { he: 'מה שדורש עבודה.', en: 'What needs work.' } },
      { x: 79, y: 73, label: { he: 'הכיוון', en: 'Direction' }, meaning: { he: 'לאן הקשר נוטה.', en: 'Where the bond leans.' } },
    ],
  },
  {
    id: 'horseshoe',
    name: { he: 'פרסה', en: 'Horseshoe' },
    description: { he: 'שבעה קלפים בקשת, לתמונה מלאה של מצב והתפתחותו.', en: 'Seven cards in an arc, for a full picture of a situation and how it unfolds.' },
    level: 'intermediate',
    aspect: 1.55,
    cardWidth: 12,
    positions: [
      { x: 8, y: 26, label: { he: 'עבר', en: 'Past' }, meaning: { he: 'הרקע למצב.', en: 'The background.' } },
      { x: 22, y: 48, label: { he: 'הווה', en: 'Present' }, meaning: { he: 'מה שקורה עכשיו.', en: 'What is happening now.' } },
      { x: 36, y: 64, label: { he: 'נסתר', en: 'Hidden' }, meaning: { he: 'השפעות שלא רואים.', en: 'Influences not yet seen.' } },
      { x: 50, y: 70, label: { he: 'מכשול', en: 'Obstacle' }, meaning: { he: 'מה שצריך לעבור.', en: 'What has to be crossed.' } },
      { x: 64, y: 64, label: { he: 'סביבה', en: 'Surroundings' }, meaning: { he: 'אנשים ונסיבות מסביב.', en: 'People and circumstances around.' } },
      { x: 78, y: 48, label: { he: 'עצה', en: 'Advice' }, meaning: { he: 'הדרך המומלצת.', en: 'The suggested way.' } },
      { x: 92, y: 26, label: { he: 'תוצאה', en: 'Outcome' }, meaning: { he: 'לאן זה צפוי להתפתח.', en: 'Where this is likely to go.' } },
    ],
  },
  {
    id: 'celtic',
    name: { he: 'הצלב הקלטי', en: 'Celtic Cross' },
    description: { he: 'עשרה קלפים. הפריסה הקלאסית לשאלה גדולה: צלב של המצב ומטה של הדרך.', en: 'Ten cards. The classic spread for a large question: a cross for the situation and a staff for the road.' },
    level: 'advanced',
    aspect: 1.18,
    cardWidth: 9.2,
    positions: [
      { x: 33, y: 50, label: { he: 'ההווה', en: 'The present' }, meaning: { he: 'לב העניין, המצב עכשיו.', en: 'The heart of the matter, the situation now.' } },
      { x: 33, y: 50, rotate: 90, label: { he: 'האתגר', en: 'The challenge' }, meaning: { he: 'מה שחוצה את הדרך.', en: 'What crosses the way.' } },
      { x: 33, y: 82.5, label: { he: 'השורש', en: 'The root' }, meaning: { he: 'היסוד שמתחת למצב.', en: 'The ground beneath the situation.' } },
      { x: 13.5, y: 50, label: { he: 'העבר', en: 'The past' }, meaning: { he: 'מה שנמצא מאחור והולך ומתרחק.', en: 'What lies behind and is moving away.' } },
      { x: 33, y: 17.5, label: { he: 'הכתר', en: 'The crown' }, meaning: { he: 'השאיפה, מה שמודעים אליו.', en: 'The aim, what one is aware of.' } },
      { x: 52.5, y: 50, label: { he: 'העתיד הקרוב', en: 'The near future' }, meaning: { he: 'מה שמגיע בקרוב.', en: 'What comes soon.' } },
      { x: 84, y: 86, label: { he: 'אני', en: 'Self' }, meaning: { he: 'העמדה שלי מול המצב.', en: 'My stance toward the situation.' } },
      { x: 84, y: 62, label: { he: 'הסביבה', en: 'Surroundings' }, meaning: { he: 'אנשים והשפעות מבחוץ.', en: 'People and influences from outside.' } },
      { x: 84, y: 38, label: { he: 'תקוות ופחדים', en: 'Hopes and fears' }, meaning: { he: 'מה שמקווים לו וחוששים ממנו.', en: 'What is hoped for and feared.' } },
      { x: 84, y: 14, label: { he: 'התוצאה', en: 'The outcome' }, meaning: { he: 'לאן כל זה מוביל.', en: 'Where all of this leads.' } },
    ],
  },
];

/** A free layout for any number of cards, laid out in rows. */
export function freeSpread(count: number): Spread {
  const n = Math.max(1, Math.min(12, count));
  const perRow = n <= 4 ? n : n <= 8 ? Math.ceil(n / 2) : Math.ceil(n / 3);
  const rows = Math.ceil(n / perRow);
  const cardWidth = Math.min(22, 84 / perRow);
  const aspect = rows === 1 ? Math.max(1.3, perRow * 0.55) : rows === 2 ? 1.15 : 0.95;
  const positions: SpreadPosition[] = [];
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / perRow);
    const inRow = row === rows - 1 ? n - row * perRow : perRow;
    const col = i - row * perRow;
    positions.push({
      x: ((col + 0.5) / inRow) * 100 * (inRow / perRow) + (50 - (inRow / perRow) * 50),
      y: ((row + 0.5) / rows) * 100,
      label: { he: `קלף ${i + 1}`, en: `Card ${i + 1}` },
      meaning: { he: 'מיקום חופשי, בלי משמעות קבועה.', en: 'A free position with no fixed meaning.' },
    });
  }
  return {
    id: `free-${n}`,
    name: { he: 'פריסה חופשית', en: 'Free layout' },
    description: { he: 'כל מספר קלפים, בלי מיקומים קבועים.', en: 'Any number of cards, with no fixed positions.' },
    level: 'beginner',
    aspect,
    cardWidth,
    positions,
  };
}

/** A spread by id. `count` is the number of cards, used when a custom spread has since been deleted. */
export function getSpread(id: string, count?: number): Spread {
  if (id.startsWith('free-')) return freeSpread(Number(id.slice(5)) || 3);
  if (id.startsWith('custom-')) {
    const own = customSpreads().find((s) => s.id === id);
    if (own) return own;
    return freeSpread(count ?? 3);
  }
  return SPREADS.find((s) => s.id === id) ?? SPREADS[1];
}
