import React, { Suspense } from "react";
import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import { Clock, Instagram, MapPin, Phone } from "lucide-react";
import { getBookedDates, getStudioConfig } from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";
import { buildBreadcrumbSchema, buildContactPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { BookingForm } from "@/components/BookingForm";
import { StudioMapCard } from "@/components/StudioMapCard";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact Avis Studio Tiruppur | Book a Shoot & Get Directions",
  description:
    "Call Avis Studio Tiruppur on +91 95979 73182 for bookings. Visit LG Shop, 60 Feet Road, near Bishop School, Kumar Nagar East, Tiruppur 641603.",
});

const STUDIO_THUMBS = [
  { src: "/images/service-wedding.webp", alt: "Traditional Tamil wedding coverage by AVIS STUDIO" },
  { src: "/images/service-portrait.webp", alt: "Studio lighting portrait session at 60 Feet Road" },
  { src: "/images/service-baby.webp", alt: "Kids and newborn studio session inside AVIS STUDIO" },
];

export default function ContactPage() {
  const studio = getStudioConfig();
  const bookedDates = getBookedDates();
  const blur = getBlurDataUrl();
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact & Booking", path: "/contact" },
  ]);

  return (
    <div className="pt-28 pb-16">
      <JsonLd data={breadcrumb} />
      <JsonLd data={buildContactPageSchema(studio)} />
      <div className="container-editorial space-y-12">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            Book Your Session
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            Contact Avis Studio Tiruppur
          </h1>
          <p className="text-base text-[var(--ink-muted)]">
            Call <a className="underline whitespace-nowrap" href={studio.brand.phoneHref}>{studio.brand.phoneDisplay}</a> to reach
            {" "}{studio.brand.owner} and the Kumar Nagar team. You can also send your shoot date and venue by WhatsApp or use the form below.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-8 h-[420px]" />
              }
            >
              <BookingForm
                bookedDates={bookedDates}
                phoneDisplay={studio.brand.phoneDisplay}
                phoneHref={studio.brand.phoneHref}
                responsePromise={studio.brand.responsePromise}
                whatsappNumber={studio.brand.whatsappNumber}
                web3formsKey={
                  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
                  process.env.WEB3FORMS_ACCESS_KEY ||
                  ""
                }
              />
            </Suspense>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-6 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
                Studio Details &amp; Direct Call
              </h2>

              <div className="grid grid-cols-3 gap-2">
                {STUDIO_THUMBS.map((thumb) => (
                  <div
                    key={thumb.src}
                    className="relative aspect-[4/5] rounded-lg overflow-hidden bg-[var(--bg-sand)]"
                  >
                    <Image
                      src={thumb.src}
                      alt={thumb.alt}
                      fill
                      sizes="110px"
                      placeholder="blur"
                      blurDataURL={blur}
                      className="object-cover object-[center_14%]"
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm text-[var(--ink-muted)]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 mt-1 shrink-0 text-[var(--accent-cta)]" aria-hidden="true" />
                  <span>
                    <strong className="text-[var(--ink)]">Avis Studio</strong>
                    <br />
                    {studio.brand.address.street}, {studio.brand.address.city},{" "}
                    {studio.brand.address.state} {studio.brand.address.postalCode}
                  </span>
                </p>

                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--accent-cta)]" aria-hidden="true" />
                  <a
                    href={studio.brand.phoneHref}
                    className="font-semibold text-[var(--primary)] hover:underline"
                  >
                    {studio.brand.phoneDisplay}
                  </a>
                </p>

                <p className="flex items-center gap-2.5">
                  <Instagram className="h-4 w-4 shrink-0 text-[var(--accent-cta)]" aria-hidden="true" />
                  <a
                    href={studio.brand.instagramUrl}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="text-[var(--primary)] hover:underline"
                  >
                    {studio.brand.instagramHandle}
                  </a>
                </p>

                <div className="flex items-start gap-2.5 pt-1">
                  <Clock className="h-4 w-4 mt-1 shrink-0 text-[var(--accent-cta)]" aria-hidden="true" />
                  <div className="text-xs space-y-1">
                    {studio.brand.hours.map((h) => (
                      <p key={h}>{h}</p>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href={studio.brand.address.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full text-center text-xs py-2.5 px-4"
              >
                Open in Google Maps
              </a>
            </div>

            <StudioMapCard
              directionsUrl={studio.brand.address.directionsUrl}
              street={studio.brand.address.street}
              landmark={studio.brand.address.landmark}
              cityLine={`${studio.brand.address.city} ${studio.brand.address.postalCode}`}
            />
          </aside>
        </div>
      </div>
    </div>
  );
}
