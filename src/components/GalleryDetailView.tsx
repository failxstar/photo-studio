"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Sparkles } from "lucide-react";
import type { GalleryItem } from "@/lib/cms";
import { Lightbox } from "./Lightbox";

export function GalleryDetailView({
  gallery,
  nextGallery,
  blurDataUrl,
}: {
  gallery: GalleryItem;
  nextGallery: GalleryItem;
  blurDataUrl: string;
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <article className="pt-28 pb-16 space-y-14">
      {/* Story Intro */}
      <header className="container-editorial max-w-4xl space-y-5">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
          <Link href="/portfolio" className="hover:underline">
            Portfolio
          </Link>
          <span aria-hidden="true">/</span>
          <span>{gallery.category}</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
          {gallery.title}
        </h1>

        <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--ink-muted)] pt-1">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-[var(--accent-cta)]" aria-hidden="true" />
            {gallery.venue}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-[var(--accent-cta)]" aria-hidden="true" />
            {gallery.date}
          </span>
        </div>

        <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed">
          {gallery.storyIntro}
        </p>

        {/* Challenge & Result */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-5 space-y-1.5">
            <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
              The Brief & Lighting Challenge
            </h2>
            <p className="text-sm text-[var(--ink-muted)]">{gallery.challenge}</p>
          </div>
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-sand)] p-5 space-y-1.5">
            <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
              Result Delivered
            </h2>
            <p className="text-sm text-[var(--ink-muted)]">{gallery.result}</p>
          </div>
        </div>
      </header>

      {/* Image Sequence */}
      <section className="container-editorial space-y-8" aria-label="Gallery photographs">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {gallery.images.map((img, idx) => (
            <figure
              key={`${img.src}-${idx}`}
              className="group rounded-2xl border border-[var(--border-hairline)] bg-white overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="block w-full text-left cursor-zoom-in"
                aria-label={`Open image ${idx + 1} in lightbox`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  placeholder="blur"
                  blurDataURL={blurDataUrl}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>
              {img.caption && (
                <figcaption className="px-5 py-3 text-xs sm:text-sm text-[var(--ink-muted)]">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </section>

      {/* See a Project Like Yours CTA & Next Gallery */}
      <section className="container-editorial grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-[var(--primary)] text-white p-8 space-y-4">
          <Sparkles className="h-6 w-6 text-amber-300" aria-hidden="true" />
          <h2 className="font-display text-3xl font-semibold text-white">
            Planning a Similar {gallery.category} Session?
          </h2>
          <p className="text-sm text-white/85">
            Share your venue and dates—we will send tailored package pricing and complete full-gallery links within 2 hours.
          </p>
          <Link
            href={`/contact?service=${encodeURIComponent(gallery.category)}`}
            className="btn-cta inline-flex"
          >
            See a Project Like Yours / Check Dates
          </Link>
        </div>

        <Link
          href={`/portfolio/${nextGallery.slug}`}
          className="group rounded-2xl border border-[var(--border-hairline)] bg-white p-8 flex flex-col justify-between no-underline hover:border-[var(--primary)] transition-colors"
        >
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
              Next Gallery
            </p>
            <h2 className="font-display text-3xl font-semibold text-[var(--ink)] group-hover:text-[var(--accent-cta)]">
              {nextGallery.title}
            </h2>
            <p className="text-sm text-[var(--ink-muted)]">{nextGallery.venue}</p>
          </div>
          <span className="inline-flex items-center gap-2 pt-4 text-sm font-semibold text-[var(--primary)]">
            Open Next Story
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          images={gallery.images}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </article>
  );
}
