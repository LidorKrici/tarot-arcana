import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MagnifyingGlass, X } from '@phosphor-icons/react';
import { MiniCards, formatDate, monthLabel } from '../components/bits';
import { findCard } from '../data/cards';
import { getSpread } from '../data/spreads';
import type { Reading, Topic } from '../lib/db';
import { TOPICS, topicName, useReadings } from '../lib/readings';
import { useSettings } from '../lib/settings';
import { monthKey } from '../lib/stats';

export function Journal() {
  const { t, tl, lang } = useSettings();
  const readings = useReadings();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<Topic | null>(null);
  const cardFilter = params.get('card');
  const filterCard = cardFilter ? findCard(cardFilter) : undefined;

  const usedTopics = useMemo(() => TOPICS.filter((tp) => readings?.some((r) => r.topic === tp.id)), [readings]);

  const filtered = useMemo(() => {
    if (!readings) return [];
    const q = query.trim().toLowerCase();
    return readings.filter((r) => {
      if (topic && r.topic !== topic) return false;
      if (filterCard && !r.cards.some((c) => c.cardId === filterCard.id)) return false;
      if (!q) return true;
      if (r.question.toLowerCase().includes(q) || r.notes.toLowerCase().includes(q)) return true;
      return r.cards.some((c) => {
        const card = findCard(c.cardId);
        return card && (card.name.he.includes(q) || card.name.en.toLowerCase().includes(q));
      });
    });
  }, [readings, query, topic, filterCard]);

  const months = useMemo(() => {
    const map = new Map<string, Reading[]>();
    for (const r of filtered) {
      const key = monthKey(r.createdAt);
      map.set(key, [...(map.get(key) ?? []), r]);
    }
    return [...map.entries()];
  }, [filtered]);

  if (readings === undefined) return null;

  return (
    <>
      <header className="page-head">
        <h1 data-enter>{t('יומן', 'Journal')}</h1>
        <p>{t('כל הקריאות לפי סדר הזמן, עם השאלה והקלפים שיצאו.', 'Every reading in order of time, with its question and the cards that came up.')}</p>
      </header>

      {readings.length === 0 ? (
        <div className="empty">
          <h3>{t('היומן עוד ריק', 'The journal is empty')}</h3>
          <p>{t('כל קריאה שנשמרת מופיעה כאן, עם התאריך, השאלה והקלפים. אחרי כמה קריאות מתחילים לראות דפוסים.', 'Each reading you save appears here with its date, question and cards. After a few, patterns begin to show.')}</p>
          <div className="row">
            <Link to="/reading/new" className="btn btn-primary">
              {t('לתעד קריאה', 'Record a reading')}
            </Link>
            <Link to="/draw" className="btn btn-ghost">
              {t('שליפה דיגיטלית', 'Digital draw')}
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="stack toolbar">
            <div className="search">
              <MagnifyingGlass size={18} />
              <input className="input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('חיפוש בשאלות, בהערות ובשמות הקלפים', 'Search questions, notes and card names')} aria-label={t('חיפוש ביומן', 'Search the journal')} />
            </div>
            {(usedTopics.length > 1 || filterCard) && (
              <div className="chips chips-scroll">
                {filterCard && (
                  <button type="button" className="chip" aria-pressed="true" onClick={() => setParams({})}>
                    {tl(filterCard.name)} <X size={14} />
                  </button>
                )}
                {usedTopics.map((tp) => (
                  <button key={tp.id} type="button" className="chip" aria-pressed={topic === tp.id} onClick={() => setTopic(topic === tp.id ? null : tp.id)}>
                    {tl(tp.name)}
                  </button>
                ))}
              </div>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="empty">
              <h3>{t('אין קריאות שמתאימות לסינון', 'No readings match')}</h3>
              <p>{t('אפשר לנקות את החיפוש או לבחור נושא אחר.', 'Clear the search or pick a different topic.')}</p>
            </div>
          ) : (
            months.map(([key, items]) => (
              <section key={key} className="month">
                <h2 className="month-title">
                  {monthLabel(key, lang)}
                  <span className="faint small">{t(`${items.length} קריאות`, `${items.length} readings`)}</span>
                </h2>
                <ol className="timeline" data-reveal-rows>
                  {items.map((r) => {
                    const tn = topicName(r.topic);
                    const day = new Date(r.createdAt).getDate();
                    return (
                      <li key={r.id}>
                        <Link to={`/reading/${r.id}`} className="entry">
                          <span className="entry-date">
                            <span className="entry-day">{day}</span>
                            <span className="faint small">{formatDate(r.createdAt, lang, 'day')}</span>
                          </span>
                          <span className="entry-body">
                            <span className="entry-q">{r.question || t('קריאה בלי שאלה', 'Reading without a question')}</span>
                            <span className="row entry-meta">
                              <span className="faint small">{tl(getSpread(r.spreadId, r.cards.length).name)}</span>
                              {tn && <span className="tag">{tl(tn)}</span>}
                              {r.interpretation && <span className="tag">{t('עם פירוש', 'Interpreted')}</span>}
                              {r.sample && <span className="tag">{t('דוגמה', 'Sample')}</span>}
                            </span>
                            <MiniCards cards={r.cards} max={10} />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))
          )}
        </>
      )}
    </>
  );
}
