import { useEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../motion/gsap';
import { useSettings } from '../lib/settings';

interface Star {
  x: number;
  y: number;
  r: number;
  a: number;
  phase: number;
  speed: number;
  depth: number;
  warm: boolean;
}

/**
 * The backdrop behind every screen: a deep sky with three layers of stars that drift
 * against each other as the pointer moves and the page scrolls, and the odd shooting star.
 * In the light theme the stars become slow motes of gold dust on parchment.
 */
export function Sky() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streakRef = useRef<HTMLSpanElement>(null);
  const { theme } = useSettings();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const still = reducedMotion();
    const light = theme === 'light';
    let stars: Star[] = [];
    let w = 0;
    let h = 0;
    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    const toX = gsap.quickTo(eased, 'x', { duration: 1.4, ease: 'power3.out' });
    const toY = gsap.quickTo(eased, 'y', { duration: 1.4, ease: 'power3.out' });

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(light ? 70 : 240, Math.round((w * h) / (light ? 16000 : 5200)));
      // A fixed seed keeps the sky the same from visit to visit, like a real one.
      let seed = 20261218;
      const rand = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
      };
      stars = Array.from({ length: count }, () => {
        const depth = rand() < 0.62 ? 0.25 : rand() < 0.7 ? 0.6 : 1;
        return {
          x: rand() * w,
          y: rand() * h,
          r: (light ? 0.8 : 0.45) + depth * rand() * (light ? 1.4 : 1.25),
          a: (light ? 0.1 : 0.35) + rand() * (light ? 0.22 : 0.6),
          phase: rand() * Math.PI * 2,
          speed: 0.4 + rand() * 1.5,
          depth,
          warm: rand() < 0.3,
        };
      });
      draw(0);
    }

    function draw(time: number) {
      ctx!.clearRect(0, 0, w, h);
      const scroll = window.scrollY;
      for (const s of stars) {
        const twinkle = still ? 1 : 0.62 + 0.38 * Math.sin(time * s.speed + s.phase);
        const px = s.x + eased.x * 26 * s.depth;
        let py = s.y + eased.y * 18 * s.depth - scroll * 0.06 * s.depth;
        py = ((py % h) + h) % h;
        ctx!.globalAlpha = s.a * twinkle;
        ctx!.fillStyle = light ? '#b08a3a' : s.warm ? '#ffe9b8' : '#dfe6ff';
        ctx!.beginPath();
        ctx!.arc(px, py, s.r, 0, Math.PI * 2);
        ctx!.fill();
        if (!light && s.depth === 1 && s.r > 1.25) {
          // The brightest stars get a faint cross flare.
          ctx!.globalAlpha = s.a * twinkle * 0.35;
          ctx!.fillRect(px - s.r * 4, py - 0.35, s.r * 8, 0.7);
          ctx!.fillRect(px - 0.35, py - s.r * 4, 0.7, s.r * 8);
        }
      }
      ctx!.globalAlpha = 1;
    }

    const tick = (time: number) => {
      if (!document.hidden) draw(time);
    };
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX / w - 0.5;
      pointer.y = e.clientY / h - 0.5;
      toX(-pointer.x);
      toY(-pointer.y);
    };

    resize();
    window.addEventListener('resize', resize);
    let shooting: gsap.core.Tween | undefined;
    if (!still) {
      gsap.ticker.add(tick);
      window.addEventListener('pointermove', onMove, { passive: true });
      if (!light && streakRef.current) {
        const streak = streakRef.current;
        const fire = () => {
          const fromX = 10 + Math.random() * 70;
          const fromY = 4 + Math.random() * 30;
          gsap.set(streak, { left: `${fromX}%`, top: `${fromY}%`, x: 0, y: 0, scaleX: 0, opacity: 0, rotation: 24 + Math.random() * 18 });
          shooting = gsap
            .timeline({ onComplete: () => void gsap.delayedCall(7 + Math.random() * 10, fire) })
            .to(streak, { scaleX: 1, opacity: 0.9, duration: 0.28, ease: 'power2.out' })
            .to(streak, { x: 220, y: 110, opacity: 0, duration: 0.7, ease: 'power1.in' }, '<0.1') as unknown as gsap.core.Tween;
        };
        gsap.delayedCall(3.5, fire);
      }
    }
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      gsap.ticker.remove(tick);
      shooting?.kill();
      gsap.killTweensOf(streakRef.current);
    };
  }, [theme]);

  return (
    <div className="sky" aria-hidden="true">
      <canvas ref={canvasRef} className="sky-stars" />
      <span ref={streakRef} className="sky-streak" />
    </div>
  );
}
