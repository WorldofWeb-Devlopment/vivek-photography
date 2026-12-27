import { useLayoutEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePageTransition } from '../hooks/usePageTransition';
import { prefersReducedMotion } from '../hooks/useScrollAnimation';

gsap.registerPlugin(ScrollTrigger);

const curtainColors = {
  home: '#CEB4FB',
  work: '#FFED4A',
  services: '#01ACEC',
  about: '#FF7532',
  contact: '#01ACEC',
};

export default function PageTransition({ renderRoutes }) {
  const {
    displayedLocation, pendingLocation, transitionId,
    commitRouteSwap, releaseCurtainReveal, completeTransition,
  } = usePageTransition();
  const curtainRef = useRef(null);
  const destination = pendingLocation.pathname.split('/')[1]?.toLowerCase();
  const color = curtainColors[destination] ?? curtainColors.home;

  // Only transitionId starts a wipe. The router updates before the provider
  // increments it, so a new URL alone must never restart the previous wipe.
  useLayoutEffect(() => {
    if (!transitionId) return;
    const curtain = curtainRef.current;
    let frame;
    const finish = () => {
      gsap.set(curtain, { scaleY: 0, visibility: 'hidden', pointerEvents: 'none' });
      completeTransition();
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    if (prefersReducedMotion()) {
      commitRouteSwap();
      finish();
      return () => cancelAnimationFrame(frame);
    }

    // Keep the visible edge in place if history navigation interrupts a reveal.
    const active = curtain.style.visibility === 'visible';
    gsap.set(curtain, {
      backgroundColor: color,
      visibility: 'visible',
      pointerEvents: 'auto',
      ...(active ? {} : { scaleY: 0, transformOrigin: '50% 100%' }),
    });

    const timeline = gsap.timeline({ onComplete: finish });
    timeline
      .to(curtain, { scaleY: 1, duration: 0.48, ease: 'power3.inOut' })
      .call(() => {
        // Mount the destination under full cover before revealing its content.
        flushSync(commitRouteSwap);
        releaseCurtainReveal();
      })
      .set(curtain, { transformOrigin: '50% 0%' })
      .to(curtain, { scaleY: 0, duration: 0.56, ease: 'power3.inOut' });

    return () => {
      timeline.kill();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transitionId]);

  return (
    <div className="page-transition-stage">
      <div
        key={`${displayedLocation.pathname}${displayedLocation.search}`}
        className="page-layer relative z-10"
      >
        {renderRoutes(displayedLocation, false)}
      </div>
      <div
        ref={curtainRef}
        aria-hidden="true"
        style={{ visibility: 'hidden' }}
        className="fixed inset-0 z-[60] pointer-events-none select-none will-change-transform"
      />
    </div>
  );
}
