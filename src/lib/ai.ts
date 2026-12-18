import { getCard } from '../data/cards';
import { getSpread } from '../data/spreads';
import type { Lang, Spread } from '../data/types';
import { supabase } from './backend';
import type { ChatMessage, Reading, ReadingCard } from './db';
import { blobToBase64 } from './platform';
import { topicName } from './readings';

/** Why an AI request could not be served. The UI turns each into a plain sentence. */
export type AiErrorCode = 'unavailable' | 'signin' | 'quota' | 'daily' | 'refused' | 'busy' | 'offline' | 'failed';

export class AiError extends Error {
  constructor(public code: AiErrorCode) {
    super(code);
  }
}

export interface AiQuota {
  premium: boolean;
  freeUsed: number;
  freeLimit: number;
}

async function call<T>(body: Record<string, unknown>): Promise<T> {
  if (!supabase) throw new AiError('unavailable');
  const { data: session } = await supabase.auth.getSession();
  if (!session.session) throw new AiError('signin');
  if (!navigator.onLine) throw new AiError('offline');
  const { data, error } = await supabase.functions.invoke('ai', { body });
  if (error) {
    let code: AiErrorCode = 'failed';
    const res = (error as { context?: Response }).context;
    if (res && typeof res.json === 'function') {
      try {
        const payload = await res.json();
        if (['signin', 'quota', 'daily', 'refused', 'busy'].includes(payload?.error)) code = payload.error;
      } catch {
        // keep 'failed'
      }
    }
    throw new AiError(code);
  }
  return data as T;
}

function readingPayload(reading: Reading, lang: Lang) {
  const spread = getSpread(reading.spreadId, reading.cards.length);
  const topic = topicName(reading.topic);
  return {
    question: reading.question,
    topic: topic ? topic[lang] : null,
    spreadName: spread.name[lang],
    notes: reading.notes || undefined,
    cards: [...reading.cards]
      .sort((a, b) => a.position - b.position)
      .map((c) => ({
        cardId: getCard(c.cardId).id,
        reversed: c.reversed,
        positionLabel: spread.positions[c.position]?.label[lang] ?? `#${c.position + 1}`,
        positionMeaning: spread.positions[c.position]?.meaning[lang] ?? '',
      })),
  };
}

export interface IdentifiedCard extends ReadingCard {
  confidence: 'high' | 'medium' | 'low';
}

export async function identifyCards(
  readingId: string,
  photo: Blob,
  spread: Spread,
  lang: Lang,
): Promise<{ cards: IdentifiedCard[]; note: string; quota: AiQuota }> {
  const res = await call<{ cards: { cardId: string; reversed: boolean; position: number; confidence: IdentifiedCard['confidence'] }[]; note: string; quota: AiQuota }>({
    action: 'identify',
    readingId,
    lang,
    image: await blobToBase64(photo),
    mediaType: 'image/jpeg',
    positions: spread.positions.map((p, index) => ({ index, x: p.x, y: p.y, label: p.label.en })),
  });
  // Keep one card per position and one position per card, and fill unplaced cards into free slots.
  const used = new Set<number>();
  const seen = new Set<string>();
  const placed: IdentifiedCard[] = [];
  const loose: typeof res.cards = [];
  for (const c of res.cards) {
    if (seen.has(c.cardId)) continue;
    seen.add(c.cardId);
    if (c.position >= 0 && c.position < spread.positions.length && !used.has(c.position)) {
      used.add(c.position);
      placed.push(c);
    } else loose.push(c);
  }
  for (const c of loose) {
    const free = spread.positions.findIndex((_, i) => !used.has(i));
    if (free < 0) break;
    used.add(free);
    placed.push({ ...c, position: free, confidence: 'low' });
  }
  return { cards: placed, note: res.note, quota: res.quota };
}

export async function interpretReading(reading: Reading, lang: Lang): Promise<{ text: string; quota: AiQuota }> {
  return call({ action: 'interpret', readingId: reading.id, lang, reading: readingPayload(reading, lang) });
}

export async function chatAboutReading(reading: Reading, history: ChatMessage[], message: string, lang: Lang): Promise<{ text: string; quota: AiQuota }> {
  return call({
    action: 'chat',
    readingId: reading.id,
    lang,
    reading: readingPayload(reading, lang),
    interpretation: reading.interpretation ?? '',
    history: history.map((m) => ({ role: m.role, text: m.text })),
    message,
  });
}

export function aiErrorText(code: AiErrorCode, t: (he: string, en: string) => string): string {
  switch (code) {
    case 'unavailable':
      return t('הפירוש האישי פועל רק כשהאפליקציה מחוברת לענן. בגרסה המקומית הזאת הוא עדיין לא מחובר.', 'Personal interpretation needs the cloud connection, which this local build does not have yet.');
    case 'signin':
      return t('צריך להתחבר לחשבון כדי לקבל פירוש אישי.', 'Sign in to get a personal interpretation.');
    case 'quota':
      return t('הקריאות החינמיות עם פירוש אישי נוצלו. מנוי פותח פירושים ללא הגבלה.', 'The free interpreted readings are used up. A subscription unlocks unlimited ones.');
    case 'daily':
      return t('הגעת למכסה היומית. אפשר להמשיך מחר.', 'You have reached the daily limit. It resets tomorrow.');
    case 'refused':
      return t('לא ניתן היה לכתוב פירוש לשאלה הזאת. אפשר לנסח אותה אחרת ולנסות שוב.', 'An interpretation could not be written for this question. Try rewording it.');
    case 'busy':
      return t('השירות עמוס כרגע. כדאי לנסות שוב בעוד דקה.', 'The service is busy. Try again in a minute.');
    case 'offline':
      return t('אין חיבור לאינטרנט.', 'You are offline.');
    default:
      return t('משהו השתבש. כדאי לנסות שוב.', 'Something went wrong. Please try again.');
  }
}
