import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CardFace } from '../components/CardFace';
import { CARDS } from '../data/cards';
import { BIRTH_THEME, birthReading, roleOf, type BirthReading } from '../lib/birth';
import { kvSet } from '../lib/db';
import { useKv } from '../lib/progress';
import { useSettings } from '../lib/settings';
import { gsap, reducedMotion, useGSAP } from '../motion/gsap';

const MAJORS = CARDS.filter((c) => c.arcana === 'major');

/** Birth card: tarot numerology from a date of birth, with the cards turning over one by one. */
export function Birth() {
  const { t, tl, lang } = useSettings();
  const saved = useKv<string>('profile.birth', '');
  const [value, setValue] = useState('');
  const [result, setResult] = useState<BirthReading | null>(null);
  const [open, setOpen] = useState<boolean[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const date = value || saved;

  // Each card turns in turn, then its meaning rises.
  useGSAP(
    () => {
      if (!result || !stage.current) return;
      const total = result.cards.length + 1;
      if (reducedMotion()) {
        setOpen(Array(total).fill(true));
        return;
      }
      setOpen(Array(total).fill(false));
      gsap.from(stage.current.querySelectorAll('.birth-slot'), { y: 80, opacity: 0, rotationX: -40, transformPerspective: 900, duration: 0.9, stagger: 0.12, ease: 'expo' });
      const calls = Array.from({ length: total }, (_, i) =>
        gsap.delayedCall(0.8 + i * 0.55, () => setOpen((o) => o.map((v, j) => (j === i ? true : v)))),
      );
      gsap.from(stage.current.querySelectorAll('.birth-text'), { y: 24, opacity: 0, duration: 0.8, stagger: 0.55, delay: 1.5 });
      return () => calls.forEach((c) => c.kill());
    },
    { dependencies: [result], scope: stage },
  );

  async function reveal(e: React.FormEvent) {
    e.preventDefault();
    if (!date) return;
    const [y, m, d] = date.split('-').map(Number);
    await kvSet('profile.birth', date);
    await kvSet('state.updatedAt', Date.now());
    setResult(birthReading(new Date(y, m - 1, d)));
  }

  const show = result ? [...result.cards.map((n, i) => ({ n, role: roleOf(i, result.cards.length) })), { n: result.year, role: { he: `קלף השנה ${result.yearNumber}`, en: `Your card for ${result.yearNumber}` } }] : [];

  return (
    <div className="birth">
      <header className="page-head">
        <span className="kicker" data-enter>
          {t('נומרולוגיה של טארוט', 'Tarot numerology')}
        </span>
        <h1>{t('קלף הלידה', 'Birth card')}</h1>
        <p data-enter>
          {t(
            'מחברים את היום, החודש והשנה שבהם נולדת ומצמצמים עד שמתקבלים קלפים של הארקנה הגדולה: קלף האישיות, קלף הנשמה, וקלף השנה הנוכחית.',
            'Add the day, month and year you were born and reduce them to major arcana cards: your personality card, your soul card, and your card for this year.',
          )}
        </p>
      </header>

      <form className="birth-form" onSubmit={reveal} data-enter>
        <div className="field">
          <label htmlFor="birth-date">{t('תאריך לידה', 'Date of birth')}</label>
          <input id="birth-date" className="input birth-input" type="date" required max={new Date().toISOString().slice(0, 10)} value={date} onChange={(e) => setValue(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-primary btn-xl" disabled={!date}>
          {t('לגלות את הקלפים', 'Reveal the cards')}
        </button>
      </form>
      <p className="faint small" data-enter>
        {t('התאריך נשמר רק אצלך, כדי שלא יהיה צריך להזין אותו שוב.', 'The date is kept only with you, so you do not need to enter it again.')}
      </p>

      {result && (
        <section className="birth-result" ref={stage} key={JSON.stringify(result)}>
          {show.map(({ n, role }, i) => {
            const card = MAJORS[n];
            return (
              <article key={i} className="birth-slot" data-year={i === show.length - 1 ? 'true' : 'false'}>
                <span className="kicker">{tl(role)}</span>
                <div className="birth-card">
                  <CardFace card={card} faceDown={!open[i]} sparks />
                </div>
                <div className="birth-text">
                  <h2>{tl(card.name)}</h2>
                  <p>{tl(BIRTH_THEME[n])}</p>
                  <Link to={`/cards/${card.slug}`} className="link">
                    {t('לקרוא על הקלף', 'Read about the card')}
                  </Link>
                </div>
              </article>
            );
          })}
          <p className="birth-note faint small">
            {lang === 'he'
              ? 'בשיטה הזו, כשיוצא יותר מקלף אחד, הגבוה מתאר את האופן שבו העולם פוגש אותך, והנמוך את מה שמניע מבפנים.'
              : 'In this method, when more than one card appears, the higher describes how the world meets you, and the lower what moves you from within.'}
          </p>
        </section>
      )}
    </div>
  );
}
