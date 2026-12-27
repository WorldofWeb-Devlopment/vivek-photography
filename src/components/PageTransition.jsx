import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePageTransition } from '../hooks/usePageTransition';
import { prefersReducedMotion } from '../hooks/useScrollAnimation';

gsap.registerPlugin(ScrollTrigger);

/**
 * Fullscreen Wine Maroon (#781F32) Bottom-to-Top Curtain Page Transition
 * 1. Solid #781F32 fullscreen panel rises smoothly from bottom (100% -> 0%) covering outgoing page.
 * 2. Route swaps and scroll resets cleanly behind the opaque maroon layer.
 * 3. Maroon layer continues moving upward (0% -> -100%), revealing the incoming page from bottom to top.
 */
export default function PageTransition({ renderRoutes }) {
  const {
    displayedLocation,
    transitionId,
    commitRouteSwap,
    releaseCurtainReveal,
    completeTransition,
  } = usePageTransition();

  const stageRef = useRef(null);
  const curtainRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    if (curtainRef.current) {
      gsap.set(curtainRef.current, {
        yPercent: 100,
        pointerEvents: 'none',
        visibility: 'hidden',
      });
    }
  }, []);

  useEffect(() => {
    if (transitionId === 0) return undefined;

    const curtain = curtainRef.current;
    const stage = stageRef.current;
    if (!curtain || !stage) return undefined;

    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    if (prefersReducedMotion()) {
      commitRouteSwap();
      releaseCurtainReveal();
      gsap.set(curtain, { yPercent: 100, pointerEvents: 'none', visibility: 'hidden' });
      completeTransition();
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return undefined;
    }

    const isMobile = window.innerWidth < 768;
    const riseDuration = isMobile ? 0.42 : 0.54;
    const exitDuration = isMobile ? 0.48 : 0.62;

    // Preserve current yPercent cleanly (including 0) if rapid navigation interrupts mid-transition
    const rawY = Number(gsap.getProperty(curtain, 'yPercent'));
    const startY = Number.isFinite(rawY) && rawY < 100 && rawY > -100 ? rawY : 100;

    gsap.set(curtain, {
      yPercent: startY,
      pointerEvents: 'auto',
      visibility: 'visible',
    });

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(curtain, {
          yPercent: 100,
          pointerEvents: 'none',
          visibility: 'hidden',
        });
        gsap.set(stage, { clearProps: 'transform' });
        completeTransition();
        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      },
    });

    timelineRef.current = tl;

    // Phase 1: Solid wine maroon layer rises from bottom to cover outgoing page
    tl.to(curtain, {
      yPercent: 0,
      duration: riseDuration,
      ease: 'power4.inOut',
    })
      // Swap React Router route behind full solid maroon cover
      .add(() => {
        commitRouteSwap();
      })
      // Brief settle tick so incoming page commits at scrollTop 0 before curtain lifts
      .to({}, { duration: 0.08 })
      .add(() => {
        releaseCurtainReveal();
      })
      // Phase 2: Continue moving maroon layer upward to reveal incoming page bottom-to-top
      .to(curtain, {
        yPercent: -100,
        duration: exitDuration,
        ease: 'power4.inOut',
      })
      .fromTo(
        stage,
        { y: isMobile ? 24 : 44 },
        {
          y: 0,
          duration: exitDuration + 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        '<'
      );

    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
    // Run exclusively when a new navigation transition begins
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transitionId]);

  return (
    <div className="page-transition-stage">
      {/* Rendered Page Layer */}
      <div
        ref={stageRef}
        key={`${displayedLocation.pathname}${displayedLocation.search}`}
        className="page-layer relative z-10"
      >
        {renderRoutes(displayedLocation, false)}
      </div>

      {/* Pure Solid Deep Wine Maroon (#781F32) Fullscreen Curtain Layer */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        style={{
          backgroundColor: '#781F32',
          transform: 'translate3d(0, 100%, 0)',
          visibility: 'hidden',
        }}
        className="fixed inset-0 z-[60] pointer-events-none select-none will-change-transform"
      />
    </div>
  );
}
