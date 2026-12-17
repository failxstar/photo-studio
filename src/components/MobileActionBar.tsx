"use client";

import React from "react";
import Link from "next/link";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function MobileActionBar({
  phoneHref,
  phoneDisplay,
  whatsappNumber,
}: {
  phoneHref: string;
  phoneDisplay: string;
  whatsappNumber: string;
}) {
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi Avis Studio Tiruppur, I would like to check date availability and package pricing."
  )}`;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-[var(--border-hairline)] px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] grid grid-cols-3 gap-2 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
      role="region"
      aria-label="Quick contact actions"
    >
      <a
        href={phoneHref}
        onClick={() => trackEvent("click_to_call", { location: "mobile_sticky_bar" })}
        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[var(--ink)] bg-white px-2 text-xs font-semibold text-[var(--ink)] no-underline"
        aria-label={`Call ${phoneDisplay}`}
      >
        <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Call</span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("whatsapp_click", { location: "mobile_sticky_bar" })}
        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[var(--ink)] px-2 text-xs font-semibold text-white no-underline"
        aria-label="WhatsApp Avis Studio"
      >
        <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <Link
        href="/contact"
        onClick={() => trackEvent("cta_click", { location: "mobile_sticky_bar" })}
        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[var(--accent-cta)] px-2 text-xs font-semibold text-white no-underline"
      >
        <CalendarCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Get Quote</span>
      </Link>
    </div>
  );
}
