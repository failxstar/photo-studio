"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { ReviewItem } from "@/lib/cms";

export function TestimonialSlider({ reviews }: { reviews: ReviewItem[] }) {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);
  const next = () => setIndex((i) => (i + 1) % reviews.length);

  const current = reviews[index];
  if (!current) return null;

  return (
    <div className="bg-[var(--bg-alabaster)] rounded-none sm:rounded-2xl px-6 py-10 sm:px-12 sm:py-14">
      <div key={current.id} className="animate-slide-fade grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {current.photo && (
          <div className="lg:col-span-5 relative aspect-[4/5] max-w-md mx-auto w-full rounded-[32px] overflow-hidden bg-[var(--bg-stone)]">
            <Image
              src={current.photo}
              alt={`${current.reviewer} review photo`}
              fill
              sizes="(max-width: 1024px) 100vw, 448px"
              className="object-cover object-[center_10%]"
            />
          </div>
        )}

        <div className={`${current.photo ? "lg:col-span-7" : "lg:col-span-12"} space-y-6`}>
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-3xl sm:text-4xl italic font-normal text-[var(--ink)]">
              {current.reviewer}
            </h3>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="rounded-full border border-[var(--border-hairline)] bg-white p-2.5 hover:bg-[var(--ink)] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="rounded-full border border-[var(--border-hairline)] bg-white p-2.5 hover:bg-[var(--ink)] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-amber-600" aria-label={`${current.rating} out of 5 stars`}>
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

          <div className="flex items-center justify-between text-xs font-label uppercase tracking-[0.14em] text-[var(--ink-muted)] pt-2 border-t border-[var(--border-hairline)]">
            <span>{current.location}</span>
            <span>
              {index + 1} / {reviews.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
