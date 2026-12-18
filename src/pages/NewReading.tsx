import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowsClockwise, Camera, Image as ImageIcon, Sparkle, Trash } from '@phosphor-icons/react';
import { CardPicker } from '../components/CardPicker';
import { SpreadBoard } from '../components/SpreadBoard';
import { SpreadChooser } from '../components/SpreadChooser';
import { useToast } from '../components/Toast';
import { getCard } from '../data/cards';
import { getSpread } from '../data/spreads';
import { AiError, aiErrorText, identifyCards } from '../lib/ai';
import { uid, type ReadingCard, type Topic } from '../lib/db';
import { downscaleImage, isNative, takeNativePhoto } from '../lib/platform';
import { TOPICS, createReading } from '../lib/readings';
import { useSettings } from '../lib/settings';

function nowLocal(): string {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

export function NewReading() {
  const { t, tl, lang } = useSettings();
  const toast = useToast();
  const navigate = useNavigate();
  const readingId = useMemo(() => uid(), []);
  const [question, setQuestion] = useState('');
  const [topic, setTopic] = useState<Topic | null>(null);
  const [params] = useSearchParams();
  const [spreadId, setSpreadId] = useState(params.get('spread') ?? 'three-time');
  const [cards, setCards] = useState<ReadingCard[]>([]);
  const [photo, setPhoto] = useState<Blob | null>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [when, setWhen] = useState(nowLocal);
  const [notes, setNotes] = useState('');
  const [pickFor, setPickFor] = useState<number | null>(null);
  const [identifying, setIdentifying] = useState(false);
  const [aiMessage, setAiMessage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const cameraInput = useRef<HTMLInputElement>(null);
  const libraryInput = useRef<HTMLInputElement>(null);

  const spread = getSpread(spreadId);
  const byPos = new Map(cards.map((c) => [c.position, c]));

  useEffect(() => {
    if (!photo) {
      setPhotoUrl(null);
      return;
    }
    const url = URL.createObjectURL(photo);
    setPhotoUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  function changeSpread(id: string) {
    setSpreadId(id);
    const count = getSpread(id).positions.length;
    setCards((prev) => prev.filter((c) => c.position < count));
  }

  async function acceptPhoto(file: Blob | null | undefined) {
    if (!file) return;
    try {
      setPhoto(await downscaleImage(file));
      setAiMessage(null);
    } catch {
      toast(t('לא הצלחנו לקרוא את התמונה', 'That photo could not be read'));
    }
  }

  async function capture(source: 'camera' | 'library') {
    if (isNative) await acceptPhoto(await takeNativePhoto(source));
    else (source === 'camera' ? cameraInput : libraryInput).current?.click();
  }

  function place(position: number, cardId: string) {
    setCards((prev) => [...prev.filter((c) => c.position !== position && c.cardId !== cardId), { cardId, reversed: false, position }]);
    // Move straight to the next empty position, so a whole spread is entered in one pass.
    const filled = new Set([...cards.map((c) => c.position), position]);
    const nextEmpty = spread.positions.findIndex((_, i) => !filled.has(i));
    setPickFor(nextEmpty >= 0 ? nextEmpty : null);
  }

  async function identify() {
    if (!photo) return;
    setIdentifying(true);
    setAiMessage(null);
    try {
      const res = await identifyCards(readingId, photo, spread, lang);
      if (res.cards.length) {
        setCards(res.cards.map(({ cardId, reversed, position }) => ({ cardId, reversed, position })));
        const unsure = res.cards.filter((c) => c.confidence !== 'high').length;
        setAiMessage(
          [
            t(`זוהו ${res.cards.length} קלפים. כדאי לעבור עליהם ולתקן אם צריך.`, `${res.cards.length} cards identified. Check them and correct any that are off.`),
            unsure ? t(`${unsure} מהם בזיהוי לא ודאי.`, `${unsure} of them are uncertain.`) : '',
            res.note,
          ]
            .filter(Boolean)
            .join(' '),
        );
      } else {
        setAiMessage(res.note || t('לא זוהו קלפים בתמונה. אפשר לצלם שוב באור טוב יותר, או לבחור ידנית.', 'No cards were found in the photo. Try again in better light, or choose by hand.'));
      }
    } catch (e) {
      setAiMessage(aiErrorText(e instanceof AiError ? e.code : 'failed', t));
    } finally {
      setIdentifying(false);
    }
  }

  async function save() {
    setSaving(true);
    const reading = await createReading({
      id: readingId,
      question,
      topic,
      spreadId,
      cards,
      notes,
      photo,
      source: 'physical',
      createdAt: new Date(when).getTime() || Date.now(),
    });
    navigate(`/reading/${reading.id}`, { replace: true });
  }

  return (
    <>
      <header className="page-head">
        <h1>{t('קריאה חדשה', 'New reading')}</h1>
        <p>{t('מתעדים פריסה שנעשתה עם חפיסה אמיתית: השאלה, צילום, והקלפים שיצאו.', 'Record a spread laid with a real deck: the question, a photo, and the cards that came up.')}</p>
      </header>

      <div className="form stack">
        <section className="form-sec">
          <h2>{t('השאלה', 'The question')}</h2>
          <div className="field">
            <label htmlFor="q">{t('מה נשאל?', 'What was asked?')}</label>
            <textarea id="q" className="textarea" value={question} onChange={(e) => setQuestion(e.target.value)} maxLength={600} placeholder={t('למשל: מה אני צריכה לדעת לפני השיחה ביום חמישי?', 'For example: what do I need to know before the talk on Thursday?')} />
          </div>
          <div className="field">
            <span className="label">{t('נושא', 'Topic')}</span>
            <div className="chips">
              {TOPICS.map((tp) => (
                <button key={tp.id} type="button" className="chip" aria-pressed={topic === tp.id} onClick={() => setTopic(topic === tp.id ? null : tp.id)}>
                  {tl(tp.name)}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="form-sec">
          <h2>{t('הפריסה', 'The spread')}</h2>
          <SpreadChooser value={spreadId} onChange={changeSpread} allowFree />
        </section>

        <section className="form-sec">
          <h2>{t('צילום', 'Photo')}</h2>
          <input ref={cameraInput} type="file" accept="image/*" capture="environment" hidden onChange={(e) => { acceptPhoto(e.target.files?.[0]); e.target.value = ''; }} />
          <input ref={libraryInput} type="file" accept="image/*" hidden onChange={(e) => { acceptPhoto(e.target.files?.[0]); e.target.value = ''; }} />
          {photoUrl ? (
            <div className="photo-preview">
              <img src={photoUrl} alt={t('צילום הפריסה', 'Photo of the spread')} />
              <div className="row">
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => capture('camera')}>
                  <ArrowsClockwise size={16} /> {t('לצלם מחדש', 'Retake')}
                </button>
                <button type="button" className="btn btn-quiet btn-sm" onClick={() => setPhoto(null)}>
                  <Trash size={16} /> {t('להסיר', 'Remove')}
                </button>
              </div>
            </div>
          ) : (
            <div className="row">
              <button type="button" className="btn btn-ghost" onClick={() => capture('camera')}>
                <Camera size={18} /> {t('לצלם את הפריסה', 'Photograph the spread')}
              </button>
              <button type="button" className="btn btn-quiet" onClick={() => capture('library')}>
                <ImageIcon size={18} /> {t('לבחור תמונה', 'Choose a photo')}
              </button>
            </div>
          )}
          <p className="faint small">{t('הצילום נשמר עם הקריאה. הוא לא חובה.', 'The photo is kept with the reading. It is optional.')}</p>
        </section>

        <section className="form-sec">
          <div className="section-head">
            <h2>{t('הקלפים', 'The cards')}</h2>
            <span className="faint small">{t(`${cards.length} מתוך ${spread.positions.length}`, `${cards.length} of ${spread.positions.length}`)}</span>
          </div>
          {photo && (
            <div className="identify">
              <button type="button" className="btn btn-ghost" onClick={identify} disabled={identifying}>
                {identifying ? <span className="spinner" /> : <Sparkle size={18} />}
                {identifying ? t('מזהה את הקלפים', 'Identifying the cards') : t('לזהות קלפים מהצילום', 'Identify cards from the photo')}
              </button>
            </div>
          )}
          {aiMessage && <p className="callout" role="status">{aiMessage}</p>}
          <SpreadBoard spread={spread} cards={cards} active={pickFor} onSlot={setPickFor} />
          <ol className="slot-list">
            {spread.positions.map((p, i) => {
              const rc = byPos.get(i);
              return (
                <li key={i} className="slot-row">
                  <span className="lesson-num">{i + 1}</span>
                  <div className="grow">
                    <span className="faint small">{tl(p.label)}</span>
                    <button type="button" className="slot-name" onClick={() => setPickFor(i)}>
                      {rc ? tl(getCard(rc.cardId).name) : t('לבחור קלף', 'Choose a card')}
                    </button>
                  </div>
                  {rc && (
                    <>
                      <label className="row small muted slot-rev">
                        {t('הפוך', 'Reversed')}
                        <input type="checkbox" className="switch" checked={rc.reversed} onChange={(e) => setCards((prev) => prev.map((c) => (c.position === i ? { ...c, reversed: e.target.checked } : c)))} />
                      </label>
                      <button type="button" className="icon-btn" onClick={() => setCards((prev) => prev.filter((c) => c.position !== i))} aria-label={t(`להסיר את ${tl(getCard(rc.cardId).name)}`, `Remove ${tl(getCard(rc.cardId).name)}`)}>
                        <Trash size={18} />
                      </button>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </section>

        <section className="form-sec">
          <h2>{t('פרטים', 'Details')}</h2>
          <div className="field">
            <label htmlFor="when">{t('מתי נעשתה הקריאה', 'When the reading took place')}</label>
            <input id="when" className="input" type="datetime-local" value={when} max={nowLocal()} onChange={(e) => setWhen(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="notes">{t('הערות (לא חובה)', 'Notes (optional)')}</label>
            <textarea id="notes" className="textarea" value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={2000} placeholder={t('מה עלה בזמן הקריאה, מה הרגשת, מה הפתיע.', 'What came up during the reading, what you felt, what surprised you.')} />
          </div>
        </section>
      </div>

      <div className="save-bar">
        <span className="muted small">
          {cards.length === 0 ? t('צריך לבחור לפחות קלף אחד', 'Choose at least one card') : t(`${cards.length} קלפים בקריאה`, `${cards.length} cards in this reading`)}
        </span>
        <button type="button" className="btn btn-primary" onClick={save} disabled={cards.length === 0 || saving}>
          {t('לשמור את הקריאה', 'Save the reading')}
        </button>
      </div>

      <CardPicker
        open={pickFor !== null}
        onClose={() => setPickFor(null)}
        onPick={(cardId) => pickFor !== null && place(pickFor, cardId)}
        taken={cards.filter((c) => c.position !== pickFor).map((c) => c.cardId)}
        title={pickFor !== null ? `${pickFor + 1}. ${tl(spread.positions[pickFor].label)}` : undefined}
      />
    </>
  );
}
