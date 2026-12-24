"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import type { GalleryItem } from "@/lib/cms";
import { PortfolioMedia } from "./PortfolioMedia";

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
  const [autoCycle, setAutoCycle] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);

  useEffect(() => {
    if (!autoCycle || hoverPaused) return;
    const id = window.setInterval(() => {
      setActiveTab((prev) => {
        const i = HOME_TABS.findIndex((t) => t.id === prev);
        return HOME_TABS[(i + 1) % HOME_TABS.length].id;
      });
    }, 5000);
    return () => window.clearInterval(id);
  }, [autoCycle, hoverPaused]);

  const visible =
    activeTab === "All"
      ? galleries.slice(0, 4)
      : galleries.filter((g) => g.category === activeTab);

  return (
    <section
      id="selected-work"
      className="scroll-mt-20 py-12 sm:py-16 bg-[var(--bg-alabaster)]"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
    >
      <div className="container-editorial space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
          <div>
            <p className="font-label text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
              Selected Work · @avisstudiotirupur
            </p>
            <h2 className="font-display text-3xl sm:text-4xl italic font-normal text-[var(--ink)]">
              Wedding, Baby &amp; Family Photos and Films
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setAutoCycle((p) => !p)}
              aria-pressed={autoCycle}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                autoCycle
                  ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                  : "border-[var(--border-hairline)] bg-white text-[var(--ink)]"
              }`}
            >
              {autoCycle ? (
                <Pause className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Play className="h-3 w-3" aria-hidden="true" />
              )}
              {autoCycle ? "Auto-Browse ON" : "Auto-Browse OFF"}
            </button>
            <Link href="/portfolio" className="btn-editorial-square">
              Full Portfolio
            </Link>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter home galleries by category"
          className="flex flex-wrap gap-2"
        >
          {HOME_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setAutoCycle(false);
                  setActiveTab(tab.id);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-300 cursor-pointer ${
                  active
                    ? "bg-[var(--ink)] text-white shadow-sm"
                    : "border border-[var(--border-hairline)] bg-white text-[var(--ink)] hover:border-[var(--ink)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <PortfolioMedia
          key={activeTab}
          category={activeTab}
          blurDataUrl={blurDataUrl}
          onOpen={() => setAutoCycle(false)}
        />
        <div className="flex items-center flex-wrap gap-x-6 gap-y-3 text-sm">
          <span className="font-label text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
            Full galleries
          </span>
          {visible.map((item) => (
            <Link
              key={item.slug}
              href={`/portfolio/${item.slug}`}
              className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent-cta)]"
            >
              {item.coupleNames}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
