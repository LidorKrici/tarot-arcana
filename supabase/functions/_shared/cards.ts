// The 78 card ids and names, kept on the server so a client cannot invent cards.

const MAJOR: [string, string][] = [
  ['The Fool', 'השוטה'], ['The Magician', 'הקוסם'], ['The High Priestess', 'הכוהנת הגדולה'], ['The Empress', 'הקיסרית'],
  ['The Emperor', 'הקיסר'], ['The Hierophant', 'הכוהן הגדול'], ['The Lovers', 'האוהבים'], ['The Chariot', 'המרכבה'],
  ['Strength', 'הכוח'], ['The Hermit', 'הנזיר'], ['Wheel of Fortune', 'גלגל המזל'], ['Justice', 'הצדק'],
  ['The Hanged Man', 'התלוי'], ['Death', 'המוות'], ['Temperance', 'המתינות'], ['The Devil', 'השטן'],
  ['The Tower', 'המגדל'], ['The Star', 'הכוכב'], ['The Moon', 'הירח'], ['The Sun', 'השמש'],
  ['Judgement', 'יום הדין'], ['The World', 'העולם'],
];

const SUITS: [string, string, string][] = [
  ['wands', 'Wands', 'מטות'], ['cups', 'Cups', 'גביעים'], ['swords', 'Swords', 'חרבות'], ['pentacles', 'Pentacles', 'מטבעות'],
];

const RANK_EN = ['', 'Ace', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Page', 'Knight', 'Queen', 'King'];
const NUM_HE_M = ['', '', 'שני', 'שלושה', 'ארבעה', 'חמישה', 'שישה', 'שבעה', 'שמונה', 'תשעה', 'עשרה'];
const NUM_HE_F = ['', '', 'שתי', 'שלוש', 'ארבע', 'חמש', 'שש', 'שבע', 'שמונה', 'תשע', 'עשר'];
const COURT_HE: Record<number, string> = { 11: 'נסיך', 12: 'אביר', 13: 'מלכת', 14: 'מלך' };

const pad = (n: number) => String(n).padStart(2, '0');

export interface ServerCard {
  id: string;
  en: string;
  he: string;
}

function build(): ServerCard[] {
  const out: ServerCard[] = MAJOR.map(([en, he], i) => ({ id: `major-${pad(i)}`, en, he }));
  for (const [key, en, he] of SUITS) {
    for (let n = 1; n <= 14; n++) {
      const heName = n === 1 ? `אס ה${he}` : n >= 11 ? `${COURT_HE[n]} ה${he}` : `${(key === 'swords' ? NUM_HE_F : NUM_HE_M)[n]} ${he}`;
      out.push({ id: `${key}-${pad(n)}`, en: `${RANK_EN[n]} of ${en}`, he: heName });
    }
  }
  return out;
}

export const SERVER_CARDS: ServerCard[] = build();
export const CARD_IDS = SERVER_CARDS.map((c) => c.id) as [string, ...string[]];
export const CARD_BY_ID = new Map(SERVER_CARDS.map((c) => [c.id, c]));
