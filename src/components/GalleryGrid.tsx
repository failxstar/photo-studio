"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Expand, MapPin } from "lucide-react";
import type { GalleryImage, GalleryItem } from "@/lib/cms";
import { Lightbox } from "./Lightbox";
import { PortfolioMedia } from "./PortfolioMedia";
import { trackEvent } from "@/lib/analytics";

export function GalleryGrid({
  galleries,
  blurDataUrl,
}: {
  galleries: GalleryItem[];
  blurDataUrl: string;
}) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(galleries.map((g) => g.category)))],
    [galleries]
  );

  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("category");
    if (param && categories.includes(param)) {
      setActiveCategory(param);
    }
  }, [categories]);
  const [lightboxState, setLightboxState] = useState<{
    images: GalleryImage[];
    index: number;
  } | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return galleries;
    return galleries.filter((g) => g.category === activeCategory);
  }, [galleries, activeCategory]);

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter galleries by category">
        {categories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-[var(--primary)] text-white"
                  : "bg-[var(--bg-sand)] text-[var(--ink)] hover:bg-[var(--border-hairline)]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <PortfolioMedia key={activeCategory} category={activeCategory} blurDataUrl={blurDataUrl} />
      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
        Full galleries
      </h2>
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {filtered.map((gallery) => (
          <article
            key={gallery.slug}
            className="break-inside-avoid rounded-2xl border border-[var(--border-hairline)] bg-white overflow-hidden"
          >
            <div className="relative group">
              <Link
                href={`/portfolio/${gallery.slug}`}
                onClick={() =>
                  trackEvent("gallery_view", {
                    gallery: gallery.slug,
                    category: gallery.category,
                  })
                }
                className="block overflow-hidden"
              >
                <Image
                  src={gallery.coverImage}
                  alt={gallery.coverAlt}
                  width={gallery.width}
                  height={gallery.height}
                  placeholder="blur"
                  blurDataURL={blurDataUrl}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="w-full h-auto object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>

              <button
                type="button"
                onClick={() =>
                  setLightboxState({
                    images: gallery.images,
                    index: 0,
                  })
                }
                aria-label={`Quick view ${gallery.title} in lightbox`}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 hover:bg-black text-white px-3.5 py-1.5 text-xs font-medium cursor-pointer"
              >
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                Quick View ({gallery.images.length})
              </button>
            </div>

            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                <span className="font-semibold text-[var(--primary)]">{gallery.category}</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {gallery.location}
                </span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                <Link
                  href={`/portfolio/${gallery.slug}`}
                  className="hover:text-[var(--accent-cta)] no-underline text-inherit"
                >
                  {gallery.title}
                </Link>
              </h3>

              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                {gallery.result}
              </p>

              <div className="pt-2 flex items-center justify-between border-t border-[var(--border-hairline)] text-sm">
                <Link
                  href={`/portfolio/${gallery.slug}`}
                  className="font-semibold text-[var(--primary)] hover:text-[var(--accent-cta)]"
                >
                  View Full Story
                </Link>
                <Link
                  href={`/contact?service=${encodeURIComponent(gallery.category)}`}
                  className="text-xs font-semibold text-[var(--accent-cta)] hover:underline"
                >
                  See a project like yours
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {lightboxState && (
        <Lightbox
          images={lightboxState.images}
          initialIndex={lightboxState.index}
          onClose={() => setLightboxState(null)}
        />
      )}
    </div>
  );
}
