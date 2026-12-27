import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import AnimatedHeading from './AnimatedHeading';
import MagneticButton from './MagneticButton';
import { getFeaturedProjects } from '../data/projects';
import { prefersReducedMotion } from '../hooks/useScrollAnimation';

gsap.registerPlugin(ScrollTrigger);

/**
 * Featured Wedding Stories Section (Home Page)
 * Asymmetrical editorial composition alternating large landscape frames,
 * vertical bridal portraits, and full-width panoramic wedding frames.
 */
export default function FeaturedWork() {
  const sectionRef = useRef(null);
  const featured = getFeaturedProjects();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const frames = el.querySelectorAll('.featured-story-card');
      frames.forEach((frame) => {
        const media = frame.querySelector('.clip-reveal-media');
        if (media) {
          gsap.fromTo(
            media,
            { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.05 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              duration: 1.05,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: frame,
                start: 'top 84%',
                once: true,
              },
            }
          );
        }
      });
    }, el);

    return () => ctx.revert();
  }, []);

  // Intentional asymmetric grid classes mapped by project position
  const gridPlacement = [
    'lg:col-span-7',
    'lg:col-span-4 lg:col-start-9 lg:mt-24',
    'lg:col-span-8 lg:mt-8',
    'lg:col-span-4 lg:mt-28',
    'lg:col-span-6 lg:col-start-2 lg:mt-6',
    'lg:col-span-12 lg:mt-10',
  ];

  return (
    <section
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative bg-[#101010] text-[#FAF6ED] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 sm:pb-24 border-b border-[#FAF6ED]/15">
          <div>
            <p className="font-handwritten text-2xl sm:text-3xl text-[#C9A66B] mb-2">
              Curated Tamil Nadu Celebrations
            </p>
            <AnimatedHeading
              as="h2"
              lines={['SELECTED', 'STORIES.']}
              className="heading-section text-[#FAF6ED]"
            />
          </div>

          <div className="max-w-sm flex flex-col gap-5">
            <p className="text-sm leading-relaxed text-[#A6A6A6]">
              Sample editorial wedding stories crafted around heritage temples, sunlit
              courtyards, coconut groves, and unhurried human connection.
            </p>
            <div>
              <MagneticButton
                as={Link}
                to="/work"
                cursorType="button"
                className="editorial-link text-xs uppercase tracking-[0.2em] font-medium text-[#FAF6ED] hover:text-[#C9A66B] transition-colors"
              >
                <span>View All Stories</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="mt-14 sm:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-16 md:gap-x-8 lg:gap-x-10 lg:gap-y-20 items-start">
          {featured.map((project, idx) => (
            <article
              key={project.id}
              className={`featured-story-card group ${gridPlacement[idx] || 'lg:col-span-6'}`}
            >
              <Link
                to={`/work/${project.slug}`}
                data-cursor="view"
                className="block focus-visible:outline-[#C9A66B]"
              >
                <div
                  className={`story-frame clip-reveal-media relative overflow-hidden bg-[#181615] ${project.aspectRatio}`}
                >
                  <img
                    src={project.coverImage}
                    alt={project.alt}
                    loading="lazy"
                    decoding="async"
                    className={`story-frame-img h-full w-full object-cover ${
                      project.id === '06' ? 'object-[center_26%]' : 'object-center'
                    }`}
                  />

                  {/* Subtle Dark Hover Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#101010]/0 transition-colors duration-500 group-hover:bg-[#101010]/25"
                  />

                  {/* Subtle Project Hover Title Reveal (Desktop) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-[#101010]/75 via-[#101010]/20 to-transparent opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 hidden lg:flex items-end justify-between"
                  >
                    <span className="font-handwritten text-2xl text-[#C9A66B]">
                      {project.note}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-[#FAF6ED]" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Editorial Caption Below Media */}
                <div className="mt-4 sm:mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[11px] font-medium tracking-[0.2em] text-[#C9A66B]">
                      {project.id}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.03em] text-[#FAF6ED] transition-colors duration-300 group-hover:text-[#C9A66B]">
                      {project.couple}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#A6A6A6]">
                    <span>{project.location}</span>
                    <span aria-hidden="true" className="text-[#781F32]">
                      /
                    </span>
                    <span className="text-[#FAF6ED]/80">{project.category}</span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* Bottom View All Stories Row */}
        <div className="mt-20 sm:mt-28 flex justify-center lg:justify-end">
          <MagneticButton
            as={Link}
            to="/work"
            cursorType="button"
            className="inline-flex items-center gap-3 border border-[#FAF6ED]/25 px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#FAF6ED] transition-colors duration-300 hover:border-[#C9A66B] hover:bg-[#FAF6ED] hover:text-[#101010]"
          >
            <span>View All Stories</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
