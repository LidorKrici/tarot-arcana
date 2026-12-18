import Lenis from 'lenis';
import { finePointer, gsap, reducedMotion, ScrollTrigger } from './gsap';

let lenis: Lenis | null = null;

function raf(time: number) {
  lenis?.raf(time * 1000);
}

/** Weighted, eased scrolling for mouse and trackpad. Touch keeps the platform's own scrolling. */
export function startSmoothScroll(): () => void {
  if (lenis || !finePointer() || reducedMotion()) return () => {};
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(raf);
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollToTop(): void {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

/** Current scroll velocity in pixels per frame (0 without smooth scrolling). */
export function scrollVelocity(): number {
  return lenis?.velocity ?? 0;
}
