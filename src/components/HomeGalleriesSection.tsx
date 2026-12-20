"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { GalleryItem } from "@/lib/cms";

const HOME_TABS = [
  { id: "All", label: "All" },
  { id: "Wedding Events", label: "Weddings" },
  { id: "Candid Wedding", label: "Candid & Gowns" },
  { id: "Baby & Newborn", label: "Kids & Baby" },
  { id: "Family & Commercial", label: "Family & Studio" },
  { id: "Albums & Printing", label: "Albums & Edits" },
];

export function HomeGalleriesSection({
  galleries,
  blurDataUrl,
}: {
  galleries: GalleryItem[];
  blurDataUrl: string;
}) {
  const [activeTab, setActiveTab] = useState("All");

  const visible =
    activeTab === "All"
      ? galleries.slice(0, 4)
      : galleries.filter((g) => g.category === activeTab).slice(0, 4);

  return (
    <section className="py-12 sm:py-16 bg-[var(--bg-alabaster)]">
      <div className="container-editorial space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="font-label text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
              Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl italic font-normal text-[var(--ink)]">
              Best Wedding, Baby &amp; Family Galleries
            </h2>
          </div>
          <Link href="/portfolio" className="btn-editorial-square">
            Full Portfolio
          </Link>
        </div>

        <div
          role="tablist"
          aria-label="Filter home galleries by category"
          className="flex flex-wrap gap-2"
        >
          {HOME_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--ink)] text-white"
                    : "border border-[var(--border-hairline)] bg-white text-[var(--ink)] hover:border-[var(--ink)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          key={activeTab}
          className={`animate-slide-fade grid grid-cols-2 ${
            activeTab === "All" ? "lg:grid-cols-4" : "lg:grid-cols-3"
          } gap-3.5 sm:gap-5`}
        >
          {visible.map((item) => (
            <Link
              key={item.slug}
              href={`/portfolio/${item.slug}`}
              className="group block h-full bg-white border border-[var(--border-hairline)] overflow-hidden no-underline transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
            >
              <div className="relative aspect-[4/5] bg-[var(--bg-stone)] overflow-hidden">
                <Image
                  src={item.coverImage}
                  alt={item.coverAlt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  placeholder="blur"
                  blurDataURL={blurDataUrl}
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-3.5 sm:p-4 space-y-1">
                <p className="font-label text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  {item.category}
                </p>
                <h3 className="font-display text-lg sm:text-xl italic font-normal text-[var(--ink)] group-hover:text-[var(--accent-cta)] transition-colors">
                  {item.coupleNames}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
