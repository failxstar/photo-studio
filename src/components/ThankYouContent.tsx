"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Phone } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function ThankYouContent({
  phoneHref,
  phoneDisplay,
  responsePromise,
}: {
  phoneHref: string;
  phoneDisplay: string;
  responsePromise: string;
}) {
  const params = useSearchParams();
  const name = params.get("name") || "";
  const service = params.get("service") || "inquiry";

  useEffect(() => {
    trackEvent("quote_request", {
      status: "completed",
      service,
    });
  }, [service]);

  return (
    <div className="rounded-3xl border border-[var(--border-hairline)] bg-white p-8 sm:p-12 space-y-6 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
      </div>

      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
        Thank You{name ? `, ${name}` : ""}!
      </h1>

      <p className="text-base text-[var(--ink-muted)] leading-relaxed">
        Your inquiry{service !== "inquiry" ? ` for ${service}` : ""} has been sent to our Kumar Nagar studio desk, and an instant confirmation email is on its way to you.
      </p>

      <div className="rounded-2xl bg-[var(--bg-sand)] p-5 text-left space-y-2 text-sm text-[var(--ink)]">
        <p className="font-semibold">What happens next:</p>
        <ol className="list-decimal pl-5 space-y-1 text-[var(--ink-muted)]">
          <li>We verify photographer &amp; cinema crew availability for your date.</li>
          <li>{responsePromise}</li>
          <li>We invite you for a quick call or album viewing at 60 Feet Road, Tiruppur.</li>
        </ol>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <a href={phoneHref} className="btn-cta text-sm">
          <Phone className="h-4 w-4" aria-hidden="true" />
          Need Urgent Confirmation? Call {phoneDisplay}
        </a>
        <Link href="/portfolio" className="btn-outline text-sm">
          Browse Portfolio Galleries
        </Link>
      </div>
    </div>
  );
}
