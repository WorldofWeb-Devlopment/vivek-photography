import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { useCursor } from '../hooks/useCursor';
import { usePageTransition } from '../hooks/usePageTransition';

/**
 * Camera Autofocus Viewfinder Custom Cursor
 * - Four thin L-shaped brackets (1.5px stroke, ~9px arms, 36x36px default)
 * - Subtle center crosshair (+)
 * - Transparent center, no circular border, no solid fill, no recording dots or numbers
 * - GSAP quickTo GPU transforms (zero React rerenders on mouse movement)
 * - Adapts automatically via mix-blend-mode: difference across dark & warm ivory surfaces,
 *   and renders in luminous champagne gold (#C9A66B) over the solid maroon page transition
 */
export default function CustomCursor() {
  const { isSupported } = useCursor();
  const { isTransitioning } = usePageTransition();
  const location = useLocation();

  const cursorRef = useRef(null);
  const boxRef = useRef(null);
  const crosshairRef = useRef(null);
  const viewLabelRef = useRef(null);
  const playLabelRef = useRef(null);
  const stateRef = useRef({
    mode: 'default',
    targetEl: null,
    isVisible: false,
  });

  useEffect(() => {
    if (!isSupported) return undefined;

    const cursor = cursorRef.current;
    const box = boxRef.current;
    const crosshair = crosshairRef.current;
    const viewLabel = viewLabelRef.current;
    const playLabel = playLabelRef.current;
    if (!cursor || !box) return undefined;

    // Initial hidden state until mouse moves inside viewport
    gsap.set(cursor, { xPercent: -50, yPercent: -50, opacity: 0 });
    gsap.set(box, { width: 36, height: 36, scale: 1 });

    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.16, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.16, ease: 'power3.out' });
    const wTo = gsap.quickTo(box, 'width', { duration: 0.34, ease: 'power3.out' });
    const hTo = gsap.quickTo(box, 'height', { duration: 0.34, ease: 'power3.out' });

    const showLabels = (mode) => {
      if (crosshair) {
        gsap.to(crosshair, {
          opacity: mode === 'default' || mode === 'button' ? 0.85 : 0,
          scale: mode === 'default' ? 1 : 0.6,
          duration: 0.2,
          overwrite: 'auto',
        });
      }
      if (viewLabel) {
        gsap.to(viewLabel, {
          opacity: mode === 'view' ? 1 : 0,
          scale: mode === 'view' ? 1 : 0.85,
          duration: 0.22,
          overwrite: 'auto',
        });
      }
      if (playLabel) {
        gsap.to(playLabel, {
          opacity: mode === 'play' ? 1 : 0,
          scale: mode === 'play' ? 1 : 0.85,
          duration: 0.22,
          overwrite: 'auto',
        });
      }
    };

    const resetToDefault = () => {
      stateRef.current.mode = 'default';
      stateRef.current.targetEl = null;
      wTo(36);
      hTo(36);
      showLabels('default');
    };

    const updateTarget = (clientX, clientY, hoveredEl) => {
      if (!hoveredEl) {
        if (stateRef.current.mode !== 'default') resetToDefault();
        xTo(clientX);
        yTo(clientY);
        return;
      }

      // Restore native cursor over text inputs
      if (
        hoveredEl.closest('input, textarea, select, [data-cursor="none"]')
      ) {
        gsap.to(cursor, { opacity: 0, duration: 0.15, overwrite: 'auto' });
        stateRef.current.isVisible = false;
        return;
      } else if (!stateRef.current.isVisible) {
        gsap.to(cursor, { opacity: 1, duration: 0.2, overwrite: 'auto' });
        stateRef.current.isVisible = true;
      }

      const trigger = hoveredEl.closest('[data-cursor]');
      const mode = trigger ? trigger.getAttribute('data-cursor') : 'default';

      if (mode === 'nav' && trigger) {
        const rect = trigger.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const pullX = centerX + (clientX - centerX) * 0.22;
        const pullY = centerY + (clientY - centerY) * 0.22;

        stateRef.current.mode = 'nav';
        stateRef.current.targetEl = trigger;
        xTo(pullX);
        yTo(pullY);
        wTo(Math.max(44, rect.width + 20));
        hTo(Math.max(30, rect.height + 12));
        showLabels('nav');
        return;
      }

      if (mode === 'button' && trigger) {
        const rect = trigger.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const pullX = centerX + (clientX - centerX) * 0.28;
        const pullY = centerY + (clientY - centerY) * 0.28;

        stateRef.current.mode = 'button';
        stateRef.current.targetEl = trigger;
        xTo(pullX);
        yTo(pullY);
        wTo(Math.max(48, rect.width + 18));
        hTo(Math.max(38, rect.height + 14));
        showLabels('button');
        return;
      }

      if (mode === 'view') {
        stateRef.current.mode = 'view';
        stateRef.current.targetEl = trigger;
        xTo(clientX);
        yTo(clientY);
        wTo(76);
        hTo(76);
        showLabels('view');
        return;
      }

      if (mode === 'play') {
        stateRef.current.mode = 'play';
        stateRef.current.targetEl = trigger;
        xTo(clientX);
        yTo(clientY);
        wTo(82);
        hTo(82);
        showLabels('play');
        return;
      }

      if (stateRef.current.mode !== 'default') {
        resetToDefault();
      }
      xTo(clientX);
      yTo(clientY);
    };

    const handlePointerMove = (e) => {
      if (!stateRef.current.isVisible) {
        gsap.set(cursor, { x: e.clientX, y: e.clientY });
        gsap.to(cursor, { opacity: 1, duration: 0.22, overwrite: 'auto' });
        stateRef.current.isVisible = true;
      }
      const hoveredEl = document.elementFromPoint(e.clientX, e.clientY);
      updateTarget(e.clientX, e.clientY, hoveredEl);
    };

    const handlePointerDown = () => {
      // Simulate crisp camera autofocus lock pulse
      gsap.killTweensOf(box, 'scale');
      gsap
        .timeline()
        .to(box, { scale: 0.8, duration: 0.085, ease: 'power2.out' })
        .to(box, { scale: 1, duration: 0.24, ease: 'back.out(2.2)' });
    };

    const handleMouseLeave = () => {
      stateRef.current.isVisible = false;
      gsap.to(cursor, { opacity: 0, duration: 0.2, overwrite: 'auto' });
    };

    const handleMouseEnter = () => {
      stateRef.current.isVisible = true;
      gsap.to(cursor, { opacity: 1, duration: 0.2, overwrite: 'auto' });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isSupported]);

  // Reset hover sizing on route changes and keep cursor visible during maroon curtain transitions
  useEffect(() => {
    if (!isSupported || !boxRef.current) return;
    stateRef.current.mode = 'default';
    stateRef.current.targetEl = null;
    gsap.to(boxRef.current, { width: 36, height: 36, scale: 1, duration: 0.25, ease: 'power3.out' });
    if (crosshairRef.current) gsap.to(crosshairRef.current, { opacity: 0.85, scale: 1, duration: 0.2 });
    if (viewLabelRef.current) gsap.to(viewLabelRef.current, { opacity: 0, duration: 0.15 });
    if (playLabelRef.current) gsap.to(playLabelRef.current, { opacity: 0, duration: 0.15 });
    if (isTransitioning && cursorRef.current && stateRef.current.isVisible) {
      gsap.to(cursorRef.current, { opacity: 1, duration: 0.15, overwrite: 'auto' });
    }
  }, [location.pathname, isTransitioning, isSupported]);

  if (!isSupported) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[9999] pointer-events-none select-none transition-colors duration-200 ${
        isTransitioning
          ? 'text-[#C9A66B]'
          : 'mix-blend-difference text-white'
      }`}
    >
      <div
        ref={boxRef}
        className="relative flex items-center justify-center"
        style={{ width: 36, height: 36 }}
      >
        {/* Top-Left Corner Bracket */}
        <span className="absolute top-0 left-0 w-[9px] h-[9px] border-t-[1.5px] border-l-[1.5px] border-current" />
        {/* Top-Right Corner Bracket */}
        <span className="absolute top-0 right-0 w-[9px] h-[9px] border-t-[1.5px] border-r-[1.5px] border-current" />
        {/* Bottom-Left Corner Bracket */}
        <span className="absolute bottom-0 left-0 w-[9px] h-[9px] border-b-[1.5px] border-l-[1.5px] border-current" />
        {/* Bottom-Right Corner Bracket */}
        <span className="absolute bottom-0 right-0 w-[9px] h-[9px] border-b-[1.5px] border-r-[1.5px] border-current" />

        {/* Subtle Center Crosshair */}
        <span
          ref={crosshairRef}
          className="relative w-[7px] h-[7px] flex items-center justify-center opacity-85"
        >
          <span className="absolute w-full h-[1px] bg-current" />
          <span className="absolute h-full w-[1px] bg-current" />
        </span>

        {/* Portfolio Image Hover Label */}
        <span
          ref={viewLabelRef}
          className="absolute inset-0 flex items-center justify-center opacity-0 text-[10px] font-medium tracking-[0.22em] uppercase"
        >
          VIEW
        </span>

        {/* Playable Video Hover Indicator */}
        <span
          ref={playLabelRef}
          className="absolute inset-0 flex flex-col items-center justify-center gap-1 opacity-0"
        >
          <svg
            width="10"
            height="12"
            viewBox="0 0 10 12"
            fill="currentColor"
            aria-hidden="true"
          >
            <polygon points="1,1 9,6 1,11" />
          </svg>
          <span className="text-[9px] font-medium tracking-[0.22em] uppercase">
            PLAY
          </span>
        </span>
      </div>
    </div>
  );
}
