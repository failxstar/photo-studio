"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Instagram, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import type { StudioConfig } from "@/lib/cms";
import { trackEvent } from "@/lib/analytics";

export function Footer({ studio }: { studio: StudioConfig }) {
  const whatsappUrl = `https://wa.me/${studio.brand.whatsappNumber}?text=${encodeURIComponent(
    "Hi AVIS STUDIO Tiruppur, I would like to check date availability and wedding packages."
  )}`;

  return (
    <footer className="bg-black text-[var(--bg-alabaster)] font-sans">
      {/* 3-Column Footer with unified typography (1 display serif for headings + 1 clean body font) */}
      <div className="container-editorial py-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 items-start">
        {/* Column 1: Brand & NAP */}
        <div className="md:pr-8 space-y-3 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="h-10 w-10 rounded-full overflow-hidden border border-[#f6c453]/40 bg-[#121213] shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/avis-logo.webp"
                alt="AVIS Studio Logo"
                width={40}
                height={40}
                className="h-full w-full object-cover"
              />
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-normal text-white">
              {studio.brand.tagline}
            </h2>
          </div>
          <p className="text-xs text-white/75">
            {studio.brand.legalName} • {studio.brand.yearsInBusiness} Years • {studio.brand.clientsServed} Weddings Across Tamil Nadu
          </p>
          {studio.brand.owner && (
            <p className="text-xs text-white/85">
              Proprietor: {studio.brand.owner} • <Link href="/" className="underline">Avis Studio Tiruppur</Link>
            </p>
          )}
          <div className="flex items-center justify-center md:justify-start gap-2 text-xs text-amber-300 pt-1">
            <Star className="h-3.5 w-3.5 fill-amber-300" aria-hidden="true" />
            <span>
              {studio.brand.googleRating} / 5 on Google Maps
            </span>
          </div>
          <p className="text-xs text-white/75 flex items-start justify-center md:justify-start gap-2 pt-1">
            <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-white/60" aria-hidden="true" />
            <span>
              {studio.brand.address.street}, {studio.brand.address.city} {studio.brand.address.postalCode}
            </span>
          </p>
          <p className="text-xs text-white/80">
            Open All 7 Days (9:30 AM – 8:30 PM) • Call to confirm
          </p>
          <p className="text-xs text-white/90 flex items-center justify-center md:justify-start gap-2">
            <Phone className="h-3.5 w-3.5 shrink-0 text-white/60" aria-hidden="true" />
            <a
              href={studio.brand.phoneHref}
              onClick={() => trackEvent("click_to_call", { location: "footer" })}
              className="underline decoration-white/35 hover:decoration-white text-white"
            >
              {studio.brand.phoneDisplay}
            </a>
          </p>
        </div>

        {/* Column 2: Connect + Newsletter */}
        <div className="md:px-8 md:border-x md:border-white/20 space-y-4 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-white">Connect</h2>
          <div className="flex flex-wrap justify-center gap-x-4 text-xs text-white/80 [&>a]:inline-flex [&>a]:min-h-11 [&>a]:min-w-11 [&>a]:items-center [&>a]:justify-center">
            <Link href="/contact" className="hover:text-white">Book / Call</Link>
            <Link href="/films" className="hover:text-white">Films</Link>
            <Link href="/areas/tiruppur" className="hover:text-white">Tiruppur</Link>
            <Link href="/areas/coimbatore" className="hover:text-white">Coimbatore</Link>
            <Link href="/areas/erode" className="hover:text-white">Erode</Link>
            <Link href="/areas/pollachi-avinashi" className="hover:text-white">Pollachi &amp; Avinashi</Link>
          </div>

          <div className="space-y-2.5 max-w-xs mx-auto pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "footer" })}
              className="w-full border border-[#f6c453]/60 bg-[#1e1e1d] py-2.5 px-4 text-xs font-medium text-[#f6c453] hover:bg-[#2a2a28] transition-colors inline-flex items-center justify-center gap-2 no-underline"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp for Date &amp; Quote
            </a>
            <a
              href={studio.brand.phoneHref}
              onClick={() => trackEvent("click_to_call", { location: "footer_cta" })}
              className="w-full border border-white/60 py-2.5 px-4 text-xs font-medium text-white hover:bg-white hover:text-black transition-colors inline-flex items-center justify-center gap-2 no-underline"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Call {studio.brand.phoneDisplay} to Confirm
            </a>
          </div>
        </div>

        {/* Column 3: Journal & Quick Links */}
        <div className="md:pl-8 space-y-3 text-center md:text-right">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-white">
            <Link href="/blog" className="hover:underline text-white no-underline">
              Journal &amp; Links
            </Link>
          </h2>
          <ul className="space-y-2 text-xs text-white/80">
            <li><Link href="/about" className="hover:text-white">About Avis Studio</Link></li>
            <li><Link href="/services" className="hover:text-white">Weddings, Studio &amp; Commercial</Link></li>
            <li><Link href="/pricing" className="hover:text-white">Wedding Quotations (₹50k–₹1.8L)</Link></li>
            <li><Link href="/portfolio" className="hover:text-white">Portfolio Galleries</Link></li>
            <li><Link href="/reviews" className="hover:text-white">4.9★ Google Reviews</Link></li>
            <li><Link href="/contact" className="hover:text-white">Check Availability</Link></li>
            <li>
              <a
                href={studio.brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                {studio.brand.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar (consistent clean sans font + extra bottom clearance above floating mobile dock & desktop WhatsApp button) */}
      <div className="border-t border-white/15 pt-6 pb-28 md:pb-16">
        <div className="container-editorial flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/75">
          <p>
            © {new Date().getFullYear()} {studio.brand.name} • Tiruppur &amp; All Over Tamil Nadu
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-white/90 hover:text-white cursor-pointer"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-4">
            <a
              href={studio.brand.address.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Directions
            </a>
            <a
              href={studio.brand.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Google Reviews
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
