import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, useGSAP);
gsap.defaults({ ease: 'power3.out' });

/** Media queries used with gsap.matchMedia(). Everything respects reduced motion. */
export const MQ = {
  motion: '(prefers-reduced-motion: no-preference)',
  desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  pointer: '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
};

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Run once web fonts are ready (immediately if the browser can't tell us).
 * With maxWait (ms), run anyway after that long: on slow phones fonts.ready waits
 * for every font on the page, not just the ones above the fold.
 */
export function whenFontsReady(cb: () => void, maxWait?: number) {
  let done = false;
  const once = () => {
    if (done) return;
    done = true;
    cb();
  };
  if (!document.fonts?.ready) return once();
  document.fonts.ready.then(once, once);
  if (maxWait !== undefined) setTimeout(once, maxWait);
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
