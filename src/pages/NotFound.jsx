import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import AnimatedHeading from '../components/AnimatedHeading';
import MagneticButton from '../components/MagneticButton';
import Footer from '../components/Footer';
import { usePageTransition } from '../hooks/usePageTransition';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFound({ isOutgoing = false }) {
  const { isCurtainCovering } = usePageTransition();
  const ready = !isOutgoing && !isCurtainCovering;

  useDocumentMeta({
    title: 'Page Not Found — Vivek Photography',
    description: 'The requested page could not be found at Vivek Photography.',
  });

  return (
    <main className="w-full min-h-screen bg-[#101010] text-[#FAF6ED] flex flex-col justify-between overflow-x-clip">
      <section data-nav-theme="dark" className="pt-40 pb-28">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <p className="font-handwritten text-3xl text-[#C9A66B] mb-2">
            Out of frame.
          </p>
          <AnimatedHeading
            as="h1"
            lines={['FRAME', 'NOT FOUND.']}
            className="heading-section text-[#FAF6ED]"
            scrollTrigger={false}
            ready={ready}
          />
          <p className="mt-6 max-w-md text-sm sm:text-base text-[#A6A6A6]">
            The story or page you are looking for may have moved. Return home or browse our
            curated Tamil Nadu wedding portfolio.
          </p>

          <div className="mt-10 flex flex-wrap gap-6">
            <MagneticButton
              as={Link}
              to="/"
              cursorType="button"
              className="inline-flex items-center gap-3 bg-[#FAF6ED] text-[#101010] px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] hover:bg-[#C9A66B] transition-colors"
            >
              <span>Return Home</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton
              as={Link}
              to="/work"
              cursorType="button"
              className="editorial-link text-xs uppercase tracking-[0.2em] text-[#FAF6ED]"
            >
              <span>View Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
