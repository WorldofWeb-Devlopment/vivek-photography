import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowDown, Pause, Play } from 'lucide-react';
import AnimatedHeading from './AnimatedHeading';
import heroReelVideo from '../assets/videos/hero-reel.mp4';
import heroBrideImg from '../assets/images/hero-bride.webp';
import { prefersReducedMotion } from '../hooks/useScrollAnimation';

gsap.registerPlugin(useGSAP);

/**
 * Home Hero Section
 * - Near-black (#101010) editorial canvas
 * - Right-aligned cinematic Tamil wedding film (70-80% width on desktop)
 * - Oversized left display typography intentionally overlapping media
 * - Minimal viewfinder frame accents (zero timecodes, timers, or REC dots)
 * - Accessible pause/play video toggle & subtle scroll indicator
 */
export default function Hero({ ready = true }) {
  const sectionRef = useRef(null);
  const mediaWrapperRef = useRef(null);
  const videoRef = useRef(null);
  const accentRef = useRef(null);
  const metaRef = useRef(null);
  const scrollCueRef = useRef(null);

  const [isPaused, setIsPaused] = useState(false);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPaused(false);
    } else {
      vid.pause();
      setIsPaused(true);
    }
  };

  useGSAP(
    () => {
      const mediaEl = mediaWrapperRef.current;
      if (!mediaEl || !ready) return;

      const vid = videoRef.current;
      if (prefersReducedMotion()) {
        if (vid) {
          vid.pause();
          setIsPaused(true);
        }
        gsap.set([mediaEl, accentRef.current, metaRef.current, scrollCueRef.current], {
          clearProps: 'all',
          opacity: 1,
          clipPath: 'none',
        });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        mediaEl,
        { clipPath: 'inset(0% 0% 0% 100%)', scale: 1.07 },
        { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.25 },
        0.08
      );

      if (accentRef.current) {
        tl.fromTo(
          accentRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85 },
          0.35
        );
      }

      if (metaRef.current) {
        tl.fromTo(
          metaRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          0.45
        );
      }

      if (scrollCueRef.current) {
        tl.fromTo(
          scrollCueRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          0.55
        );
      }
    },
    { scope: sectionRef, dependencies: [ready] }
  );

  return (
    <section
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative min-h-[100dvh] w-full bg-[#101010] text-[#FAF6ED] overflow-hidden flex flex-col justify-between pt-24 pb-8 sm:pt-28 sm:pb-10 lg:pt-32 lg:pb-12 editorial-grain"
    >
      {/* Subtle Top Vignette to preserve navbar contrast over hero media */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-32 z-10 bg-gradient-to-b from-[#101010]/70 to-transparent"
      />

      {/* Right-aligned Cinematic Wedding Media Canvas (70–78% width on desktop) */}
      <div className="relative flex-1 flex items-center w-full mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
        <div
          ref={mediaWrapperRef}
          onClick={togglePlayback}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              togglePlayback();
            }
          }}
          aria-label={isPaused ? 'Resume wedding hero film' : 'Pause wedding hero film'}
          data-cursor="play"
          className="clip-reveal-media group relative w-full lg:w-[75%] xl:w-[77%] ml-auto aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/10] max-h-[76dvh] overflow-hidden bg-[#181615]"
        >
          <video
            ref={videoRef}
            src={heroReelVideo}
            poster={heroBrideImg}
            muted
            autoPlay
            loop
            playsInline
            preload="metadata"
            aria-label="Cinematic South Indian wedding highlights reel"
            className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
          />

          {/* Subtle Editorial Scrim on Left Edge for Headline Legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#101010]/80 via-[#101010]/25 to-transparent lg:from-[#101010]/75 lg:via-[#101010]/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101010]/65 via-transparent to-[#101010]/30"
          />

          {/* Subtle Viewfinder Corner Brackets (strictly minimal, zero HUD text) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 h-3 w-3 border-t border-l border-[#FAF6ED]/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 h-3 w-3 border-t border-r border-[#FAF6ED]/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l border-[#FAF6ED]/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r border-[#FAF6ED]/35"
          />

          {/* Accessible Video Playback Control */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              togglePlayback();
            }}
            data-cursor="button"
            aria-label={isPaused ? 'Play background wedding film' : 'Pause background wedding film'}
            className="absolute bottom-5 right-5 z-20 inline-flex h-10 w-10 items-center justify-center border border-[#FAF6ED]/30 bg-[#101010]/55 text-[#FAF6ED] backdrop-blur-[2px] transition-colors hover:border-[#C9A66B] hover:text-[#C9A66B]"
          >
            {isPaused ? (
              <Play className="h-3.5 w-3.5 translate-x-[1px]" strokeWidth={1.75} />
            ) : (
              <Pause className="h-3.5 w-3.5" strokeWidth={1.75} />
            )}
          </button>
        </div>

        {/* Oversized Editorial Heading Intentionally Overlapping Media From Left */}
        <div className="pointer-events-none absolute left-5 right-5 sm:left-8 sm:right-8 lg:left-12 lg:right-auto bottom-10 sm:bottom-14 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 z-20 max-w-full">
          <div ref={accentRef} className="mb-2 sm:mb-3 opacity-0">
            <span className="font-handwritten text-2xl sm:text-3xl lg:text-4xl text-[#C9A66B] tracking-normal inline-block -rotate-2">
              Every love has a story.
            </span>
          </div>

          <AnimatedHeading
            as="h1"
            lines={['TIMELESS', 'MOMENTS.']}
            className="heading-hero text-[#FAF6ED] drop-shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
            scrollTrigger={false}
            delay={0.14}
            stagger={0.09}
            ready={ready}
          />
        </div>
      </div>

      {/* Bottom Supporting Row */}
      <div className="relative z-20 mx-auto mt-6 w-full max-w-[1800px] px-5 sm:px-8 lg:px-12 flex flex-wrap items-end justify-between gap-4">
        <div ref={metaRef} className="opacity-0 flex flex-col gap-0.5">
          <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#FAF6ED]">
            Wedding Photography &amp; Films
          </p>
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#A6A6A6]">
            Tamil Nadu, India
          </p>
        </div>

        <div
          ref={scrollCueRef}
          className="opacity-0 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#A6A6A6]"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#C9A66B]" strokeWidth={1.5} />
        </div>
      </div>
    </section>
  );
}
