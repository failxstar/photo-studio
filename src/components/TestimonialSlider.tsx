"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play, Star } from "lucide-react";
import type { ReviewItem } from "@/lib/cms";

export function TestimonialSlider({ reviews }: { reviews: ReviewItem[] }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [hoverPaused, setHoverPaused] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (hoverPaused || manualPaused || reviews.length <= 1) return;
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setDirection("next");
      setIndex((i) => (i + 1) % reviews.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [hoverPaused, manualPaused, reviews.length]);

  const prev = () => {
    setDirection("prev");
    setIndex((i) => (i - 1 + reviews.length) % reviews.length);
  };

  const next = () => {
    setDirection("next");
    setIndex((i) => (i + 1) % reviews.length);
  };

  const current = reviews[index];
  if (!current) return null;

  return (
    <div
      className="bg-[var(--bg-alabaster)] rounded-none sm:rounded-2xl px-6 py-10 sm:px-12 sm:py-14 touch-pan-y min-h-[380px] flex items-center"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocusCapture={() => setHoverPaused(true)}
      onBlurCapture={() => setHoverPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        if (delta < -45) next();
        if (delta > 45) prev();
        touchStartX.current = null;
      }}
    >
      <div
        key={`${current.id}-${direction}`}
        className={`${
          direction === "prev" ? "animate-slide-fade-left" : "animate-slide-fade"
        } w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center`}
      >
        {current.photo && (
          <div className="lg:col-span-5 relative aspect-[4/5] max-w-md mx-auto w-full rounded-[32px] overflow-hidden bg-[var(--bg-stone)]">
            <Image
              src={current.photo}
              alt={`${current.reviewer} review photo`}
              fill
              sizes="(max-width: 1024px) 100vw, 448px"
              className="object-cover object-[center_10%] transition-transform duration-700"
            />
          </div>
        )}

        <div className={`${current.photo ? "lg:col-span-7" : "lg:col-span-12"} space-y-6`}>
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-3xl sm:text-4xl italic font-normal text-[var(--ink)]">
              {current.reviewer}
            </h3>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setManualPaused((p) => !p)}
                aria-label={manualPaused ? "Resume auto-advancing reviews" : "Pause auto-advancing reviews"}
                aria-pressed={manualPaused}
                className="rounded-full border border-[var(--border-hairline)] bg-white p-2.5 hover:bg-[var(--ink)] hover:text-white transition-all active:scale-95 cursor-pointer"
              >
                {manualPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="rounded-full border border-[var(--border-hairline)] bg-white p-2.5 hover:bg-[var(--ink)] hover:text-white transition-all active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="rounded-full border border-[var(--border-hairline)] bg-white p-2.5 hover:bg-[var(--ink)] hover:text-white transition-all active:scale-95 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-amber-600">
            <span className="sr-only">{current.rating} out of 5 stars</span>
            {Array.from({ length: current.rating }).map((_, idx) => (
              <Star key={idx} className="h-4 w-4 fill-amber-500" aria-hidden="true" />
            ))}
            <span className="ml-2 font-label text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              {current.source} • {current.service}
            </span>
          </div>

          <blockquote className="font-display text-xl sm:text-2xl italic text-[var(--ink)] leading-relaxed">
            “{current.quote}”
          </blockquote>

          <div className="flex items-center justify-between text-xs font-label uppercase tracking-[0.14em] text-[var(--ink-muted)] pt-3 border-t border-[var(--border-hairline)]">
            <span>{current.location}</span>
            <div className="flex items-center gap-1.5">
              {reviews.map((rev, i) => (
                <button
                  key={rev.id}
                  type="button"
                  aria-label={`View review ${i + 1}`}
                  onClick={() => {
                    setDirection(i < index ? "prev" : "next");
                    setIndex(i);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === index
                      ? "w-5 bg-[var(--accent-cta)]"
                      : "w-1.5 bg-[var(--border-hairline)] hover:bg-[var(--ink-muted)]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
