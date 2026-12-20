import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, Instagram, MapPin, Phone } from "lucide-react";
import { getBookedDates, getStudioConfig } from "@/lib/cms";
import { BookingForm } from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Contact & Check Availability | Avis Studio Tiruppur",
  description:
    "Check wedding and portrait availability across Tamil Nadu, request a custom photography quote, or visit AVIS STUDIO at 60 Feet Road, Kumar Nagar East, Tiruppur 641602. Open all 7 days.",
};

export default function ContactPage() {
  const studio = getStudioConfig();
  const bookedDates = getBookedDates();

  return (
    <div className="pt-28 pb-16">
      <div className="container-editorial space-y-12">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            Book Your Session
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            Check Availability &amp; Visit Our Tiruppur Studio
          </h1>
          <p className="text-base text-[var(--ink-muted)]">
            Fill out the 4-step inquiry below or call us directly. {studio.brand.responsePromise}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-8 h-[480px]" />
              }
            >
              <BookingForm
                bookedDates={bookedDates}
                phoneDisplay={studio.brand.phoneDisplay}
                phoneHref={studio.brand.phoneHref}
                responsePromise={studio.brand.responsePromise}
              />
            </Suspense>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-6 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
                Studio Details &amp; Direct Call
              </h2>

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
                    rel="noopener noreferrer"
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
                className="btn-outline w-full text-center text-xs py-2.5"
              >
                Open Directions in Google Maps
              </a>
            </div>

            <div className="rounded-2xl border border-[var(--border-hairline)] bg-white overflow-hidden">
              <iframe
                title="Avis Studio Location on 60 Feet Road, Kumar Nagar, Tiruppur"
                src={`https://maps.google.com/maps?q=${studio.brand.address.mapEmbedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                className="w-full h-64 border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
