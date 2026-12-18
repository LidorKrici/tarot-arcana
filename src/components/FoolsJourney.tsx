import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { CARDS } from '../data/cards';
import { useSettings } from '../lib/settings';
import { gsap, reducedMotion, useGSAP } from '../motion/gsap';

const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];

/**
 * The 22 major arcana as one road. The section pins to the screen and the scroll carries
 * the cards past like a procession: each one turns to face you as it reaches the centre.
 */
export function FoolsJourney() {
  const { t, tl, dir, lang } = useSettings();
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const majors = CARDS.filter((c) => c.arcana === 'major');

  useGSAP(
    () => {
      const trackEl = track.current;
      const pinEl = pin.current;
      if (!trackEl || !pinEl || reducedMotion()) return;
      const cards = gsap.utils.toArray<HTMLElement>('.journey-card', trackEl);
      const sign = dir === 'rtl' ? 1 : -1;
      const distance = () => Math.max(0, trackEl.scrollWidth - pinEl.clientWidth);

      // Each card leans away until it reaches the middle of the screen, then turns to face it.
      // The layout position is measured without the card's own transform, so the effect never feeds back on itself.
      const nums = cards.map((c) => c.querySelector<HTMLElement>('.journey-num'));
      const shape = () => {
        const mid = window.innerWidth / 2;
        const trackX = Number(gsap.getProperty(trackEl, 'x')) || 0;
        const trackLeft = trackEl.getBoundingClientRect().left - trackX;
        cards.forEach((card, i) => {
          const centre = trackLeft + trackX + card.offsetLeft + card.offsetWidth / 2;
          const d = gsap.utils.clamp(-1.5, 1.5, (centre - mid) / (window.innerWidth * 0.42));
          const a = Math.abs(d);
          gsap.set(card, {
            rotationY: d * -42,
            scale: 1 - Math.min(a, 1) * 0.24,
            y: a * 26,
            opacity: 1 - Math.min(a * 0.4, 0.62),
            transformPerspective: 900,
            transformOrigin: '50% 50%',
          });
          const num = nums[i];
          if (num) gsap.set(num, { opacity: gsap.utils.clamp(0, 1, 1 - a * 2.6) });
        });
      };

      gsap.to(trackEl, {
        x: () => sign * distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          pin: pinEl,
          start: 'top top',
          end: () => `+=${distance() * 0.6}`,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) gsap.set(bar.current, { scaleX: self.progress });
          },
          onRefresh: shape,
        },
        onUpdate: shape,
      });
      shape();
    },
    { scope: section, dependencies: [dir] },
  );

  return (
    <section className="journey" ref={section}>
      <div className="journey-pin" ref={pin}>
        <header className="journey-head">
          <span className="kicker">{t('הארקנה הגדולה', 'The Major Arcana')}</span>
          <h2>{t('מסע השוטה', "The Fool's journey")}</h2>
          <p className="muted">{t('22 תחנות בדרך אחת, מהצעד הראשון ועד השלמות.', '22 stations on one road, from the first step to completion.')}</p>
        </header>
        <div className="journey-viewport">
          <div className="journey-track" ref={track}>
            {majors.map((card) => (
              <Link key={card.id} to={`/cards/${card.slug}`} className="journey-card" data-cursor-label={t('לפתוח', 'Open')}>
                <span className="journey-num" aria-hidden="true">
                  {ROMAN[card.number]}
                </span>
                <img src={card.image} alt="" loading="lazy" />
                <span className="journey-name">{tl(card.name)}</span>
                <span className="journey-kw">{card.keywords.upright[lang].slice(0, 3).join(' · ')}</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="journey-progress" aria-hidden="true">
          <span ref={bar} />
        </div>
      </div>
    </section>
  );
}
