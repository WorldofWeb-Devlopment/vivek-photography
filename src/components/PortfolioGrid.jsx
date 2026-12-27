import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ArrowUpRight } from 'lucide-react';
import { projectsData, portfolioCategories } from '../data/projects';
import { prefersReducedMotion } from '../hooks/useScrollAnimation';

gsap.registerPlugin(Flip);

/**
 * Filterable Masonry / Editorial Portfolio Gallery
 * Smoothly animates filtered transitions across photography categories using GSAP Flip.
 */
export default function PortfolioGrid() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [visibleProjects, setVisibleProjects] = useState(projectsData);
  const gridRef = useRef(null);
  const flipStateRef = useRef(null);

  const handleCategoryChange = (category) => {
    if (category === selectedCategory) return;

    const grid = gridRef.current;
    const nextProjects =
      category === 'All'
        ? projectsData
        : projectsData.filter((item) => item.category === category);

    if (!grid || prefersReducedMotion()) {
      setSelectedCategory(category);
      setVisibleProjects(nextProjects);
      return;
    }

    const cards = grid.querySelectorAll('.portfolio-item');
    flipStateRef.current = Flip.getState(cards);

    gsap.to(cards, {
      opacity: 0,
      y: 14,
      duration: 0.24,
      stagger: 0.02,
      ease: 'power2.in',
      onComplete: () => {
        setSelectedCategory(category);
        setVisibleProjects(nextProjects);
      },
    });
  };

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    const cards = grid.querySelectorAll('.portfolio-item');
    if (flipStateRef.current) {
      Flip.from(flipStateRef.current, {
        duration: 0.6,
        ease: 'power3.out',
        absolute: false,
        stagger: 0.04,
      });
      flipStateRef.current = null;
    }

    gsap.fromTo(
      cards,
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out' }
    );
  }, [visibleProjects]);

  return (
    <div>
      {/* Category Filter Strip */}
      <div
        role="tablist"
        aria-label="Filter wedding stories by category"
        className="flex flex-wrap items-center gap-x-6 gap-y-3 pb-10 sm:pb-14 border-b border-[#FAF6ED]/15"
      >
        {portfolioCategories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleCategoryChange(category)}
              data-cursor="nav"
              className={`relative py-1.5 text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                active
                  ? 'text-[#C9A66B] font-semibold'
                  : 'text-[#A6A6A6] hover:text-[#FAF6ED]'
              }`}
            >
              <span>{category}</span>
              <span
                aria-hidden="true"
                className={`absolute left-0 bottom-0 h-[1px] w-full bg-[#C9A66B] transition-transform duration-300 origin-left ${
                  active ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Editorial Mixed-Ratio Gallery */}
      {visibleProjects.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-handwritten text-3xl text-[#C9A66B] mb-2">
            Stories coming soon
          </p>
          <p className="text-sm text-[#A6A6A6]">
            No projects are currently listed under {selectedCategory}.
          </p>
        </div>
      ) : (
        <div
          ref={gridRef}
          className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-12 gap-y-14 md:gap-x-8 lg:gap-x-10 lg:gap-y-20 items-start"
        >
          {visibleProjects.map((project, idx) => {
            const isPortrait =
              project.aspectRatio.includes('3/4') || project.aspectRatio.includes('4/5');
            const spanClass =
              visibleProjects.length === 1
                ? 'md:col-span-8 md:col-start-3'
                : idx % 5 === 0
                  ? 'md:col-span-7'
                  : idx % 5 === 1
                    ? 'md:col-span-5 md:mt-12'
                    : idx % 5 === 2
                      ? 'md:col-span-5'
                      : idx % 5 === 3
                        ? 'md:col-span-7 md:mt-10'
                        : 'md:col-span-12';

            return (
              <article
                key={project.id}
                data-flip-id={project.id}
                className={`portfolio-item group ${spanClass}`}
              >
                <Link
                  to={`/work/${project.slug}`}
                  data-cursor="view"
                  className="block focus-visible:outline-[#C9A66B]"
                >
                  <div
                    className={`story-frame relative overflow-hidden bg-[#181615] ${
                      idx % 5 === 4 && visibleProjects.length > 2
                        ? 'aspect-[16/9] lg:aspect-[21/9]'
                        : isPortrait
                          ? 'aspect-[3/4]'
                          : 'aspect-[16/10]'
                    }`}
                  >
                    <img
                      src={project.coverImage}
                      alt={project.alt}
                      loading={idx < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="story-frame-img h-full w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[#101010]/0 transition-colors duration-500 group-hover:bg-[#101010]/25"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#101010]/70 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100 hidden lg:flex items-center justify-between"
                    >
                      <span className="font-handwritten text-2xl text-[#C9A66B]">
                        {project.note}
                      </span>
                      <ArrowUpRight className="w-5 h-5 text-[#FAF6ED]" strokeWidth={1.5} />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-3">
                      <span className="text-[11px] font-medium tracking-[0.2em] text-[#C9A66B]">
                        {project.id}
                      </span>
                      <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.03em] text-[#FAF6ED] group-hover:text-[#C9A66B] transition-colors">
                        {project.couple}
                      </h2>
                    </div>

                    <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#A6A6A6]">
                      <span>{project.location}</span>
                      <span aria-hidden="true" className="text-[#781F32]">
                        /
                      </span>
                      <span>{project.category}</span>
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
