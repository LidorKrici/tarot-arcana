import { useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CardBackArt } from '../components/Ornaments';
import { SpreadBoard } from '../components/SpreadBoard';
import { SpreadChooser } from '../components/SpreadChooser';
import { CARDS } from '../data/cards';
import { getSpread } from '../data/spreads';
import type { ReadingCard, Topic } from '../lib/db';
import { TOPICS, createReading } from '../lib/readings';
import { useSettings } from '../lib/settings';
import { randomInt, shuffle } from '../lib/shuffle';
import { gsap, reducedMotion, useGSAP } from '../motion/gsap';

type Phase = 'setup' | 'shuffling' | 'dealing';
const DECK = 11;

/** The deck is cut in two, riffled together, fanned and turned over in a wave, then squared up. */
function Shuffle({ onDone }: { onDone: () => void }) {
  const { t } = useSettings();
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) {
        const call = gsap.delayedCall(0.3, onDone);
        return () => call.kill();
      }
      const cards = gsap.utils.toArray<HTMLElement>('.shuffle-card');
      const mid = (cards.length - 1) / 2;
      gsap.set(cards, { z: (i) => i * 1.5, y: (i) => -i * 1.2, transformPerspective: 1200 });
      const tl = gsap.timeline({ onComplete: onDone, defaults: { ease: 'power3.inOut' } });
      tl.from(cards, { y: 260, opacity: 0, rotationX: -70, duration: 0.7, stagger: 0.03, ease: 'power3.out' })
        // The cut: two halves swing apart.
        .to(cards, { x: (i) => (i % 2 ? 108 : -108), rotationZ: (i) => (i % 2 ? 9 : -9), rotationY: (i) => (i % 2 ? -32 : 32), duration: 0.5 })
        // The riffle: they fall back into one another, one by one.
        .to(cards, { x: 0, rotationZ: 0, rotationY: 0, y: (i) => -i * 1.2, duration: 0.34, stagger: { each: 0.045, from: 'end' }, ease: 'power2.in' })
        .to(cards, { y: (i) => -i * 1.2 - 14, duration: 0.12, yoyo: true, repeat: 1, ease: 'power1.out' }, '>-0.1')
        // The fan.
        .to(cards, { rotationZ: (i) => (i - mid) * 11, x: (i) => (i - mid) * 30, y: (i) => Math.abs(i - mid) * 9, transformOrigin: '50% 135%', duration: 0.65, ease: 'power3.out' })
        // A wave runs through it: every card turns once in place.
        .to(cards, { rotationY: 360, duration: 0.8, stagger: 0.045, ease: 'power2.inOut' })
        // Squared up again.
        .to(cards, { rotationZ: 0, x: 0, y: (i) => -i * 1.2, duration: 0.5, stagger: { each: 0.02, from: 'center' } })
        .to(cards, { scale: 0.92, opacity: 0, y: 40, duration: 0.3, ease: 'power2.in' }, '+=0.1');
      // If the tab is in the background the timeline may crawl; never leave the reader waiting.
      const fallback = gsap.delayedCall(7, onDone);
      return () => fallback.kill();
    },
    { scope: stage },
  );

  return (
    <div className="shuffle-stage" role="status" ref={stage}>
      <div className="shuffle-deck" aria-hidden="true">
        {Array.from({ length: DECK }, (_, i) => (
          <span key={i} className="shuffle-card">
            <CardBackArt />
          </span>
        ))}
      </div>
      <p>{t('מערבבים את החפיסה', 'Shuffling the deck')}</p>
    </div>
  );
}

export function Draw() {
  const { t, tl, settings } = useSettings();
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>('setup');
  const [params] = useSearchParams();
  const [spreadId, setSpreadId] = useState(params.get('spread') ?? 'three-time');
  const [question, setQuestion] = useState('');
  const [topic, setTopic] = useState<Topic | null>(null);
  const [deck, setDeck] = useState<ReadingCard[]>([]);
  const [dealt, setDealt] = useState(0);
  const [faceDown, setFaceDown] = useState<Set<number>>(new Set());
  const [saving, setSaving] = useState(false);
  const table = useRef<HTMLDivElement>(null);
  const deckButton = useRef<HTMLButtonElement>(null);
  const spread = getSpread(spreadId);
  const total = spread.positions.length;

  // Each new card flies from the deck to its place on the cloth.
  useGSAP(
    () => {
      if (phase !== 'dealing' || dealt === 0 || reducedMotion()) return;
      const slot = table.current?.querySelector<HTMLElement>(`.board-slot[data-pos="${dealt - 1}"]`);
      const from = deckButton.current?.getBoundingClientRect();
      if (!slot || !from) return;
      const to = slot.getBoundingClientRect();
      let dx = from.left + from.width / 2 - (to.left + to.width / 2);
      let dy = from.top + from.height / 2 - (to.top + to.height / 2);
      // A card laid across is rotated a quarter turn, and so is its own frame of movement.
      if (slot.dataset.rotated === 'true') [dx, dy] = [dy, -dx];
      gsap.from(slot, {
        x: dx,
        y: dy,
        z: 260,
        rotationZ: gsap.utils.random(-40, 40),
        rotationX: 55,
        scale: from.width / to.width,
        duration: 0.95,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    },
    { dependencies: [dealt, phase] },
  );

  function start() {
    const order = shuffle(CARDS).slice(0, total);
    setDeck(order.map((c, position) => ({ cardId: c.id, reversed: settings.reversals ? randomInt(4) === 0 : false, position })));
    setDealt(0);
    setFaceDown(new Set(order.map((_, i) => i)));
    setPhase('shuffling');
  }

  function flip(position: number) {
    setFaceDown((prev) => {
      const next = new Set(prev);
      next.delete(position);
      return next;
    });
  }

  // Turning them all: one after another, not all at once.
  function flipAll() {
    const order = [...faceDown].sort((a, b) => a - b);
    order.forEach((p, i) => window.setTimeout(() => flip(p), i * 260));
  }

  async function save() {
    setSaving(true);
    const reading = await createReading({ question, topic, spreadId, cards: deck, source: 'digital' });
    navigate(`/reading/${reading.id}`, { replace: true });
  }

  if (phase === 'setup') {
    return (
      <>
        <header className="page-head">
          <h1 data-enter>{t('שליפה דיגיטלית', 'Digital draw')}</h1>
          <p data-enter>{t('החפיסה מעורבבת באקראי אמיתי. שואלים, בוחרים פריסה, ושולפים.', 'The deck is shuffled with true randomness. Ask, choose a spread, and draw.')}</p>
        </header>
        <div className="stack form">
          <section className="form-sec" data-enter>
            <div className="field">
              <label htmlFor="draw-q">{t('השאלה (לא חובה)', 'Your question (optional)')}</label>
              <textarea id="draw-q" className="textarea" value={question} onChange={(e) => setQuestion(e.target.value)} maxLength={600} placeholder={t('למשל: על מה כדאי לי להתמקד השבוע?', 'For example: what should I focus on this week?')} />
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
          <section className="form-sec" data-enter>
            <h2>{t('הפריסה', 'The spread')}</h2>
            <SpreadChooser value={spreadId} onChange={setSpreadId} />
          </section>
          <div data-enter>
            <button type="button" className="btn btn-primary" onClick={start}>
              {t('לערבב ולהתחיל', 'Shuffle and begin')}
            </button>
          </div>
        </div>
      </>
    );
  }

  if (phase === 'shuffling') return <Shuffle onDone={() => setPhase('dealing')} />;

  const allDealt = dealt >= total;
  const allOpen = allDealt && faceDown.size === 0;

  return (
    <div ref={table}>
      <header className="page-head">
        <span className="kicker">{tl(spread.name)}</span>
        <h1 className="reading-title">{question || t('השליפה שלך', 'Your draw')}</h1>
        <p>
          {!allDealt
            ? t('לוחצים על החפיסה כדי להניח את הקלף הבא.', 'Tap the deck to lay the next card.')
            : !allOpen
              ? t('לוחצים על כל קלף כדי להפוך אותו.', 'Tap each card to turn it over.')
              : t('כל הקלפים גלויים. אפשר לשמור ולקרוא את הפירוש.', 'All cards are open. Save to read what they mean.')}
        </p>
      </header>

      <SpreadBoard spread={spread} cards={deck.slice(0, dealt)} faceDown={faceDown} onSlot={(p) => (p < dealt ? flip(p) : setDealt((d) => Math.min(total, d + 1)))} />

      <div className="draw-actions">
        {!allDealt ? (
          <>
            <button type="button" className="draw-deck" ref={deckButton} onClick={() => setDealt((d) => d + 1)} aria-label={t('להניח את הקלף הבא', 'Lay the next card')}>
              <span>
                <CardBackArt />
              </span>
              <span>
                <CardBackArt />
              </span>
              <span>
                <CardBackArt />
              </span>
            </button>
            <span className="muted small">{t(`${dealt} מתוך ${total} על השולחן`, `${dealt} of ${total} on the table`)}</span>
          </>
        ) : !allOpen ? (
          <button type="button" className="btn btn-ghost" onClick={flipAll}>
            {t('להפוך את כולם', 'Turn them all')}
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={save} disabled={saving}>
            {t('לשמור ולקרוא', 'Save and read')}
          </button>
        )}
      </div>
    </div>
  );
}
