import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowUpRight, Plus } from 'lucide-react';
import { servicesData } from '../data/services';
import MagneticButton from './MagneticButton';
import { prefersReducedMotion } from '../hooks/useScrollAnimation';

/**
 * Interactive Services Accordion
 * - Warm ivory (#FAF6ED) editorial layout with crisp black typography
 * - Desktop: Hovering any row previews its image in the sticky editorial frame;
 *   clicking expands smooth description & locks the active photography preview.
 * - Mobile: Displays the corresponding photograph cleanly inside the expanded panel.
 * - Zero invented prices.
 */
export default function ServiceAccordion() {
  const [openIndex, setOpenIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const previewImgRef = useRef(null);

  const activePreviewIndex = hoveredIndex !== null ? hoveredIndex : openIndex !== null ? openIndex : 0;
  const activeService = servicesData[activePreviewIndex] || servicesData[0];

  useEffect(() => {
    const img = previewImgRef.current;
    if (!img || prefersReducedMotion()) return;
    gsap.fromTo(
      img,
      { opacity: 0.45, scale: 1.04 },
      { opacity: 1, scale: 1, duration: 0.55, ease: 'power3.out', overwrite: 'auto' }
    );
  }, [activePreviewIndex]);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      {/* Accordion Rows Column */}
      <div className="lg:col-span-7 border-t border-[#101010]/20">
        {servicesData.map((service, index) => {
          const isOpen = openIndex === index;
          const panelId = `service-panel-${service.id}`;
          const buttonId = `service-trigger-${service.id}`;

          return (
            <div
              key={service.id}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="border-b border-[#101010]/20 transition-colors duration-300"
            >
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
                data-cursor="button"
                className="group w-full py-6 sm:py-8 flex items-center justify-between gap-6 text-left focus-visible:outline-[#781F32]"
              >
                <div className="flex items-baseline gap-4 sm:gap-7">
                  <span className="text-[11px] font-medium tracking-[0.2em] text-[#781F32]">
                    {service.number}
                  </span>
                  <h2
                    className={`font-display text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-2 ${
                      isOpen ? 'text-[#781F32]' : 'text-[#101010]'
                    }`}
                  >
                    {service.title}
                  </h2>
                </div>

                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center border border-[#101010]/25 transition-all duration-400 ${
                    isOpen
                      ? 'rotate-45 bg-[#101010] text-[#FAF6ED] border-[#101010]'
                      : 'rotate-0 text-[#101010] group-hover:border-[#781F32] group-hover:text-[#781F32]'
                  }`}
                >
                  <Plus className="w-4 h-4" strokeWidth={1.6} />
                </span>
              </button>

              {/* Smooth Accordion Panel via CSS Grid Row Transition */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="pb-8 pl-0 sm:pl-12 flex flex-col gap-6">
                    <p className="text-sm sm:text-base leading-relaxed text-[#101010]/80 max-w-xl">
                      {service.description}
                    </p>

                    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-[#101010]/65">
                      {service.highlights.map((item) => (
                        <li key={item} className="inline-flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-[#781F32]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Mobile Photography Inside Expanded Accordion */}
                    <div className="lg:hidden aspect-[4/3] w-full overflow-hidden bg-[#181615]">
                      <img
                        src={service.image}
                        alt={service.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div>
                      <MagneticButton
                        as={Link}
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        cursorType="button"
                        className="editorial-link inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#781F32] hover:text-[#101010] transition-colors"
                      >
                        <span>Enquire Now</span>
                        <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
                      </MagneticButton>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop Sticky Dedicated Media Frame */}
      <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
        <div className="relative overflow-hidden bg-[#181615] aspect-[4/5] w-full">
          <img
            ref={previewImgRef}
            key={activeService.id}
            src={activeService.image}
            alt={activeService.alt}
            className="h-full w-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#101010]/75 via-[#101010]/20 to-transparent text-[#FAF6ED]"
          >
            <p className="font-handwritten text-2xl text-[#C9A66B]">
              {activeService.number} — {activeService.title}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
