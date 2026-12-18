import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CardFace } from '../components/CardFace';
import { Seg } from '../components/bits';
import { CARDS, getCard } from '../data/cards';
import type { TarotCard } from '../data/types';
import { recordReview, useSrs } from '../lib/progress';
import { useSettings } from '../lib/settings';
import { dayKey, shuffle } from '../lib/shuffle';
import { buildSession, masteredCount } from '../lib/srs';

type Mode = 'flash' | 'quiz';
const SESSION = 10;

function Flashcards({ ids, onDone }: { ids: string[]; onDone: (right: number) => void }) {
  const { t, tl, lang } = useSettings();
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  const [right, setRight] = useState(0);
  const card = getCard(ids[i]);

  async function grade(ok: boolean) {
    await recordReview(card.id, ok);
    const nextRight = right + (ok ? 1 : 0);
    setRight(nextRight);
    if (i + 1 >= ids.length) onDone(nextRight);
    else {
      setI(i + 1);
      setShown(false);
    }
  }

  return (
    <div className="practice">
      <div className="meter" aria-hidden="true">
        <span style={{ width: `${(i / ids.length) * 100}%` }} />
      </div>
      <p className="faint small">{t(`קלף ${i + 1} מתוך ${ids.length}`, `Card ${i + 1} of ${ids.length}`)}</p>
      <div className="practice-card" key={card.id}>
        <CardFace card={card} eager />
      </div>
      {shown ? (
        <div className="practice-answer rise">
          <h2>{tl(card.name)}</h2>
          <ul className="kw kw-lg">{card.keywords.upright[lang].map((k) => <li key={k}>{k}</li>)}</ul>
          <p className="muted">{tl(card.summary)}</p>
          <div className="row practice-actions">
            <button type="button" className="btn btn-ghost" onClick={() => grade(false)}>
              {t('עוד לא זכרתי', 'Not yet')}
            </button>
            <button type="button" className="btn btn-primary" onClick={() => grade(true)}>
              {t('ידעתי', 'I knew it')}
            </button>
          </div>
        </div>
      ) : (
        <div className="practice-answer">
          <p className="muted">{t('מה שם הקלף, ומה הוא אומר? עונים בלב ואז בודקים.', 'What is this card called, and what does it say? Answer in your head, then check.')}</p>
          <button type="button" className="btn btn-primary" onClick={() => setShown(true)}>
            {t('להציג את התשובה', 'Show the answer')}
          </button>
        </div>
      )}
    </div>
  );
}

function Quiz({ ids, onDone }: { ids: string[]; onDone: (right: number) => void }) {
  const { t, tl, lang } = useSettings();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [right, setRight] = useState(0);
  const card = getCard(ids[i]);
  const options = useMemo<TarotCard[]>(() => {
    const others = shuffle(CARDS.filter((c) => c.id !== card.id)).slice(0, 3);
    return shuffle([card, ...others]);
  }, [card]);

  async function pick(id: string) {
    if (picked) return;
    setPicked(id);
    const ok = id === card.id;
    await recordReview(card.id, ok);
    if (ok) setRight((r) => r + 1);
  }

  function advance() {
    if (i + 1 >= ids.length) onDone(right);
    else {
      setI(i + 1);
      setPicked(null);
    }
  }

  return (
    <div className="practice">
      <div className="meter" aria-hidden="true">
        <span style={{ width: `${(i / ids.length) * 100}%` }} />
      </div>
      <p className="faint small">{t(`שאלה ${i + 1} מתוך ${ids.length}`, `Question ${i + 1} of ${ids.length}`)}</p>
      <h2 className="quiz-prompt">{t('לאיזה קלף שייכות מילות המפתח האלה?', 'Which card do these keywords belong to?')}</h2>
      <ul className="kw kw-lg quiz-kw">{card.keywords.upright[lang].map((k) => <li key={k}>{k}</li>)}</ul>
      <ul className="quiz-cards">
        {options.map((o) => {
          const state = !picked ? 'idle' : o.id === card.id ? 'right' : o.id === picked ? 'wrong' : 'dim';
          return (
            <li key={o.id} className="card-tile" data-state={state}>
              <CardFace card={o} small onClick={() => pick(o.id)} label={tl(o.name)} />
              <span className="card-tile-name">{tl(o.name)}</span>
            </li>
          );
        })}
      </ul>
      {picked && (
        <div className="practice-answer rise">
          <p className="muted">
            {picked === card.id ? t('נכון.', 'Correct.') : t(`התשובה היא ${tl(card.name)}.`, `The answer is ${tl(card.name)}.`)} {tl(card.summary)}
          </p>
          <button type="button" className="btn btn-primary" onClick={advance}>
            {i + 1 >= ids.length ? t('לסיכום', 'See the summary') : t('לשאלה הבאה', 'Next question')}
          </button>
        </div>
      )}
    </div>
  );
}

export function Practice() {
  const { t } = useSettings();
  const srs = useSrs();
  const [mode, setMode] = useState<Mode>('flash');
  const [session, setSession] = useState<string[] | null>(null);
  const [result, setResult] = useState<number | null>(null);
  const mastered = masteredCount(srs);

  function start() {
    const ids = CARDS.map((c) => c.id);
    // New cards come in the deck's own order, a few at a time, so the Fool's journey is learned in sequence.
    setSession(buildSession(srs, ids, dayKey(), SESSION));
    setResult(null);
  }

  if (session && result === null) {
    return mode === 'flash' ? <Flashcards ids={session} onDone={setResult} /> : <Quiz ids={session} onDone={setResult} />;
  }

  return (
    <>
      <header className="page-head">
        <h1>{t('תרגול', 'Practice')}</h1>
        <p>{t('עשרה קלפים בכל סבב. קלף שנשכח חוזר מחר, קלף שנזכר חוזר אחרי כמה ימים.', 'Ten cards a round. A card you miss returns tomorrow, a card you know returns after a few days.')}</p>
      </header>

      {result !== null && session && (
        <p className="callout rise">{t(`סיימת סבב: ${result} מתוך ${session.length}.`, `Round finished: ${result} of ${session.length}.`)}</p>
      )}

      <div className="stack practice-start">
        <Seg
          value={mode}
          onChange={setMode}
          label={t('סוג התרגול', 'Practice type')}
          options={[
            { id: 'flash', label: t('כרטיסיות', 'Flashcards') },
            { id: 'quiz', label: t('חידון', 'Quiz') },
          ]}
        />
        <p className="muted">
          {mode === 'flash'
            ? t('רואים קלף, נזכרים בשם ובמשמעות, ובודקים.', 'See a card, recall its name and meaning, then check.')
            : t('מקבלים מילות מפתח ובוחרים את הקלף המתאים מתוך ארבעה.', 'Get a set of keywords and choose the matching card out of four.')}
        </p>
        <div className="row">
          <button type="button" className="btn btn-primary" onClick={start}>
            {result !== null ? t('סבב נוסף', 'Another round') : t('להתחיל סבב', 'Start a round')}
          </button>
          <Link to="/learn" className="btn btn-quiet">
            {t('חזרה ללימוד', 'Back to Learn')}
          </Link>
        </div>
        <p className="faint small">{t(`${mastered} מתוך 78 קלפים נטמעו עד עכשיו.`, `${mastered} of 78 cards mastered so far.`)}</p>
      </div>
    </>
  );
}
