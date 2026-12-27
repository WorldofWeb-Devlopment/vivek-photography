import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Checks whether the user prefers reduced motion.
 */
export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Reusable GSAP ScrollTrigger setup scoped to a container ref.
 * Automatically cleans up all ScrollTrigger & GSAP animations on unmount.
 */
export function useScrollAnimation(setupFn, deps = []) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof setupFn !== 'function') return undefined;

    if (prefersReducedMotion()) {
      // Ensure animated elements stay immediately visible under reduced motion
      const hiddenMasks = el.querySelectorAll('.line-mask-inner, .clip-reveal-media');
      gsap.set(hiddenMasks, { clearProps: 'all', opacity: 1, yPercent: 0, clipPath: 'none' });
      return undefined;
    }

    const ctx = gsap.context(() => {
      setupFn(gsap, ScrollTrigger, el);
    }, el);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return containerRef;
}
