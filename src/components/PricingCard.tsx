"use client";

import React from "react";
import Link from "next/link";
import { Check, Clock } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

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

export function PricingCard({ pkg }: { pkg: PricingPackage }) {
  return (
    <div
      className={`relative flex flex-col justify-between rounded-2xl p-7 border transition-colors ${
        pkg.popular
          ? "bg-[var(--primary)] text-white border-[var(--primary)]"
          : "bg-white text-[var(--ink)] border-[var(--border-hairline)]"
      }`}
    >
      {pkg.popular && (
        <span className="absolute -top-3.5 left-7 rounded-full bg-[var(--accent-cta)] px-4 py-1 text-xs font-semibold text-white">
          Most Popular in Tiruppur
        </span>
      )}

      <div className="space-y-4">
        <div>
          <h3
            className={`font-display text-3xl font-semibold ${
              pkg.popular ? "text-white" : "text-[var(--ink)]"
            }`}
          >
            {pkg.name}
          </h3>
          <p
            className={`mt-1 text-sm ${
              pkg.popular ? "text-white/80" : "text-[var(--ink-muted)]"
            }`}
          >
            {pkg.subtitle}
          </p>
        </div>

        <div className="pt-2 border-t border-current/15">
          <p className="font-display text-4xl font-semibold">{pkg.price}</p>
          <p
            className={`text-xs mt-1 ${
              pkg.popular ? "text-white/75" : "text-[var(--ink-muted)]"
            }`}
          >
            {pkg.priceNote}
          </p>
          <p
            className={`inline-flex items-center gap-1.5 mt-2 text-xs font-medium ${
              pkg.popular ? "text-amber-200" : "text-[var(--primary)]"
            }`}
          >
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {pkg.hours}
          </p>
        </div>

        <ul className="space-y-2.5 pt-2 text-sm">
          {pkg.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check
                className={`h-4 w-4 mt-1 shrink-0 ${
                  pkg.popular ? "text-amber-300" : "text-[var(--primary)]"
                }`}
                aria-hidden="true"
              />
              <span className={pkg.popular ? "text-white/90" : "text-[var(--ink-muted)]"}>
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-7">
        <Link
          href={`/contact?package=${encodeURIComponent(pkg.name)}`}
          onClick={() =>
            trackEvent("quote_request", {
              package_name: pkg.name,
            })
          }
          className={`w-full text-center no-underline ${
            pkg.popular
              ? "btn-cta"
              : "btn-outline"
          }`}
        >
          {pkg.ctaLabel}
        </Link>
      </div>
    </div>
  );
}
