import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import AnimatedHeading from '../components/AnimatedHeading';
import PortfolioGrid from '../components/PortfolioGrid';
import MagneticButton from '../components/MagneticButton';
import Footer from '../components/Footer';
import { usePageTransition } from '../hooks/usePageTransition';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Work({ isOutgoing = false }) {
  const { isCurtainCovering } = usePageTransition();
  const ready = !isOutgoing && !isCurtainCovering;

  useDocumentMeta({
    title: 'Our Work — Vivek Photography | Tamil Nadu Wedding Portfolio',
    description:
      'Explore wedding photography, candid celebrations, engagements, pre-wedding sessions, and wedding films across Tamil Nadu.',
  });

  return (
    <main className="w-full min-h-screen bg-[#101010] text-[#FAF6ED] overflow-x-clip">
      <section data-nav-theme="dark" className="pt-32 pb-24 sm:pt-40 sm:pb-32">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 sm:pb-16">
            <div>
              <p className="font-handwritten text-2xl sm:text-3xl text-[#C9A66B] mb-2">
                Stories worth remembering.
              </p>
              <AnimatedHeading
                as="h1"
                lines={['OUR', 'WORK.']}
                className="heading-hero text-[#FAF6ED]"
                scrollTrigger={false}
                ready={ready}
              />
            </div>

            <div className="max-w-md flex flex-col gap-4">
              <p className="text-sm sm:text-base leading-relaxed text-[#A6A6A6]">
                A curated collection of demonstration wedding stories illustrating our
                editorial rhythm across South Indian traditions, temple rituals, and quiet
                human connection.
              </p>
            </div>
          </div>

          <PortfolioGrid />

          <div className="mt-24 pt-12 border-t border-[#FAF6ED]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="font-handwritten text-2xl text-[#C9A66B]">
                Your celebration could be next.
              </p>
              <p className="text-sm text-[#A6A6A6] mt-1">
                Tell us about your ceremony dates and locations across Tamil Nadu.
              </p>
            </div>

            <MagneticButton
              as={Link}
              to="/contact"
              cursorType="button"
              className="inline-flex items-center gap-3 border border-[#FAF6ED]/25 px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#FAF6ED] hover:border-[#C9A66B] hover:bg-[#FAF6ED] hover:text-[#101010] transition-colors"
            >
              <span>Enquire For Your Date</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
            </MagneticButton>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
