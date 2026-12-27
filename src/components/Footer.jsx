import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../data/siteConfig';
import { usePageTransition } from '../hooks/usePageTransition';
import { prefersReducedMotion } from '../hooks/useScrollAnimation';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

/**
 * Oversized Cinematic Black Footer
 * Features masked bottom reveal for VIVEK PHOTOGRAPHY., configurable contact links,
 * navigation shortcuts, and smooth Back-to-Top trigger.
 */
export default function Footer() {
  const footerRef = useRef(null);
  const { scrollToTop } = usePageTransition();
  const whatsappUrl = getWhatsAppUrl();

  useEffect(() => {
    const el = footerRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const wordmarkLines = el.querySelectorAll('.footer-wordmark-line');
      const columns = el.querySelectorAll('.footer-reveal-col');

      if (wordmarkLines.length) {
        gsap.fromTo(
          wordmarkLines,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.0,
            stagger: 0.1,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      if (columns.length) {
        gsap.fromTo(
          columns,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      data-nav-theme="dark"
      className="relative bg-[#101010] text-[#FAF6ED] pt-20 pb-10 sm:pt-28 sm:pb-12 border-t border-[#FAF6ED]/15 overflow-hidden"
    >
      <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
        {/* Top Metadata & Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 sm:pb-24">
          <div className="footer-reveal-col lg:col-span-4 flex flex-col gap-3">
            <p className="font-handwritten text-2xl sm:text-3xl text-[#C9A66B]">
              Let&apos;s preserve what matters most.
            </p>
            <p className="text-sm leading-relaxed text-[#A6A6A6] max-w-sm">
              Cinematic Tamil Nadu wedding photography and films—rooted in emotion, light,
              and honest human stories.
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-[#FAF6ED]/80 mt-2">
              {siteConfig.location}
            </p>
          </div>

          <div className="footer-reveal-col lg:col-span-3 lg:col-start-6 flex flex-col gap-3">
            <h2 className="text-[11px] uppercase tracking-[0.22em] text-[#A6A6A6] mb-1">
              Navigation
            </h2>
            <ul className="flex flex-col gap-2.5">
              {siteConfig.navLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    data-cursor="nav"
                    className="editorial-link text-xs uppercase tracking-[0.2em] text-[#FAF6ED] hover:text-[#C9A66B] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-reveal-col lg:col-span-3 flex flex-col gap-3">
            <h2 className="text-[11px] uppercase tracking-[0.22em] text-[#A6A6A6] mb-1">
              Connect
            </h2>
            <ul className="flex flex-col gap-2.5 text-xs uppercase tracking-[0.18em]">
              <li>
                {siteConfig.contact.instagramUrl ? (
                  <a
                    href={siteConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="nav"
                    className="editorial-link text-[#FAF6ED] hover:text-[#C9A66B] transition-colors"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    data-cursor="nav"
                    className="editorial-link text-[#A6A6A6] hover:text-[#FAF6ED] transition-colors"
                  >
                    <span>Instagram (Configure Profile)</span>
                  </Link>
                )}
              </li>
              <li>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="nav"
                    className="editorial-link text-[#FAF6ED] hover:text-[#C9A66B] transition-colors"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    data-cursor="nav"
                    className="editorial-link text-[#A6A6A6] hover:text-[#FAF6ED] transition-colors"
                  >
                    <span>WhatsApp (Configure Number)</span>
                  </Link>
                )}
              </li>
              <li>
                {siteConfig.contact.email ? (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    data-cursor="nav"
                    className="editorial-link text-[#FAF6ED] hover:text-[#C9A66B] transition-colors"
                  >
                    <span>{siteConfig.contact.email}</span>
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    data-cursor="nav"
                    className="editorial-link text-[#A6A6A6] hover:text-[#FAF6ED] transition-colors"
                  >
                    <span>Email (Configure Studio Inbox)</span>
                  </Link>
                )}
              </li>
            </ul>
          </div>

          <div className="footer-reveal-col lg:col-span-1 flex lg:justify-end items-start">
            <MagneticButton
              type="button"
              onClick={() => scrollToTop(false)}
              cursorType="button"
              aria-label="Back to top"
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#FAF6ED] hover:text-[#C9A66B] transition-colors"
            >
              <span>Top</span>
              <span className="inline-flex h-8 w-8 items-center justify-center border border-[#FAF6ED]/25 transition-all duration-300 group-hover:border-[#C9A66B] group-hover:-translate-y-1">
                <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.6} />
              </span>
            </MagneticButton>
          </div>
        </div>

        {/* Oversized Wordmark */}
        <div className="border-t border-[#FAF6ED]/15 pt-10 pb-8">
          <div aria-label="Vivek Photography" className="heading-footer select-none">
            <span className="line-mask">
              <span className="footer-wordmark-line block text-[#FAF6ED]">VIVEK</span>
            </span>
            <span className="line-mask">
              <span className="footer-wordmark-line block text-[#FAF6ED]/90">
                PHOTOGRAPHY.
              </span>
            </span>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#FAF6ED]/10 text-[11px] uppercase tracking-[0.18em] text-[#A6A6A6]">
          <p>
            &copy; {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <p>Handcrafted for Tamil Nadu Wedding Stories</p>
        </div>
      </div>
    </footer>
  );
}
