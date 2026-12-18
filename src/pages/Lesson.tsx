import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { Check, X } from '@phosphor-icons/react';
import { CardFace } from '../components/CardFace';
import { PremiumGate } from '../components/bits';
import { findCard } from '../data/cards';
import { getLesson, lessonsOf, nextLesson } from '../data/lessons';
import type { QuizQuestion } from '../data/types';
import { markLessonDone, useLessonsDone } from '../lib/progress';
import { useSettings } from '../lib/settings';

function Question({ q, index, onAnswered }: { q: QuizQuestion; index: number; onAnswered: (correct: boolean) => void }) {
  const { tl } = useSettings();
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  return (
    <fieldset className="quiz-q">
      <legend>
        <span className="faint small">{index + 1}</span> {tl(q.prompt)}
      </legend>
      <div className="quiz-options">
        {q.options.map((o, i) => {
          const state = !answered ? 'idle' : i === q.correct ? 'right' : i === picked ? 'wrong' : 'idle';
          return (
            <button
              key={i}
              type="button"
              className="quiz-option"
              data-state={state}
              disabled={answered}
              onClick={() => {
                setPicked(i);
                onAnswered(i === q.correct);
              }}
            >
              <span>{tl(o)}</span>
              {state === 'right' && <Check size={18} weight="bold" />}
              {state === 'wrong' && <X size={18} weight="bold" />}
            </button>
          );
        })}
      </div>
      {answered && <p className="quiz-explain rise">{tl(q.explain)}</p>}
    </fieldset>
  );
}

export function LessonPage() {
  const { id } = useParams();
  const { t, tl, lang } = useSettings();
  const navigate = useNavigate();
  const done = useLessonsDone();
  const [answers, setAnswers] = useState<boolean[]>([]);
  // A different lesson starts with a clean quiz.
  useEffect(() => setAnswers([]), [id]);
  const lesson = id ? getLesson(id) : undefined;
  if (!lesson) return <Navigate to="/learn" replace />;

  const track = lessonsOf(lesson.track);
  const place = track.findIndex((l) => l.id === lesson.id) + 1;
  const following = nextLesson(lesson.id);
  const quizDone = answers.length >= lesson.quiz.length;
  const score = answers.filter(Boolean).length;
  const isDone = done.includes(lesson.id);

  const body = (
    <>
      {lesson.sections.map((s, i) => (
        <section key={i} className="lesson-sec" data-reveal>
          <h2>{tl(s.heading)}</h2>
          <div className="prose">
            {tl(s.body)
              .split(/\n{2,}/)
              .map((p, j) => (
                <p key={j}>{p}</p>
              ))}
          </div>
          {s.cardIds && s.cardIds.length > 0 && (
            <ul className="lesson-cards" data-reveal-cards>
              {s.cardIds.map((cid) => {
                const card = findCard(cid);
                if (!card) return null;
                return (
                  <li key={cid} className="card-tile">
                    <CardFace card={card} small onClick={() => navigate(`/cards/${card.slug}`)} />
                    <span className="card-tile-name">{tl(card.name)}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      ))}

      <section className="lesson-sec takeaways">
        <h3>{t('מה לקחת מהשיעור', 'What to take away')}</h3>
        <ul>
          {lesson.takeaways[lang].map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>

      <section className="lesson-sec">
        <h3>{t('בדיקה קצרה', 'Quick check')}</h3>
        <div className="quiz">
          {lesson.quiz.map((q, i) => (
            <Question key={`${lesson.id}-${i}`} q={q} index={i} onAnswered={(ok) => setAnswers((a) => [...a, ok])} />
          ))}
        </div>
      </section>

      <footer className="lesson-foot">
        {quizDone && (
          <p className="muted rise">
            {score === lesson.quiz.length
              ? t('כל התשובות נכונות.', 'Every answer correct.')
              : t(`${score} מתוך ${lesson.quiz.length} נכונות. ההסברים מתחת לכל שאלה.`, `${score} of ${lesson.quiz.length} correct. The explanations are under each question.`)}
          </p>
        )}
        <div className="row">
          {following ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={async () => {
                await markLessonDone(lesson.id);
                setAnswers([]);
                navigate(`/lessons/${following.id}`);
              }}
            >
              {t('לסיים ולהמשיך לשיעור הבא', 'Finish and go to the next lesson')}
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              onClick={async () => {
                await markLessonDone(lesson.id);
                navigate('/learn');
              }}
            >
              {t('לסיים את השיעור', 'Finish the lesson')}
            </button>
          )}
          {isDone && (
            <span className="row small muted">
              <Check size={16} /> {t('השיעור הושלם', 'Lesson completed')}
            </span>
          )}
        </div>
      </footer>
    </>
  );

  return (
    <article className="lesson" key={lesson.id}>
      <header className="page-head">
        <span className="faint small">
          <Link to="/learn" className="link">
            {lesson.track === 'beginner' ? t('מסלול המתחילים', 'Beginner path') : t('מסלול המתקדמים', 'Advanced path')}
          </Link>
          {', '}
          {t(`שיעור ${place} מתוך ${track.length}, ${lesson.minutes} דקות`, `lesson ${place} of ${track.length}, ${lesson.minutes} min`)}
        </span>
        <h1 data-enter>{tl(lesson.title)}</h1>
        <p data-enter>{tl(lesson.intro)}</p>
      </header>
      {lesson.track === 'advanced' ? (
        <PremiumGate
          title={t('השיעור הזה שייך למסלול המתקדמים', 'This lesson is part of the advanced path')}
          body={t('המסלול המתקדם פתוח למנויים. מסלול המתחילים וכל מדריך הקלפים נשארים חינם.', 'The advanced path is open to subscribers. The beginner path and the full card guide stay free.')}
        >
          {body}
        </PremiumGate>
      ) : (
        body
      )}
    </article>
  );
}
