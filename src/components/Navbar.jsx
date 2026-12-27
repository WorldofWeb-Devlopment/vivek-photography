import { useEffect, useState, useCallback, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { usePageTransition } from '../hooks/usePageTransition';
import MobileMenu from './MobileMenu';

/**
 * Persistent Fixed Minimal Editorial Navbar
 * Automatically adapts foreground contrast between dark (#101010) and warm ivory (#FAF6ED)
 * sections by inspecting [data-nav-theme] sections passing behind the top navigation bar.
 */
export default function Navbar() {
  const location = useLocation();
  const { displayedLocation, isTransitioning } = usePageTransition();
  const [navTheme, setNavTheme] = useState('dark');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const rafRef = useRef(null);

  const detectSectionTheme = useCallback(() => {
    const scrollTop = window.scrollY || window.pageYOffset || 0;
    setIsScrolled(scrollTop > 24);

    // Sample vertical strip behind navbar (y = 40px)
    const sampleY = 40;
    const themedSections = document.querySelectorAll('[data-nav-theme]');
    let detected = 'dark';

    for (const section of themedSections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= sampleY && rect.bottom >= sampleY) {
        detected = section.getAttribute('data-nav-theme') || 'dark';
        break;
      }
    }

    setNavTheme(detected);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(detectSectionTheme);
    };

    detectSectionTheme();
    const rafCheck = requestAnimationFrame(detectSectionTheme);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafCheck);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [displayedLocation, isTransitioning, detectSectionTheme]);

  // Close mobile menu automatically on route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isLightSurface = navTheme === 'light' && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
          isLightSurface ? 'text-[#101010]' : 'text-[#FAF6ED]'
        }`}
      >
        {/* Subtle readability mist when scrolled without adding a boxed card container */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
            isScrolled
              ? isLightSurface
                ? 'opacity-90 bg-gradient-to-b from-[#FAF6ED]/90 via-[#FAF6ED]/55 to-transparent'
                : 'opacity-90 bg-gradient-to-b from-[#101010]/85 via-[#101010]/45 to-transparent'
              : 'opacity-0'
          }`}
        />

        <nav
          aria-label="Primary Navigation"
          className="relative mx-auto flex w-full max-w-[1800px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12 lg:py-6"
        >
          {/* Left Wordmark */}
          <NavLink
            to="/"
            data-cursor="nav"
            aria-label="Vivek Photography Home"
            className="group relative inline-flex items-center gap-2.5 py-1 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em]"
          >
            <span className="inline-flex h-4 w-4 items-center justify-center relative" aria-hidden="true">
              <span className="absolute top-0 left-0 h-1.5 w-1.5 border-t border-l border-current transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="absolute top-0 right-0 h-1.5 w-1.5 border-t border-r border-current transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="absolute bottom-0 left-0 h-1.5 w-1.5 border-b border-l border-current transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:translate-y-0.5" />
              <span className="absolute bottom-0 right-0 h-1.5 w-1.5 border-b border-r border-current transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </span>
            <span className="font-display font-bold tracking-[0.14em]">
              {siteConfig.brandShort}
            </span>
          </NavLink>

          {/* Desktop Navigation Links */}
          <ul className="hidden md:flex items-center gap-7 lg:gap-11">
            {siteConfig.navLinks.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  data-cursor="nav"
                  className={({ isActive }) =>
                    `editorial-link py-1 text-[11px] lg:text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300 hover:-translate-y-[1px] ${
                      isActive
                        ? 'is-active opacity-100'
                        : 'opacity-75 hover:opacity-100'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <span className="inline-flex items-center gap-1.5">
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className={`h-1 w-1 rounded-full ${
                            isLightSurface ? 'bg-[#781F32]' : 'bg-[#C9A66B]'
                          }`}
                        />
                      )}
                      <span>{item.label}</span>
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile Minimal Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden relative z-50 flex h-10 w-10 items-center justify-center focus-visible:outline-[#C9A66B]"
          >
            <span className="flex w-6 flex-col items-end gap-[6px]">
              <span
                className={`block h-[1.5px] bg-current transition-all duration-300 ease-out ${
                  mobileOpen ? 'w-6 translate-y-[3.75px] rotate-45' : 'w-6'
                }`}
              />
              <span
                className={`block h-[1.5px] bg-current transition-all duration-300 ease-out ${
                  mobileOpen ? 'w-6 -translate-y-[3.75px] -rotate-45' : 'w-4'
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
