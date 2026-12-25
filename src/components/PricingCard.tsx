"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Clock, Crown, MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const packageButton =
  "inline-flex w-full min-h-11 items-center justify-center gap-1.5 rounded-full border px-2 py-2 text-center text-[13px] leading-5 font-bold tracking-normal no-underline transition-colors";

export interface PricingPackage {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  priceNote: string;
  hours: string;
  popular: boolean;
  deliverables: string[];
  ctaLabel: string;
}

export function PricingCard({
  pkg,
  whatsappNumber = "919597973182",
  className = "",
}: {
  pkg: PricingPackage;
  whatsappNumber?: string;
  className?: string;
}) {
  const isPopular = pkg.popular;
  const isSignature = pkg.id === "royal-180k";

  const whatsappMessage = `Hi AVIS STUDIO Tiruppur, I'm interested in the ${pkg.name} (${pkg.price}) wedding package. Date: ___ | City: ___`;
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const cardClasses = isPopular
    ? "bg-[var(--primary)] text-white border-[var(--primary)] shadow-md"
    : isSignature
      ? "bg-gradient-to-b from-[#fbf6ea] via-[#f6edd6] to-[#efe0bd] text-[#1a1816] border-[#c8963e] inset-ring inset-ring-[#c8963e] shadow-[0_14px_34px_rgba(180,130,50,0.16)]"
      : "bg-white text-[var(--ink)] border-[var(--border-hairline)]";

  return (
    <div
      className={`relative flex flex-col md:grid md:grid-cols-1 md:row-span-4 md:grid-rows-subgrid md:gap-y-0 rounded-2xl p-6 sm:p-7 border transition-colors ${cardClasses} ${className}`}
    >
      {isPopular && (
        <span className="absolute -top-3.5 left-6 rounded-full bg-[var(--accent-cta)] px-4 py-1 text-xs font-semibold text-white shadow-sm whitespace-nowrap">
          Most Popular in Tiruppur
        </span>
      )}

      {isSignature && (
        <span className="absolute -top-3.5 left-6 inline-flex items-center gap-1.5 rounded-full bg-[#1a1816] border border-[#c8963e] px-4 py-1 text-xs font-semibold text-[#f6c453] shadow-sm whitespace-nowrap">
          <Crown className="h-3.5 w-3.5 text-[#f6c453]" aria-hidden="true" />
          Flagship Luxury • All-Inclusive
        </span>
      )}

      <div className="space-y-4">
        <div>
          <h3
            className={`font-display text-2xl sm:text-3xl font-semibold ${
              isPopular ? "text-white" : "text-[var(--ink)]"
            }`}
          >
            <Link
              href={`/packages/${pkg.id}`}
              className="hover:underline underline-offset-4 text-inherit no-underline"
            >
              {pkg.name}
            </Link>
          </h3>
          <p
            className={`mt-1 text-sm ${
              isPopular
                ? "text-white/80"
                : isSignature
                  ? "text-[#4c3e26]"
                  : "text-[var(--ink-muted)]"
            }`}
          >
            {pkg.subtitle}
          </p>
        </div>

        <div
          className={`pt-2 border-t ${
            isSignature ? "border-[#c8963e]/35" : "border-current/15"
          }`}
        >
          <p className="font-display text-3xl sm:text-4xl font-semibold">
            {pkg.price}
          </p>
          <p
            className={`text-xs mt-1 ${
              isPopular
                ? "text-white/75"
                : isSignature
                  ? "text-[#6e5221] font-semibold"
                  : "text-[var(--ink-muted)]"
            }`}
          >
            {pkg.priceNote}
          </p>
          <p
            className={`inline-flex items-center gap-1.5 mt-2 text-xs font-medium ${
              isPopular
                ? "text-amber-200"
                : isSignature
                  ? "text-[#8a5d17]"
                  : "text-[var(--primary)]"
            }`}
          >
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {pkg.hours}
          </p>
        </div>

        <ul className="space-y-2 pt-2 text-sm">
          {pkg.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check
                className={`h-4 w-4 mt-1 shrink-0 ${
                  isPopular
                    ? "text-[#f6c453]"
                    : isSignature
                      ? "text-[#9c6b19]"
                      : "text-[var(--accent-cta)]"
                }`}
                aria-hidden="true"
              />
              <span
                className={
                  isPopular
                    ? "text-white/90"
                    : isSignature
                      ? "text-[#2c2519]"
                      : "text-[var(--ink-muted)]"
                }
              >
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Share the three action rows across adjacent cards, even when text wraps. */}
      <div className="contents">
        <div className="pt-5 pb-6">
          <Link
            href={`/packages/${pkg.id}`}
            aria-label={`See Photos, Reels & Details for ${pkg.name} (${pkg.price})`}
            onClick={() =>
              trackEvent("cta_click", {
                location: "pricing_card_details",
                package_name: pkg.name,
              })
            }
            className={`inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-4 ${
              isPopular
                ? "text-[#f6c453] hover:text-amber-200"
                : isSignature
                  ? "text-[#7a5010] hover:text-black"
                  : "text-[var(--accent-cta)] hover:text-[var(--ink)]"
            }`}
          >
            <span>See Photos, Reels &amp; Details</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("whatsapp_click", {
              location: "pricing_card",
              package_name: pkg.name,
            })
          }
          className={`${packageButton} ${
            isPopular
              ? "border-transparent bg-[#f6c453] text-[#161514] hover:bg-[#e5b340]"
              : isSignature
                ? "border-[#c8963e]/70 bg-[#1a1816] text-[#f6c453] hover:bg-black"
                : "border-transparent bg-[var(--ink)] text-white hover:bg-black"
          }`}
        >
          <MessageCircle
            className={`h-4 w-4 shrink-0 ${
              isPopular ? "text-[#161514]" : "text-[#f6c453]"
            }`}
            aria-hidden="true"
          />
          <span>WhatsApp {pkg.price} Quote</span>
        </a>

        <Link
          href={`/contact?package=${encodeURIComponent(pkg.name)}`}
          onClick={() =>
            trackEvent("quote_request", {
              package_name: pkg.name,
            })
          }
          className={`${packageButton} mt-2.5 ${
            isPopular
              ? "border-transparent bg-[var(--accent-cta)] text-white hover:bg-[var(--accent-cta-hover)]"
              : isSignature
                ? "border-[#8a5d17] bg-white/75 text-[#1a1816] hover:bg-[#8a5d17] hover:text-white"
                : "border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white"
          }`}
        >
          {pkg.ctaLabel}
        </Link>
      </div>
    </div>
  );
}
