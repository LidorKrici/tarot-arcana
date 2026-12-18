import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpLeft, Camera, Check } from '@phosphor-icons/react';
import { CardBackArt, Moon, moonInfo } from '../components/Ornaments';
import { Marquee } from '../components/Marquee';
import { formatDate } from '../components/bits';
import { useToast } from '../components/Toast';
import { CARDS, findCard, getCard, thumb } from '../data/cards';
import type { Lesson } from '../data/types';
import { db, useLive, type Reading } from '../lib/db';
import { drawDaily, linkDailyReading, useLessonsDone, type DailyLog } from '../lib/progress';
import { createReading, useReadings } from '../lib/readings';
import { useSettings } from '../lib/settings';
import { dayKey } from '../lib/shuffle';
import { recurring, topCards } from '../lib/stats';
import { gsap, reducedMotion, SplitText, useGSAP } from '../motion/gsap';
// The 3D pieces load in parallel with the page; nothing waits for them.
const HeroCard3D = lazy(() => import('../three/HeroCard3D').then((m) => ({ default: m.HeroCard3D })));
const Galaxy = lazy(() => import('../three/Galaxy').then((m) => ({ default: m.Galaxy })));

/** The lessons are a large file; the home screen only needs to know which one is next. */
function useLessons(): Lesson[] {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  useEffect(() => {
    let alive = true;
    import('../data/lessons').then((m) => alive && setLessons(m.LESSONS));
    return () => {
      alive = false;
    };
  }, []);
  return lessons;
}

const HE_GLYPHS = 'אבגדהוזחטיכלמנסעפצקרשת';

function greeting(t: (he: string, en: string) => string): string {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return t('בוקר טוב', 'Good morning');
  if (h >= 12 && h < 17) return t('צהריים טובים', 'Good afternoon');
  if (h >= 17 && h < 22) return t('ערב טוב', 'Good evening');
  return t('לילה טוב', 'Good night');
}

function MiniFan({ reading }: { reading: Reading }) {
  const cards = [...reading.cards].sort((a, b) => a.position - b.position).slice(0, 5);
  const mid = (cards.length - 1) / 2;
  return (
    <span className="tile-fan" aria-hidden="true">
      {cards.map((c, i) => {
        const card = findCard(c.cardId);
        if (!card) return null;
        return <img key={c.position} src={thumb(card)} alt="" loading="lazy" style={{ rotate: `${(i - mid) * 9}deg`, translate: `${(i - mid) * 24}px ${Math.abs(i - mid) * 6}px`, zIndex: i }} data-reversed={c.reversed ? 'true' : 'false'} />;
      })}
    </span>
  );
}

/** A circular progress mark that draws itself. */
function Ring({ value }: { value: number }) {
  return (
    <svg viewBox="0 0 120 120" className="ring-progress" aria-hidden="true">
      <circle cx="60" cy="60" r="52" className="ring-track" />
      <circle cx="60" cy="60" r="52" className="ring-value" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - value} />
    </svg>
  );
}

export function Today() {
  const { t, tl, lang, settings } = useSettings();
  const toast = useToast();
  const navigate = useNavigate();
  const today = dayKey();
  // undefined while loading, so a card drawn earlier today does not replay its flip.
  const log = useLive<DailyLog | undefined>(async () => ((await db.kv.get('daily'))?.value as DailyLog) ?? {}, [], undefined);
  const draw = log?.[today];
  const [justDrew, setJustDrew] = useState(false);
  const readings = useReadings();
  const done = useLessonsDone();
  const LESSONS = useLessons();
  const infoRef = useRef<HTMLDivElement>(null);

  const card = draw ? getCard(draw.cardId) : CARDS[0];
  const next = LESSONS.find((l) => !done.includes(l.id));
  const beginnerTotal = LESSONS.filter((l) => l.track === 'beginner').length;
  const beginnerDone = LESSONS.filter((l) => l.track === 'beginner' && done.includes(l.id)).length;
  const back = readings ? recurring(readings, Date.now())[0] : undefined;
  const top = readings && readings.length ? topCards(readings, 1)[0] : undefined;
  const moon = moonInfo();

  // After the card turns, its name deciphers itself and the meaning slides up line by line.
  useGSAP(
    () => {
      if (!justDrew || !draw || !infoRef.current || reducedMotion()) return;
      const el = infoRef.current;
      const name = el.querySelector('h2');
      const lines = el.querySelector('.hero-meaning');
      gsap.set(el.children, { opacity: 0 });
      gsap.delayedCall(1.05, () => {
        gsap.to(el.children, { opacity: 1, duration: 0.01 });
        if (name) gsap.from(name, { duration: 1.4, scrambleText: { text: name.textContent ?? '', chars: lang === 'he' ? HE_GLYPHS : 'upperCase', speed: 0.6, revealDelay: 0.3 }, ease: 'none' });
        gsap.from(el.querySelectorAll('.kw li'), { y: 20, opacity: 0, scale: 0.8, duration: 0.7, stagger: 0.06, delay: 0.3, ease: 'back.out(2)' });
        if (lines) {
          const split = SplitText.create(lines, { type: 'lines', mask: 'lines' });
          gsap.from(split.lines, { yPercent: 105, duration: 1, stagger: 0.08, delay: 0.45, ease: 'expo', onComplete: () => split.revert() });
        }
        gsap.from(el.querySelectorAll('.hero-question, .hero-actions'), { y: 24, opacity: 0, duration: 0.9, stagger: 0.1, delay: 0.9 });
      });
    },
    { dependencies: [justDrew, Boolean(draw)] },
  );

  async function reveal() {
    setJustDrew(true);
    await drawDaily(settings.reversals);
  }

  async function keep() {
    if (!draw) return;
    const reading = await createReading({
      question: t('הקלף היומי', 'Card of the day'),
      topic: null,
      spreadId: 'one',
      cards: [{ cardId: draw.cardId, reversed: draw.reversed, position: 0 }],
      source: 'daily',
    });
    await linkDailyReading(reading.id);
    toast(t('הקלף נשמר ביומן', 'Saved to your journal'), { label: t('לפתוח', 'Open'), run: () => navigate(`/reading/${reading.id}`) });
  }

  return (
    <div className="home">
      <section className="hero" aria-label={t('הקלף היומי', 'Card of the day')}>
        <div className="hero-copy">
          <span className="kicker" data-enter>
            <Moon size={20} />
            {formatDate(Date.now(), lang)}
          </span>
          <h1 className="hero-title">{greeting(t)}</h1>
          {draw ? (
            <div className="hero-info" ref={infoRef}>
              <span className="label">
                {t('הקלף של היום', 'Card of the day')}
                {draw.reversed && `, ${t('הפוך', 'reversed')}`}
              </span>
              <h2>{tl(card.name)}</h2>
              <ul className="kw">{card.keywords[draw.reversed ? 'reversed' : 'upright'][lang].map((k) => <li key={k}>{k}</li>)}</ul>
              <p className="hero-meaning">{tl(draw.reversed ? card.reversed : card.upright)}</p>
              <p className="hero-question">{tl(card.question)}</p>
              <div className="row hero-actions">
                <Link to={`/cards/${card.slug}`} className="btn btn-ghost">
                  {t('הקלף המלא', 'The full card')}
                </Link>
                {draw.readingId ? (
                  <span className="row small muted">
                    <Check size={16} /> {t('נשמר ביומן', 'In your journal')}
                  </span>
                ) : (
                  <button type="button" className="btn btn-quiet" onClick={keep}>
                    {t('לשמור ביומן', 'Save to journal')}
                  </button>
                )}
              </div>
            </div>
          ) : (
            log !== undefined && (
              <div className="hero-info">
                <p className="hero-lede" data-enter>
                  {t('קלף אחד מחכה לך. הוא שלך עד חצות.', 'One card is waiting. It is yours until midnight.')}
                </p>
                <div data-enter>
                  <button type="button" className="btn btn-primary btn-xl" onClick={reveal}>
                    {t('לגלות את הקלף', 'Reveal the card')}
                  </button>
                </div>
                <span className="faint small" data-enter>
                  {t(`הלילה בשמיים: ${moon.name.he}`, `In the sky tonight: ${moon.name.en}`)}
                </span>
              </div>
            )
          )}
        </div>

        <div className="hero-stage" data-enter>
          {log !== undefined && (
            <Suspense fallback={null}>
            <HeroCard3D
              card={card}
              faceDown={!draw}
              reversed={Boolean(draw?.reversed)}
              onActivate={draw ? () => navigate(`/cards/${card.slug}`) : reveal}
              label={draw ? tl(card.name) : t('לגלות את הקלף היומי', 'Reveal the card of the day')}
            />
            </Suspense>
          )}
        </div>
      </section>

      <Suspense fallback={<div className="galaxy" />}>
        <Galaxy />
      </Suspense>

      <div className="marquees">
        <Marquee items={CARDS.filter((c) => c.arcana === 'major').map((c) => tl(c.name))} direction={lang === 'he' ? -1 : 1} />
      </div>

      <section className="bento" aria-label={t('מה עושים היום', 'What to do today')}>
        <Link to="/reading/new" className="bento-tile bento-record" data-reveal data-cursor-label={t('לתעד', 'Record')}>
          <span className="bento-glare" aria-hidden="true" />
          <span className="bento-icon">
            <Camera size={30} weight="thin" />
          </span>
          <span className="bento-title">{t('לתעד קריאה', 'Record a reading')}</span>
          <span className="bento-text">{t('פרסת עם החפיסה שלך? מצלמים, כותבים את השאלה, והקריאה נשמרת ביומן.', 'Laid a spread with your own deck? Photograph it, write the question, and it is kept in your journal.')}</span>
          <span className="bento-fan" aria-hidden="true">
            {['major-17', 'cups-02', 'major-01'].map((id, i) => (
              <img key={id} src={thumb(getCard(id))} alt="" loading="lazy" style={{ rotate: `${(i - 1) * 12}deg`, translate: `${(i - 1) * 46}px ${Math.abs(i - 1) * 10}px` }} />
            ))}
          </span>
          <ArrowUpLeft size={24} className="bento-arrow flip-rtl" />
        </Link>

        <Link to="/draw" className="bento-tile bento-draw" data-reveal data-cursor-label={t('לשלוף', 'Draw')}>
          <span className="bento-glare" aria-hidden="true" />
          <span className="bento-deck" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} style={{ ['--i' as string]: i }}>
                <CardBackArt />
              </span>
            ))}
          </span>
          <span className="bento-title">{t('שליפה דיגיטלית', 'Digital draw')}</span>
          <span className="bento-text">{t('אין חפיסה ביד? מערבבים ושולפים כאן.', 'No deck at hand? Shuffle and draw here.')}</span>
        </Link>

        <Link to="/calendar" className="bento-tile bento-moon" data-reveal data-cursor-label={t('ללוח', 'Calendar')}>
          <span className="bento-glare" aria-hidden="true" />
          <Moon size={120} />
          <span className="bento-title">{moon.name[lang]}</span>
          <span className="bento-text">{t(`${Math.round(moon.lit * 100)}% מהירח מואר הלילה. ללוח הקלפים`, `${Math.round(moon.lit * 100)}% of the moon is lit tonight. Open the calendar`)}</span>
        </Link>

        {next && (
          <Link to={`/lessons/${next.id}`} className="bento-tile bento-learn" data-reveal data-cursor-label={t('ללמוד', 'Learn')}>
            <span className="bento-glare" aria-hidden="true" />
            <span className="bento-ring">
              <Ring value={next.track === 'beginner' ? beginnerDone / beginnerTotal : 1} />
              <span className="bento-ring-num">{next.order}</span>
            </span>
            <span className="bento-kicker">{next.track === 'beginner' ? t(`שיעור ${next.order} מתוך ${beginnerTotal}`, `Lesson ${next.order} of ${beginnerTotal}`) : t('מסלול המתקדמים', 'Advanced path')}</span>
            <span className="bento-title">{tl(next.title)}</span>
          </Link>
        )}

        <Link to="/journal" className="bento-tile bento-journal" data-reveal data-cursor-label={t('ליומן', 'Journal')}>
          <span className="bento-glare" aria-hidden="true" />
          <span className="bento-big">{readings?.length ?? 0}</span>
          <span className="bento-title">{t('קריאות ביומן', 'readings in your journal')}</span>
          {readings && readings[0] && <MiniFan reading={readings[0]} />}
        </Link>

        <Link to="/maps" className="bento-tile bento-maps" data-reveal data-cursor-label={t('למפות', 'Maps')}>
          <span className="bento-glare" aria-hidden="true" />
          {top ? (
            <>
              <img src={thumb(getCard(top.cardId))} alt="" className="bento-top-card" loading="lazy" />
              <span className="bento-kicker">{t('הקלף שחוזר אצלך הכי הרבה', 'The card that returns most')}</span>
              <span className="bento-title">{tl(getCard(top.cardId).name)}</span>
              <span className="bento-text">{back ? t(`חזר ${back.count} פעמים בשבועות האחרונים`, `${back.count} times in recent weeks`) : t(`${top.count} הופעות`, `${top.count} appearances`)}</span>
            </>
          ) : (
            <>
              <span className="bento-kicker">{t('מפות', 'Maps')}</span>
              <span className="bento-title">{t('הדפוסים שלך', 'Your patterns')}</span>
              <span className="bento-text">{t('אחרי כמה קריאות יופיעו כאן הקלפים שחוזרים אצלך.', 'After a few readings, the cards that keep returning appear here.')}</span>
            </>
          )}
        </Link>
      </section>

      <section className="finale">
        <p className="finale-line" data-reveal-lines>
          {t('מה הקלפים יגידו על השאלה שלך?', 'What will the cards say to your question?')}
        </p>
        <div data-reveal>
          <Link to="/reading/new" className="btn btn-primary btn-xl">
            {t('להתחיל קריאה', 'Begin a reading')}
            <ArrowRight size={20} className="flip-rtl" />
          </Link>
        </div>
      </section>
    </div>
  );
}
