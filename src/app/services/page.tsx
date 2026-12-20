import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Images } from "lucide-react";
import { getServices, getStudioConfig } from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";

export const metadata: Metadata = {
  title: "Photography & Photo Editing Services in Tiruppur",
  description:
    "Explore wedding & candid photography, studio portraits, baby & maternity shoots, commercial garment shoots, and 12×36 HD albums at Avis Studio Tiruppur.",
};

const SERVICE_EXTRAS: Record<
  string,
  { category: string; thumbs: Array<{ src: string; alt: string }> }
> = {
  "wedding-photography": {
    category: "Wedding Events",
    thumbs: [
      { src: "/images/ig-bride-closeup.webp", alt: "Bridal emerald jewelry close-up" },
      { src: "/images/triptych-center.webp", alt: "Golden backlit wedding couple" },
      { src: "/images/ig-couple-reception.webp", alt: "Evening reception family portrait" },
    ],
  },
  "portrait-studio-sessions": {
    category: "Family & Commercial",
    thumbs: [
      { src: "/images/ig-kid-bluegown.webp", alt: "Toddler in royal blue studio gown" },
      { src: "/images/ig-boy-chair.webp", alt: "Expecting couple studio portrait" },
      { src: "/images/service-portrait-clean.webp", alt: "Traditional child studio portrait" },
    ],
  },
  "commercial-industrial-photography": {
    category: "Family & Commercial",
    thumbs: [
      { src: "/images/ig-bride-pastel.webp", alt: "Studio apparel and fashion lighting showcase" },
      { src: "/images/ig-couple-reception.webp", alt: "Evening event & formal apparel lighting" },
      { src: "/images/service-editing.webp", alt: "Clean executive monochrome portrait" },
    ],
  },
  "photo-editing-restoration": {
    category: "Albums & Printing",
    thumbs: [
      { src: "/images/edit-after.webp", alt: "Color-graded album portrait" },
      { src: "/images/ig-bride-moody.webp", alt: "Edited reception bridal print" },
      { src: "/images/gallery-wedding-4.webp", alt: "High-res framed evening portrait" },
    ],
  },
  "baby-maternity-shoots": {
    category: "Baby & Newborn",
    thumbs: [
      { src: "/images/ig-kid-bluegown.webp", alt: "Toddler in royal blue gown" },
      { src: "/images/ig-kid-ladder.webp", alt: "Smiling girl on white studio ladder" },
      { src: "/images/ig-maternity-bangle.webp", alt: "Bangle ceremony maternity moment" },
    ],
  },
};

export default function ServicesIndexPage() {
  const services = getServices();
  const studio = getStudioConfig();
  const blur = getBlurDataUrl();

  return (
    <div className="pt-28 pb-16">
      <div className="container-editorial space-y-12">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            What We Do Since {studio.brand.establishedYear}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            Photography, Video &amp; Printing Services
          </h1>
          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            Weddings, studio portraits, commercial garment shoots, 12×36 HD albums, framing, and instant passport photos — open all 7 days in Tiruppur &amp; across Tamil Nadu.
          </p>
        </header>

        <div className="space-y-8">
          {services.map((service) => {
            const extra = SERVICE_EXTRAS[service.slug];
            return (
              <article
                key={service.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-7 rounded-2xl border border-[var(--border-hairline)] bg-white p-5 sm:p-8 items-center"
              >
                <div className="lg:col-span-5 space-y-3">
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[var(--bg-sand)]">
                    <Image
                      src={service.heroImage}
                      alt={service.heroAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      placeholder="blur"
                      blurDataURL={blur}
                      className="object-cover object-[center_14%]"
                    />
                  </div>
                  {extra?.thumbs && (
                    <div className="grid grid-cols-3 gap-2">
                      {extra.thumbs.map((thumb) => (
                        <div
                          key={thumb.src}
                          className="relative aspect-square rounded-lg overflow-hidden bg-[var(--bg-sand)]"
                        >
                          <Image
                            src={thumb.src}
                            alt={thumb.alt}
                            fill
                            sizes="120px"
                            placeholder="blur"
                            blurDataURL={blur}
                            className="object-cover object-top"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                      {service.shortTitle}
                    </span>
                    <span className="rounded-full bg-[var(--bg-sand)] px-3.5 py-1 text-xs font-semibold text-[var(--ink)]">
                      Starting at {service.startingPrice}
                    </span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
                    {service.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--ink-muted)]">
                    {service.summary}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[var(--ink)]">
                    {service.whatsIncluded.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="h-4 w-4 mt-1 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                        <span className="text-xs sm:text-sm text-[var(--ink-muted)]">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link href={`/services/${service.slug}`} className="btn-cta text-sm">
                      Explore {service.shortTitle}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/portfolio?category=${encodeURIComponent(extra?.category || "All")}`}
                      className="btn-outline text-sm"
                    >
                      <Images className="h-4 w-4" aria-hidden="true" />
                      See Photos
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
