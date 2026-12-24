"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, MessageCircle, Phone, Sparkles } from "lucide-react";
import { PricingCard, type PricingPackage } from "@/components/PricingCard";
import { trackEvent } from "@/lib/analytics";

const SHORT_LABELS: Record<string, string> = {
  "classic-50k": "₹50K",
  "wedding-80k": "₹80K",
  "premium-120k": "₹1.2L ★",
  "royal-180k": "₹1.8L ♛",
};

const SHORT_SUBS: Record<string, string> = {
  "classic-50k": "Essential",
  "wedding-80k": "+ Candid",
  "premium-120k": "Popular",
  "royal-180k": "Flagship",
};

export function WeddingQuotationsSection({
  standalone = false,
  packages,
  urgencyNote,
  whatsappNumber,
}: {
  standalone?: boolean;
  packages: PricingPackage[];
  urgencyNote: string;
  whatsappNumber: string;
}) {
  const Heading = standalone ? "h1" : "h2";
  const defaultIdx = Math.max(
    0,
    packages.findIndex((p) => p.popular)
  );
  const [selectedIdx, setSelectedIdx] = useState(defaultIdx);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [showAllMobile, setShowAllMobile] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const activePackage = packages[selectedIdx] ?? packages[0];

  function selectIndex(nextIdx: number) {
    setDirection(nextIdx < selectedIdx ? "prev" : "next");
    setSelectedIdx(nextIdx);
  }

  return (
    <section
      id="wedding-quotations"
      className="py-14 sm:py-18 bg-[var(--bg-alabaster)] border-y border-[var(--border-hairline)] scroll-mt-20"
    >
      <div className="container-editorial space-y-8 sm:space-y-10">
        <div className="text-center space-y-2.5 max-w-2xl mx-auto">
          <p className="font-label text-[11px] uppercase tracking-[0.22em] text-[var(--accent-cta)]">
            Transparent Packages • {urgencyNote}
          </p>

          <Heading className="font-display text-3xl sm:text-5xl italic font-normal text-[var(--ink)]">
            {standalone ? "Wedding Photography Packages in Tiruppur" : "Wedding Packages"}
          </Heading>

          <p className="text-sm sm:text-base text-[var(--ink-muted)]">
            Pick or swipe a plan below, or tap any package to see what is included. All 4 feature high-quality HD non-tearable albums.
          </p>
        </div>

        {/* Mobile Compact Price Tabs + Touch Swipe Card (< 768px) */}
        <div className="md:hidden space-y-5">
          {!showAllMobile && (
            <>
              <div
                role="tablist"
                aria-label="Select wedding quotation package"
                className="grid grid-cols-4 gap-1.5 rounded-2xl border border-[var(--border-hairline)] bg-white p-1.5 shadow-sm"
              >
                {packages.map((pkg, idx) => {
                  const selected = idx === selectedIdx;
                  const shortPrice = SHORT_LABELS[pkg.id] || pkg.price;
                  const sub = SHORT_SUBS[pkg.id] || pkg.name;
                  const isSignature = pkg.id === "royal-180k";
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => selectIndex(idx)}
                      className={`flex flex-col items-center justify-center rounded-xl py-2.5 px-1 text-center transition-all duration-200 active:scale-95 cursor-pointer ${
                        selected
                          ? pkg.popular
                            ? "bg-[var(--accent-cta)] text-white shadow-sm"
                            : isSignature
                              ? "bg-[#1a1816] text-[#f6c453] border border-[#c8963e] shadow-sm"
                              : "bg-[var(--ink)] text-white shadow-sm"
                          : "text-[var(--ink)] hover:bg-[var(--bg-alabaster)]"
                      }`}
                    >
                      <span className="font-display text-base font-semibold leading-tight">
                        {shortPrice}
                      </span>
                      <span
                        className={`text-[10px] leading-tight mt-0.5 ${
                          selected
                            ? isSignature
                              ? "text-[#f6c453]/85"
                              : "text-white/85"
                            : "text-[var(--ink-muted)]"
                        }`}
                      >
                        {sub}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activePackage && (
                <div
                  className="pt-2 touch-pan-y"
                  onTouchStart={(e) => {
                    touchStartX.current = e.touches[0]?.clientX ?? null;
                  }}
                  onTouchEnd={(e) => {
                    if (touchStartX.current === null) return;
                    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
                    const delta = endX - touchStartX.current;
                    if (delta < -45 && selectedIdx < packages.length - 1) {
                      selectIndex(selectedIdx + 1);
                    } else if (delta > 45 && selectedIdx > 0) {
                      selectIndex(selectedIdx - 1);
                    }
                    touchStartX.current = null;
                  }}
                >
                  <div
                    key={`${activePackage.id}-${direction}`}
                    className={
                      direction === "prev" ? "animate-slide-fade-left" : "animate-slide-fade"
                    }
                  >
                    <PricingCard
                      pkg={activePackage}
                      whatsappNumber={whatsappNumber}
                    />
                  </div>
                </div>
              )}
            </>
          )}

          {showAllMobile && (
            <div className="grid grid-cols-1 gap-6 pt-2">
              {packages.map((pkg) => (
                <PricingCard
                  key={pkg.id}
                  pkg={pkg}
                  whatsappNumber={whatsappNumber}
                />
              ))}
            </div>
          )}

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllMobile((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-white px-4 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)] cursor-pointer"
            >
              {showAllMobile ? (
                <>
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  Switch Back to Compact Tabs
                </>
              ) : (
                <>
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  Compare All 4 Packages Stacked
                </>
              )}
            </button>
          </div>
        </div>

        {/* Desktop & Tablet Full 4-Column Comparison */}
        <div className="hidden md:grid md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch pt-2">
          {packages.map((pkg) => (
            <PricingCard
              key={pkg.id}
              pkg={pkg}
              whatsappNumber={whatsappNumber}
            />
          ))}
        </div>

        {/* Customise Package Call / WhatsApp Column */}
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-6 sm:p-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <p className="inline-flex items-center gap-1.5 font-label text-[10px] uppercase tracking-[0.2em] text-[var(--accent-cta)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Tailored Wedding Coverage
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
              Want to Customise Your Package?
            </h3>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
              Need an LED wall, extra candid photographer/videographer crew, multi-day rituals, or custom event add-ons? Call or WhatsApp us to customise your wedding plan cleanly.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto shrink-0">
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hi AVIS STUDIO Tiruppur, I'd like to customise a wedding package (extra crew / LED wall / custom events). Date: ___ | City: ___"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", { location: "customise_package_box" })
              }
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-xs font-semibold text-white hover:bg-black transition-colors no-underline"
            >
              <MessageCircle className="h-4 w-4 text-[#f6c453]" aria-hidden="true" />
              <span>WhatsApp to Customise</span>
            </a>
            <a
              href={`tel:+${whatsappNumber}`}
              onClick={() =>
                trackEvent("click_to_call", { location: "customise_package_box" })
              }
              className="btn-cta py-3 px-5 text-xs no-underline"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Call +91 95979 73182
            </a>
          </div>
        </div>

        <div className="text-center">
          <Link href={standalone ? "/blog/wedding-photography-cost-tiruppur" : "/pricing"} className="btn-editorial-square">
            {standalone ? "What affects wedding photography costs?" : "View Full Package Add-Ons & FAQs"}
          </Link>
        </div>
      </div>
    </section>
  );
}
