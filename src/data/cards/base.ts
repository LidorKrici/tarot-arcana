import type { CardBase, Element, L, Suit } from '../types';

const SEPHIROT: L[] = [
  { he: 'כתר', en: 'Keter' },
  { he: 'חכמה', en: 'Chokmah' },
  { he: 'בינה', en: 'Binah' },
  { he: 'חסד', en: 'Chesed' },
  { he: 'גבורה', en: 'Geburah' },
  { he: 'תפארת', en: 'Tiphareth' },
  { he: 'נצח', en: 'Netzach' },
  { he: 'הוד', en: 'Hod' },
  { he: 'יסוד', en: 'Yesod' },
  { he: 'מלכות', en: 'Malkuth' },
];

/** Meaning of the numbers one to ten, shared by all four suits. */
export const NUMBER_MEANING: Record<number, L> = {
  1: { he: 'אחת: זרע, התחלה, כוח גולמי שעוד לא קיבל צורה.', en: 'One: the seed, a beginning, raw force that has not taken shape yet.' },
  2: { he: 'שתיים: זוגיות, בחירה, שני כוחות שמחפשים איזון.', en: 'Two: pairing, choice, two forces looking for balance.' },
  3: { he: 'שלוש: צמיחה ראשונה, יצירה משותפת, תוצאה שמתחילה להיראות.', en: 'Three: first growth, shared creation, a result starting to show.' },
  4: { he: 'ארבע: יציבות, מבנה, עצירה כדי לבסס.', en: 'Four: stability, structure, a pause to consolidate.' },
  5: { he: 'חמש: זעזוע, קונפליקט, שינוי שמערער את הסדר.', en: 'Five: disruption, conflict, a change that shakes the order.' },
  6: { he: 'שש: הרמוניה, תיקון, נתינה וקבלה.', en: 'Six: harmony, repair, giving and receiving.' },
  7: { he: 'שבע: בחינה, הערכה מחדש, מבחן פנימי.', en: 'Seven: testing, reassessment, an inner trial.' },
  8: { he: 'שמונה: תנועה, שליטה, מאמץ שמתמקד.', en: 'Eight: movement, mastery, focused effort.' },
  9: { he: 'תשע: בשלות, כמעט השלמה, מה שנצבר עד כה.', en: 'Nine: ripeness, near completion, what has been gathered so far.' },
  10: { he: 'עשר: סיום מחזור, שיא, ומשם התחלה חדשה.', en: 'Ten: the end of a cycle, a peak, and from there a new start.' },
};

function reduceNumber(n: number): number {
  let x = n;
  while (x > 10) x = String(x).split('').reduce((s, d) => s + Number(d), 0);
  return x;
}

type MajorRow = {
  slug: string;
  en: string;
  he: string;
  element: Element;
  astroEn: string;
  astroHe: string;
  letter: string;
  letterEn: string;
  letterHe: string;
  /** Indexes into SEPHIROT: the two sephirot the path connects. */
  path: [number, number];
};

const MAJORS: MajorRow[] = [
  { slug: 'the-fool', en: 'The Fool', he: 'השוטה', element: 'air', astroEn: 'Air (Uranus)', astroHe: 'יסוד האוויר (אורנוס)', letter: 'א', letterEn: 'Aleph', letterHe: 'אל"ף', path: [0, 1] },
  { slug: 'the-magician', en: 'The Magician', he: 'הקוסם', element: 'air', astroEn: 'Mercury', astroHe: 'מרקורי', letter: 'ב', letterEn: 'Beth', letterHe: 'בי"ת', path: [0, 2] },
  { slug: 'the-high-priestess', en: 'The High Priestess', he: 'הכוהנת הגדולה', element: 'water', astroEn: 'The Moon', astroHe: 'הירח', letter: 'ג', letterEn: 'Gimel', letterHe: 'גימ"ל', path: [0, 5] },
  { slug: 'the-empress', en: 'The Empress', he: 'הקיסרית', element: 'earth', astroEn: 'Venus', astroHe: 'ונוס', letter: 'ד', letterEn: 'Daleth', letterHe: 'דל"ת', path: [1, 2] },
  { slug: 'the-emperor', en: 'The Emperor', he: 'הקיסר', element: 'fire', astroEn: 'Aries', astroHe: 'טלה', letter: 'ה', letterEn: 'Heh', letterHe: 'ה"א', path: [1, 5] },
  { slug: 'the-hierophant', en: 'The Hierophant', he: 'הכוהן הגדול', element: 'earth', astroEn: 'Taurus', astroHe: 'שור', letter: 'ו', letterEn: 'Vav', letterHe: 'וא"ו', path: [1, 3] },
  { slug: 'the-lovers', en: 'The Lovers', he: 'האוהבים', element: 'air', astroEn: 'Gemini', astroHe: 'תאומים', letter: 'ז', letterEn: 'Zayin', letterHe: 'זי"ן', path: [2, 5] },
  { slug: 'the-chariot', en: 'The Chariot', he: 'המרכבה', element: 'water', astroEn: 'Cancer', astroHe: 'סרטן', letter: 'ח', letterEn: 'Cheth', letterHe: 'חי"ת', path: [2, 4] },
  { slug: 'strength', en: 'Strength', he: 'הכוח', element: 'fire', astroEn: 'Leo', astroHe: 'אריה', letter: 'ט', letterEn: 'Teth', letterHe: 'טי"ת', path: [3, 4] },
  { slug: 'the-hermit', en: 'The Hermit', he: 'הנזיר', element: 'earth', astroEn: 'Virgo', astroHe: 'בתולה', letter: 'י', letterEn: 'Yod', letterHe: 'יו"ד', path: [3, 5] },
  { slug: 'wheel-of-fortune', en: 'Wheel of Fortune', he: 'גלגל המזל', element: 'fire', astroEn: 'Jupiter', astroHe: 'צדק', letter: 'כ', letterEn: 'Kaph', letterHe: 'כ"ף', path: [3, 6] },
  { slug: 'justice', en: 'Justice', he: 'הצדק', element: 'air', astroEn: 'Libra', astroHe: 'מאזניים', letter: 'ל', letterEn: 'Lamed', letterHe: 'למ"ד', path: [4, 5] },
  { slug: 'the-hanged-man', en: 'The Hanged Man', he: 'התלוי', element: 'water', astroEn: 'Water (Neptune)', astroHe: 'יסוד המים (נפטון)', letter: 'מ', letterEn: 'Mem', letterHe: 'מ"ם', path: [4, 7] },
  { slug: 'death', en: 'Death', he: 'המוות', element: 'water', astroEn: 'Scorpio', astroHe: 'עקרב', letter: 'נ', letterEn: 'Nun', letterHe: 'נו"ן', path: [5, 6] },
  { slug: 'temperance', en: 'Temperance', he: 'המתינות', element: 'fire', astroEn: 'Sagittarius', astroHe: 'קשת', letter: 'ס', letterEn: 'Samekh', letterHe: 'סמ"ך', path: [5, 8] },
  { slug: 'the-devil', en: 'The Devil', he: 'השטן', element: 'earth', astroEn: 'Capricorn', astroHe: 'גדי', letter: 'ע', letterEn: 'Ayin', letterHe: 'עי"ן', path: [5, 7] },
  { slug: 'the-tower', en: 'The Tower', he: 'המגדל', element: 'fire', astroEn: 'Mars', astroHe: 'מאדים', letter: 'פ', letterEn: 'Peh', letterHe: 'פ"א', path: [6, 7] },
  { slug: 'the-star', en: 'The Star', he: 'הכוכב', element: 'air', astroEn: 'Aquarius', astroHe: 'דלי', letter: 'צ', letterEn: 'Tzaddi', letterHe: 'צד"י', path: [6, 8] },
  { slug: 'the-moon', en: 'The Moon', he: 'הירח', element: 'water', astroEn: 'Pisces', astroHe: 'דגים', letter: 'ק', letterEn: 'Qoph', letterHe: 'קו"ף', path: [6, 9] },
  { slug: 'the-sun', en: 'The Sun', he: 'השמש', element: 'fire', astroEn: 'The Sun', astroHe: 'השמש', letter: 'ר', letterEn: 'Resh', letterHe: 'רי"ש', path: [7, 8] },
  { slug: 'judgement', en: 'Judgement', he: 'יום הדין', element: 'fire', astroEn: 'Fire (Pluto)', astroHe: 'יסוד האש (פלוטו)', letter: 'ש', letterEn: 'Shin', letterHe: 'שי"ן', path: [7, 9] },
  { slug: 'the-world', en: 'The World', he: 'העולם', element: 'earth', astroEn: 'Saturn', astroHe: 'שבתאי', letter: 'ת', letterEn: 'Tav', letterHe: 'תי"ו', path: [8, 9] },
];

export const SUITS: Suit[] = ['wands', 'cups', 'swords', 'pentacles'];

export const SUIT_NAME: Record<Suit, L> = {
  wands: { he: 'מטות', en: 'Wands' },
  cups: { he: 'גביעים', en: 'Cups' },
  swords: { he: 'חרבות', en: 'Swords' },
  pentacles: { he: 'מטבעות', en: 'Pentacles' },
};

export const SUIT_ELEMENT: Record<Suit, Element> = {
  wands: 'fire',
  cups: 'water',
  swords: 'air',
  pentacles: 'earth',
};

export const ELEMENT_NAME: Record<Element, L> = {
  fire: { he: 'אש', en: 'Fire' },
  water: { he: 'מים', en: 'Water' },
  air: { he: 'אוויר', en: 'Air' },
  earth: { he: 'אדמה', en: 'Earth' },
};

const RANK_SLUG = ['', 'ace', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'page', 'knight', 'queen', 'king'];
const RANK_EN = ['', 'Ace', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Page', 'Knight', 'Queen', 'King'];
// Hebrew numbers agree with the gender of the suit noun: swords are feminine, the rest masculine.
const NUM_HE_M = ['', '', 'שני', 'שלושה', 'ארבעה', 'חמישה', 'שישה', 'שבעה', 'שמונה', 'תשעה', 'עשרה'];
const NUM_HE_F = ['', '', 'שתי', 'שלוש', 'ארבע', 'חמש', 'שש', 'שבע', 'שמונה', 'תשע', 'עשר'];
const COURT_HE: Record<number, string> = { 11: 'נסיך', 12: 'אביר', 13: 'מלכת', 14: 'מלך' };

function minorNameHe(suit: Suit, n: number): string {
  const s = SUIT_NAME[suit].he;
  if (n === 1) return `אס ה${s}`;
  if (n >= 11) return `${COURT_HE[n]} ה${s}`;
  const num = suit === 'swords' ? NUM_HE_F[n] : NUM_HE_M[n];
  return `${num} ${s}`;
}

const SIGN_HE: Record<string, string> = {
  Aries: 'טלה', Taurus: 'שור', Gemini: 'תאומים', Cancer: 'סרטן', Leo: 'אריה', Virgo: 'בתולה',
  Libra: 'מאזניים', Scorpio: 'עקרב', Sagittarius: 'קשת', Capricorn: 'גדי', Aquarius: 'דלי', Pisces: 'דגים',
};
const PLANET_HE: Record<string, string> = {
  Sun: 'שמש', Moon: 'ירח', Mercury: 'מרקורי', Venus: 'ונוס', Mars: 'מאדים', Jupiter: 'צדק', Saturn: 'שבתאי',
};

/** Golden Dawn decans for the cards two to ten: [planet, sign]. */
const DECANS: Record<Suit, [string, string][]> = {
  wands: [['Mars', 'Aries'], ['Sun', 'Aries'], ['Venus', 'Aries'], ['Saturn', 'Leo'], ['Jupiter', 'Leo'], ['Mars', 'Leo'], ['Mercury', 'Sagittarius'], ['Moon', 'Sagittarius'], ['Saturn', 'Sagittarius']],
  cups: [['Venus', 'Cancer'], ['Mercury', 'Cancer'], ['Moon', 'Cancer'], ['Mars', 'Scorpio'], ['Sun', 'Scorpio'], ['Venus', 'Scorpio'], ['Saturn', 'Pisces'], ['Jupiter', 'Pisces'], ['Mars', 'Pisces']],
  swords: [['Moon', 'Libra'], ['Saturn', 'Libra'], ['Jupiter', 'Libra'], ['Venus', 'Aquarius'], ['Mercury', 'Aquarius'], ['Moon', 'Aquarius'], ['Jupiter', 'Gemini'], ['Mars', 'Gemini'], ['Sun', 'Gemini']],
  pentacles: [['Jupiter', 'Capricorn'], ['Mars', 'Capricorn'], ['Sun', 'Capricorn'], ['Mercury', 'Taurus'], ['Moon', 'Taurus'], ['Saturn', 'Taurus'], ['Sun', 'Virgo'], ['Venus', 'Virgo'], ['Mercury', 'Virgo']],
};

/** A common modern attribution of the court ranks to elements. */
const COURT_ELEMENT: Record<number, Element> = { 11: 'earth', 12: 'fire', 13: 'water', 14: 'air' };

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

function buildMajors(): CardBase[] {
  return MAJORS.map((m, i) => {
    const a = SEPHIROT[m.path[0]];
    const b = SEPHIROT[m.path[1]];
    const r = reduceNumber(i);
    const numerology: L =
      i === 0
        ? { he: 'אפס: הפוטנציאל שלפני כל מספר, הכול עוד פתוח.', en: 'Zero: the potential before any number, everything still open.' }
        : i <= 10
          ? NUMBER_MEANING[i]
          : {
              he: `${i} מצטמצם ל-${r}. ${NUMBER_MEANING[r].he}`,
              en: `${i} reduces to ${r}. ${NUMBER_MEANING[r].en}`,
            };
    return {
      id: `major-${pad(i)}`,
      slug: m.slug,
      arcana: 'major',
      number: i,
      name: { he: m.he, en: m.en },
      image: `${import.meta.env.BASE_URL}cards/major-${pad(i)}.webp`,
      element: m.element,
      astrology: { he: m.astroHe, en: m.astroEn },
      kabbalah: {
        he: `האות ${m.letterHe}: השביל בעץ החיים שמחבר בין ${a.he} ל${b.he}.`,
        en: `The letter ${m.letterEn}: the path on the Tree of Life joining ${a.en} and ${b.en}.`,
      },
      numerology,
      hebrewLetter: { char: m.letter, name: { he: m.letterHe, en: m.letterEn } },
    } satisfies CardBase;
  });
}

function buildMinors(): CardBase[] {
  const out: CardBase[] = [];
  for (const suit of SUITS) {
    const el = SUIT_ELEMENT[suit];
    const elName = ELEMENT_NAME[el];
    for (let n = 1; n <= 14; n++) {
      let astrology: L;
      let kabbalah: L;
      let numerology: L;
      if (n === 1) {
        astrology = { he: `שורש יסוד ה${elName.he}`, en: `The root of ${elName.en}` };
      } else if (n <= 10) {
        const [planet, sign] = DECANS[suit][n - 2];
        astrology = { he: `${PLANET_HE[planet]} ב${SIGN_HE[sign]}`, en: `${planet} in ${sign}` };
      } else {
        const ce = ELEMENT_NAME[COURT_ELEMENT[n]];
        astrology = { he: `${ce.he} של ${elName.he}`, en: `${ce.en} of ${elName.en}` };
      }
      if (n <= 10) {
        const s = SEPHIROT[n - 1];
        kabbalah = {
          he: `ספירת ${s.he} בעולם ה${elName.he}.`,
          en: `The sephirah ${s.en} in the world of ${elName.en}.`,
        };
        numerology = NUMBER_MEANING[n];
      } else {
        kabbalah = {
          he: 'קלפי החצר מייצגים אנשים ודרכי פעולה, ומשויכים לארבע אותיות השם ולארבעת העולמות.',
          en: 'Court cards stand for people and ways of acting, and are tied to the four letters of the Name and the four worlds.',
        };
        numerology = {
          11: { he: 'נסיך: לומד, שליח, סקרנות של התחלה.', en: 'Page: the student, the messenger, a beginner\'s curiosity.' },
          12: { he: 'אביר: תנועה, מרדף, אנרגיה שיוצאת לדרך.', en: 'Knight: movement, pursuit, energy setting out.' },
          13: { he: 'מלכה: שליטה פנימית, הכלה, בשלות רגשית.', en: 'Queen: inner mastery, holding, emotional maturity.' },
          14: { he: 'מלך: שליטה חיצונית, אחריות, סמכות.', en: 'King: outer mastery, responsibility, authority.' },
        }[n]!;
      }
      out.push({
        id: `${suit}-${pad(n)}`,
        slug: `${RANK_SLUG[n]}-of-${suit}`,
        arcana: 'minor',
        suit,
        number: n,
        name: { he: minorNameHe(suit, n), en: `${RANK_EN[n]} of ${SUIT_NAME[suit].en}` },
        image: `${import.meta.env.BASE_URL}cards/${suit}-${pad(n)}.webp`,
        element: el,
        astrology,
        kabbalah,
        numerology,
      });
    }
  }
  return out;
}

/** All 78 cards, in the traditional order. */
export const CARD_BASE: CardBase[] = [...buildMajors(), ...buildMinors()];
