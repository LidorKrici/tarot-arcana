import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDots, Check, LockSimple, Sparkle, SquaresFour } from '@phosphor-icons/react';
import { CardRing } from '../components/CardRing';
import { FoolsJourney } from '../components/FoolsJourney';
import { lessonsOf } from '../data/lessons';
import type { Lesson } from '../data/types';
import { useEntitlement } from '../lib/entitlements';
import { useLessonsDone, useSrs } from '../lib/progress';
import { useSettings } from '../lib/settings';
import { dayKey } from '../lib/shuffle';
import { dueCount, masteredCount } from '../lib/srs';

const RING = ['major-00', 'cups-01', 'major-02', 'swords-13', 'major-17', 'wands-01', 'major-19', 'pentacles-14', 'major-18', 'cups-02', 'major-03', 'swords-01', 'major-10'];

function LessonList({ lessons, done, locked }: { lessons: Lesson[]; done: string[]; locked: boolean }) {
  const { t, tl } = useSettings();
  return (
    <ol className="lesson-list" data-reveal-rows>
      {lessons.map((l, i) => {
        const isDone = done.includes(l.id);
        return (
          <li key={l.id}>
            <Link to={`/lessons/${l.id}`} className="lesson-row" data-done={isDone ? 'true' : 'false'}>
              <span className="lesson-num" aria-hidden="true">
                {isDone ? <Check size={18} weight="bold" /> : i + 1}
              </span>
              <span className="grow">
                <span className="lesson-title">{tl(l.title)}</span>
                <span className="faint small">
                  {t(`${l.minutes} דקות`, `${l.minutes} min`)}
                  {isDone && `, ${t('הושלם', 'done')}`}
                </span>
              </span>
              {locked ? <LockSimple size={20} aria-label={t('למנויים', 'Subscribers')} /> : <ArrowRight size={20} className="flip-rtl" />}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

export function Learn() {
  const { t } = useSettings();
  const { premium } = useEntitlement();
  const done = useLessonsDone();
  const srs = useSrs();
  const beginner = lessonsOf('beginner');
  const advanced = lessonsOf('advanced');
  const beginnerDone = beginner.filter((l) => done.includes(l.id)).length;
  const due = dueCount(srs, dayKey());
  const mastered = masteredCount(srs);

  return (
    <>
      <section className="learn-hero">
        <header className="page-head">
          <span className="kicker" data-enter>
            {t('78 קלפים, 19 שיעורים', '78 cards, 19 lessons')}
          </span>
          <h1 data-enter>{t('ללמוד את החפיסה', 'Learn the deck')}</h1>
          <p data-enter>{t('כל קלף עם המשמעות, הסמלים והפירוש שלו. שיעורים קצרים לפי הסדר, ותרגול שמקבע את מה שנלמד.', 'Every card with its meaning, symbols and reading. Short lessons in order, and practice that makes it stick.')}</p>
          <div className="row" data-enter>
            <Link to="/cards" className="btn btn-primary">
              {t('לפתוח את מדריך הקלפים', 'Open the card guide')}
            </Link>
            <Link to="/practice" className="btn btn-ghost">
              {t('לתרגל', 'Practise')}
            </Link>
          </div>
        </header>
        <CardRing ids={RING} />
      </section>

      <section className="section tools" aria-label={t('כלים', 'Tools')}>
        <div className="section-head">
          <h3>{t('כלים', 'Tools')}</h3>
          <span className="tag">{t('חדש', 'New')}</span>
        </div>
        <div className="tools-grid" data-reveal-cards>
          <Link to="/birth" className="bento-tile tool-tile" data-cursor-label={t('לגלות', 'Reveal')}>
            <span className="bento-glare" aria-hidden="true" />
            <Sparkle size={34} weight="thin" className="tool-icon" />
            <span className="bento-title">{t('קלף הלידה', 'Birth card')}</span>
            <span className="bento-text">{t('קלפי האישיות והנשמה מתוך תאריך הלידה, וקלף השנה שלך.', 'Your personality and soul cards from your date of birth, and your card for the year.')}</span>
          </Link>
          <Link to="/calendar" className="bento-tile tool-tile" data-cursor-label={t('ללוח', 'Open')}>
            <span className="bento-glare" aria-hidden="true" />
            <CalendarDots size={34} weight="thin" className="tool-icon" />
            <span className="bento-title">{t('לוח הקלפים', 'Card calendar')}</span>
            <span className="bento-text">{t('כל קלף יומי במקומו בחודש, שלבי הירח, והרצף שלך.', 'Every daily card in its place in the month, the moon phases, and your streak.')}</span>
          </Link>
          <Link to="/spreads" className="bento-tile tool-tile" data-cursor-label={t('לבנות', 'Build')}>
            <span className="bento-glare" aria-hidden="true" />
            <SquaresFour size={34} weight="thin" className="tool-icon" />
            <span className="bento-title">{t('בונה פריסות', 'Spread builder')}</span>
            <span className="bento-text">{t('מעצבים פריסה משלך, עם מקומות, שמות ומשמעויות.', 'Design your own spread, with places, names and meanings.')}</span>
          </Link>
        </div>
      </section>

      <FoolsJourney />

      <section className="section" data-reveal>
        <div className="section-head">
          <h3>{t('מסלול המתחילים', 'Beginner path')}</h3>
          <span className="faint small">{t(`${beginnerDone} מתוך ${beginner.length}`, `${beginnerDone} of ${beginner.length}`)}</span>
        </div>
        <div className="meter" aria-hidden="true">
          <span style={{ width: `${(beginnerDone / beginner.length) * 100}%` }} />
        </div>
        <LessonList lessons={beginner} done={done} locked={false} />
      </section>

      <section className="section" data-reveal>
        <div className="section-head">
          <h3>{t('מסלול המתקדמים', 'Advanced path')}</h3>
          {!premium && <span className="tag">{t('למנויים', 'Subscribers')}</span>}
        </div>
        <p className="muted section-lede">{t('יחסי היסודות, אסטרולוגיה, נומרולוגיה, עץ החיים, צירופי קלפים והצלב הקלטי לעומק.', 'Elemental dignities, astrology, numerology, the Tree of Life, combinations and the Celtic Cross in depth.')}</p>
        <LessonList lessons={advanced} done={done} locked={!premium} />
      </section>

      <section className="section" data-reveal>
        <div className="section-head">
          <h3>{t('תרגול', 'Practice')}</h3>
        </div>
        <ul className="list">
          <li>
            <Link to="/practice" className="reading-row">
              <div className="grow">
                <h4>{t('כרטיסיות וחידון', 'Flashcards and quiz')}</h4>
                <span className="muted small">
                  {due > 0 ? t(`${due} קלפים מחכים לחזרה היום`, `${due} cards due for review today`) : t('חזרה חכמה: קלף שנשכח חוזר מהר יותר', 'Spaced review: a card you miss comes back sooner')}
                  {mastered > 0 && `, ${t(`${mastered} כבר נטמעו`, `${mastered} mastered`)}`}
                </span>
              </div>
              <ArrowRight size={20} className="flip-rtl" />
            </Link>
          </li>
          <li>
            <Link to="/draw" className="reading-row">
              <div className="grow">
                <h4>{t('שליפה דיגיטלית', 'Digital draw')}</h4>
                <span className="muted small">{t('לערבב ולשלוף קלפים כאן, כשאין חפיסה ביד', 'Shuffle and draw here when no deck is at hand')}</span>
              </div>
              <ArrowRight size={20} className="flip-rtl" />
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}
