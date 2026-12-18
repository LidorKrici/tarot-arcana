import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { Moon } from '../components/Ornaments';
import { findCard, getCard, thumb } from '../data/cards';
import { useDaily, type DailyLog } from '../lib/progress';
import { useSettings } from '../lib/settings';
import { dayKey } from '../lib/shuffle';
import { gsap, reducedMotion, useGSAP } from '../motion/gsap';

/** Consecutive days with a card drawn, counting back from today (or from yesterday if today is still open). */
export function streak(log: DailyLog, today = new Date()): number {
  const d = new Date(today);
  if (!log[dayKey(d)]) d.setDate(d.getDate() - 1);
  let n = 0;
  while (log[dayKey(d)]) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

/** The daily cards laid out as a month, with the moon of every night and the current streak. */
export function Calendar() {
  const { t, tl, lang } = useSettings();
  const navigate = useNavigate();
  const log = useDaily();
  const [month, setMonth] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const dirRef = useRef(0);
  const grid = useRef<HTMLDivElement>(null);
  const todayKey = dayKey();

  const days = useMemo(() => {
    const first = new Date(month);
    const start = new Date(first);
    start.setDate(1 - first.getDay());
    return Array.from({ length: 42 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  }, [month]);

  const monthDraws = days.filter((d) => d.getMonth() === month.getMonth() && log[dayKey(d)]);
  const counts = new Map<string, number>();
  for (const d of monthDraws) {
    const id = log[dayKey(d)].cardId;
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  const favourite = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  const current = streak(log);
  const weekdays = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(lang === 'he' ? 'he-IL' : 'en-GB', { weekday: 'short' }).format(new Date(2026, 10, 1 + i)));

  // A new month turns in like a page.
  useGSAP(
    () => {
      if (!grid.current || reducedMotion()) return;
      const sign = dirRef.current;
      gsap.from(grid.current.querySelectorAll('.cal-cell'), {
        opacity: 0,
        rotationY: sign === 0 ? -60 : sign * -70,
        z: -80,
        transformPerspective: 800,
        duration: 0.7,
        ease: 'expo',
        stagger: { each: 0.012, from: sign >= 0 ? 'start' : 'end' },
        clearProps: 'transform,opacity',
      });
    },
    { dependencies: [month.getTime()], scope: grid },
  );

  const shift = (n: number) => {
    dirRef.current = n;
    setMonth((m) => new Date(m.getFullYear(), m.getMonth() + n, 1));
  };
  const isThisMonth = month.getFullYear() === new Date().getFullYear() && month.getMonth() === new Date().getMonth();

  return (
    <div className="calendar">
      <header className="page-head">
        <span className="kicker" data-enter>
          {t('הקלף היומי, יום אחרי יום', 'The daily card, day after day')}
        </span>
        <h1>{t('לוח הקלפים', 'Card calendar')}</h1>
      </header>

      <div className="cal-stats" data-enter>
        <div>
          <span className="cal-big">{current}</span>
          <span className="faint small">{t('ימים ברצף', 'day streak')}</span>
        </div>
        <div>
          <span className="cal-big">{monthDraws.length}</span>
          <span className="faint small">{t('קלפים החודש', 'cards this month')}</span>
        </div>
        {favourite && (
          <Link to={`/cards/${getCard(favourite[0]).slug}`} className="cal-fav">
            <img src={thumb(getCard(favourite[0]))} alt="" />
            <span>
              <span className="faint small">{t('חזר הכי הרבה החודש', 'Most frequent this month')}</span>
              <strong>{tl(getCard(favourite[0]).name)}</strong>
            </span>
          </Link>
        )}
      </div>

      <div className="cal-head">
        <button type="button" className="icon-btn" onClick={() => shift(-1)} aria-label={t('החודש הקודם', 'Previous month')}>
          {lang === 'he' ? <ArrowRight size={22} /> : <ArrowLeft size={22} />}
        </button>
        <h2>{new Intl.DateTimeFormat(lang === 'he' ? 'he-IL' : 'en-GB', { month: 'long', year: 'numeric' }).format(month)}</h2>
        <button type="button" className="icon-btn" onClick={() => shift(1)} aria-label={t('החודש הבא', 'Next month')}>
          {lang === 'he' ? <ArrowLeft size={22} /> : <ArrowRight size={22} />}
        </button>
      </div>

      <div className="cal-grid" ref={grid}>
        {weekdays.map((w) => (
          <span key={w} className="cal-weekday">
            {w}
          </span>
        ))}
        {days.map((d) => {
          const key = dayKey(d);
          const draw = log[key];
          const card = draw ? findCard(draw.cardId) : undefined;
          const inMonth = d.getMonth() === month.getMonth();
          const future = key > todayKey;
          const open = () => {
            if (!draw || !card) return;
            navigate(draw.readingId ? `/reading/${draw.readingId}` : `/cards/${card.slug}`);
          };
          return (
            <button
              key={key}
              type="button"
              className="cal-cell"
              data-in={inMonth ? 'true' : 'false'}
              data-today={key === todayKey ? 'true' : 'false'}
              data-has={card ? 'true' : 'false'}
              disabled={!card}
              onClick={open}
              aria-label={`${d.getDate()}${card ? `: ${tl(card.name)}` : ''}`}
            >
              <span className="cal-day">{d.getDate()}</span>
              {!future && <Moon size={12} date={d} />}
              {card && <img src={thumb(card)} alt="" loading="lazy" data-reversed={draw.reversed ? 'true' : 'false'} />}
            </button>
          );
        })}
      </div>

      {!isThisMonth && (
        <button type="button" className="btn btn-ghost btn-sm cal-today" onClick={() => setMonth(new Date(new Date().getFullYear(), new Date().getMonth(), 1))}>
          {t('חזרה לחודש הנוכחי', 'Back to this month')}
        </button>
      )}
      {!log[todayKey] && isThisMonth && (
        <p className="callout">
          {t('הקלף של היום עוד מחכה.', 'Today\u2019s card is still waiting.')}{' '}
          <Link to="/" className="link">
            {t('לגלות אותו', 'Reveal it')}
          </Link>
        </p>
      )}
    </div>
  );
}
