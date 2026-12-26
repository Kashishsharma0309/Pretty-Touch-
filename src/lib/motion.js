import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* Smooth wheel scrolling for a mouse. Touch keeps the phone's own scrolling, which is already the smoothest. */
export let lenis = null;
if (!calm && mouse) {
  lenis = new Lenis({ lerp: .115 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
document.fonts?.ready.then(() => ScrollTrigger.refresh());

/* Runs animation code scoped to one element and cleans it all up when the page changes. */
export function useMotion(build, deps = []) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    let tidy;
    const ctx = gsap.context(() => { tidy = build(ref.current); }, ref);
    return () => { tidy?.(); ctx.revert(); };
  }, deps);
  return ref;
}

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = v => { v = clamp(v); return v * v * (3 - 2 * v); };
export const mix = (a, b, k) => a + (b - a) * k;

export { gsap, ScrollTrigger };
