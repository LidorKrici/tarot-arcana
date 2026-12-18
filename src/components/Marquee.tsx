import { useRef } from 'react';
import { gsap, reducedMotion, ScrollTrigger, useGSAP } from '../motion/gsap';

interface Props {
  items: string[];
  /** 1 moves toward the start of the line, -1 the other way. */
  direction?: 1 | -1;
  outline?: boolean;
  speed?: number;
}

/**
 * An endless band of words. It runs on its own, speeds up and leans with the scroll,
 * and turns around when the scroll does.
 */
export function Marquee({ items, direction = 1, outline, speed = 40 }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = track.current;
      if (!el || reducedMotion()) return;
      // The track holds two copies; it slides one copy's width and wraps, in either direction.
      const loop = gsap.fromTo(el, { xPercent: direction === 1 ? 0 : -50 }, { xPercent: direction === 1 ? -50 : 0, duration: speed, ease: 'none', repeat: -1 });
      let lean = 0;
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = self.getVelocity();
          gsap.to(loop, { timeScale: (self.direction || 1) * (1 + Math.min(Math.abs(v) / 260, 7)), duration: 0.25, overwrite: true });
          lean = gsap.utils.clamp(-14, 14, v / -120);
          gsap.to(el, { skewX: lean * direction, duration: 0.35, overwrite: 'auto' });
        },
      });
      // Settle back to cruising speed when the scroll stops.
      const settle = () => {
        if (Math.abs(loop.timeScale()) > 1.02) loop.timeScale(loop.timeScale() * 0.96);
        else loop.timeScale(Math.sign(loop.timeScale()) || 1);
      };
      gsap.ticker.add(settle);
      return () => {
        st.kill();
        gsap.ticker.remove(settle);
      };
    },
    { scope: root, dependencies: [items.length, direction] },
  );

  const run = (
    <span className="marquee-run">
      {items.map((item, i) => (
        <span key={i} className="marquee-item">
          {item}
          <svg viewBox="0 0 40 40" className="marquee-star" aria-hidden="true">
            <path d="M20,2 L24,16 L38,20 L24,24 L20,38 L16,24 L2,20 L16,16 Z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </span>
  );

  return (
    <div className={`marquee${outline ? ' marquee-outline' : ''}`} ref={root} aria-hidden="true">
      <div className="marquee-track" ref={track}>
        {run}
        {run}
      </div>
    </div>
  );
}
