import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../hooks/useScrollAnimation';

/**
 * Magnetic interactive wrapper that subtly draws the control toward the pointer
 * on fine-pointer desktops while integrating with the custom camera focus cursor.
 */
export default function MagneticButton({
  children,
  as: Component = 'button',
  className = '',
  cursorType = 'button',
  strength = 0.28,
  ...rest
}) {
  const buttonRef = useRef(null);

  useEffect(() => {
    const el = buttonRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return undefined;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
      xTo(offsetX);
      yTo(offsetY);
    };

    const handleLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);

    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, [strength]);

  return (
    <Component
      ref={buttonRef}
      data-cursor={cursorType}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
}
