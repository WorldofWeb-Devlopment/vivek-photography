import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import AnimatedHeading from '../components/AnimatedHeading';
import MagneticButton from '../components/MagneticButton';
import Footer from '../components/Footer';
import heroBrideImg from '../assets/images/hero-bride.webp';
import storyMaduraiAngleImg from '../assets/images/story-madurai-angle.webp';
import serviceAlbumImg from '../assets/images/service-album.webp';
import detailVerandaLightImg from '../assets/images/detail-veranda-light.webp';
import { usePageTransition } from '../hooks/usePageTransition';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { prefersReducedMotion } from '../hooks/useScrollAnimation';

gsap.registerPlugin(ScrollTrigger);

export default function About({ isOutgoing = false }) {
  const { isCurtainCovering } = usePageTransition();
  const ready = !isOutgoing && !isCurtainCovering;
  const pageRef = useRef(null);

  useDocumentMeta({
    title: 'Behind The Lens — Vivek Photography | Tamil Nadu Studio',
    description:
      'Meet Vivek Photography—a Tamil Nadu wedding photography and filmmaking studio dedicated to unscripted human emotion and South Indian wedding culture.',
  });

  useEffect(() => {
    if (isOutgoing) return undefined;
    const el = pageRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const reveals = el.querySelectorAll('.about-clip-reveal');
      reveals.forEach((box) => {
        gsap.fromTo(
          box,
          { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.1 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: box,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [isOutgoing]);

  return (
    <main ref={pageRef} className="w-full min-h-screen overflow-x-clip">
      {/* 01. Warm Ivory Opening Section */}
      <section data-nav-theme="light" className="bg-[#FAF6ED] text-[#101010] pt-32 pb-24 sm:pt-40 sm:pb-32">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 sm:mb-20">
            <p className="font-handwritten text-2xl sm:text-3xl text-[#781F32] mb-2">
              Meet the storyteller.
            </p>
            <AnimatedHeading
              as="h1"
              lines={['BEHIND', 'THE LENS.']}
              className="heading-hero text-[#101010]"
              scrollTrigger={false}
              ready={ready}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-6">
              <div className="about-clip-reveal aspect-[4/5] sm:aspect-[4/3] w-full overflow-hidden bg-[#181615]">
                <img
                  src={detailVerandaLightImg}
                  alt="Morning light streaming across traditional South Indian heritage courtyard pillars — studio demonstration photograph"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-[#101010]/55">
                Studio Heritage Atmosphere — Replaceable with Photographer Portrait in src/pages/About.jsx
              </p>
            </div>

            <div className="lg:col-span-6 lg:pt-8 flex flex-col gap-7">
              <p className="text-xl sm:text-2xl lg:text-3xl font-display font-semibold leading-[1.2] tracking-[-0.03em] text-[#101010]">
                &ldquo;At Vivek Photography, we believe the most beautiful photographs are
                often the moments you never planned. We capture real emotions, honest
                connections and the traditions that bring people together.&rdquo;
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[#101010]/75 max-w-xl">
                Based in Tamil Nadu, India, our studio approaches every wedding with
                patience rather than choreography. Instead of pulling couples away from
                their families for hours of artificial posing, we stay close to the quiet
                in-between moments—elders wiping happy tears, jasmine braided at sunrise,
                and laughter ringing through temple corridors.
              </p>

              <div className="pt-2">
                <MagneticButton
                  as={Link}
                  to="/work"
                  cursorType="button"
                  className="editorial-link text-xs font-semibold uppercase tracking-[0.22em] text-[#781F32] hover:text-[#101010] transition-colors"
                >
                  <span>Explore Selected Stories</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Black Philosophy & Tamil Nadu Culture Section */}
      <section data-nav-theme="dark" className="bg-[#101010] text-[#FAF6ED] py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <p className="font-handwritten text-2xl sm:text-3xl text-[#C9A66B]">
                Rooted in South India
              </p>
              <AnimatedHeading
                as="h2"
                lines={['LIGHT,', 'SILK &', 'MEMORY.']}
                className="heading-section text-[#FAF6ED]"
              />
              <p className="text-sm sm:text-base leading-relaxed text-[#A6A6A6]">
                From Madurai stone mandapams and ancestral Chettinad courtyards to coastal
                mornings in Chennai and misty hills in Kodaikanal, we preserve natural Indian
                skin tones, true Kanchipuram weaves, and timeless editorial contrast without
                heavy artificial color trends.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              <div className="sm:col-span-7 about-clip-reveal aspect-[16/10] overflow-hidden bg-[#181615]">
                <img
                  src={storyMaduraiAngleImg}
                  alt="Traditional Tamil temple mandapam wedding ritual bathed in morning light"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="sm:col-span-5 sm:mt-16 about-clip-reveal aspect-[4/3] overflow-hidden bg-[#181615]">
                <img
                  src={serviceAlbumImg}
                  alt="Handcrafted fine-art linen wedding album resting on teakwood with fresh jasmine"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Warm Ivory Studio Approach */}
      <section data-nav-theme="light" className="bg-[#FAF6ED] text-[#101010] py-24 sm:py-32">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="pb-12 border-b border-[#101010]/20 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-handwritten text-2xl text-[#781F32] mb-1">How we work</p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.045em]">
                OUR APPROACH.
              </h2>
            </div>

            <MagneticButton
              as={Link}
              to="/contact"
              cursorType="button"
              className="inline-flex items-center gap-3 bg-[#101010] text-[#FAF6ED] px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] hover:bg-[#781F32] transition-colors"
            >
              <span>Let&apos;s Talk About Your Day</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
            </MagneticButton>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            <article className="flex flex-col gap-3">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#781F32]">
                01 / OBSERVATION
              </span>
              <h3 className="font-display text-2xl font-bold uppercase tracking-[-0.03em]">
                Unobtrusive Presence
              </h3>
              <p className="text-sm leading-relaxed text-[#101010]/75">
                We move gently within family spaces so grandparents, children, and friends
                forget the camera is present—leaving space for true feeling.
              </p>
            </article>

            <article className="flex flex-col gap-3">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#781F32]">
                02 / TRADITION
              </span>
              <h3 className="font-display text-2xl font-bold uppercase tracking-[-0.03em]">
                Cultural Fluency
              </h3>
              <p className="text-sm leading-relaxed text-[#101010]/75">
                Understanding the rhythm of South Indian ceremonies—from early morning
                kasi yatrai and oonjal songs to the sacred thaali knot—lets us anticipate
                fleeting moments instinctively.
              </p>
            </article>

            <article className="flex flex-col gap-3">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#781F32]">
                03 / TIMELESS FINISH
              </span>
              <h3 className="font-display text-2xl font-bold uppercase tracking-[-0.03em]">
                Honest Color &amp; Craft
              </h3>
              <p className="text-sm leading-relaxed text-[#101010]/75">
                Rich shadows, delicate highlights, natural skin tones, and handcrafted
                layflat albums built to feel just as resonant fifty years from today.
              </p>
            </article>
          </div>

          <div className="mt-16 about-clip-reveal aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden bg-[#181615]">
            <img
              src={heroBrideImg}
              alt="Tamil bride portrait in maroon and gold Kanchipuram silk saree inside carved mandapam"
              loading="lazy"
              className="h-full w-full object-cover object-[center_28%]"
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
