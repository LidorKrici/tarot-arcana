import { useId, useRef } from 'react';
import { gsap, reducedMotion, useGSAP } from '../motion/gsap';

const GOLD = ['#7d5a22', '#f3dc9c', '#c59a47', '#8a6628'];

function GoldGradient({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor={GOLD[0]} />
      <stop offset="0.38" stopColor={GOLD[1]} />
      <stop offset="0.62" stopColor={GOLD[2]} />
      <stop offset="1" stopColor={GOLD[3]} />
    </linearGradient>
  );
}

function fourPointStar(cx: number, cy: number, r: number): string {
  const k = r * 0.22;
  return `M${cx},${cy - r} L${cx + k},${cy - k} L${cx + r},${cy} L${cx + k},${cy + k} L${cx},${cy + r} L${cx - k},${cy + k} L${cx - r},${cy} L${cx - k},${cy - k} Z`;
}

/** The back of the deck: night blue with an engraved gold sun, a crescent and a border. */
export function CardBackArt({ idPrefix }: { idPrefix?: string } = {}) {
  const generated = useId();
  // A plain prefix is needed when the SVG is rendered to an image (for the 3D card texture).
  const uid = idPrefix ?? generated;
  const gold = `${uid}-gold`;
  const night = `${uid}-night`;
  const rays = Array.from({ length: 32 }, (_, i) => {
    const angle = (i / 32) * Math.PI * 2;
    const inner = 92;
    const outer = i % 4 === 0 ? 196 : i % 2 === 0 ? 156 : 126;
    return { x1: 300 + Math.cos(angle) * inner, y1: 515 + Math.sin(angle) * inner, x2: 300 + Math.cos(angle) * outer, y2: 515 + Math.sin(angle) * outer, major: i % 4 === 0 };
  });
  const lattice: { x: number; y: number }[] = [];
  for (let row = 0; row < 17; row++) {
    for (let col = 0; col < 9; col++) lattice.push({ x: 90 + col * 52.5 + (row % 2 ? 26 : 0), y: 95 + row * 52.5 });
  }
  const corners = [
    [56, 56, 1, 1],
    [544, 56, -1, 1],
    [56, 974, 1, -1],
    [544, 974, -1, -1],
  ];
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="1030" viewBox="0 0 600 1030" preserveAspectRatio="none" className="back-art" aria-hidden="true">
      <defs>
        <GoldGradient id={gold} />
        <radialGradient id={night} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0" stopColor="#232a63" />
          <stop offset="0.55" stopColor="#131738" />
          <stop offset="1" stopColor="#090b1d" />
        </radialGradient>
      </defs>
      <rect width="600" height="1030" fill={`url(#${night})`} />
      <g fill={`url(#${gold})`} opacity="0.2">
        {lattice.map((p, i) => (
          <path key={i} d={fourPointStar(p.x, p.y, 5)} />
        ))}
      </g>
      <g fill="none" stroke={`url(#${gold})`}>
        <rect x="24" y="24" width="552" height="982" rx="26" strokeWidth="5" />
        <rect x="42" y="42" width="516" height="946" rx="14" strokeWidth="1.6" />
        {corners.map(([x, y, sx, sy], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${sx} ${sy})`} strokeWidth="1.6">
            <path d="M0,74 A74,74 0 0 0 74,0" />
            <path d="M0,50 A50,50 0 0 0 50,0" />
            <path d={fourPointStar(30, 30, 9)} fill={`url(#${gold})`} stroke="none" />
          </g>
        ))}
      </g>
      <circle cx="300" cy="515" r="212" fill="#0b0e24" opacity="0.72" />
      <g fill="none" stroke={`url(#${gold})`}>
        <circle cx="300" cy="515" r="212" strokeWidth="1.6" />
        <circle cx="300" cy="515" r="222" strokeWidth="0.8" />
        {rays.map((r, i) => (
          <line key={i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} strokeWidth={r.major ? 3 : 1.4} strokeLinecap="round" />
        ))}
        <circle cx="300" cy="515" r="78" strokeWidth="3" />
        <circle cx="300" cy="515" r="66" strokeWidth="1" />
      </g>
      {/* Crescent inside the sun. */}
      <path d="M318,470 A48,48 0 1 0 318,560 A36,36 0 1 1 318,470 Z" fill={`url(#${gold})`} />
      <g fill={`url(#${gold})`}>
        <path d={fourPointStar(300, 150, 20)} />
        <path d={fourPointStar(300, 880, 20)} />
        <path d={fourPointStar(232, 172, 8)} />
        <path d={fourPointStar(368, 172, 8)} />
        <path d={fourPointStar(232, 858, 8)} />
        <path d={fourPointStar(368, 858, 8)} />
        <path d={fourPointStar(330, 500, 7)} />
      </g>
    </svg>
  );
}

/**
 * A slowly turning armillary sphere: three tilted orbits, each carrying a small body,
 * over an engraved dial. Built from plain elements in 3D space and driven by GSAP.
 */
export function Armillary({ className = '' }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const uid = useId();
  const gold = `${uid}-gold`;
  const ticks = Array.from({ length: 72 }, (_, i) => {
    const angle = (i / 72) * Math.PI * 2;
    const long = i % 6 === 0;
    const r1 = long ? 452 : 466;
    return { x1: 500 + Math.cos(angle) * r1, y1: 500 + Math.sin(angle) * r1, x2: 500 + Math.cos(angle) * 480, y2: 500 + Math.sin(angle) * 480, long };
  });
  const marks = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
    return { x: 500 + Math.cos(angle) * 418, y: 500 + Math.sin(angle) * 418 };
  });

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.to('.arm-dial', { rotation: 360, duration: 240, ease: 'none', repeat: -1, transformOrigin: '50% 50%' });
      gsap.utils.toArray<HTMLElement>('.arm-orbit').forEach((orbit, i) => {
        gsap.to(orbit, { rotationZ: i % 2 ? -360 : 360, duration: 38 + i * 17, ease: 'none', repeat: -1 });
      });
      gsap.utils.toArray<HTMLElement>('.arm-tilt').forEach((tilt, i) => {
        gsap.to(tilt, { rotationX: `+=${10 + i * 4}`, rotationY: `-=${12 - i * 3}`, duration: 9 + i * 3, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      });
      gsap.from(root.current, { scale: 0.82, opacity: 0, rotationX: 28, duration: 1.8, ease: 'power3.out' });
    },
    { scope: root },
  );

  return (
    <div className={`armillary ${className}`} ref={root} aria-hidden="true">
      <svg className="arm-dial" viewBox="0 0 1000 1000">
        <defs>
          <GoldGradient id={gold} />
        </defs>
        <g fill="none" stroke={`url(#${gold})`}>
          <circle cx="500" cy="500" r="482" strokeWidth="1.5" />
          <circle cx="500" cy="500" r="446" strokeWidth="0.8" />
          <circle cx="500" cy="500" r="392" strokeWidth="0.8" strokeDasharray="2 10" />
          {ticks.map((t, i) => (
            <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} strokeWidth={t.long ? 1.8 : 0.8} />
          ))}
        </g>
        <g fill={`url(#${gold})`}>
          {marks.map((m, i) => (
            <path key={i} d={fourPointStar(m.x, m.y, i % 3 === 0 ? 11 : 6)} />
          ))}
        </g>
      </svg>
      <div className="arm-tilt arm-tilt-1">
        <div className="arm-orbit">
          <span className="arm-body" />
        </div>
      </div>
      <div className="arm-tilt arm-tilt-2">
        <div className="arm-orbit">
          <span className="arm-body arm-body-moon" />
        </div>
      </div>
      <div className="arm-tilt arm-tilt-3">
        <div className="arm-orbit">
          <span className="arm-body arm-body-small" />
        </div>
      </div>
    </div>
  );
}

/** A thin gold rule with a star at its centre. Marks the start of a section. */
export function Divider({ className = '' }: { className?: string }) {
  return (
    <div className={`divider ${className}`} aria-hidden="true">
      <span />
      <svg viewBox="0 0 40 40" width="18" height="18">
        <path d={fourPointStar(20, 20, 18)} fill="currentColor" />
      </svg>
      <span />
    </div>
  );
}

const SYNODIC = 29.530588853;
const NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);

export interface MoonInfo {
  /** 0 = new, 0.5 = full, 1 = new again. */
  phase: number;
  /** Lit fraction of the disc, 0 to 1. */
  lit: number;
  name: { he: string; en: string };
}

export function moonInfo(date: Date = new Date()): MoonInfo {
  const days = (date.getTime() - NEW_MOON) / 86_400_000;
  const phase = (((days / SYNODIC) % 1) + 1) % 1;
  const lit = (1 - Math.cos(phase * 2 * Math.PI)) / 2;
  const names = [
    { he: 'מולד הירח', en: 'New moon' },
    { he: 'סהר מתמלא', en: 'Waxing crescent' },
    { he: 'רבע ראשון', en: 'First quarter' },
    { he: 'ירח מתמלא', en: 'Waxing gibbous' },
    { he: 'ירח מלא', en: 'Full moon' },
    { he: 'ירח מתמעט', en: 'Waning gibbous' },
    { he: 'רבע אחרון', en: 'Last quarter' },
    { he: 'סהר מתמעט', en: 'Waning crescent' },
  ];
  return { phase, lit, name: names[Math.round(phase * 8) % 8] };
}

/** Tonight's moon, drawn from the real phase. */
export function Moon({ size = 22, date }: { size?: number; date?: Date }) {
  const { phase } = moonInfo(date);
  const waxing = phase < 0.5;
  // The terminator is half an ellipse whose width follows the phase.
  const k = Math.cos(phase * 2 * Math.PI);
  const rx = Math.abs(k) * 50;
  const limb = waxing ? 'M50,0 A50,50 0 0 1 50,100' : 'M50,0 A50,50 0 0 0 50,100';
  const sweep = waxing ? (k > 0 ? 0 : 1) : k > 0 ? 1 : 0;
  const lit = `${limb} A${rx},50 0 0 ${sweep} 50,0 Z`;
  return (
    <svg viewBox="-4 -4 108 108" width={size} height={size} className="moon" aria-hidden="true">
      <circle cx="50" cy="50" r="50" className="moon-dark" />
      <path d={lit} className="moon-lit" />
      <circle cx="50" cy="50" r="50" className="moon-rim" />
    </svg>
  );
}

/** A burst of gold sparks from the centre of an element. Used when a card is revealed. */
export function sparkBurst(host: HTMLElement, count = 26): void {
  if (reducedMotion()) return;
  const rect = host.getBoundingClientRect();
  const layer = document.createElement('div');
  layer.className = 'spark-layer';
  layer.style.left = `${rect.left + rect.width / 2}px`;
  layer.style.top = `${rect.top + rect.height / 2}px`;
  document.body.appendChild(layer);
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('span');
    dot.className = 'spark';
    layer.appendChild(dot);
    const size = 2 + Math.random() * 4;
    gsap.set(dot, { width: size, height: size, x: (Math.random() - 0.5) * rect.width * 0.5, y: (Math.random() - 0.5) * rect.height * 0.5, opacity: 1 });
    gsap.to(dot, {
      duration: 1.1 + Math.random() * 0.9,
      physics2D: { velocity: 180 + Math.random() * 320, angle: Math.random() * 360, gravity: 260 },
      opacity: 0,
      scale: 0.2,
      ease: 'none',
    });
  }
  gsap.delayedCall(2.4, () => layer.remove());
}
