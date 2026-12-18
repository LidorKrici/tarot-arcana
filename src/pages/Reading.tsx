import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { PaperPlaneRight, ShareNetwork, Sparkle, Trash } from '@phosphor-icons/react';
import { toCanvas } from 'html-to-image';
import { Mark } from '../components/AppShell';
import { CardFace } from '../components/CardFace';
import { RichText, formatDate } from '../components/bits';
import { Sheet } from '../components/Sheet';
import { SpreadBoard } from '../components/SpreadBoard';
import { useToast } from '../components/Toast';
import { BRAND } from '../config/brand';
import { getCard } from '../data/cards';
import { getSpread } from '../data/spreads';
import { AiError, aiErrorText, chatAboutReading, interpretReading } from '../lib/ai';
import type { ChatMessage, Reading, Topic } from '../lib/db';
import { shareImage } from '../lib/platform';
import { TOPICS, deleteReading, topicName, updateReading, usePhotoUrl, useReading } from '../lib/readings';
import { useSettings } from '../lib/settings';

/** The picture that gets shared: the spread, the question and the cards, at a fixed size. */
function Poster({ reading, onReady }: { reading: Reading; onReady: (node: HTMLDivElement) => void }) {
  const { tl, lang, t } = useSettings();
  const ref = useRef<HTMLDivElement>(null);
  const spread = getSpread(reading.spreadId, reading.cards.length);
  const sorted = [...reading.cards].sort((a, b) => a.position - b.position);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let cancelled = false;
    const images = [...node.querySelectorAll('img')];
    Promise.all([document.fonts.ready, ...images.map((img) => (img.complete ? Promise.resolve() : new Promise((r) => { img.onload = r; img.onerror = r; })))]).then(() => {
      if (!cancelled) requestAnimationFrame(() => onReady(node));
    });
    return () => {
      cancelled = true;
    };
  }, [onReady]);

  return (
    <div className="poster-wrap" aria-hidden="true">
      <div className="poster" ref={ref}>
        <div className="poster-top">
          <span className="wordmark">
            <Mark />
            {tl(BRAND.name)}
          </span>
          <span>{formatDate(reading.createdAt, lang, 'short')}</span>
        </div>
        <h2 className="poster-q">{reading.question || tl(spread.name)}</h2>
        <SpreadBoard spread={spread} cards={reading.cards} minWidth={0} />
        <ol className="poster-list">
          {sorted.map((c) => (
            <li key={c.position}>
              <span className="poster-num">{c.position + 1}</span>
              <span>
                <span className="poster-pos">{tl(spread.positions[c.position]?.label ?? { he: '', en: '' })}</span>
                <strong>
                  {tl(getCard(c.cardId).name)}
                  {c.reversed ? ` (${t('הפוך', 'reversed')})` : ''}
                </strong>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function ReadingPage() {
  const { id } = useParams();
  const { t, tl, lang, theme } = useSettings();
  const toast = useToast();
  const navigate = useNavigate();
  const reading = useReading(id);
  const photoUrl = usePhotoUrl(id, reading?.hasPhoto);
  const [notes, setNotes] = useState<string | null>(null);
  const [interpreting, setInterpreting] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiCode, setAiCode] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  if (reading === undefined) return null;
  if (reading === null) return <Navigate to="/journal" replace />;

  const spread = getSpread(reading.spreadId, reading.cards.length);
  const sorted = [...reading.cards].sort((a, b) => a.position - b.position);
  const topic = topicName(reading.topic);
  const chat = reading.chat ?? [];

  async function interpret() {
    if (!reading) return;
    setInterpreting(true);
    setAiError(null);
    try {
      const res = await interpretReading(reading, lang);
      await updateReading(reading.id, { interpretation: res.text });
    } catch (e) {
      setAiCode(e instanceof AiError ? e.code : 'failed');
      setAiError(aiErrorText(e instanceof AiError ? e.code : 'failed', t));
    } finally {
      setInterpreting(false);
    }
  }

  async function send() {
    const text = message.trim();
    if (!text || !reading) return;
    setSending(true);
    setAiError(null);
    const withUser: ChatMessage[] = [...chat, { role: 'user', text, at: Date.now() }];
    try {
      setMessage('');
      await updateReading(reading.id, { chat: withUser });
      const res = await chatAboutReading(reading, chat, text, lang);
      await updateReading(reading.id, { chat: [...withUser, { role: 'assistant', text: res.text, at: Date.now() }] });
    } catch (e) {
      // Put the question back so it is not lost.
      await updateReading(reading.id, { chat });
      setMessage(text);
      setAiCode(e instanceof AiError ? e.code : 'failed');
      setAiError(aiErrorText(e instanceof AiError ? e.code : 'failed', t));
    } finally {
      setSending(false);
    }
  }

  async function capture(node: HTMLDivElement) {
    try {
      const background = getComputedStyle(document.body).backgroundColor;
      // JPEG keeps the picture small enough to send in a chat app.
      const canvas = await toCanvas(node, { pixelRatio: 2, backgroundColor: background, cacheBust: false });
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.9));
      if (!blob) throw new Error('empty');
      const result = await shareImage(blob, `tarot-arcana-${new Date(reading!.createdAt).toISOString().slice(0, 10)}.jpg`, reading!.question);
      if (result === 'downloaded') toast(t('התמונה נשמרה בהורדות', 'The picture was saved to your downloads'));
    } catch (e) {
      console.error(e);
      toast(t('לא הצלחנו ליצור את התמונה', 'The picture could not be created'));
    } finally {
      setExporting(false);
    }
  }

  return (
    <article className="reading" data-theme-snapshot={theme}>
      <header className="page-head">
        <span className="kicker" data-enter>
          {formatDate(reading.createdAt, lang)}
          {reading.sample && `, ${t('קריאה לדוגמה', 'sample reading')}`}
        </span>
        <h1 className="reading-title" data-enter>{reading.question || tl(spread.name)}</h1>
        <div className="row">
          <span className="tag">{tl(spread.name)}</span>
          {topic && <span className="tag">{tl(topic)}</span>}
          <span className="tag">
            {reading.source === 'physical' ? t('חפיסה אמיתית', 'Physical deck') : reading.source === 'digital' ? t('שליפה דיגיטלית', 'Digital draw') : t('קלף יומי', 'Daily card')}
          </span>
        </div>
      </header>

      <SpreadBoard dealIn spread={spread} cards={reading.cards} active={active} onSlot={(p) => { setActive(p); document.getElementById(`pos-${p}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }} />

      <div className="row reading-actions">
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setExporting(true)} disabled={exporting}>
          {exporting ? <span className="spinner" /> : <ShareNetwork size={16} />} {t('לשתף כתמונה', 'Share as a picture')}
        </button>
        {photoUrl && (
          <button type="button" className="photo-thumb" onClick={() => setPhotoOpen(true)} aria-label={t('לפתוח את צילום הפריסה', 'Open the photo of the spread')}>
            <img src={photoUrl} alt="" />
            <span>{t('הצילום המקורי', 'Original photo')}</span>
          </button>
        )}
      </div>

      <section className="section" data-reveal>
        <h2>{t('הקלפים במקומם', 'The cards in their places')}</h2>
        <ol className="pos-list">
          {sorted.map((c) => {
            const card = getCard(c.cardId);
            const pos = spread.positions[c.position];
            return (
              <li key={c.position} id={`pos-${c.position}`} className="pos-item" data-active={active === c.position ? 'true' : 'false'}>
                <CardFace card={card} reversed={c.reversed} small onClick={() => navigate(`/cards/${card.slug}`)} />
                <div>
                  <span className="pos-label">
                    {c.position + 1}. {pos ? tl(pos.label) : ''}
                  </span>
                  <h4>
                    {tl(card.name)}
                    {c.reversed && <span className="tag daily-rev">{t('הפוך', 'Reversed')}</span>}
                  </h4>
                  {pos && <p className="faint small">{tl(pos.meaning)}</p>}
                  <p className="pos-text">{tl(c.reversed ? card.reversed : card.upright)}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="section">
        <h2>{t('פירוש אישי', 'Personal interpretation')}</h2>
        {reading.interpretation ? (
          <RichText text={reading.interpretation} />
        ) : (
          <div className="interpret-cta">
            <p className="muted">{t('פירוש שמחבר בין הקלפים, המיקומים והשאלה שלך, ואפשר להמשיך אותו בשיחה.', 'A reading that ties the cards, their positions and your question together, and that you can continue in conversation.')}</p>
            <button type="button" className="btn btn-primary" onClick={interpret} disabled={interpreting}>
              {interpreting ? <span className="spinner" /> : <Sparkle size={18} />}
              {interpreting ? t('כותב את הפירוש', 'Writing the interpretation') : t('לכתוב פירוש אישי', 'Write a personal interpretation')}
            </button>
          </div>
        )}
        {aiError && (
          <p className="callout" role="alert">
            {aiError}{' '}
            {aiCode === 'quota' && (
              <Link to="/subscribe" className="link">
                {t('פרטים על המנוי', 'About the subscription')}
              </Link>
            )}
            {aiCode === 'signin' && (
              <Link to="/account" className="link">
                {t('להתחבר', 'Sign in')}
              </Link>
            )}
          </p>
        )}

        {reading.interpretation && (
          <div className="chat">
            <h3>{t('שיחת המשך', 'Follow-up')}</h3>
            {chat.length > 0 && (
              <ol className="chat-log">
                {chat.map((m, i) => (
                  <li key={i} data-role={m.role}>
                    {m.text.split(/\n{2,}/).map((p, j) => (
                      <p key={j}>{p}</p>
                    ))}
                  </li>
                ))}
              </ol>
            )}
            <form
              className="chat-form"
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
            >
              <label htmlFor="chat-input" className="visually-hidden">
                {t('שאלת המשך על הקריאה', 'A follow-up question about the reading')}
              </label>
              <textarea
                id="chat-input"
                className="textarea"
                rows={2}
                value={message}
                maxLength={1500}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t('לשאול על קלף, על חיבור בין קלפים, או על מה לעשות עם זה', 'Ask about a card, a link between cards, or what to do with it')}
              />
              <button type="submit" className="btn btn-primary" disabled={sending || !message.trim()} aria-label={t('לשלוח', 'Send')}>
                {sending ? <span className="spinner" /> : <PaperPlaneRight size={18} className="flip-rtl" />}
              </button>
            </form>
          </div>
        )}
      </section>

      <section className="section">
        <h2>{t('ההערות שלי', 'My notes')}</h2>
        <div className="field">
          <label htmlFor="notes" className="visually-hidden">
            {t('הערות', 'Notes')}
          </label>
          <textarea
            id="notes"
            className="textarea"
            value={notes ?? reading.notes}
            maxLength={2000}
            onChange={(e) => setNotes(e.target.value)}
            onBlur={async () => {
              if (notes !== null && notes !== reading.notes) {
                await updateReading(reading.id, { notes });
                toast(t('ההערות נשמרו', 'Notes saved'));
              }
            }}
            placeholder={t('מה עלה בך מהקריאה, ומה קרה אחריה.', 'What the reading stirred, and what happened afterwards.')}
          />
        </div>
        <div className="field">
          <span className="label">{t('נושא', 'Topic')}</span>
          <div className="chips">
            {TOPICS.map((tp) => (
              <button key={tp.id} type="button" className="chip" aria-pressed={reading.topic === tp.id} onClick={() => updateReading(reading.id, { topic: (reading.topic === tp.id ? null : tp.id) as Topic | null })}>
                {tl(tp.name)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <hr className="rule" />
      <button type="button" className="btn btn-danger btn-sm" onClick={() => setConfirmDelete(true)}>
        <Trash size={16} /> {t('למחוק את הקריאה', 'Delete this reading')}
      </button>

      <Sheet
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        title={t('למחוק את הקריאה?', 'Delete this reading?')}
        footer={
          <>
            <button type="button" className="btn btn-quiet" onClick={() => setConfirmDelete(false)}>
              {t('להשאיר', 'Keep it')}
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={async () => {
                await deleteReading(reading.id);
                toast(t('הקריאה נמחקה', 'Reading deleted'));
                navigate('/journal', { replace: true });
              }}
            >
              {t('למחוק לצמיתות', 'Delete for good')}
            </button>
          </>
        }
      >
        <p className="muted">{t('הקריאה, הצילום, הפירוש והשיחה יימחקו מהמכשיר ומהחשבון. אי אפשר לשחזר.', 'The reading, its photo, the interpretation and the conversation will be removed from this device and your account. This cannot be undone.')}</p>
      </Sheet>

      <Sheet open={photoOpen} onClose={() => setPhotoOpen(false)} title={t('צילום הפריסה', 'Photo of the spread')}>
        {photoUrl && <img src={photoUrl} alt={t('צילום הפריסה', 'Photo of the spread')} className="photo-full" />}
      </Sheet>

      {exporting && <Poster reading={reading} onReady={capture} />}
    </article>
  );
}
