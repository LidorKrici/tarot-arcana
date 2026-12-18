import { useRef, type RefObject } from 'react';
import { gsap, reducedMotion, ScrollTrigger, SplitText, useGSAP } from './gsap';

/**
 * Entrance choreography for a screen. Every h1 splits into letters that rise out of a mask.
 * Mark other elements in the markup:
 *   data-enter           rises into place when the screen opens, in document order
 *   data-reveal          rises into place when scrolled into view
 *   data-reveal-lines    its text splits into lines that slide up out of a mask when scrolled into view
 *   data-reveal-cards    its direct card tiles turn in from the side, one after another
 *   data-reveal-rows     its direct children slide in one after another
 * `key` re-runs the choreography when the screen's content changes (a new route, a new tab).
 */
export function useScreenMotion<T extends HTMLElement>(key?: unknown): RefObject<T | null> {
  const scope = useRef<T>(null);

  useGSAP(
    () => {
      if (reducedMotion() || !scope.current) return;
      const q = gsap.utils.selector(scope);
      const splits: SplitText[] = [];
      let cancelled = false;

      const titles = q('h1:not([data-no-split])');
      gsap.set(titles, { opacity: 0 });
      document.fonts.ready.then(() => {
        if (cancelled) return;
        for (const h of titles) {
          const split = SplitText.create(h, { type: 'words,chars', mask: 'words', charsClass: 'char' });
          splits.push(split);
          gsap.set(h, { opacity: 1 });
          gsap.from(split.chars, { yPercent: 118, rotation: 7, opacity: 0, duration: 0.9, stagger: Math.min(0.022, 0.5 / split.chars.length), ease: 'expo', delay: 0.08 });
        }
        for (const el of q('[data-reveal-lines]')) {
          const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'line' });
          splits.push(split);
          gsap.from(split.lines, { yPercent: 105, duration: 1, stagger: 0.07, ease: 'expo', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
        }
      });

      const enter = q('[data-enter]');
      if (enter.length) {
        gsap.from(enter, { y: 32, opacity: 0, rotationX: -18, transformPerspective: 1000, transformOrigin: '50% 0%', duration: 0.85, stagger: 0.06, delay: 0.15, clearProps: 'transform,opacity' });
      }

      const reveals = q('[data-reveal]');
      if (reveals.length) {
        gsap.set(reveals, { y: 60, opacity: 0, rotationX: -10, transformPerspective: 1200, transformOrigin: '50% 0%' });
        ScrollTrigger.batch(reveals, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, rotationX: 0, duration: 0.85, stagger: 0.07, clearProps: 'transform,opacity' }),
        });
      }

      for (const grid of q('[data-reveal-cards]')) {
        const tiles = Array.from(grid.children) as HTMLElement[];
        if (!tiles.length) continue;
        gsap.set(tiles, { opacity: 0, rotationY: -80, rotationZ: -6, z: -220, transformPerspective: 900, transformOrigin: '50% 50%' });
        ScrollTrigger.batch(tiles, {
          start: 'top 96%',
          once: true,
          onEnter: (batch) => gsap.to(batch, { opacity: 1, rotationY: 0, rotationZ: 0, z: 0, duration: 0.8, stagger: 0.035, ease: 'expo', clearProps: 'transform,opacity' }),
        });
      }

      for (const list of q('[data-reveal-rows]')) {
        const rows = Array.from(list.children) as HTMLElement[];
        if (!rows.length) continue;
        gsap.set(rows, { opacity: 0, x: 40 * (document.documentElement.dir === 'rtl' ? 1 : -1) });
        ScrollTrigger.batch(rows, {
          start: 'top 95%',
          once: true,
          onEnter: (batch) => gsap.to(batch, { opacity: 1, x: 0, duration: 0.7, stagger: 0.04, ease: 'expo', clearProps: 'transform,opacity' }),
        });
      }

      // Images and fonts arriving late move things; measure again once they have.
      const refresh = gsap.delayedCall(0.8, () => ScrollTrigger.refresh());
      return () => {
        cancelled = true;
        refresh.kill();
        splits.forEach((s) => s.revert());
      };
    },
    { scope, dependencies: [key], revertOnUpdate: true },
  );

  return scope;
}
