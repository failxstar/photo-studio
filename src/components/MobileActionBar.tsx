"use client";

import React from "react";
import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function MobileActionBar({
  phoneHref,
  phoneDisplay,
}: {
  phoneHref: string;
  phoneDisplay: string;
  whatsappNumber: string;
}) {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[var(--bg-ivory)]/95 backdrop-blur-md border-t border-[var(--border-hairline)] px-3 py-2.5 flex items-center gap-2.5"
      role="region"
      aria-label="Quick contact actions"
    >
      <a
        href={phoneHref}
        onClick={() => trackEvent("click_to_call", { location: "mobile_sticky_bar" })}
        className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[var(--primary)] bg-white py-2.5 px-3 text-xs font-semibold text-[var(--primary)] no-underline"
        aria-label={`Call ${phoneDisplay}`}
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call Studio
      </a>
      <Link
        href="/contact"
        onClick={() => trackEvent("cta_click", { location: "mobile_sticky_bar" })}
        className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-cta)] py-2.5 px-3 text-xs font-semibold text-white no-underline"
      >
        <CalendarCheck className="h-4 w-4" aria-hidden="true" />
        Get Quote
      </Link>
    </div>
  );
}
