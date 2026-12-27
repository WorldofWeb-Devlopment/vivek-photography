import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../hooks/useScrollAnimation';

gsap.registerPlugin(ScrollTrigger);

/**
 * Masked line-by-line editorial heading reveal.
 * Renders crisp overflow-hidden lines and animates either immediately on trigger
 * or on ScrollTrigger enter.
 */
export default function AnimatedHeading({
  lines = [],
  as: Tag = 'h2',
  className = '',
  lineClassName = '',
  delay = 0,
  stagger = 0.08,
  scrollTrigger = true,
  triggerStart = 'top 86%',
  accentLineIndex = -1,
  accentRender = null,
  ready = true,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const innerLines = el.querySelectorAll('.line-mask-inner');
    if (!innerLines.length) return undefined;

    if (prefersReducedMotion()) {
      gsap.set(innerLines, { yPercent: 0, opacity: 1 });
      return undefined;
    }

    if (!ready) {
      if (!scrollTrigger) {
        gsap.set(innerLines, { yPercent: 112, opacity: 0.001 });
      }
      return undefined;
    }

    const ctx = gsap.context(() => {
      const animConfig = {
        yPercent: 0,
        opacity: 1,
        duration: 0.95,
        stagger,
        delay,
        ease: 'power4.out',
      };

      if (scrollTrigger) {
        animConfig.scrollTrigger = {
          trigger: el,
          start: triggerStart,
          once: true,
        };
      }

      gsap.fromTo(
        innerLines,
        { yPercent: 112, opacity: 0.001 },
        animConfig
      );
    }, el);

    return () => ctx.revert();
  }, [delay, stagger, scrollTrigger, triggerStart, ready, lines.length]);

  return (
    <Tag ref={containerRef} className={className}>
      {lines.map((line, index) => (
        <span key={`${index}-${String(line)}`} className={`line-mask ${lineClassName}`}>
          <span className="line-mask-inner">
            {index === accentLineIndex && accentRender ? accentRender(line) : line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
