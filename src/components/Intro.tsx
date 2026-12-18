import { useRef } from 'react';
import { BRAND } from '../config/brand';
import { useSettings } from '../lib/settings';
import { gsap, SplitText, useGSAP } from '../motion/gsap';
import { loadAtlas, onAtlasProgress } from '../three/atlas';
import { cosmos } from '../three/bus';

const KEY = 'ta.intro';

/** Whether the opening sequence should play: once per browser session, never with reduced motion. */
export function shouldPlayIntro(): boolean {
  try {
    if (localStorage.getItem(KEY)) return false;
  } catch {
    return false;
  }
  return !(typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches);
}

/**
 * The opening: the mark is engraved line by line in gold, the name rises letter by letter,
 * a counter follows the deck loading, then the night opens like a curtain.
 */
export function Intro({ onDone }: { onDone: () => void }) {
  const { tl, t } = useSettings();
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const name = el.querySelector('.intro-name')!;
      const split = SplitText.create(name, { type: 'chars', mask: 'chars' });
      const shown = { v: 0 };
      let target = 0;
      let loaded = false;
      let exiting = false;

      const enter = gsap.timeline();
      enter
        .from('.intro-mark path, .intro-mark rect, .intro-mark circle', { drawSVG: '50% 50%', duration: 1, stagger: 0.07, ease: 'expo' })
        .from('.intro-mark', { rotation: -45, scale: 0.7, duration: 1.2, ease: 'expo' }, 0)
        .from(split.chars, { yPercent: 120, duration: 0.8, stagger: 0.025, ease: 'expo' }, 0.2)
        .from('.intro-tag', { opacity: 0, y: 16, duration: 0.6 }, 0.55)
        .from('.intro-meta', { opacity: 0, duration: 0.4 }, 0.3);

      const exit = () => {
        if (exiting) return;
        exiting = true;
        try {
          localStorage.setItem(KEY, '1');
        } catch {
          // Private mode: the intro simply plays again next time.
        }
        cosmos.emit('warp');
        gsap
          .timeline({ onComplete: onDone })
          .to('.intro-center', { scale: 1.2, opacity: 0, filter: 'blur(12px)', duration: 0.55, ease: 'power3.in' }, 0)
          .to('.intro-meta', { opacity: 0, duration: 0.3 }, 0)
          .to('.intro-panel-top', { yPercent: -100, duration: 1, ease: 'expo' }, 0.3)
          .to('.intro-panel-bottom', { yPercent: 100, duration: 1, ease: 'expo' }, 0.3)
          .to('.intro-seam', { scaleX: 0, opacity: 0, duration: 0.4 }, 0.3);
      };

      // The counter chases the real loading progress, and never ends before the opening has been seen.
      const tick = () => {
        shown.v += (target * 100 - shown.v) * 0.14;
        if (target >= 1 && shown.v > 99.5) shown.v = 100;
        if (count.current) count.current.textContent = String(Math.round(shown.v)).padStart(3, '0');
        if (line.current) gsap.set(line.current, { scaleX: shown.v / 100 });
        if (loaded && shown.v >= 100 && enter.progress() >= 1) {
          gsap.ticker.remove(tick);
          gsap.delayedCall(0.1, exit);
        }
      };
      gsap.ticker.add(tick);
      const off = onAtlasProgress((p) => (target = Math.max(target, p * 0.9)));
      Promise.all([loadAtlas(), document.fonts.ready]).then(() => {
        target = 1;
        loaded = true;
      });
      // A click skips the wait.
      const skip = () => {
        target = 1;
        loaded = true;
        shown.v = 100;
        enter.progress(1);
      };
      el.addEventListener('pointerdown', skip);
      const safety = gsap.delayedCall(5, () => {
        target = 1;
        loaded = true;
      });

      return () => {
        gsap.ticker.remove(tick);
        el.removeEventListener('pointerdown', skip);
        safety.kill();
        off();
        split.revert();
      };
    },
    { scope: root },
  );

  return (
    <div className="intro" ref={root} role="status" aria-label={t('טוען', 'Loading')}>
      <div className="intro-panel intro-panel-top" />
      <div className="intro-panel intro-panel-bottom" />
      <span className="intro-seam" />
      <div className="intro-center">
        <svg className="intro-mark" viewBox="0 0 120 120" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <circle cx="60" cy="60" r="56" />
            <rect x="27" y="27" width="66" height="66" />
            <rect x="27" y="27" width="66" height="66" transform="rotate(45 60 60)" />
            <circle cx="60" cy="60" r="18" />
            <path d="M60 4 L60 116 M4 60 L116 60" strokeWidth="0.6" />
          </g>
        </svg>
        <h1 className="intro-name" data-no-split>
          {tl(BRAND.name)}
        </h1>
        <p className="intro-tag">{t('78 קלפים. שאלה אחת. הדרך שלך.', '78 cards. One question. Your way.')}</p>
      </div>
      <div className="intro-meta">
        <span className="intro-count" ref={count}>
          000
        </span>
        <span className="intro-line">
          <span ref={line} />
        </span>
      </div>
    </div>
  );
}
