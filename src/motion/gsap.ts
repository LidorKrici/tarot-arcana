import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Physics2DPlugin } from 'gsap/Physics2DPlugin';
import { CustomEase } from 'gsap/CustomEase';
import { Observer } from 'gsap/Observer';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { Flip } from 'gsap/Flip';
import { Draggable } from 'gsap/Draggable';

gsap.registerPlugin(useGSAP, ScrollTrigger, Physics2DPlugin, CustomEase, Observer, SplitText, ScrambleTextPlugin, DrawSVGPlugin, Flip, Draggable);

// One house curve for arrivals: quick out of the gate, long soft landing.
CustomEase.create('arrive', '0.16, 1, 0.3, 1');
CustomEase.create('turn', '0.65, 0, 0.2, 1');
CustomEase.create('expo', '0.87, 0, 0.13, 1');

gsap.defaults({ ease: 'arrive', duration: 0.7 });

/** True when the user asked the system for less motion. Animations then jump to their end state. */
export function reducedMotion(): boolean {
  return typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** True on devices with a real pointer (mouse or trackpad). Cursor effects only run there. */
export function finePointer(): boolean {
  return typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches;
}

if (import.meta.env.DEV && typeof window !== 'undefined') {
  // Handy in the console while tuning motion.
  Object.assign(window as object, { gsap, ScrollTrigger });
}

export { gsap, useGSAP, ScrollTrigger, Observer, SplitText, Flip, Draggable };
