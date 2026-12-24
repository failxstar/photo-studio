import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MapPin, Navigation, Phone } from "lucide-react";
import {
  getGalleries,
  getLocations,
  getPricing,
  getReviews,
  getStudioConfig,
} from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";
import { Hero } from "@/components/Hero";
import { WeddingQuotationsSection } from "@/components/WeddingQuotationsSection";
import { WeddingReelsShowcase } from "@/components/WeddingReelsShowcase";
import { HomeGalleriesSection } from "@/components/HomeGalleriesSection";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { GoogleReviewsWidget } from "@/components/GoogleReviewsWidget";
import { InstagramFeed } from "@/components/InstagramFeed";
import { RevealSection } from "@/components/RevealSection";
import { pageMetadata } from "@/lib/metadata";
import { buildFaqSchema, buildOfferCatalogSchema, buildWebsiteSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata = pageMetadata({
  path: "/",
  title: "Avis Studio — Photo Studio & Wedding Photography in Tiruppur",
  description:
    "Top-rated photo studio on 60 Feet Road, Kumar Nagar, Tiruppur for wedding photography, candid photos, passport photos, photo framing, photo editing & HD albums across Tamil Nadu.",
  keywords: [
    "photo studio",
    "photo studio near me",
    "photo studio in Tiruppur",
    "photo studio in Tirupur",
    "photo studio Kumar Nagar Tiruppur",
    "photo shop Tiruppur",
    "wedding photography Tiruppur",
    "wedding photography Tirupur",
    "candid photo Tiruppur",
    "passport photo Tiruppur",
    "photo framing and lamination Tiruppur",
    "photo editing and album printing Tiruppur",
    "baby newborn photo shoot Tiruppur",
    "family portrait photo studio",
    "commercial garment photo shoot Tiruppur",
    "Avis Studio Tiruppur",
    "Avis Photography",
  ],
});

export default async function HomePage() {
  const studio = getStudioConfig();
  const pricing = getPricing();
  const galleries = getGalleries();
  const reviews = getReviews();
  const locations = getLocations();
  const blur = getBlurDataUrl();

  const featuredSubcategories = [
    {
      title: "WEDDINGS & VIDEO",
      subtitle: "From ₹50,000",
      href: "/services/wedding-photography",
      image: "/images/ig-extra-garland-bride.webp",
      alt: "South Indian bridal photography and cinema coverage in Tiruppur",
    },
    {
      title: "FAMILY & NEWBORN",
      subtitle: "Portraits & Kids",
      href: "/services/portrait-studio-sessions",
      image: "/images/ig-extra-sisters-moon.webp",
      alt: "Happy family portrait session inside AVIS STUDIO Tiruppur",
    },
    {
      title: "COMMERCIAL & STUDIO",
      subtitle: "Product & Garments",
      href: "/services/commercial-industrial-photography",
      image: "/images/ig-col-90.webp",
      alt: "Commercial perfume bottle, chronograph watch, and studio lighting shoot at AVIS STUDIO",
    },
    {
      title: "ALBUMS & PRINTING",
      subtitle: "Premium HD & Frames",
      href: "/services/photo-editing-restoration",
      image: "/images/service-editing.webp",
      alt: "High-quality retouched studio portrait & HD wedding album printing",
    },
  ];

  return (
    <>
      <JsonLd data={buildWebsiteSchema(studio)} />
      <JsonLd data={buildFaqSchema(studio.homeFaqs)} />
      <JsonLd data={buildOfferCatalogSchema(pricing, studio)} />
      {/* 1. Hero + Best-of Triptych */}
      <Hero studio={studio} blurDataUrl={blur} />

      {/* 1B. Trust Bar (#F3F2EC Alabaster Strip) */}
      <section className="border-y border-[var(--border-hairline)] bg-[var(--bg-alabaster)] py-8">
        <RevealSection className="container-editorial grid grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
          {studio.trustBar.map((item) => {
            const isReviews = item.label.toLowerCase().includes("review");
            return isReviews ? (
              <a
                key={item.label}
                href={studio.brand.address.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="View verified AVIS STUDIO reviews on Google Maps"
                className="group block space-y-1 no-underline"
              >
                <p className="font-display text-3xl sm:text-4xl italic font-normal text-[var(--ink)] group-hover:text-[var(--accent-cta)] transition-colors">
                  {item.value}
                </p>
                <p className="font-label text-[10px] uppercase tracking-[0.18em] text-[var(--accent-cta)] underline underline-offset-4">
                  {item.label} • View Map ↗
                </p>
              </a>
            ) : (
              <div key={item.label} className="space-y-1">
                <p className="font-display text-3xl sm:text-4xl italic font-normal text-[var(--ink)]">
                  {item.value}
                </p>
                <p className="font-label text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  {item.label}
                </p>
              </div>
            );
          })}
        </RevealSection>
      </section>

      {/* 2. Wedding Packages (Compact Mobile Tabs + Swipe + Quick WhatsApp) */}
      <RevealSection>
        <WeddingQuotationsSection
          packages={pricing.packages}
          urgencyNote={pricing.urgencyNote}
          whatsappNumber={studio.brand.whatsappNumber}
        />
      </RevealSection>

      {/* 3. About Section ("Clear View, Clear Click" + Owner Portrait) */}
      <section className="relative py-12 sm:py-16 md:py-20 overflow-hidden bg-white">
        <div
          className="hidden lg:block absolute inset-x-0 bottom-0 h-24 bg-[var(--bg-stone)]"
          aria-hidden="true"
        />
        <RevealSection className="container-editorial relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 relative mx-auto w-[86%] max-w-[300px] sm:max-w-sm group">
            <div
              className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-full h-full bg-[var(--bg-charcoal)] transition-transform duration-500 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1"
              aria-hidden="true"
            />
            <div className="relative aspect-square overflow-hidden bg-[var(--bg-alabaster)]">
              <Image
                src="/images/siva-avis-studio.webp"
                alt="Dhanapal (Siva), owner of Avis Studio Tiruppur, holding his Nikon camera"
                fill
                sizes="(max-width: 1024px) 90vw, 380px"
                placeholder="blur"
                blurDataURL={blur}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 lg:pb-16">
            <p className="font-label text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
              {studio.brand.legalName} • Led by {studio.brand.owner}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl italic font-normal text-[var(--ink)]">
              Clear View, Clear Click
            </h2>
            <p className="text-base text-[var(--ink-muted)] leading-relaxed max-w-xl">
              Since {studio.brand.establishedYear}, our photo studio has captured {studio.brand.clientsServed} weddings across Tamil Nadu.
              Visit our Kumar Nagar photo studio on 60 Feet Road for instant passport photos, custom photo framing &amp; lamination,{" "}
              <Link className="underline" href="/services/photo-editing-restoration">photo editing &amp; HD wedding albums</Link>, a{" "}
              <Link className="underline" href="/services/baby-maternity-shoots">newborn or maternity photo shoot</Link>, or a{" "}
              <Link className="underline" href="/services/commercial-industrial-photography">garment product photo catalogue</Link>.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <Link href="/about" className="btn-editorial-square">
                More About Us
              </Link>
              <Link href="/contact" className="btn-cta">
                Check Date Availability
              </Link>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* 4. Visual Services Strip */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container-editorial space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-label text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
                What We Shoot
              </p>
              <h2 className="font-display text-3xl sm:text-4xl italic font-normal text-[var(--ink)]">
                Our Core Services
              </h2>
            </div>
            <Link href="/services" className="btn-editorial-square">
              All Services
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {featuredSubcategories.map((cat, idx) => (
              <RevealSection key={cat.title} delayMs={idx * 70} variant="scale">
                <Link
                  href={cat.href}
                  className="group relative block aspect-[4/5] sm:aspect-[3/4] overflow-hidden bg-[var(--bg-charcoal)] no-underline"
                >
                  <Image
                    src={cat.image}
                    alt={cat.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    placeholder="blur"
                    blurDataURL={blur}
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105 opacity-90"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-4 px-3 text-center text-white space-y-1">
                    <h3 className="font-display text-xl sm:text-2xl font-normal text-white leading-tight">
                      {cat.title}
                    </h3>
                    <p className="font-label text-[9px] uppercase tracking-[0.14em] text-white/85">
                      {cat.subtitle}
                    </p>
                  </div>
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Real Instagram Reels & Video Showcase */}
      <RevealSection>
        <WeddingReelsShowcase
          whatsappNumber={studio.brand.whatsappNumber}
          instagramUrl={studio.brand.instagramUrl}
        />
      </RevealSection>

      {/* 6. Featured Photo Galleries with Interactive Filter Pills */}
      <RevealSection>
        <HomeGalleriesSection galleries={galleries} blurDataUrl={blur} />
      </RevealSection>

      {/* 7. Before & After Photo Edit + Reviews */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container-editorial space-y-14">
          <RevealSection className="space-y-6">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="font-display text-3xl sm:text-4xl italic font-normal text-[var(--ink)]">
                {studio.beforeAfter.title}
              </h2>
              <p className="text-sm text-[var(--ink-muted)]">
                {studio.beforeAfter.subtitle}
              </p>
            </div>

            <BeforeAfterSlider
              beforeImage={studio.beforeAfter.beforeImage}
              afterImage={studio.beforeAfter.afterImage}
              beforeLabel={studio.beforeAfter.beforeLabel}
              afterLabel={studio.beforeAfter.afterLabel}
            />
          </RevealSection>

          <RevealSection className="space-y-6 pt-4 border-t border-[var(--border-hairline)]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="font-label text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
                  Client Reviews
                </p>
                <h2 className="font-display text-3xl sm:text-4xl italic font-normal text-[var(--ink)]">
                  Happy Families Across Tamil Nadu
                </h2>
              </div>
              <Link href="/reviews" className="btn-editorial-square">
                All Reviews
              </Link>
            </div>

            <TestimonialSlider reviews={reviews} />

            <GoogleReviewsWidget
              rating={studio.brand.googleRating}
              reviewCount={studio.brand.googleReviewCount}
              reviewUrl={studio.brand.googleReviewUrl}
            />
          </RevealSection>
        </div>
      </section>

      {/* 8. 12 Best Photos From Instagram (@avisstudiotirupur) */}
      <RevealSection>
        <InstagramFeed
          handle={studio.brand.instagramHandle}
          profileUrl={studio.brand.instagramUrl}
        />
      </RevealSection>

      <section className="container-editorial max-w-4xl py-12 space-y-6">
        <h2 className="font-display text-3xl sm:text-4xl italic">Visiting or booking Avis Studio</h2>
        <FaqAccordion items={studio.homeFaqs} />
      </section>

      {/* 9. Clean Final CTA & Service Cities */}
      <section className="py-12 sm:py-16 bg-white">
        <RevealSection className="container-editorial">
          <div className="bg-[var(--bg-charcoal)] text-white p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="inline-flex items-center gap-2 font-label text-[10px] uppercase tracking-[0.2em] text-amber-200">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Open All 7 Days • Call to confirm
              </p>
              <h2 className="font-display text-3xl sm:text-4xl italic font-normal text-white">
                Check Your Wedding or Shoot Date
              </h2>
              <p className="text-white/80 text-sm max-w-xl">
                Walk in any day for Passport photos, Framing &amp; Gifts at {studio.brand.address.street}, {studio.brand.address.city} {studio.brand.address.postalCode} — or book us across Tamil Nadu.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={studio.brand.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#f6c453] px-3.5 py-1 text-[11px] font-semibold text-[#161514] hover:bg-[#e5b340] transition-colors no-underline"
                >
                  <Navigation className="h-3 w-3" aria-hidden="true" />
                  Get Google Maps Directions
                </a>
                {locations.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/areas/${loc.slug}`}
                    className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] text-white hover:bg-white hover:text-black transition-colors no-underline"
                  >
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {loc.city}
                  </Link>
                ))}
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link href="/contact" className="btn-cta text-center">
                Check Date Availability
              </Link>
              <a
                href={studio.brand.phoneHref}
                className="inline-flex items-center justify-center gap-2 border border-white/50 py-3 px-6 font-label text-[11px] uppercase tracking-[0.18em] text-white hover:bg-white hover:text-black no-underline transition-colors"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Call {studio.brand.phoneDisplay}
              </a>
            </div>
          </div>
        </RevealSection>
      </section>
    </>
  );
}
