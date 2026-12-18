import { CARDS } from '../data/cards';
import { SPREADS } from '../data/spreads';
import type { Lang } from '../data/types';
import type { Topic } from './db';
import { createReading } from './readings';
import { kvGet, kvSet } from './db';
import { dayKey } from './shuffle';
import { seeded } from './shuffle';

const QUESTIONS: { topic: Topic; he: string; en: string }[] = [
  { topic: 'career', he: 'האם להישאר בעבודה הנוכחית או לחפש משהו חדש?', en: 'Should I stay in my current job or look for something new?' },
  { topic: 'career', he: 'מה עוצר אותי מלבקש את הקידום?', en: 'What is stopping me from asking for the promotion?' },
  { topic: 'career', he: 'איך לגשת לשיחה עם המנהלת ביום ראשון?', en: 'How should I approach the talk with my manager on Sunday?' },
  { topic: 'love', he: 'מה אני צריכה לדעת על הקשר עם נועם?', en: 'What do I need to know about things with Noam?' },
  { topic: 'love', he: 'למה אני נסגר בכל פעם שמתקרבים אליי?', en: 'Why do I close up whenever someone gets close?' },
  { topic: 'love', he: 'האם אנחנו מוכנים לעבור לגור יחד?', en: 'Are we ready to move in together?' },
  { topic: 'self', he: 'על מה כדאי לי להתמקד בחודש הקרוב?', en: 'What should I focus on this coming month?' },
  { topic: 'self', he: 'מה אני לא רואה כרגע?', en: 'What am I not seeing right now?' },
  { topic: 'self', he: 'מה אני סוחבת שכבר לא שלי?', en: 'What am I carrying that is no longer mine?' },
  { topic: 'decision', he: 'לעבור לחיפה או להישאר בתל אביב?', en: 'Move to Haifa or stay in Tel Aviv?' },
  { topic: 'decision', he: 'להירשם ללימודים השנה או לחכות?', en: 'Enrol in the course this year, or wait?' },
  { topic: 'money', he: 'איך להתייחס להצעה לפתוח את העסק?', en: 'How should I think about the offer to open the business?' },
  { topic: 'family', he: 'איך לדבר עם אמא על מה שקרה בחג?', en: 'How do I talk to Mum about what happened over the holiday?' },
  { topic: 'family', he: 'מה הקשר עם אחי מבקש ממני עכשיו?', en: 'What does my relationship with my brother ask of me now?' },
  { topic: 'wellbeing', he: 'מה יעזור לי לחזור לשגרה אחרי התקופה הזאת?', en: 'What would help me get back into a routine after this stretch?' },
  { topic: 'spirit', he: 'מה המסע הזה מלמד אותי?', en: 'What is this stretch of the road teaching me?' },
];

/** Cards that turn up again and again, so the sample maps show a recognisable pattern. */
const FAVOURITES = ['major-09', 'cups-02', 'swords-08', 'pentacles-08', 'major-17', 'wands-01', 'cups-05', 'major-16', 'swords-02', 'pentacles-03'];
const SPREAD_CYCLE = ['three-time', 'one', 'three-advice', 'cross-5', 'three-time', 'celtic', 'relationship', 'three-advice', 'horseshoe', 'one'];

/** Create a set of example readings spread over the last five months. Marked as samples and never synced. */
export async function loadSampleReadings(lang: Lang): Promise<number> {
  const rand = seeded('tarot-arcana-samples');
  const now = Date.now();
  const total = 28;
  for (let i = 0; i < total; i++) {
    const q = QUESTIONS[i % QUESTIONS.length];
    const spread = SPREADS.find((s) => s.id === SPREAD_CYCLE[i % SPREAD_CYCLE.length])!;
    const used = new Set<string>();
    const cards = spread.positions.map((_, position) => {
      let id: string;
      do {
        id = rand(100) < 38 ? FAVOURITES[rand(FAVOURITES.length)] : CARDS[rand(CARDS.length)].id;
      } while (used.has(id));
      used.add(id);
      return { cardId: id, reversed: rand(100) < 22, position };
    });
    const daysAgo = Math.round((i / total) * 150) + rand(4);
    await createReading({
      question: q[lang],
      topic: q.topic,
      spreadId: spread.id,
      cards,
      source: i % 3 === 0 ? 'digital' : 'physical',
      createdAt: now - daysAgo * 86_400_000 - rand(10) * 3_600_000,
      sample: true,
    });
  }
  // Daily cards for most of the last seven weeks.
  const log = await kvGet<Record<string, { cardId: string; reversed: boolean }>>('daily', {});
  const added: string[] = [];
  for (let d = 1; d <= 48; d++) {
    if (rand(100) < 24) continue;
    const day = new Date(now - d * 86_400_000);
    const key = dayKey(day);
    if (log[key]) continue;
    const id = rand(100) < 30 ? FAVOURITES[rand(FAVOURITES.length)] : CARDS[rand(CARDS.length)].id;
    log[key] = { cardId: id, reversed: rand(100) < 20 };
    added.push(key);
  }
  await kvSet('daily', log);
  await kvSet('daily.samples', added);
  return total;
}

/** Removes the sample daily cards added by loadSampleReadings. */
export async function removeSampleDaily(): Promise<void> {
  const added = await kvGet<string[]>('daily.samples', []);
  if (!added.length) return;
  const log = await kvGet<Record<string, unknown>>('daily', {});
  for (const key of added) delete log[key];
  await kvSet('daily', log);
  await kvSet('daily.samples', []);
}
