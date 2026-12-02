"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";

const IMAGES = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: `/images/weddings/wedding-${n}.webp`,
  alt: `Wedding flower arrangement example ${n}`,
}));

export default function WeddingGallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLButtonElement | null>(null);

  const isOpen = openIndex !== null;

  const open = (i: number, el: HTMLButtonElement) => {
    lastFocused.current = el;
    setOpenIndex(i);
  };

  const close = useCallback(() => {
    setOpenIndex(null);
    lastFocused.current?.focus();
  }, []);

  const prev = useCallback(() => {
    setOpenIndex((i) => (i === null ? i : (i - 1 + IMAGES.length) % IMAGES.length));
  }, []);

  const next = useCallback(() => {
    setOpenIndex((i) => (i === null ? i : (i + 1) % IMAGES.length));
  }, []);

  // Lock scroll + keyboard controls while open
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      // Simple focus trap inside the lightbox
      if (e.key === "Tab" && overlayRef.current) {
        const focusables = overlayRef.current.querySelectorAll<HTMLElement>("button");
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, prev, next]);

  return (
    <section id="gallery" className="scroll-mt-28 px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#EAD9C7]">Gallery</p>
          <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">Wedding Flower Inspiration</h2>
          <p className="mt-4 text-sm leading-relaxed text-[#FAF6F0]/70">
            A selection of bright, natural arrangements to spark ideas. Click any image to view it larger.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {IMAGES.map((img, i) => (
            <button
              key={img.src}
              ref={(el) => { thumbRefs.current[i] = el; }}
              onClick={(e) => open(i, e.currentTarget)}
              aria-label={`Enlarge wedding flower image ${i + 1}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0]"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-[#1E2620]/0 opacity-0 transition-all duration-300 group-hover:bg-[#1E2620]/30 group-hover:opacity-100">
                <Expand className="h-6 w-6 text-[#FAF6F0]" aria-hidden />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {isOpen && (
        <div
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Wedding image ${openIndex + 1} of ${IMAGES.length}`}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            ref={closeRef}
            onClick={close}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF6F0]/20 bg-[#FAF6F0]/10 text-[#FAF6F0] transition-colors hover:bg-[#FAF6F0]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0]"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#FAF6F0]/20 bg-[#FAF6F0]/10 text-[#FAF6F0] transition-colors hover:bg-[#FAF6F0]/20 sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>

          <div className="relative h-[70vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={IMAGES[openIndex].src}
              alt={IMAGES[openIndex].alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#FAF6F0]/20 bg-[#FAF6F0]/10 text-[#FAF6F0] transition-colors hover:bg-[#FAF6F0]/20 sm:right-6"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>

          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm tabular-nums text-[#FAF6F0]/80">
            {openIndex + 1} / {IMAGES.length}
          </p>
        </div>
      )}
    </section>
  );
}