import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Images } from "lucide-react";
import { getServices, getStudioConfig } from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";
import { buildBreadcrumbSchema, buildServicesListSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";

export const metadata = pageMetadata({
  path: "/services",
  title: "Best Photo Studio Services in Tiruppur | Weddings, Passport & Framing | Avis Studio",
  description:
    "Top-rated 4.9★ photo studio in Tiruppur (Tirupur) for wedding & candid photography, studio portraits, baby shoots, garment & industrial shoots, passport photos, framing, lamination & HD albums.",
});

const SERVICE_EXTRAS: Record<
  string,
  { category: string; thumbs: Array<{ src: string; alt: string }> }
> = {
  "wedding-photography": {
    category: "Wedding Events",
    thumbs: [
      { src: "/images/gallery-wedding-1.webp", alt: "Natural window light South Indian bridal portrait" },
      { src: "/images/gallery-wedding-2.webp", alt: "Bride in a gown lit from the side against a dark backdrop" },
      { src: "/images/gallery-wedding-3.webp", alt: "Couple silhouetted against warm orange light" },
    ],
  },
  "portrait-studio-sessions": {
    category: "Family & Commercial",
    thumbs: [
      { src: "/images/ig-kid-bluegown.webp", alt: "Toddler in royal blue studio gown" },
      { src: "/images/ig-new-murugan-baby-2.webp", alt: "Murugan theme baby milestone portrait" },
      { src: "/images/service-portrait-clean.webp", alt: "Traditional child studio portrait" },
    ],
  },
  "commercial-industrial-photography": {
    category: "Family & Commercial",
    thumbs: [
      { src: "/images/commercial-factory-floor.webp", alt: "Wide industrial manufacturing floor commercial shoot by AVIS STUDIO" },
      { src: "/images/commercial-flatlay-fashion.webp", alt: "Fashion flat-lay apparel and accessories ecommerce product photography" },
      { src: "/images/ig-col-90.webp", alt: "Perfume bottle and watches photographed on a black reflective surface" },
    ],
  },
  "photo-editing-restoration": {
    category: "Albums & Printing",
    thumbs: [
      { src: "/images/ig-bridal-detail.webp", alt: "Calibrated bridal jewelry and skin tone album print" },
      { src: "/images/ig-extra-kerala-groom.webp", alt: "Warm bokeh groom portrait prepared for HD album" },
      { src: "/images/ig-extra-rec-groom.webp", alt: "Custom reception portrait enlargement & frame" },
    ],
  },
  "baby-maternity-shoots": {
    category: "Baby & Newborn",
    thumbs: [
      { src: "/images/ig-col-71.webp", alt: "Toddler in blue seated in a wooden studio wagon" },
      { src: "/images/ig-col-74.webp", alt: "Baby girl smiling in pastel wooden chair" },
      { src: "/images/ig-col-91.webp", alt: "Peaceful sleeping newborn wrapped in soft red silk" },
    ],
  },
};

export default function ServicesIndexPage() {
  const services = getServices();
  const studio = getStudioConfig();
  const blur = getBlurDataUrl();
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <div className="pt-28 pb-16">
      <JsonLd data={breadcrumb} />
      <JsonLd data={buildServicesListSchema(services)} />
      <div className="container-editorial space-y-12">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            What We Do Since {studio.brand.establishedYear}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            Photography, Video &amp; Printing Services
          </h1>
          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            Weddings, studio portraits, commercial garment shoots, high-quality HD albums, framing, and instant passport photos — open all 7 days in Tiruppur &amp; across Tamil Nadu.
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
