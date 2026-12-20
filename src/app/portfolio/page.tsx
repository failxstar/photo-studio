import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getGalleries, getStudioConfig } from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";
import { GalleryGrid } from "@/components/GalleryGrid";
import { WeddingReelsShowcase } from "@/components/WeddingReelsShowcase";

export const metadata: Metadata = {
  title: "Portfolio & Wedding Galleries in Tiruppur",
  description:
    "Browse candid weddings, engagements, Kumar Nagar studio family portraits, newborn shoots, and photo restorations by Avis Studio Tiruppur.",
};

const EXTRA_PORTFOLIO_SHOTS: {
  src: string;
  alt: string;
  posClass?: string;
}[] = [
  {
    src: "/images/ig-bride-pastel.webp",
    alt: "Duo pastel & gold gown portrait in studio window light",
  },
  {
    src: "/images/ig-extra-kerala-couple.webp",
    alt: "Seated couple in golden kasavu silk against warm venue curtains",
  },
  {
    src: "/images/ig-extra-baby-tulle.webp",
    alt: "Smiling baby girl in blue and pink tulle frock by mint studio chair",
  },
  {
    src: "/images/ig-extra-dad-baby.webp",
    alt: "Father carrying toddler on shoulders against warm festive lights",
  },
  {
    src: "/images/ig-extra-kerala-groom.webp",
    alt: "South Indian groom in silk shirt and mundu framed by warm lights",
  },
  {
    src: "/images/ig-extra-baby-pavadai.webp",
    alt: "Baby girl in pink and blue pattu pavadai beside wooden floral ladder",
  },
  {
    src: "/images/ig-extra-mom-baby.webp",
    alt: "Father gazing at smiling newborn on clean white studio backdrop",
    posClass: "object-[center_18%]",
  },
  {
    src: "/images/ig-extra-rec-couple.webp",
    alt: "Low-key reception couple in ivory sherwani and sequined blue gown",
    posClass: "object-[24%_18%]",
  },
];

export default function PortfolioPage() {
  const galleries = getGalleries();
  const studio = getStudioConfig();
  const blur = getBlurDataUrl();

  return (
    <div className="pt-28 pb-16 space-y-14">
      <div className="container-editorial space-y-10">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            Curated Stories &amp; Craft
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            Wedding, Baby &amp; Studio Galleries
          </h1>
          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            Pick a category below or tap any photo to view it full-screen.
          </p>
        </header>

        <GalleryGrid galleries={galleries} blurDataUrl={blur} />

        {/* Extra Highlight Portraits */}
        <section className="space-y-4 pt-4">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
            More Studio &amp; Outdoor Highlights
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {EXTRA_PORTFOLIO_SHOTS.map((shot) => (
              <div
                key={shot.src}
                className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-sand)]"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  placeholder="blur"
                  blurDataURL={blur}
                  className={`object-cover ${shot.posClass ?? "object-[center_18%]"}`}
                />
              </div>
            ))}
          </div>
        </section>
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
              Want to inspect 12×36 HD albums &amp; frames in person?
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
