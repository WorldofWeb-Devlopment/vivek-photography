import AnimatedHeading from '../components/AnimatedHeading';
import ServiceAccordion from '../components/ServiceAccordion';
import Footer from '../components/Footer';
import { usePageTransition } from '../hooks/usePageTransition';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Services({ isOutgoing = false }) {
  const { isCurtainCovering } = usePageTransition();
  const ready = !isOutgoing && !isCurtainCovering;

  useDocumentMeta({
    title: 'What We Do — Vivek Photography | Wedding Services in Tamil Nadu',
    description:
      'Explore wedding photography, candid photography, traditional coverage, cinematic wedding films, pre-wedding shoots, maternity, baby photography, drone videography, and albums.',
  });

  return (
    <main className="w-full min-h-screen bg-[#FAF6ED] text-[#101010] overflow-x-clip">
      <section data-nav-theme="light" className="pt-32 pb-24 sm:pt-40 sm:pb-36">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 sm:pb-24">
            <div>
              <p className="font-handwritten text-2xl sm:text-3xl text-[#781F32] mb-2">
                Thoughtful coverage from dawn to dusk.
              </p>
              <AnimatedHeading
                as="h1"
                lines={['WHAT WE', 'DO.']}
                className="heading-hero text-[#101010]"
                scrollTrigger={false}
                ready={ready}
              />
            </div>

            <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#101010]/75">
              Every Tamil Nadu wedding holds a distinct pace—quiet temple mornings, vibrant
              family laughter, and moments passed between generations. Select any offering
              below to explore how we document your celebration.
            </p>
          </div>

          <ServiceAccordion />
        </div>
      </section>

      <Footer />
    </main>
  );
}
