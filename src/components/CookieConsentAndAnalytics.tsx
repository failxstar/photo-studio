"use client";

import React, { useEffect, useState } from "react";
import Script from "next/script";

const CONSENT_KEY = "avis_cookie_consent";

export function CookieConsentAndAnalytics() {
  const [consent, setConsent] = useState<"loading" | "unknown" | "accepted" | "declined">("loading");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (saved === "accepted" || saved === "declined") {
        setConsent(saved);
      } else {
        setConsent("unknown");
      }
    } catch {
      setConsent("declined");
    }
  }, []);

  function choose(value: "accepted" | "declined") {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // ignore
    }
    setConsent(value);
  }

  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID;
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const hasOptionalAnalytics = Boolean(ga4Id || clarityId || metaPixelId);

  return (
    <>
      {/* Load GA4, Meta Pixel, and Microsoft Clarity ONLY after explicit consent */}
      {consent === "accepted" && hasOptionalAnalytics && (
        <Script src="/analytics-init.js" strategy="afterInteractive"
          data-ga={ga4Id || ""} data-clarity={clarityId || ""} data-pixel={metaPixelId || ""} />
      )}

      {hasOptionalAnalytics && consent === "unknown" && (
        <aside
          aria-label="Cookie consent"
          className="fixed bottom-[5.25rem] md:bottom-5 left-3 right-3 md:right-auto md:max-w-md z-30 rounded-full md:rounded-2xl border border-[var(--border-hairline)] bg-white/95 backdrop-blur-md px-3.5 py-2 md:p-4 shadow-lg flex md:block items-center justify-between gap-2 md:space-y-3"
        >
          <p className="text-[11px] sm:text-xs text-[var(--ink)] leading-tight md:leading-relaxed">
            <span className="md:hidden">Cookies help improve site guides.</span>
            <span className="hidden md:inline">
              We use essential cookies for booking security and optional analytics cookies (GA4 &amp; Clarity) to improve our photography guides.
            </span>
          </p>
          <div className="flex items-center gap-1.5 md:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="rounded-full bg-[var(--accent-cta)] text-white px-3 py-1.5 md:py-2 md:px-4 text-[11px] md:text-xs font-medium cursor-pointer hover:bg-[var(--accent-cta-hover)] transition-colors"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => choose("declined")}
              className="rounded-full border border-[var(--border-hairline)] bg-white text-[var(--ink)] px-2.5 py-1.5 md:py-2 md:px-4 text-[11px] md:text-xs font-medium cursor-pointer hover:bg-[var(--bg-alabaster)] transition-colors"
            >
              Essential
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
