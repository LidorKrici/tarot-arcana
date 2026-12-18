import { useRef, type CSSProperties } from 'react';
import { useSettings } from '../lib/settings';
import { thumb } from '../data/cards';
import type { TarotCard } from '../data/types';
import { gsap, reducedMotion, useGSAP } from '../motion/gsap';
import { CardBackArt, sparkBurst } from './Ornaments';

interface Props {
  card: TarotCard;
  reversed?: boolean;
  /** Pass a boolean for a card that can be turned over. Leave undefined for a card that is always face up. */
  faceDown?: boolean;
  /** Use the small image. Right for anything under about 200px wide. */
  small?: boolean;
  onClick?: () => void;
  /** Accessible label override. */
  label?: string;
  style?: CSSProperties;
  eager?: boolean;
  /** Lean toward the pointer in 3D, with a moving sheen. For the large, showpiece cards. */
  tilt?: boolean;
  /** Throw gold sparks when the card turns face up. */
  sparks?: boolean;
}

export function CardFace({ card, reversed, faceDown, small, onClick, label, style, eager, tilt, sparks }: Props) {
  const { tl, t } = useSettings();
  const root = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const sheen = useRef<HTMLSpanElement>(null);
  /** The side shown after the last run of the flip effect, so a repeated run (React strict mode) does not replay it. */
  const shown = useRef<boolean | undefined>(undefined);
  const flippable = faceDown !== undefined;
  const name = tl(card.name);
  const alt = faceDown ? t('קלף הפוך על פניו', 'Face-down card') : reversed ? `${name} (${t('הפוך', 'reversed')})` : name;

  // Turning the card over: it lifts off the table, rotates, and settles.
  useGSAP(
    () => {
      if (!flippable || !inner.current || !root.current) return;
      const target = faceDown ? 180 : 0;
      const before = shown.current;
      shown.current = faceDown;
      if (before === undefined || before === faceDown || reducedMotion()) {
        gsap.set(inner.current, { rotationY: target });
        return;
      }
      gsap
        .timeline()
        .to(inner.current, { rotationY: target, duration: 1.05, ease: 'turn' }, 0)
        .to(root.current, { z: 120, scale: 1.07, duration: 0.5, ease: 'power2.out' }, 0)
        .to(root.current, { z: 0, scale: 1, duration: 0.6, ease: 'power3.inOut' }, 0.5);
      if (!faceDown && sparks) gsap.delayedCall(0.55, () => root.current && sparkBurst(root.current));
    },
    { dependencies: [faceDown, flippable] },
  );

  // Pointer tilt for showpiece cards.
  useGSAP(
    () => {
      const el = root.current;
      if (!tilt || !el || reducedMotion()) return;
      gsap.set(el, { transformPerspective: 900 });
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' });
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry(px * 22);
        rx(-py * 16);
        if (sheen.current) gsap.to(sheen.current, { opacity: 1, x: `${px * 60}%`, y: `${py * 60}%`, duration: 0.4 });
      };
      const leave = () => {
        rx(0);
        ry(0);
        if (sheen.current) gsap.to(sheen.current, { opacity: 0, duration: 0.6 });
      };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      // A slow breath when nobody is touching it, so it never sits dead on the screen.
      const float = gsap.to(el, { y: -8, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
        float.kill();
      };
    },
    { dependencies: [tilt] },
  );

  const body = (
    <span ref={root} className="tcard" data-reversed={reversed ? 'true' : 'false'} data-tilt={tilt ? 'true' : 'false'} style={style}>
      <span ref={inner} className="tcard-inner">
        <span className="tcard-front">
          <img src={small ? thumb(card) : card.image} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable={false} />
          {tilt && <span ref={sheen} className="tcard-sheen" />}
        </span>
        {flippable && (
          <span className="tcard-back" aria-hidden="true">
            <CardBackArt />
          </span>
        )}
      </span>
    </span>
  );
  if (!onClick) return body;
  return (
    <button type="button" className="tcard-btn" onClick={onClick} aria-label={label ?? alt}>
      {body}
    </button>
  );
}
