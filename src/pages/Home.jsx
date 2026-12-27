import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import Hero from '../components/Hero';
import AnimatedHeading from '../components/AnimatedHeading';
import FeaturedWork from '../components/FeaturedWork';
import MagneticButton from '../components/MagneticButton';
import Footer from '../components/Footer';
import introBlessingImg from '../assets/images/intro-blessing.webp';
import { usePageTransition } from '../hooks/usePageTransition';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { prefersReducedMotion } from '../hooks/useScrollAnimation';

gsap.registerPlugin(ScrollTrigger);

export default function Home({ isOutgoing = false }) {
  const { isCurtainCovering } = usePageTransition();
  const ready = !isOutgoing && !isCurtainCovering;

  useDocumentMeta({
    title: 'Vivek Photography — Wedding Photography & Films, Tamil Nadu',
    description:
      'Cinematic South Indian wedding photography and wedding films by Vivek Photography, based in Tamil Nadu, India.',
  });

  const introSectionRef = useRef(null);
  const introPhotoWrapRef = useRef(null);
  const introPhotoRef = useRef(null);

  useEffect(() => {
    if (isOutgoing) return undefined;
    const section = introSectionRef.current;
    const wrap = introPhotoWrapRef.current;
    const img = introPhotoRef.current;
    if (!section || !wrap || !img || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrap,
        { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.1 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        img,
        { yPercent: -6, scale: 1.08 },
        {
          yPercent: 6,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [isOutgoing]);

  return (
    <main className="w-full overflow-x-clip">
      {/* 01. Fullscreen Cinematic Hero (Dark) */}
      <Hero ready={ready} />

      {/* 02. Warm Ivory Editorial Introduction */}
      <section
        ref={introSectionRef}
        data-nav-theme="light"
        className="relative bg-[#FAF6ED] text-[#101010] py-24 sm:py-32 lg:py-44"
      >
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
            {/* Left Oversized Headline & Editorial Statement */}
            <div className="lg:col-span-7 flex flex-col gap-8 sm:gap-10">
              <AnimatedHeading
                as="h2"
                lines={["WE DON'T JUST", 'TAKE PHOTOS.', 'WE PRESERVE', 'FEELINGS.']}
                className="heading-section text-[#101010]"
                accentLineIndex={3}
                accentRender={() => (
                  <span className="relative inline-block">
                    <span className="font-handwritten normal-case font-semibold text-[#781F32] tracking-normal text-[clamp(3.6rem,10.5vw,11.5rem)] leading-[0.82] inline-block -rotate-2">
                      Feelings.
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 280 20"
                      className="mt-1 h-3 w-full text-[#781F32]/65"
                      fill="none"
                    >
                      <path
                        d="M3 14C68 5 186 2 277 10"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                )}
              />

              <div className="max-w-lg flex flex-col gap-7 lg:pl-2">
                <p className="text-base sm:text-lg leading-relaxed text-[#101010]/80">
                  From the quiet moments before the ceremony to the celebrations that bring
                  families together, we capture the emotions that make your story uniquely
                  yours.
                </p>

                <div>
                  <MagneticButton
                    as={Link}
                    to="/about"
                    cursorType="button"
                    className="editorial-link text-xs font-semibold uppercase tracking-[0.22em] text-[#781F32] hover:text-[#101010] transition-colors"
                  >
                    <span>More About Us</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
                  </MagneticButton>
                </div>
              </div>
            </div>

            {/* Right Asymmetrical Candid Tamil Wedding Photograph */}
            <div className="lg:col-span-5 lg:mt-20">
              <div
                ref={introPhotoWrapRef}
                data-cursor="view"
                className="clip-reveal-media relative aspect-[3/4] w-full overflow-hidden bg-[#181615]"
              >
                <img
                  ref={introPhotoRef}
                  src={introBlessingImg}
                  alt="Parents affectionately blessing a Tamil bride and groom in traditional wedding silk and veshti"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-[#101010]/60">
                <span className="font-handwritten text-xl normal-case tracking-normal text-[#781F32]">
                  Quiet blessings in morning light
                </span>
                <span>Tamil Nadu</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Featured Wedding Stories (Dark) */}
      <FeaturedWork />

      {/* 04. Warm Ivory Studio Approach & Enquiry Strip */}
      <section
        data-nav-theme="light"
        className="relative bg-[#FAF6ED] text-[#101010] py-20 sm:py-28 lg:py-36"
      >
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="font-handwritten text-2xl sm:text-3xl text-[#781F32] mb-3">
                Planning a celebration?
              </p>
              <AnimatedHeading
                as="h2"
                lines={['CRAFTED', 'AROUND', 'YOUR STORY.']}
                className="heading-section text-[#101010]"
              />
            </div>

            <div className="lg:col-span-4 flex flex-col gap-6">
              <p className="text-sm sm:text-base leading-relaxed text-[#101010]/75">
                Whether an intimate temple muhurtham in Madurai, a heritage courtyard
                gathering in Chettinad, or a quiet dawn session in the hills—explore how we
                work or share your dates with us.
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <MagneticButton
                  as={Link}
                  to="/contact"
                  cursorType="button"
                  className="inline-flex items-center gap-3 bg-[#101010] text-[#FAF6ED] px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] transition-colors hover:bg-[#781F32]"
                >
                  <span>Book Your Date</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
                </MagneticButton>

                <MagneticButton
                  as={Link}
                  to="/services"
                  cursorType="button"
                  className="editorial-link text-xs font-semibold uppercase tracking-[0.2em] text-[#101010] hover:text-[#781F32] transition-colors"
                >
                  <span>Explore Services</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. Oversized Cinematic Black Footer */}
      <Footer />
    </main>
  );
}
