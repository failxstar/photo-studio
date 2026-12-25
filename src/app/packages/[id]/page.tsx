import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Crown,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { getPricing, getStudioConfig } from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";
import { buildBreadcrumbSchema, buildPackageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import {
  PackagePointMedia,
  type PackagePointItem,
} from "@/components/PackagePointMedia";

const PACKAGE_POINTS_BY_ID: Record<string, PackagePointItem[]> = {
  "classic-50k": [
    {
      point: "1 Traditional Photographer",
      heading: "Complete Muhurtham & Family Ceremony Photos",
      description:
        "Covers every ritual from vratham, kashi yatra, oonjal, and muhurtham to family group portraits in true, bright silk colors.",
      photoSrc: "/images/ig-col-36.webp",
      photoAlt: "Tamil temple pillar newlywed couple in silk garlands — AVIS STUDIO",
      videoSrc: "/videos/reel-stage-wedding.mp4",
      posterSrc: "/images/reel-stage-wedding-poster.webp",
      audioSrc: "/videos/reel-stage-wedding-audio.mp4",
      crop16x9: true,
      startOffset: 12,
      videoDuration: "1:07",
      videoLabel: "Grand Muhurtham Stage Film",
      instagramUrl:
        "https://www.instagram.com/avisstudiotirupur/reel/Coq7lJON8m0/?hl=en",
    },
    {
      point: "1 Traditional Videographer",
      heading: "Full-Ceremony Motion Coverage With Crisp Audio",
      description:
        "Captures every stage blessing, mangalsutra tying, and speech smoothly using latest camera stabilization and clean framing.",
      photoSrc: "/images/ig-col-41.webp",
      photoAlt: "South Indian wedding couple seated in silk mundu & kasavu saree — AVIS STUDIO",
      videoSrc: "/videos/reel-wed-full-film.mp4",
      posterSrc: "/images/reel-wed-full-film-poster.webp",
      rotateVideo: -90,
      startOffset: 38,
      videoDuration: "3:04",
      videoLabel: "Full Wedding Story Film",
      instagramUrl:
        "https://www.instagram.com/avisstudiotirupur/reel/DcT8qWbTgrW/?hl=en",
    },
    {
      point: "Highlight Video (3–5 Min)",
      heading: "Musical Wedding Highlight Film Ready to Share",
      description:
        "Emotional 3–5 minute highlight song edit paced around muhurtham smiles, blessings, and couple moments for family TV & WhatsApp.",
      photoSrc: "/images/ig-col-43.webp",
      photoAlt: "Muhurtham sacred hand-holding ritual closeup — AVIS STUDIO",
      videoSrc: "/videos/reel-wed-ceremony-highlights.mp4",
      posterSrc: "/images/reel-wed-ceremony-highlights-poster.webp",
      rotateVideo: -90,
      startOffset: 28,
      videoDuration: "2:56",
      videoLabel: "Traditional Ceremony Highlights",
      instagramUrl:
        "https://www.instagram.com/avisstudiotirupur/reel/DcNcGGNPmbi/?hl=en",
    },
    {
      point: "1 Premium HD Album (50 Sheets)",
      heading: "Non-Tearable Waterproof HD Wedding Album",
      description:
        "50 custom-designed layflat sheets printed and color-checked in-house with rich skin tones and lasting finish.",
      photoSrc: "/images/ig-col-93.webp",
      photoAlt: "Custom multi-portrait wedding HD album spread design — AVIS STUDIO",
      videoSrc: "/videos/reel-user-C1LpvbwPvqv.mp4",
      posterSrc: "/images/reel-user-C1LpvbwPvqv-poster.webp",
      isLandscape: true,
      startOffset: 142,
      videoDuration: "5:15",
      videoLabel: "Family Stage Portraits & Ceremony Story",
      instagramUrl: "https://www.instagram.com/reel/C1LpvbwPvqv/?hl=en",
    },
  ],
  "wedding-80k": [
    {
      point: "1 Dedicated Candid Photographer",
      heading: "Natural Smiles, Emotions & Editorial Portraits",
      description:
        "Moves freely around the couple and crowd to capture unscripted laughter, joyful tears, and creative bridal & groom close-ups.",
      photoSrc: "/images/ig-col-55.webp",
      photoAlt: "Couple exchanging rings beneath strings of lights",
      videoSrc: "/videos/reel-wed-candid-moments.mp4",
      posterSrc: "/images/reel-wed-candid-moments-poster.webp",
      videoDuration: "0:27",
      videoLabel: "Candid Gimbal Wedding Storytelling",
      instagramUrl:
        "https://www.instagram.com/avisstudiotirupur/reel/Dcvm42Gz5Uv/?hl=en",
    },
    {
      point: "1 Traditional Photo + 1 Traditional Video",
      heading: "Uninterrupted Ritual & Stage Documentation",
      description:
        "Dedicated traditional photography and video ensure every family elder, guest greeting, and sacred wedding ritual is recorded clearly.",
      photoSrc: "/images/ig-col-50.webp",
      photoAlt: "South Indian bride in lotus & pink silk saree outdoor portrait — AVIS STUDIO",
      videoSrc: "/videos/reel-user-DLh6_IHvvY_.mp4",
      posterSrc: "/images/reel-user-DLh6_IHvvY_-poster.webp",
      rotateVideo: -90,
      startOffset: 5,
      videoDuration: "0:51",
      videoLabel: "Sacred Muhurtham Ritual & Temple Couple Film",
      instagramUrl:
        "https://www.instagram.com/reel/DLh6_IHvvY_/?hl=en",
    },
    {
      point: "Post-Wedding Couple Photo Shoot",
      heading: "Relaxed Portrait Session Without Venue Rush",
      description:
        "Dedicated golden-hour or garden location session where the couple poses comfortably for magazine-style frames.",
      photoSrc: "/images/ig-col-49.webp",
      photoAlt: "Temple corridor outdoor couple shoot in traditional attire — AVIS STUDIO",
      photoPos: "object-[center_18%]",
      videoSrc: "/videos/reel-wed-golden-hour.mp4",
      posterSrc: "/images/reel-wed-golden-hour-poster.webp",
      rotateVideo: -90,
      videoDuration: "0:53",
      videoLabel: "Golden Hour Post-Wedding Couple Film",
      instagramUrl:
        "https://www.instagram.com/avisstudiotirupur/reel/DLsOKYivbq2/?hl=en",
    },
    {
      point: "2 HD Albums (60 Sheets) + 2 Frames + 2 Calendars",
      heading: "Double Album Collection & Framed Wall Keepsakes",
      description:
        "Two separate HD non-tearable albums totaling 60 sheets (one for bride's family, one for groom's/couple), plus 2 frames & 2 custom calendars.",
      photoSrc: "/images/ig-col-80.webp",
      photoAlt: "Engagement ring & mehndi couple closeup for HD album spread — AVIS STUDIO",
      videoSrc: "/videos/reel-wed-new-chapter.mp4",
      posterSrc: "/images/reel-wed-new-chapter-poster.webp",
      rotateVideo: -90,
      videoDuration: "0:13",
      videoLabel: "Forever Begins Ring Promise Film",
      instagramUrl:
        "https://www.instagram.com/avisstudiotirupur/reel/Dd3lc_mvgsz/?hl=en",
    },
  ],
  "premium-120k": [
    {
      point: "Candid Photo + Candid Video Duo",
      heading: "Full 4-Member Traditional + Candid Cinema Team",
      description:
        "Pairs traditional coverage with a dedicated Candid Photographer and Candid Videographer so every angle is cinematic and complete.",
      photoSrc: "/images/ig-extra-rec-couple.webp",
      photoAlt: "Reception couple in a cream jacket and blue gown",
      photoPos: "object-[center_20%]",
      videoSrc: "/videos/reel-couple-moment.mp4",
      posterSrc: "/images/reel-couple-moment-poster.webp",
      audioSrc: "/videos/reel-couple-moment-audio.mp4",
      videoDuration: "0:31",
      videoLabel: "Candid Reception Couple Story Reel",
      instagramUrl:
        "https://www.instagram.com/avisstudiotirupur/reel/DaOPBU6zJUo/?hl=en",
    },
    {
      point: "Teaser (30s) + Highlight Song + Full Video",
      heading: "Instagram-Ready Teaser Reel, Song Edit & Archival Film",
      description:
        "Fast-cut 30s social teaser reel, an emotional 3–5 minute candid highlight song, and the complete ceremony film.",
      photoSrc: "/images/ig-col-61.webp",
      photoAlt: "Warm sunlit reception gown bridal portrait — AVIS STUDIO",
      videoSrc: "/videos/reel-white-gown.mp4",
      posterSrc: "/images/reel-white-gown-poster.webp",
      audioSrc: "/videos/reel-white-gown-audio.mp4",
      videoDuration: "0:19",
      videoLabel: "Reception Gown Bridal Teaser Reel",
      instagramUrl:
        "https://www.instagram.com/avisstudiotirupur/reel/Dd4tYBWzTMC/?hl=en",
    },
    {
      point: "Post-Wedding Photo & Video Cinema",
      heading: "Complete Post-Wedding Cinema Film & Editorial Portraits",
      description:
        "Includes full post-wedding cinematography alongside styled editorial portraits for romantic storytelling beyond the mandapam.",
      photoSrc: "/images/ig-col-42.webp",
      photoAlt: "Warm heritage window portrait of newlywed couple — AVIS STUDIO",
      videoSrc: "/videos/reel-user-Cls-defvUEd.mp4",
      posterSrc: "/images/reel-user-Cls-defvUEd-poster.webp",
      isLandscape: true,
      cropCinema: true,
      startOffset: 10,
      videoDuration: "0:39",
      videoLabel: "Outdoor Couple Story & Mehndi Cinema",
      instagramUrl:
        "https://www.instagram.com/reel/Cls-defvUEd/?hl=en",
    },
    {
      point: "2 HD Albums (80 Sheets) + Unlimited Photos + Keepsakes",
      heading: "80-Sheet Flagship Double Albums & All Edited Images",
      description:
        "All high-resolution photos delivered without photo-count limits, 80 total sheets across 2 HD albums, 2 wall frames & 2 custom calendars.",
      photoSrc: "/images/ig-col-58.webp",
      photoAlt: "Dark teal studio couple portrait for luxury HD album spread — AVIS STUDIO",
      videoSrc: "/videos/reel-user-DMLJZyZvOaz.mp4",
      posterSrc: "/images/reel-user-DMLJZyZvOaz-poster.webp",
      rotateVideo: -90,
      startOffset: 4,
      videoDuration: "0:28",
      videoLabel: "Grand Reception Lights & Editorial Couple Film",
      instagramUrl:
        "https://www.instagram.com/reel/DMLJZyZvOaz/?hl=en",
    },
  ],
  "royal-180k": [
    {
      point: "2 Traditional Photo + 2 Traditional Video Crew",
      heading: "Dual Crew Coverage for Grand Multi-Stage Weddings",
      description:
        "Simultaneously covers bride prep, groom procession, VIP stage greetings, and bustling dining hall moments with zero missed events.",
      photoSrc: "/images/ig-col-37.webp",
      photoAlt: "Bridal portrait paired with close-ups of jewellery in a dark album layout",
      videoSrc: "/videos/reel-user-DJ9LYUxvOLP.mp4",
      posterSrc: "/images/reel-user-DJ9LYUxvOLP-poster.webp",
      isLandscape: true,
      cropCinema: true,
      startOffset: 6,
      videoDuration: "0:41",
      videoLabel: "Engagement Ceremony & Silk Bridal Cinema",
      instagramUrl:
        "https://www.instagram.com/reel/DJ9LYUxvOLP/?hl=en",
    },
    {
      point: "1 Candid Photo + 1 Candid Video Storytelling",
      heading: "Signature Cinema Framing & Groom/Bridal Getting-Ready",
      description:
        "Dedicated candid storytellers capture glowing bridal & groom getting-ready moments, family hugs, and grand reception entrances.",
      photoSrc: "/images/ig-col-44.webp",
      photoAlt: "Groom portrait beneath warm fairy lights — AVIS STUDIO Tiruppur",
      videoSrc: "/videos/reel-wed-groom-moment.mp4",
      posterSrc: "/images/reel-wed-groom-moment-poster.webp",
      startOffset: 8,
      videoDuration: "0:22",
      videoLabel: "The Groom's Signature Getting-Ready Film",
      instagramUrl:
        "https://www.instagram.com/avisstudiotirupur/reel/Dd4mS6IT7xK/?hl=en",
    },
    {
      point: "Pre-Wedding & Post-Wedding Cinema",
      heading: "Both Pre-Wedding & Post-Wedding Photo + Video Shoots",
      description:
        "Tell your full love story before and after the ceremony across outdoor waterfalls, hilltops, and heritage venues across Tamil Nadu.",
      photoSrc: "/images/ig-col-60.webp",
      photoAlt: "Timeless studio blue window couple portrait — AVIS STUDIO",
      videoSrc: "/videos/reel-wed-save-date.mp4",
      posterSrc: "/images/reel-wed-save-date-poster.webp",
      rotateVideo: -90,
      videoDuration: "0:26",
      videoLabel: "Save the Date & Outdoor Pre-Wedding Film",
      instagramUrl:
        "https://www.instagram.com/avisstudiotirupur/reel/DcMPV6XPk4u/?hl=en",
    },
    {
      point: "3 HD Albums (120 Sheets) + Complete 4-Film Suite",
      heading: "Heirloom 3-Album Box Set, All 4 Films, Frames & Calendars",
      description:
        "3 non-tearable HD albums totaling 120 sheets plus Full Video, Highlight Song, Candid Film, 30s Teaser, 2 wall frames & 2 custom calendars.",
      photoSrc: "/images/ig-col-39.webp",
      photoAlt: "Bridal glow silk portrait for heirloom 3-album set — AVIS STUDIO",
      videoSrc: "/videos/reel-user-Co9sgU2rz1z.mp4",
      posterSrc: "/images/reel-user-Co9sgU2rz1z-poster.webp",
      videoDuration: "0:19",
      videoLabel: "Signature Bridal Silk & Portrait Cinema",
      instagramUrl:
        "https://www.instagram.com/reel/Co9sgU2rz1z/?hl=en",
    },
  ],
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getPricing().packages.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const pkg = getPricing().packages.find((p) => p.id === id);
  if (!pkg) return {};
  const sample = PACKAGE_POINTS_BY_ID[pkg.id]?.[0];
  return pageMetadata({
    path: `/packages/${pkg.id}`,
    title: `${pkg.price} ${pkg.name} Package | Avis Studio Tiruppur`,
    description: `${pkg.subtitle}. Explore sample photos, films and the full list of inclusions for this ${pkg.price} wedding package in Tiruppur.`,
    image: sample?.photoSrc,
    imageAlt: sample?.photoAlt,
  });
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pricing = getPricing();
  const studio = getStudioConfig();
  const blur = getBlurDataUrl();

  const pkgIndex = pricing.packages.findIndex((p) => p.id === id);
  if (pkgIndex === -1) notFound();

  const pkg = pricing.packages[pkgIndex];
  const points = PACKAGE_POINTS_BY_ID[pkg.id] ?? [];
  const nextPkg = pricing.packages[(pkgIndex + 1) % pricing.packages.length];
  const isSignature = pkg.id === "royal-180k";

  const sample = PACKAGE_POINTS_BY_ID[pkg.id]?.[0];
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Packages", path: "/pricing" },
    { name: `${pkg.name} (${pkg.price})`, path: `/packages/${pkg.id}` },
  ]);

  const whatsappHref = `https://wa.me/${studio.brand.whatsappNumber}?text=${encodeURIComponent(
    `Hi AVIS STUDIO Tiruppur, I reviewed the ${pkg.name} (${pkg.price}) breakdown page and want to book or check dates. Date: ___ | City: ___`
  )}`;

  const customWhatsappHref = `https://wa.me/${studio.brand.whatsappNumber}?text=${encodeURIComponent(
    `Hi AVIS STUDIO Tiruppur, I'm looking at ${pkg.name} (${pkg.price}) and want to customise it (extra crew / LED wall / custom events).`
  )}`;

  return (
    <div className="pt-28 pb-16 space-y-14">
      <JsonLd data={breadcrumb} />
      <JsonLd data={buildPackageSchema(pkg, pricing.currency, sample?.photoSrc)} />

      {/* Package Hero Header */}
      <section className="container-editorial space-y-6">
        <Link
          href="/pricing"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--primary)] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to All 4 Wedding Packages
        </Link>

        <div
          className={`rounded-3xl p-7 sm:p-10 border ${
            pkg.popular
              ? "bg-[var(--primary)] text-white border-[var(--primary)]"
              : isSignature
                ? "bg-gradient-to-br from-[#fbf6ea] via-[#f6edd6] to-[#efe0bd] text-[#1a1816] border-2 border-[#c8963e]"
                : "bg-[var(--bg-alabaster)] text-[var(--ink)] border-[var(--border-hairline)]"
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                {pkg.popular && (
                  <span className="rounded-full bg-[var(--accent-cta)] px-3.5 py-1 text-xs font-semibold text-white">
                    Most Popular in Tiruppur
                  </span>
                )}
                {isSignature && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1a1816] border border-[#c8963e] px-3.5 py-1 text-xs font-semibold text-[#f6c453]">
                    <Crown className="h-3.5 w-3.5 text-[#f6c453]" aria-hidden="true" />
                    Flagship Luxury • All-Inclusive
                  </span>
                )}
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                    pkg.popular ? "text-amber-200" : "text-[var(--ink-muted)]"
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {pkg.hours}
                </span>
              </div>

              <h1
                className={`font-display text-4xl sm:text-5xl font-semibold ${
                  pkg.popular ? "text-white" : "text-[var(--ink)]"
                }`}
              >
                {pkg.name} — {pkg.price}
              </h1>

              <p
                className={`text-base leading-relaxed max-w-2xl ${
                  pkg.popular ? "text-white/85" : "text-[var(--ink-muted)]"
                }`}
              >
                {pkg.subtitle}. Below is the visual breakdown of every photo, video, reel, and album deliverable included in this package.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold transition-colors no-underline ${
                    pkg.popular
                      ? "bg-[#f6c453] text-[#161514] hover:bg-[#e5b340]"
                      : "bg-[#1a1816] text-[#f6c453] border border-[#c8963e]/70 hover:bg-black"
                  }`}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp {pkg.price} Quote
                </a>
                <Link
                  href={`/contact?package=${encodeURIComponent(pkg.name)}`}
                  className="btn-cta py-3 px-6 text-xs sm:text-sm no-underline"
                >
                  {pkg.ctaLabel}
                </Link>
              </div>
            </div>

            <div
              className={`lg:col-span-5 rounded-2xl p-5 sm:p-6 space-y-2.5 text-sm ${
                pkg.popular
                  ? "bg-black/25 border border-white/15"
                  : "bg-white border border-[var(--border-hairline)]"
              }`}
            >
              <p
                className={`text-xs font-semibold uppercase tracking-wider ${
                  pkg.popular ? "text-[#f6c453]" : "text-[var(--accent-cta)]"
                }`}
              >
                Checklist Summary
              </p>
              <ul className="space-y-2">
                {pkg.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <CheckCircle2
                      className={`h-4 w-4 mt-0.5 shrink-0 ${
                        pkg.popular ? "text-[#f6c453]" : "text-[var(--accent-cta)]"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Point-by-Point Visual & Video Breakdown */}
      <section className="container-editorial space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            What You Actually Get
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
            Visual Breakdown of {pkg.name} ({pkg.price})
          </h2>
          <p className="text-sm text-[var(--ink-muted)]">
            Every photo and playable video reel below shows the real look delivered by AVIS STUDIO from our Instagram work.
          </p>
        </div>

        <div className="space-y-8">
          {points.map((item, idx) => (
            <article
              key={item.point}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center rounded-2xl border border-[var(--border-hairline)] bg-white p-5 sm:p-8 transition-all duration-500 hover:shadow-md"
            >
              <div
                className={`lg:col-span-6 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <PackagePointMedia item={item} blurDataUrl={blur} />
              </div>

              <div
                className={`lg:col-span-6 space-y-4 ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <span className="inline-block rounded-full bg-[var(--bg-sand)] px-3.5 py-1 text-xs font-semibold text-[var(--primary)]">
                  0{idx + 1} • {item.point}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
                  {item.heading}
                </h3>
                <p className="text-base text-[var(--ink-muted)] leading-relaxed">
                  {item.description}
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href={`/contact?package=${encodeURIComponent(pkg.name)}`}
                    className="btn-outline py-2 px-4 text-xs no-underline"
                  >
                    Book With {pkg.price} Plan
                  </Link>
                  <a
                    href={item.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-cta)] hover:underline"
                  >
                    View on @avisstudiotirupur
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Customise Package + Compare Other Tiers */}
      <section className="container-editorial space-y-6">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-sand)] p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-cta)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Need Custom Add-Ons?
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
              Want to Customise {pkg.name} (LED Wall, Extra Crew, or Multi-Day)?
            </h2>
            <p className="text-sm text-[var(--ink-muted)]">
              Call or WhatsApp Dhanapal (Siva) directly to mix and match any cameras, albums, or reception days to fit your ceremony schedule.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0 w-full lg:w-auto">
            <a
              href={customWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-xs font-semibold text-white hover:bg-black no-underline"
            >
              <MessageCircle className="h-4 w-4 text-[#f6c453]" aria-hidden="true" />
              WhatsApp to Customise
            </a>
            <a href={studio.brand.phoneHref} className="btn-cta py-3 px-5 text-xs no-underline">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Call {studio.brand.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Quick Compare Switcher */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6">
          <div className="flex flex-wrap gap-2">
            {pricing.packages.map((other) => (
              <Link
                key={other.id}
                href={`/packages/${other.id}`}
                className={`rounded-full px-4 py-2 text-xs font-semibold no-underline transition-colors ${
                  other.id === pkg.id
                    ? "bg-[var(--ink)] text-white"
                    : "border border-[var(--border-hairline)] bg-white text-[var(--ink)] hover:border-[var(--ink)]"
                }`}
              >
                {other.name} ({other.price})
              </Link>
            ))}
          </div>
          <Link
            href={`/packages/${nextPkg.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline"
          >
            Compare Next: {nextPkg.name} ({nextPkg.price})
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
