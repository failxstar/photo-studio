import type { Metadata } from "next";
import Link from "next/link";
import { getGalleries } from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Portfolio & Wedding Galleries in Tiruppur",
  description:
    "Browse candid weddings, Pollachi engagements, Kumar Nagar studio family portraits, newborn shoots, and photo restorations by Avis Studio Tiruppur.",
};

export default function PortfolioPage() {
  const galleries = getGalleries();
  const blur = getBlurDataUrl();

  return (
    <div className="pt-28 pb-16">
      <div className="container-editorial space-y-10">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            Curated Stories & Craft
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            Portfolio Galleries Across Tiruppur, Coimbatore & Pollachi
          </h1>
          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            Filter by ceremony or session type below. Click any photo to inspect full resolution in our lightbox viewer, or open the complete story to see venue details and client results.
          </p>
        </header>

        <GalleryGrid galleries={galleries} blurDataUrl={blur} />

        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-sand)] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
              Want to see a full unedited-to-final wedding set?
            </h2>
            <p className="text-sm text-[var(--ink-muted)]">
              Visit our Kumar Nagar studio on 60 Feet Road or request a custom sample gallery for your venue.
            </p>
          </div>
          <Link href="/contact" className="btn-cta shrink-0">
            Request Venue Samples
          </Link>
        </div>
      </div>
    </div>
  );
}
