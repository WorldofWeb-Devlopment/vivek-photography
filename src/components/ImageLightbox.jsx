import { useEffect, useState, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';

/**
 * Accessible Fullscreen Lightbox
 * - Keyboard navigation (Escape, ArrowLeft, ArrowRight, + / -)
 * - Touch swipe navigation
 * - Smooth zoom toggle
 */
export default function ImageLightbox({ images = [], initialIndex = 0, isOpen, onClose }) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [isZoomed, setIsZoomed] = useState(false);
  const closeBtnRef = useRef(null);
  const touchStartX = useRef(null);

  useEffect(() => {
    setActiveIndex(initialIndex);
    setIsZoomed(false);
  }, [initialIndex, isOpen]);

  const goPrev = useCallback(() => {
    setIsZoomed(false);
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const goNext = useCallback(() => {
    setIsZoomed(false);
    setActiveIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!isOpen) return undefined;

    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === '+' || e.key === '=') setIsZoomed(true);
      if (e.key === '-' || e.key === '0') setIsZoomed(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, goPrev, goNext]);

  if (!isOpen || !images.length) return null;

  const current = images[activeIndex];

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goPrev();
      else goNext();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Fullscreen gallery viewer"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#101010]/96 text-[#FAF6ED] backdrop-blur-sm select-none"
    >
      {/* Top Toolbar */}
      <div className="flex items-center justify-between px-5 py-4 sm:px-8 sm:py-6">
        <p className="font-handwritten text-2xl text-[#C9A66B] truncate pr-4">
          {current?.caption || 'Selected Frame'}
        </p>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsZoomed((z) => !z)}
            data-cursor="button"
            aria-label={isZoomed ? 'Reset image zoom' : 'Zoom in on image'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#FAF6ED]/25 text-[#FAF6ED] hover:border-[#C9A66B] hover:text-[#C9A66B] transition-colors"
          >
            {isZoomed ? (
              <ZoomOut className="w-4 h-4" strokeWidth={1.6} />
            ) : (
              <ZoomIn className="w-4 h-4" strokeWidth={1.6} />
            )}
          </button>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            data-cursor="button"
            aria-label="Close lightbox"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#FAF6ED]/25 text-[#FAF6ED] hover:border-[#C9A66B] hover:text-[#C9A66B] transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {/* Main Centered Image Stage */}
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className="relative flex-1 flex items-center justify-center px-4 sm:px-16 overflow-hidden"
      >
        <img
          src={current.src}
          alt={current.alt}
          onClick={() => setIsZoomed((z) => !z)}
          className={`max-h-[76dvh] max-w-full object-contain transition-transform duration-500 ease-out ${
            isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
          }`}
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              data-cursor="button"
              aria-label="Previous photograph"
              className="hidden sm:inline-flex absolute left-6 top-1/2 -translate-y-1/2 h-12 w-12 items-center justify-center border border-[#FAF6ED]/20 bg-[#101010]/60 text-[#FAF6ED] hover:border-[#C9A66B] hover:text-[#C9A66B] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={goNext}
              data-cursor="button"
              aria-label="Next photograph"
              className="hidden sm:inline-flex absolute right-6 top-1/2 -translate-y-1/2 h-12 w-12 items-center justify-center border border-[#FAF6ED]/20 bg-[#101010]/60 text-[#FAF6ED] hover:border-[#C9A66B] hover:text-[#C9A66B] transition-colors"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </>
        )}
      </div>

      {/* Mobile Nav Controls & Alt Caption */}
      <div className="px-5 py-4 sm:px-8 sm:py-6 flex items-center justify-between gap-4 border-t border-[#FAF6ED]/10">
        <p className="text-xs text-[#A6A6A6] line-clamp-1">{current.alt}</p>

        {images.length > 1 && (
          <div className="flex sm:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photograph"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#FAF6ED]/25"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photograph"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#FAF6ED]/25"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
