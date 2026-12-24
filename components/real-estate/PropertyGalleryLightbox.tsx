'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { PropertyImage } from '@/data/real-estate';

interface PropertyGalleryLightboxProps {
  images: PropertyImage[];
  title: string;
}

export function PropertyGalleryLightbox({
  images,
  title,
}: PropertyGalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openLightbox = (idx: number) => setActiveIndex(idx);
  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  }, [images.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const primary = images[0];
  const secondary = images.slice(1);

  return (
    <div>
      {/* Swiss Architectural Gallery Grid */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        {/* Primary Lead Plate */}
        {primary && (
          <button
            type="button"
            onClick={() => openLightbox(0)}
            aria-label={`Open full-screen photo 1 of ${images.length}: ${primary.caption}`}
            className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden border border-[#D9D9D4] bg-[#F3F3F0] text-left lg:col-span-8 lg:aspect-[16/10]"
          >
            <Image
              src={primary.src}
              alt={primary.alt}
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-white/25 bg-[#111615]/85 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]">
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              Inspect Plate (01 / 0{images.length})
            </span>
          </button>
        )}

        {/* Secondary Plates */}
        <div className="grid grid-cols-2 gap-3 lg:col-span-4 lg:grid-cols-1">
          {secondary.map((img, i) => {
            const idx = i + 1;
            return (
              <button
                key={`${img.src}-${idx}`}
                type="button"
                onClick={() => openLightbox(idx)}
                aria-label={`Open full-screen photo ${idx + 1} of ${images.length}: ${img.caption}`}
                className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden border border-[#D9D9D4] bg-[#F3F3F0] text-left lg:aspect-auto lg:h-full"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2.5 right-2.5 bg-[#111615]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] tabular-nums text-[#FFFFFF]">
                  0{idx + 1} / 0{images.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Viewport Lightbox Modal */}
      <AnimatePresence>
        {activeIndex !== null && images[activeIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${title} photograph viewer`}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111615]/95 p-4 text-[#FFFFFF] sm:p-8"
          >
            {/* Lightbox Header */}
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C2CAC7]">
                  {title}
                </p>
                <p className="mt-0.5 text-xs tabular-nums text-[#FFFFFF]">
                  Plate 0{activeIndex + 1} of 0{images.length}
                </p>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photograph lightbox"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-[#183A2C]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Active Plate */}
            <div className="relative mx-auto my-6 flex h-[62vh] w-full max-w-5xl items-center justify-center sm:h-[70vh]">
              <Image
                src={images[activeIndex].src}
                alt={images[activeIndex].alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {/* Caption + Controls */}
            <div className="flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-4 sm:flex-row sm:items-center">
              <p className="text-sm text-[#F3F3F0]">
                {images[activeIndex].caption}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="inline-flex h-10 cursor-pointer items-center gap-1.5 border border-white/25 px-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] hover:border-[#FFFFFF] hover:bg-[#183A2C]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="inline-flex h-10 cursor-pointer items-center gap-1.5 border border-white/25 px-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] hover:border-[#FFFFFF] hover:bg-[#183A2C]"
                >
                  Next
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
