import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  getBlogPosts,
  getGalleries,
  getLocations,
  getPricing,
  getReviews,
  getServices,
  getStudioConfig,
} from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";
import { buildFaqSchema } from "@/lib/schema";
import { Hero } from "@/components/Hero";
import { PricingCard } from "@/components/PricingCard";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { GoogleReviewsWidget } from "@/components/GoogleReviewsWidget";
import { InstagramFeed } from "@/components/InstagramFeed";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BlogCard } from "@/components/BlogCard";
import { RevealSection } from "@/components/RevealSection";

export default async function HomePage() {
  const studio = getStudioConfig();
  const pricing = getPricing();
  const services = getServices();
  const galleries = getGalleries().filter((g) => g.featured);
  const reviews = getReviews();
  const locations = getLocations();
  const posts = getBlogPosts().slice(0, 3);
  const blur = getBlurDataUrl();
  const faqSchema = buildFaqSchema(studio.homeFaqs);

  const featuredSubcategories = [
    {
      title: "WEDDING & VIDEO",
      subtitle: "Traditional & Candid • From ₹50,000",
      href: "/services/wedding-photography",
      image: services[0]?.heroImage || "/images/service-wedding.webp",
      alt: services[0]?.heroAlt || "Tiruppur wedding photography",
    },
    {
      title: "STUDIO & NEWBORN",
      subtitle: "Portraits, Kids, Maternity & ID",
      href: "/services/portrait-studio-sessions",
      image: "/images/service-portrait-clean.webp",
      alt: "Fine-art studio child portrait photographed by AVIS STUDIO Tiruppur",
    },
    {
      title: "COMMERCIAL",
      subtitle: "Garment, Textile, Product & Factory",
      href: "/services/commercial-industrial-photography",
      image: "/images/gallery-portrait-3.webp",
      alt: "Commercial and corporate photography by AVIS STUDIO Tiruppur",
    },
    {
      title: "ALBUMS & PRINTING",
      subtitle: "12×36 HD Non-Tearable, Framing & Gifts",
      href: "/services/photo-editing-restoration",
      image: "/images/service-editing.webp",
      alt: "Photo printing, framing, and retouching by AVIS STUDIO Tiruppur",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. Reference-Inspired Black Editorial Hero + Asymmetric Collage Triptych */}
      <Hero studio={studio} blurDataUrl={blur} />

      {/* 2. Trust Bar (#F3F2EC Alabaster Strip) */}
      <section className="border-y border-[var(--border-hairline)] bg-[var(--bg-alabaster)] py-8">
        <div className="container-editorial grid grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
          {studio.trustBar.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-display text-3xl sm:text-4xl italic font-normal text-[var(--ink)]">
                {item.value}
              </p>
              <p className="font-label text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Overlapping About Section (matches reference sib-about: dark charcoal frame offset behind portrait + #D4CDC1 warm stone band) */}
      <section className="relative py-12 sm:py-16 md:py-20 overflow-hidden bg-white">
        <div
          className="hidden lg:block absolute inset-x-0 bottom-0 h-24 bg-[var(--bg-stone)]"
          aria-hidden="true"
        />
        <RevealSection className="container-editorial relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Offset Charcoal Frame + Portrait */}
          <div className="lg:col-span-5 relative mx-auto w-[86%] max-w-[300px] sm:max-w-sm group">
            <div
              className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-full h-full bg-[var(--bg-charcoal)] transition-transform duration-500 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden bg-[var(--bg-alabaster)]">
              <Image
                src="/images/about-studio.webp"
                alt="Avis Studio photography team at 60 Feet Road, Tiruppur"
                fill
                sizes="(max-width: 1024px) 90vw, 380px"
                placeholder="blur"
                blurDataURL={blur}
                className="object-cover object-[center_12%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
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
              <strong className="font-bold">
                With {studio.brand.yearsInBusiness} years of experience and over {studio.brand.clientsServed} wedding functions covered across Tiruppur and Tamil Nadu,
              </strong>{" "}
              {studio.brand.name} blends Nikon Z6 II full-frame precision with warm hospitality—delivering wedding films, studio portraits, garment &amp; industrial shoots, and 12×36 HD non-tearable albums.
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

      {/* 4. Official Wedding Quotations (High Visibility Near Top of Home Page) */}
      <section id="wedding-quotations" className="py-14 sm:py-18 bg-[var(--bg-alabaster)] border-y border-[var(--border-hairline)]">
        <div className="container-editorial space-y-10">
          <div className="text-center space-y-2.5 max-w-2xl mx-auto">
            <p className="font-label text-[11px] uppercase tracking-[0.22em] text-[var(--accent-cta)]">
              Transparent Packages • {pricing.urgencyNote}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl italic font-normal text-[var(--ink)]">
              Wedding Photography &amp; Videography Quotations
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)]">
              Compare all four official AVIS STUDIO packages with 12×36 HD non-tearable albums, candid coverage, and cinematic videos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch pt-2">
            {pricing.packages.map((pkg) => (
              <PricingCard key={pkg.id} pkg={pkg} />
            ))}
          </div>

          <div className="text-center">
            <Link href="/pricing" className="btn-editorial-square">
              View Full Package Add-Ons &amp; FAQs
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Three Tall Portrait Subcategory Cards (matches reference sib-subcategories) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-editorial space-y-10">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <p className="font-label text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
              Core Specialties
            </p>
            <h2 className="font-display text-3xl sm:text-5xl italic font-normal text-[var(--ink)]">
              Crafted for Every Chapter
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredSubcategories.map((cat, idx) => (
              <RevealSection key={cat.title} delayMs={idx * 80} variant="scale">
                <Link
                  href={cat.href}
                  className="group relative block aspect-[4/3] sm:aspect-[3/4] overflow-hidden bg-[var(--bg-charcoal)] no-underline"
                >
                  <Image
                    src={cat.image}
                    alt={cat.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    placeholder="blur"
                    blurDataURL={blur}
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105 opacity-90"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/15 transition-opacity group-hover:opacity-90"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-6 px-4 text-center text-white space-y-1.5">
                    <h3 className="font-display text-2xl tracking-[0.06em] font-normal text-white">
                      {cat.title}
                    </h3>
                    <p className="font-label text-[9px] uppercase tracking-[0.16em] text-white/85">
                      {cat.subtitle}
                    </p>
                  </div>
                </Link>
              </RevealSection>
            ))}
          </div>

          <div className="text-center pt-2 flex flex-wrap justify-center gap-3">
            <Link href="/services" className="btn-editorial-square">
              Explore All Services
            </Link>
            <Link href="/pricing" className="btn-cta">
              View Wedding Quotations (₹50k – ₹1.8L)
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Full-Bleed Feature Banner + Featured Galleries (matches reference sib-feature-image) */}
      <section className="bg-[var(--bg-alabaster)]">
        <div className="relative h-[380px] sm:h-[460px] w-full overflow-hidden bg-black flex items-center justify-center">
          <Image
            src="/images/gallery-portrait-3.webp"
            alt="Family and couple celebration photographed by Avis Studio Tiruppur"
            fill
            sizes="100vw"
            placeholder="blur"
            blurDataURL={blur}
            className="object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-black/30" aria-hidden="true" />
          <div className="relative z-10 text-center px-6 space-y-4">
            <p className="font-label text-[11px] uppercase tracking-[0.25em] text-white/85">
              Real Tiruppur &amp; Kongu Stories
            </p>
            <h2 className="font-display text-4xl sm:text-6xl italic font-normal text-white">
              view some galleries
            </h2>
            <div>
              <Link
                href="/portfolio"
                className="inline-block border border-white/80 px-7 py-3 font-label text-[11px] uppercase tracking-[0.2em] text-white hover:bg-white hover:text-black transition-colors no-underline"
              >
                Explore Full Portfolio
              </Link>
            </div>
          </div>
        </div>

        <div className="container-editorial py-12 sm:py-16 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {galleries.map((item, idx) => (
            <RevealSection key={item.slug} delayMs={idx * 70}>
              <Link
                href={`/portfolio/${item.slug}`}
                className="group block h-full bg-white border border-[var(--border-hairline)] overflow-hidden no-underline transition-shadow duration-300 hover:shadow-md"
              >
                <div className="relative aspect-[4/5] bg-[var(--bg-stone)] overflow-hidden">
                  <Image
                    src={item.coverImage}
                    alt={item.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    placeholder="blur"
                    blurDataURL={blur}
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <p className="font-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    {item.category} • {item.location}
                  </p>
                  <h3 className="font-display text-xl italic font-normal text-[var(--ink)] group-hover:text-[var(--accent-cta)] transition-colors">
                    {item.coupleNames}
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)]">{item.venue}</p>
                </div>
              </Link>
            </RevealSection>
          ))}
        </div>
      </section>

      {/* 6. Interactive Before & After Photo Editing Comparison */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-editorial space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="font-label text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
              In-House Digital Retouching Lab
            </p>
            <h2 className="font-display text-3xl sm:text-5xl italic font-normal text-[var(--ink)]">
              {studio.beforeAfter.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)]">
              {studio.beforeAfter.subtitle}
            </p>
          </div>

          <BeforeAfterSlider
            beforeImage={studio.beforeAfter.beforeImage}
            afterImage={studio.beforeAfter.afterImage}
            beforeLabel={studio.beforeAfter.beforeLabel}
            afterLabel={studio.beforeAfter.afterLabel}
          />

          <div className="text-center">
            <Link href="/services/photo-editing-restoration" className="btn-editorial-square">
              Explore Photo Editing &amp; Restoration
            </Link>
          </div>
        </div>
      </section>

      {/* 7. How It Works (3 Steps) + Credentials */}
      <section className="py-16 bg-[var(--bg-stone)]/45 border-y border-[var(--border-hairline)]">
        <div className="container-editorial space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="font-label text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
              Simple Booking Process
            </p>
            <h2 className="font-display text-3xl sm:text-4xl italic font-normal text-[var(--ink)]">
              From First Call to Heirloom Album in 3 Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {studio.howItWorks.map((item, idx) => (
              <RevealSection key={item.step} delayMs={idx * 90}>
                <div className="h-full border border-[var(--border-hairline)] bg-white p-7 space-y-3 transition-transform duration-300 hover:-translate-y-1">
                  <span className="font-display text-4xl italic text-[var(--accent-cta)]">
                    {item.step}
                  </span>
                  <h3 className="font-display text-2xl font-normal text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border border-[var(--border-hairline)] bg-white px-6 py-4">
            <div className="flex flex-wrap items-center gap-4">
              {studio.credentials.map((cred) => (
                <span key={cred} className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[var(--ink)]">
                  <ShieldCheck className="h-4 w-4 text-[var(--ink)]" aria-hidden="true" />
                  {cred}
                </span>
              ))}
            </div>
            <Link href="/pricing" className="font-label text-[11px] uppercase tracking-[0.16em] text-[var(--accent-cta)] hover:underline">
              View Investment &amp; Packages
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Client Testimonials ("Raves" matching reference sib-raves) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-editorial space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-label text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
                Client Raves
              </p>
              <h2 className="font-display text-3xl sm:text-5xl italic font-normal text-[var(--ink)]">
                Kind Words from Tiruppur &amp; Coimbatore Families
              </h2>
            </div>
            <Link href="/reviews" className="btn-editorial-square">
              Read All Reviews
            </Link>
          </div>

          <TestimonialSlider reviews={reviews} />

          <GoogleReviewsWidget
            rating={studio.brand.googleRating}
            reviewCount={studio.brand.googleReviewCount}
            reviewUrl={studio.brand.googleReviewUrl}
          />
        </div>
      </section>

      {/* 9. Service Areas (Local SEO Internal Links) */}
      <section className="py-14 border-t border-[var(--border-hairline)] bg-white">
        <div className="container-editorial space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-label text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
                Statewide Coverage
              </p>
              <h2 className="font-display text-3xl italic font-normal text-[var(--ink)]">
                Serving Tiruppur &amp; All Over Tamil Nadu
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
              Studio: {studio.brand.address.landmark}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {locations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/areas/${loc.slug}`}
                className="border border-[var(--border-hairline)] bg-[var(--bg-alabaster)]/60 p-5 hover:border-[var(--ink)] transition-colors no-underline space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl italic text-[var(--ink)]">
                    {loc.city}
                  </span>
                  <MapPin className="h-4 w-4 text-[var(--accent-cta)]" aria-hidden="true" />
                </div>
                <p className="font-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink)]">
                  {loc.regionLabel}
                </p>
                <p className="text-xs text-[var(--ink-muted)] line-clamp-2">{loc.intro}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Instagram Feed (@avisstudiotirupur — "be the first to see it") */}
      <InstagramFeed
        handle={studio.brand.instagramHandle}
        profileUrl={studio.brand.instagramUrl}
      />

      {/* 11. Local Planning Guides (Blog) */}
      <section className="py-16 bg-white">
        <div className="container-editorial space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-label text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
                Planning Journal
              </p>
              <h2 className="font-display text-3xl sm:text-4xl italic font-normal text-[var(--ink)]">
                Tiruppur Wedding &amp; Portrait Guides
              </h2>
            </div>
            <Link href="/blog" className="btn-editorial-square">
              Read the Journal
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* 12. Frequently Asked Questions */}
      <section className="py-16 bg-[var(--bg-alabaster)]">
        <div className="container-editorial max-w-4xl space-y-8">
          <div className="text-center space-y-2">
            <p className="font-label text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
              Common Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl italic font-normal text-[var(--ink)]">
              Everything to Know Before Booking
            </h2>
          </div>

          <FaqAccordion items={studio.homeFaqs} />
        </div>
      </section>

      {/* 13. Final High-Converting CTA Band */}
      <section className="py-16 bg-white">
        <div className="container-editorial">
          <div className="bg-[var(--bg-charcoal)] text-white p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <p className="inline-flex items-center gap-2 font-label text-[10px] uppercase tracking-[0.2em] text-amber-200">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {studio.brand.availabilityNotice}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl italic font-normal text-white">
                Planning a Wedding, Studio Portrait, or Commercial Shoot Across Tamil Nadu?
              </h2>
              <p className="text-white/80 text-sm sm:text-base max-w-2xl">
                Check your date in 60 seconds or visit us at {studio.brand.address.street}. {studio.brand.responsePromise}
              </p>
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
        </div>
      </section>
    </>
  );
}
