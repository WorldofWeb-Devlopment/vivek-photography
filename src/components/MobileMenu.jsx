import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { prefersReducedMotion } from '../hooks/useScrollAnimation';

/**
 * Fullscreen Editorial Mobile Navigation Overlay
 * - Staggered oversized display links
 * - Smooth open/close animation
 * - Escape key & initial focus management
 */
export default function MobileMenu({ isOpen, onClose }) {
  const overlayRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);

      if (prefersReducedMotion()) {
        gsap.set(overlay, { clipPath: 'inset(0% 0% 0% 0%)', pointerEvents: 'auto' });
      } else {
        const links = overlay.querySelectorAll('.mobile-nav-item');
        const meta = overlay.querySelector('.mobile-nav-meta');

        gsap.killTweensOf([overlay, links, meta]);
        gsap
          .timeline()
          .set(overlay, { pointerEvents: 'auto', visibility: 'visible' })
          .fromTo(
            overlay,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.65, ease: 'power4.inOut' }
          )
          .fromTo(
            links,
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.06,
              ease: 'power3.out',
            },
            '-=0.3'
          )
          .fromTo(
            meta,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
            '-=0.3'
          );
      }

      setTimeout(() => {
        firstLinkRef.current?.focus();
      }, 150);
    } else {
      document.body.style.overflow = '';
      if (prefersReducedMotion()) {
        gsap.set(overlay, {
          clipPath: 'inset(0% 0% 100% 0%)',
          pointerEvents: 'none',
          visibility: 'hidden',
        });
      } else {
        gsap.to(overlay, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.5,
          ease: 'power4.inOut',
          onComplete: () => {
            gsap.set(overlay, { pointerEvents: 'none', visibility: 'hidden' });
          },
        });
      }
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      id="mobile-navigation-drawer"
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      aria-hidden={!isOpen}
      style={{
        clipPath: 'inset(100% 0% 0% 0%)',
        visibility: 'hidden',
        pointerEvents: 'none',
      }}
      className="md:hidden fixed inset-0 z-40 flex flex-col justify-between bg-[#101010] text-[#FAF6ED] px-6 pt-28 pb-10 overflow-y-auto"
    >
      <div className="flex flex-col gap-3">
        <p className="font-handwritten text-2xl text-[#C9A66B] mb-2">
          Every love has a story.
        </p>

        <nav aria-label="Mobile Menu Links">
          <ul className="flex flex-col gap-1">
            {siteConfig.navLinks.map((item, idx) => (
              <li key={item.path} className="overflow-hidden">
                <NavLink
                  ref={idx === 0 ? firstLinkRef : undefined}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `mobile-nav-item inline-flex items-baseline gap-3 py-1.5 font-display text-[clamp(2.5rem,11vw,4rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.05em] transition-colors ${
                      isActive ? 'text-[#C9A66B]' : 'text-[#FAF6ED] hover:text-[#C9A66B]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-5 h-5 opacity-55" strokeWidth={1.5} />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mobile-nav-meta border-t border-[#FAF6ED]/15 pt-6 flex flex-col gap-2 text-xs tracking-[0.12em] uppercase text-[#A6A6A6]">
        <p className="text-[#FAF6ED]">{siteConfig.tagline}</p>
        <p>{siteConfig.location}</p>
        {siteConfig.contact.email && (
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="text-[#C9A66B] underline underline-offset-4 mt-1"
          >
            {siteConfig.contact.email}
          </a>
        )}
      </div>
    </div>
  );
}
