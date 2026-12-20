"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function ThankYouContent({
  phoneHref,
  phoneDisplay,
  responsePromise,
  whatsappNumber = "919597973182",
}: {
  phoneHref: string;
  phoneDisplay: string;
  responsePromise: string;
  whatsappNumber?: string;
}) {
  const params = useSearchParams();
  const name = params.get("name") || "";
  const service = params.get("service") || "inquiry";
  const emailSent = params.get("emailSent") === "1";

  useEffect(() => {
    trackEvent("quote_request", {
      status: "completed",
      service,
    });
  }, [service]);

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hi AVIS STUDIO Tiruppur, I just submitted a booking inquiry${name ? ` (${name})` : ""} for ${service}. Please confirm availability.`
  )}`;

  return (
    <div className="rounded-3xl border border-[var(--border-hairline)] bg-white p-8 sm:p-12 space-y-6 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
      </div>

      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
        Thank You{name ? `, ${name}` : ""}!
      </h1>

      <p className="text-base text-[var(--ink-muted)] leading-relaxed">
        {emailSent
          ? `Your inquiry${service !== "inquiry" ? ` for ${service}` : ""} has been emailed to our Kumar Nagar studio desk and opened in WhatsApp for instant confirmation.`
          : `Your inquiry${service !== "inquiry" ? ` for ${service}` : ""} is ready. Please send the pre-filled WhatsApp message or call us directly to lock your date.`}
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
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-white hover:bg-black transition-colors no-underline"
        >
          <MessageCircle className="h-4 w-4 text-[#f6c453]" aria-hidden="true" />
          Open WhatsApp Chat
        </a>
        <a href={phoneHref} className="btn-cta text-sm">
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call {phoneDisplay} to Confirm
        </a>
        <Link href="/portfolio" className="btn-outline text-sm">
          Browse Portfolio Galleries
        </Link>
      </div>
    </div>
  );
}
