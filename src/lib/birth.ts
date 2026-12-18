import type { L } from '../data/types';

function digitSum(n: number): number {
  return String(n)
    .split('')
    .reduce((s, d) => s + Number(d), 0);
}

/**
 * Tarot numerology (the method popularised by Mary K. Greer): add day, month and year,
 * reduce by adding digits until the number is 22 or less, then keep reducing while it has two digits.
 * Each number on the way is a major arcana card; 22 stands for the Fool (0).
 */
export function cardSequence(total: number): number[] {
  let n = total;
  while (n > 22) n = digitSum(n);
  const seq = [n];
  while (n >= 10) {
    n = digitSum(n);
    seq.push(n);
  }
  return seq.map((x) => (x === 22 ? 0 : x));
}

export interface BirthReading {
  /** Major arcana numbers, highest first: personality ... soul. */
  cards: number[];
  /** The card of the given year. */
  year: number;
  yearNumber: number;
}

export function birthReading(date: Date, year = new Date().getFullYear()): BirthReading {
  const d = date.getDate();
  const m = date.getMonth() + 1;
  return {
    cards: cardSequence(d + m + date.getFullYear()),
    year: cardSequence(d + m + year)[0],
    yearNumber: year,
  };
}

/** What each major arcana card says as a birth card. */
export const BIRTH_THEME: Record<number, L> = {
  0: { he: 'נשמה של התחלות: אמון בדרך, סקרנות, ואומץ לצעוד לפני שהכול ברור.', en: 'A soul of beginnings: trust in the road, curiosity, and the nerve to step out before everything is clear.' },
  1: { he: 'הכוח להפוך רעיון למעשה: מיקוד, מיומנות, והיכולת לחבר בין עולמות.', en: 'The power to turn an idea into a deed: focus, skill, and a gift for joining worlds.' },
  2: { he: 'ידיעה פנימית: אינטואיציה חדה, שקט, ומשיכה למה שמתחת לפני השטח.', en: 'Inner knowing: sharp intuition, quiet, and a pull toward what lies beneath the surface.' },
  3: { he: 'יצירה ושפע: חושניות, טיפוח, והצורך לראות דברים צומחים.', en: 'Creation and abundance: sensuality, nurture, and the need to see things grow.' },
  4: { he: 'בונה המבנים: סדר, אחריות, ורצון לייצב את העולם מסביב.', en: 'The builder: order, responsibility, and the wish to steady the world around.' },
  5: { he: 'המורה ושומר הדרך: חיפוש משמעות, ערכים, ולמידה שעוברת הלאה.', en: 'Teacher and keeper of the way: a search for meaning, values, and learning that is passed on.' },
  6: { he: 'בחירה מהלב: קשרים עמוקים, נאמנות לערכים, וחיפוש אחר שלמות.', en: 'Choosing from the heart: deep bonds, loyalty to values, and a search for wholeness.' },
  7: { he: 'תנועה קדימה: רצון, כיוון, והיכולת לרתום כוחות מנוגדים.', en: 'Forward motion: will, direction, and the ability to harness opposing forces.' },
  8: { he: 'עוצמה רכה: אומץ, חמלה, ואילוף עדין של מה שפראי בפנים.', en: 'Gentle strength: courage, compassion, and a soft taming of what is wild within.' },
  9: { he: 'המחפש: עומק, שקט פורה, ואור פנימי שמאיר גם לאחרים.', en: 'The seeker: depth, fruitful solitude, and an inner light that guides others too.' },
  10: { he: 'חיים של מחזורים: הסתגלות, הזדמנויות, ותחושה של דרך גדולה.', en: 'A life of cycles: adaptability, opportunity, and a sense of a larger path.' },
  11: { he: 'חוש צדק חד: יושר, איזון, ואחריות על תוצאות.', en: 'A keen sense of fairness: honesty, balance, and owning the outcome.' },
  12: { he: 'מבט מזווית אחרת: הרפיה, סבלנות, ותובנות שנולדות מהשהייה.', en: 'Seeing from another angle: surrender, patience, and insight born of pause.' },
  13: { he: 'אמן השינוי: סיומים שמפנים מקום, התחדשות, ועומק רגשי.', en: 'Master of change: endings that clear the ground, renewal, and emotional depth.' },
  14: { he: 'המאזן: מינון נכון, סבלנות, והיכולת לשלב בין ניגודים.', en: 'The balancer: right measure, patience, and the ability to blend opposites.' },
  15: { he: 'מכיר בצללים: תשוקה, עוצמה, והשתחררות מכבלים שנבחרו מרצון.', en: 'Knower of shadows: passion, power, and freedom from chains once chosen.' },
  16: { he: 'פורץ הדרך: אמת חדה, שינויים פתאומיים, ובנייה מחדש על יסודות אמיתיים.', en: 'The breaker of ground: sharp truth, sudden change, and rebuilding on real foundations.' },
  17: { he: 'נושא התקווה: השראה, נדיבות, ואמונה בטוב שעוד יבוא.', en: 'Bearer of hope: inspiration, generosity, and faith in the good still to come.' },
  18: { he: 'החולם: דמיון עשיר, רגישות, וחיבור עמוק לתת המודע.', en: 'The dreamer: rich imagination, sensitivity, and a deep link to the unconscious.' },
  19: { he: 'אור חם: שמחה, ביטוי עצמי, ובהירות שמדבקת את מי שמסביב.', en: 'Warm light: joy, self-expression, and a clarity that spreads to those around.' },
  20: { he: 'הקריאה להתעורר: ייעוד, התחדשות, והיכולת לסלוח ולהמשיך.', en: 'The call to wake: vocation, renewal, and the power to forgive and go on.' },
  21: { he: 'משלים המעגלים: שלמות, תנועה בעולם, וחיבור בין חלקים.', en: 'Completer of circles: wholeness, movement in the world, and joining the parts.' },
};

/** The role of each card in a birth sequence, by its place and the sequence length. */
export function roleOf(index: number, length: number): L {
  if (length === 1) return { he: 'קלף האישיות והנשמה', en: 'Personality and soul card' };
  if (index === 0) return { he: 'קלף האישיות', en: 'Personality card' };
  if (index === length - 1) return { he: 'קלף הנשמה', en: 'Soul card' };
  return { he: 'הכוח הנסתר', en: 'Hidden factor' };
}
