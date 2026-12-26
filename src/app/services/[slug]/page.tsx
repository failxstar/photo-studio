import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Images, MapPin, Phone } from "lucide-react";
import {
  getBlogPosts,
  getLocations,
  getServiceBySlug,
  getServices,
  getStudioConfig,
} from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { FaqAccordion } from "@/components/FaqAccordion";

const SERVICE_GALLERY_MAP: Record<
  string,
  { category: string; samples: Array<{ src: string; alt: string; posClass?: string }> }
> = {
  "wedding-photography": {
    category: "Wedding Events",
    samples: [
      { src: "/images/ig-new-madhu-wedding.webp", alt: "Crimson silk South Indian bridal portrait by AVIS STUDIO" },
      { src: "/images/ig-new-saree-couple-1.webp", alt: "Temple mandapam couple walking in lotus garlands" },
      { src: "/images/ig-extra-swastikk-bride.webp", alt: "Vibrant handloom silk bridal garden portrait" },
      { src: "/images/ig-col-62.webp", alt: "Couple seated on the steps of a wooden doorway" },
    ],
  },
  "portrait-studio-sessions": {
    category: "Family & Commercial",
    samples: [
      { src: "/images/ig-boy-chair.webp", alt: "Expecting couple studio portrait" },
      { src: "/images/ig-col-85.webp", alt: "Boy in brown jacket fine-art moody studio portrait" },
      { src: "/images/ig-col-75.webp", alt: "Young boy in blue shorts seated on a white studio chair" },
      { src: "/images/ig-extra-dad-profile.webp", alt: "Siblings crescent moon dark canvas portrait at AVIS STUDIO" },
    ],
  },
  "commercial-industrial-photography": {
    category: "Family & Commercial",
    samples: [
      {
        src: "/images/commercial-factory-floor.webp",
        alt: "Wide industrial manufacturing facility and assembly floor photography under bright bay lighting",
        posClass: "object-center",
      },
      {
        src: "/images/commercial-textile-factory.webp",
        alt: "South Indian textile circular knitting machinery and quality engineers photographed on factory floor",
        posClass: "object-center",
      },
      {
        src: "/images/commercial-garment-rack.webp",
        alt: "Apparel knitwear, coats, leather bags, and footwear lookbook rack shoot for fashion brands",
        posClass: "object-center",
      },
      {
        src: "/images/commercial-flatlay-fashion.webp",
        alt: "Commercial ecommerce fashion flat-lay featuring evening dress, heels, handbag, and accessories",
        posClass: "object-center",
      },
      {
        src: "/images/commercial-showroom.webp",
        alt: "Architectural apparel retail showroom interior with warm track lighting and display tables",
        posClass: "object-center",
      },
      {
        src: "/images/commercial-product-studio.webp",
        alt: "Controlled tabletop softbox lighting studio photographing smartphone, watch, and cosmetic jar",
        posClass: "object-center",
      },
    ],
  },
  "photo-editing-restoration": {
    category: "Albums & Printing",
    samples: [
      { src: "/images/ig-bride-moody.webp", alt: "Calibrated studio reception print" },
      { src: "/images/gallery-wedding-4.webp", alt: "High-res sequined evening gown print for HD album" },
      { src: "/images/ig-col-57.webp", alt: "Studio toddler armchair portrait retouched for wall frame" },
      { src: "/images/ig-col-78.webp", alt: "Studio milestone baby portrait on dark textured canvas" },
    ],
  },
  "baby-maternity-shoots": {
    category: "Baby & Newborn",
    samples: [
      { src: "/images/ig-new-murugan-baby-1.webp", alt: "Two children in traditional costumes and gold crowns" },
      { src: "/images/ig-kids-moon.webp", alt: "Parents holding their newborn in a studio family portrait" },
      { src: "/images/ig-new-birthday-boy.webp", alt: "First birthday boy split-frame balloon backdrop portrait" },
      { src: "/images/reel-newborn-15days-poster.webp", alt: "15-day newborn swaddled studio session at AVIS STUDIO" },
    ],
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return pageMetadata({
    path: `/services/${service.slug}`,
    title: service.seoTitle,
    description: service.seoDescription,
    image: service.heroImage,
    imageAlt: service.heroAlt,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const studio = getStudioConfig();
  const locations = getLocations();
  const blur = getBlurDataUrl();
  const faqSchema = buildFaqSchema(service.faqs);
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ]);
  const sampleInfo = SERVICE_GALLERY_MAP[service.slug];
  const guides = getBlogPosts().filter((post) => post.relatedService === slug);

  return (
    <div className="pt-28 pb-16 space-y-16">
      <JsonLd data={buildServiceSchema(service)} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumb} />

      {/* Hero Section */}
      <section className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            <Link href="/services" className="hover:underline">Services</Link>
            <span aria-hidden="true">/</span>
            <span>Tiruppur &amp; Tamil Nadu</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            {service.title} in Tiruppur
          </h1>
          <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed">
            {service.summary}
          </p>
          <div className="rounded-xl bg-[var(--bg-sand)] p-4 text-sm space-y-1">
            <p className="font-semibold text-[var(--ink)]">
              Starting Investment: <span className="text-[var(--accent-cta)]">{service.startingPrice}</span>
            </p>
            <p className="text-xs text-[var(--ink-muted)]">
              Ideal for: {service.whoItsFor}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            {slug === "wedding-photography" && (
              <Link href="/pricing" className="btn-outline">Compare wedding packages</Link>
            )}
            <Link
              href={`/contact?service=${encodeURIComponent(service.title)}`}
              className="btn-cta"
            >
              Check Date Availability
            </Link>
            <a href={studio.brand.phoneHref} className="btn-outline">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {studio.brand.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-sand)]">
          <Image
            src={service.heroImage}
            alt={service.heroAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            placeholder="blur"
            blurDataURL={blur}
            className={`object-cover ${
              slug === "commercial-industrial-photography" ? "object-center" : "object-[center_14%]"
            }`}
          />
        </div>
      </section>

      {/* 4-Photo Sample Gallery Strip */}
      {sampleInfo && (
        <section className="container-editorial space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                Sample Work
              </p>
              <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">
                Photos From Recent {service.shortTitle} Sessions
              </h2>
            </div>
            <Link
              href={`/portfolio?category=${encodeURIComponent(sampleInfo.category)}`}
              className="btn-outline text-xs py-2 px-4"
            >
              <Images className="h-4 w-4" aria-hidden="true" />
              See All {service.shortTitle} Photos
            </Link>
          </div>

          <div
            className={`grid grid-cols-2 ${
              sampleInfo.samples.length === 3 || sampleInfo.samples.length === 6
                ? "lg:grid-cols-3"
                : "lg:grid-cols-4"
            } gap-3.5 sm:gap-5`}
          >
            {sampleInfo.samples.map((img) => (
              <div
                key={img.src}
                className={`relative ${
                  slug === "commercial-industrial-photography" ? "aspect-[4/3]" : "aspect-[4/5]"
                } rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-sand)]`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  placeholder="blur"
                  blurDataURL={blur}
                  className={`object-cover ${img.posClass ?? "object-top"}`}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* What's Included & Local Examples */}
      <section className="py-14 bg-[var(--bg-sand)]">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-2xl border border-[var(--border-hairline)] bg-white p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">
              What Is Included
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-[var(--ink-muted)]">
              {service.whatsIncluded.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="h-5 w-5 mt-0.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[var(--border-hairline)] bg-white p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">
              Recent Local Sessions
            </h2>
            <ul className="space-y-3 text-sm text-[var(--ink-muted)]">
              {service.localExamples.map((ex) => (
                <li key={ex} className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 mt-1 shrink-0 text-[var(--accent-cta)]" aria-hidden="true" />
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap gap-2">
              {locations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/areas/${loc.slug}`}
                  className="rounded-full bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-3 py-1 text-xs font-medium text-[var(--ink)] hover:border-[var(--primary)]"
                >
                  {loc.city}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="container-editorial space-y-8">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
          How Your Session Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {service.process.map((step, i) => (
            <div
              key={step.title}
              className="rounded-2xl border border-[var(--border-hairline)] bg-white p-6 space-y-2"
            >
              <span className="font-display text-3xl font-semibold text-[var(--accent-cta)]">
                0{i + 1}
              </span>
              <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                {step.title}
              </h3>
              <p className="text-sm text-[var(--ink-muted)]">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Top 5 Service FAQs */}
      <section className="container-editorial max-w-4xl space-y-6">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
          Common Questions About {service.shortTitle}
        </h2>
        <FaqAccordion items={service.faqs} />
        {guides.length > 0 && (
          <nav aria-label="Planning guides" className="grid gap-3">
            {guides.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="underline underline-offset-4">
                {post.title}
              </Link>
            ))}
          </nav>
        )}
      </section>
    </div>
  );
}
