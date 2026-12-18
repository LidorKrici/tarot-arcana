import { useEffect } from 'react';
import { finePointer, gsap, reducedMotion } from '../motion/gsap';

const MAGNETIC = '[data-magnetic], .btn-primary, .dock-new, .topbar .icon-btn, .topbar-back';
const TILT = '[data-tilt3d], .reading-tile, .bento-tile';
const LINKISH = 'a, button, [role="button"], [role="tab"], label, summary, select, .chip';
const TEXT = 'input:not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]';

/** A fine grain over everything, so flat colour reads as material. Generated once on a canvas. */
function grainUrl(): string {
  const c = document.createElement('canvas');
  c.width = c.height = 160;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(160, 160);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL('image/png');
}

/**
 * The pointer layer of the app: a custom cursor with a lagging ring and a short trail of gold,
 * magnetic buttons, cards and tiles that tilt in 3D toward the pointer, and the grain overlay.
 */
export function Interactions() {
  useEffect(() => {
    const grain = document.createElement('div');
    grain.className = 'grain';
    grain.setAttribute('aria-hidden', 'true');
    grain.style.backgroundImage = `url(${grainUrl()})`;
    document.body.appendChild(grain);

    if (!finePointer() || reducedMotion()) {
      return () => grain.remove();
    }

    const root = document.documentElement;
    root.classList.add('has-cursor');
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    const label = document.createElement('span');
    label.className = 'cursor-label';
    ring.appendChild(label);
    document.body.append(ring, dot);

    const trail = Array.from({ length: 22 }, () => {
      const s = document.createElement('span');
      s.className = 'trail';
      document.body.appendChild(s);
      return s;
    });
    let trailIndex = 0;
    let last = { x: -100, y: -100 };

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: -100, y: -100 });
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.42, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.42, ease: 'power3.out' });

    // Kinetic titles: the letters of a page title lift and swell as the pointer passes over them.
    let kineticOn = false;
    const kinetic = (x: number, y: number) => {
      const title = document.querySelector<HTMLElement>('.page h1');
      if (!title) return;
      const r = title.getBoundingClientRect();
      const near = y > r.top - 140 && y < r.bottom + 140 && x > r.left - 140 && x < r.right + 140;
      if (!near && !kineticOn) return;
      kineticOn = near;
      title.querySelectorAll<HTMLElement>('.char').forEach((ch) => {
        const c = ch.getBoundingClientRect();
        const d = Math.hypot(x - (c.left + c.width / 2), y - (c.top + c.height / 2));
        const f = near ? Math.max(0, 1 - d / 200) : 0;
        gsap.to(ch, { y: -f * 22, scale: 1 + f * 0.16, color: f > 0.45 ? 'var(--gold-hi)' : '', duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
      });
    };

    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;

    const releaseMagnet = () => {
      if (!magnet) return;
      gsap.to(magnet, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.35)' });
      magnet = null;
    };
    const releaseTilt = () => {
      if (!tilt) return;
      gsap.to(tilt, { rotationX: 0, rotationY: 0, z: 0, duration: 0.9, ease: 'power3.out' });
      tilt.style.removeProperty('--glare');
      tilt = null;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const { clientX: x, clientY: y } = e;
      dotX(x);
      dotY(y);
      ringX(x);
      ringY(y);
      kinetic(x, y);

      // Trail: a spark every few pixels of travel.
      const dist = Math.hypot(x - last.x, y - last.y);
      if (dist > 22) {
        last = { x, y };
        const s = trail[trailIndex++ % trail.length];
        gsap.killTweensOf(s);
        gsap.fromTo(
          s,
          { x, y, xPercent: -50, yPercent: -50, scale: gsap.utils.random(0.5, 1.2), opacity: 0.9 },
          { y: y + gsap.utils.random(8, 26), x: x + gsap.utils.random(-10, 10), scale: 0, opacity: 0, duration: gsap.utils.random(0.6, 1.1), ease: 'power2.out' },
        );
      }

      const target = e.target as Element | null;

      // Magnetic buttons lean toward the pointer.
      const m = target?.closest<HTMLElement>(MAGNETIC) ?? null;
      if (m !== magnet) releaseMagnet();
      if (m && !(m as HTMLButtonElement).disabled) {
        magnet = m;
        const r = m.getBoundingClientRect();
        const strength = m.classList.contains('dock-new') ? 0.45 : 0.32;
        gsap.to(m, { x: (x - (r.left + r.width / 2)) * strength, y: (y - (r.top + r.height / 2)) * strength, duration: 0.45, ease: 'power3.out' });
      }

      // Cards and tiles tilt in 3D, with a glare that follows the pointer.
      const t = target?.closest<HTMLElement>(TILT) ?? null;
      if (t !== tilt) releaseTilt();
      if (t) {
        tilt = t;
        const r = t.getBoundingClientRect();
        const px = (x - r.left) / r.width;
        const py = (y - r.top) / r.height;
        const big = r.width > 260;
        gsap.to(t, { rotationY: (px - 0.5) * (big ? 9 : 18), rotationX: -(py - 0.5) * (big ? 7 : 14), z: big ? 0 : 24, transformPerspective: big ? 1400 : 700, duration: 0.5, ease: 'power3.out' });
        t.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        t.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        t.style.setProperty('--glare', '1');
      }
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const labelled = target?.closest<HTMLElement>('[data-cursor-label]');
      label.textContent = labelled?.dataset.cursorLabel ?? '';
      ring.classList.toggle('has-label', Boolean(labelled?.dataset.cursorLabel));
      ring.classList.toggle('is-link', Boolean(target?.closest(LINKISH)));
      const text = Boolean(target?.closest(TEXT));
      ring.classList.toggle('is-text', text);
      dot.classList.toggle('is-text', text);
    };
    const onDown = () => gsap.to(ring, { scale: 0.75, duration: 0.15 });
    const onUp = () => gsap.to(ring, { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
    const onLeaveWindow = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
      releaseMagnet();
      releaseTilt();
    };
    const onEnterWindow = () => gsap.to([dot, ring], { opacity: 1, duration: 0.2 });

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeaveWindow);
    document.documentElement.addEventListener('mouseenter', onEnterWindow);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeaveWindow);
      document.documentElement.removeEventListener('mouseenter', onEnterWindow);
      root.classList.remove('has-cursor');
      [dot, ring, grain, ...trail].forEach((n) => n.remove());
    };
  }, []);

  return null;
}
