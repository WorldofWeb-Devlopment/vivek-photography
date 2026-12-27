import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import AnimatedHeading from '../components/AnimatedHeading';
import ImageLightbox from '../components/ImageLightbox';
import MagneticButton from '../components/MagneticButton';
import Footer from '../components/Footer';
import { getProjectBySlug, getAdjacentProjects } from '../data/projects';
import { usePageTransition } from '../hooks/usePageTransition';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { prefersReducedMotion } from '../hooks/useScrollAnimation';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectDetails({ isOutgoing = false }) {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const { prev, next } = getAdjacentProjects(slug);
  const { isCurtainCovering } = usePageTransition();
  const ready = !isOutgoing && !isCurtainCovering;

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [filmPlaying, setFilmPlaying] = useState(false);

  const pageRef = useRef(null);
  const filmVideoRef = useRef(null);

  const toggleFilm = () => {
    const vid = filmVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setFilmPlaying(true);
    } else {
      vid.pause();
      setFilmPlaying(false);
    }
  };

  useDocumentMeta({
    title: project
      ? `${project.couple} (${project.location}) — Vivek Photography`
      : 'Story Not Found — Vivek Photography',
    description: project
      ? project.storyIntro
      : 'Explore Tamil Nadu wedding photography stories by Vivek Photography.',
  });

  useEffect(() => {
    setLightboxOpen(false);
    setLightboxIndex(0);
  }, [slug]);

  useEffect(() => {
    if (isOutgoing || !project) return undefined;
    const el = pageRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const images = el.querySelectorAll('.gallery-reveal-item');
      images.forEach((item) => {
        gsap.fromTo(
          item,
          { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.1 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [isOutgoing, project, slug]);

  if (!project) {
    return (
      <main className="min-h-screen bg-[#101010] text-[#FAF6ED] flex flex-col justify-between">
        <section data-nav-theme="dark" className="pt-40 pb-24 px-5 sm:px-8 lg:px-12 max-w-[1800px] mx-auto w-full">
          <p className="font-handwritten text-3xl text-[#C9A66B] mb-2">
            Story unavailable
          </p>
          <h1 className="heading-section text-[#FAF6ED] mb-8">STORY NOT FOUND.</h1>
          <Link
            to="/work"
            data-cursor="button"
            className="editorial-link text-xs uppercase tracking-[0.22em] text-[#FAF6ED]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Stories</span>
          </Link>
        </section>
        <Footer />
      </main>
    );
  }

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <main ref={pageRef} className="w-full min-h-screen bg-[#101010] text-[#FAF6ED] overflow-x-clip">
      {/* Editorial Story Hero */}
      <section data-nav-theme="dark" className="pt-28 sm:pt-36 pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/work"
              data-cursor="nav"
              className="editorial-link text-xs uppercase tracking-[0.2em] text-[#A6A6A6] hover:text-[#FAF6ED] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span>All Stories</span>
            </Link>

            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#A6A6A6]">
              <span>{project.location}</span>
              <span aria-hidden="true" className="text-[#781F32]">
                /
              </span>
              <span className="text-[#C9A66B]">{project.category}</span>
            </div>
          </div>

          <AnimatedHeading
            as="h1"
            lines={[project.couple.toUpperCase()]}
            className="heading-section text-[#FAF6ED]"
            scrollTrigger={false}
            ready={ready}
          />

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <p className="lg:col-span-4 font-handwritten text-2xl sm:text-3xl text-[#C9A66B]">
              {project.note}
            </p>
            <p className="lg:col-span-8 text-base sm:text-lg leading-relaxed text-[#FAF6ED]/80 max-w-2xl">
              {project.storyIntro}
            </p>
          </div>

          {/* Fullscreen Cover Frame */}
          <button
            type="button"
            onClick={() => openLightbox(0)}
            data-cursor="view"
            aria-label={`Open ${project.couple} cover photograph fullscreen`}
            className="mt-10 sm:mt-14 block w-full aspect-[16/10] lg:aspect-[16/8.5] overflow-hidden bg-[#181615] focus-visible:outline-[#C9A66B]"
          >
            <img
              src={project.coverImage}
              alt={project.alt}
              className="story-frame-img h-full w-full object-cover object-center"
            />
          </button>
        </div>
      </section>

      {/* Optional Cinematic Wedding Film Player */}
      {project.hasFilm && project.filmVideo && (
        <section
          data-nav-theme="light"
          className="bg-[#FAF6ED] text-[#101010] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-handwritten text-2xl text-[#781F32] mb-1">
                  Moving Frames
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.045em]">
                  CINEMATIC HIGHLIGHT FILM.
                </h2>
              </div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#101010]/60">
                Sample Motion Reel
              </p>
            </div>

            <div
              data-cursor="play"
              role="button"
              tabIndex={0}
              onClick={toggleFilm}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleFilm();
                }
              }}
              aria-label={filmPlaying ? 'Pause wedding highlight film' : 'Play wedding highlight film'}
              className="group relative aspect-video w-full overflow-hidden bg-[#101010]"
            >
              <video
                ref={filmVideoRef}
                src={project.filmVideo}
                poster={project.filmPoster || project.coverImage}
                muted
                loop
                playsInline
                preload="metadata"
                onEnded={() => setFilmPlaying(false)}
                className="h-full w-full object-cover"
              />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFilm();
                }}
                data-cursor="button"
                aria-label={filmPlaying ? 'Pause highlight film' : 'Play highlight film'}
                className="absolute bottom-5 right-5 z-10 inline-flex h-12 w-12 items-center justify-center border border-[#FAF6ED]/35 bg-[#101010]/70 text-[#FAF6ED] transition-colors hover:border-[#C9A66B] hover:text-[#C9A66B]"
              >
                {filmPlaying ? (
                  <Pause className="w-4 h-4" strokeWidth={1.6} />
                ) : (
                  <Play className="w-4 h-4 translate-x-[1px]" strokeWidth={1.6} />
                )}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Editorial Story Gallery */}
      <section data-nav-theme="dark" className="bg-[#101010] text-[#FAF6ED] py-20 sm:py-28">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-8 lg:gap-y-20 items-start">
            {project.gallery.map((photo, index) => {
              const isPortrait = photo.aspect === 'portrait';
              const colClass =
                index % 3 === 0
                  ? 'md:col-span-12'
                  : isPortrait
                    ? 'md:col-span-5'
                    : 'md:col-span-7';

              return (
                <figure
                  key={`${photo.caption}-${index}`}
                  className={`gallery-reveal-item group ${colClass}`}
                >
                  <button
                    type="button"
                    onClick={() => openLightbox(index)}
                    data-cursor="view"
                    aria-label={`View ${photo.caption} in fullscreen lightbox`}
                    className={`story-frame block w-full overflow-hidden bg-[#181615] ${
                      index % 3 === 0
                        ? 'aspect-[16/10]'
                        : isPortrait
                          ? 'aspect-[3/4]'
                          : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="story-frame-img h-full w-full object-cover object-center"
                    />
                  </button>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                    <span className="font-handwritten text-xl text-[#C9A66B]">
                      {photo.caption}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#A6A6A6]">
                      Tap to expand
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          {/* Book Your Date CTA */}
          <div className="mt-24 sm:mt-32 border-t border-[#FAF6ED]/15 pt-16 pb-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div>
              <p className="font-handwritten text-2xl sm:text-3xl text-[#C9A66B] mb-2">
                Inspired by {project.couple}&apos;s story?
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.045em]">
                BOOK YOUR DATE.
              </h2>
            </div>

            <MagneticButton
              as={Link}
              to={`/contact?service=${encodeURIComponent(project.category)}`}
              cursorType="button"
              className="inline-flex items-center gap-3 bg-[#FAF6ED] text-[#101010] px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] hover:bg-[#C9A66B] transition-colors"
            >
              <span>Check Availability</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
            </MagneticButton>
          </div>

          {/* Previous / Next Story Navigation */}
          {(prev || next) && (
            <div className="mt-12 pt-10 border-t border-[#FAF6ED]/15 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {prev && (
                <Link
                  to={`/work/${prev.slug}`}
                  data-cursor="nav"
                  className="group flex flex-col gap-1.5 items-start"
                >
                  <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#A6A6A6] group-hover:text-[#C9A66B] transition-colors">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous Story</span>
                  </span>
                  <span className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.03em] text-[#FAF6ED] group-hover:text-[#C9A66B] transition-colors">
                    {prev.couple}
                  </span>
                  <span className="text-xs uppercase tracking-[0.18em] text-[#A6A6A6]">
                    {prev.location}
                  </span>
                </Link>
              )}

              {next && (
                <Link
                  to={`/work/${next.slug}`}
                  data-cursor="nav"
                  className="group flex flex-col gap-1.5 items-start sm:items-end sm:text-right"
                >
                  <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#A6A6A6] group-hover:text-[#C9A66B] transition-colors">
                    <span>Next Story</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.03em] text-[#FAF6ED] group-hover:text-[#C9A66B] transition-colors">
                    {next.couple}
                  </span>
                  <span className="text-xs uppercase tracking-[0.18em] text-[#A6A6A6]">
                    {next.location}
                  </span>
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />

      <ImageLightbox
        images={project.gallery}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </main>
  );
}
