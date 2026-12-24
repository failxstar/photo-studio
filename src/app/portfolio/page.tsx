import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { getGalleries, getStudioConfig } from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";
import { buildBreadcrumbSchema, buildCollectionSchema, buildVideoReelsSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { GalleryGrid } from "@/components/GalleryGrid";
import { WeddingReelsShowcase } from "@/components/WeddingReelsShowcase";

export const metadata = pageMetadata({
  path: "/portfolio",
  title: "Wedding & Studio Photo Galleries in Tiruppur | Avis Studio",
  description:
    "Browse Tamil wedding films, engagement photos, family portraits, newborn sessions and garment photography from Avis Studio in Tiruppur.",
});

export default function PortfolioPage() {
  const galleries = getGalleries();
  const studio = getStudioConfig();
  const blur = getBlurDataUrl();
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
  ]);
  const collectionSchema = buildCollectionSchema(
    "Wedding & Studio Photo Galleries in Tiruppur | Avis Studio",
    "Browse Tamil wedding films, engagement photos, family portraits, newborn sessions and garment photography from Avis Studio in Tiruppur.",
    "/portfolio",
    galleries
  );

  return (
    <div className="pt-28 pb-16 space-y-14">
      <JsonLd data={breadcrumb} />
      <JsonLd data={collectionSchema} />
      <JsonLd data={buildVideoReelsSchema(studio)} />
      <div className="container-editorial space-y-10">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            Curated Stories &amp; Craft
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            Wedding, Baby &amp; Studio Galleries
          </h1>
          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            Choose a category, open a photo or play a reel from @avisstudiotirupur.
          </p>
        </header>

        <GalleryGrid galleries={galleries} blurDataUrl={blur} />

      </div>

      {/* Playable Wedding & Baby Reels */}
      <WeddingReelsShowcase
        whatsappNumber={studio.brand.whatsappNumber}
        instagramUrl={studio.brand.instagramUrl}
      />

      <div className="container-editorial">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-sand)] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
              Want to inspect our premium HD albums &amp; frames in person?
            </h2>
            <p className="text-sm text-[var(--ink-muted)]">
              Visit our Kumar Nagar studio on 60 Feet Road or request sample links on WhatsApp.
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
