"use client";

import { useState } from "react";

const PHOTOS = [
  { id: 0, alt: "Haircut photo 1" },
  { id: 1, alt: "Haircut photo 2" },
  { id: 2, alt: "Haircut photo 3" },
  { id: 3, alt: "Haircut photo 4" },
  { id: 4, alt: "Haircut photo 5" },
  { id: 5, alt: "Haircut photo 6" },
];

const TOTAL = PHOTOS.length;
const SRC = "https://placehold.co/600x600/1c1c1c/C9A84C?text=PLACEHOLDER";

export default function WorkCarousel() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + TOTAL) % TOTAL);
  const next = () => setIndex((i) => (i + 1) % TOTAL);

  // translateX: each photo is 1/TOTAL of the strip, so shifting by index photos
  // means shifting by index * (100 / TOTAL)% of the strip width.
  // This formula works for both desktop (3 visible) and mobile (1 visible)
  // because the strip width changes to match.
  const translateX = `${-(index * (100 / TOTAL))}%`;

  return (
    <div className="relative flex items-center gap-3 sm:gap-5">
      {/* Prev arrow */}
      <button
        onClick={prev}
        aria-label="Previous photo"
        className="relative z-10 shrink-0 w-10 h-10 rounded-full border border-brand-cream/20 flex items-center justify-center text-brand-cream/60 hover:border-brand-gold hover:text-brand-gold transition-colors bg-brand-darker/80"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Desktop — 3 photos visible, full strip slides */}
      <div className="hidden sm:block flex-1 overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            width: `${(TOTAL / 3) * 100}%`,
            transform: `translateX(${translateX})`,
          }}
        >
          {PHOTOS.map((photo) => (
            <div
              key={photo.id}
              style={{ width: `${100 / TOTAL}%` }}
              className="shrink-0 px-2"
            >
              <div className="aspect-square rounded-lg overflow-hidden border border-brand-cream/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SRC}
                  alt={photo.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile — 1 photo visible, full strip slides */}
      <div className="sm:hidden flex-1 overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            width: `${TOTAL * 100}%`,
            transform: `translateX(${translateX})`,
          }}
        >
          {PHOTOS.map((photo) => (
            <div
              key={photo.id}
              style={{ width: `${100 / TOTAL}%` }}
              className="shrink-0 px-1"
            >
              <div className="aspect-square rounded-lg overflow-hidden border border-brand-cream/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SRC}
                  alt={photo.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Next arrow */}
      <button
        onClick={next}
        aria-label="Next photo"
        className="relative z-10 shrink-0 w-10 h-10 rounded-full border border-brand-cream/20 flex items-center justify-center text-brand-cream/60 hover:border-brand-gold hover:text-brand-gold transition-colors bg-brand-darker/80"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dot indicators */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {PHOTOS.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to photo ${i + 1}`}
            className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
              i === index ? "bg-brand-gold" : "bg-brand-cream/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
