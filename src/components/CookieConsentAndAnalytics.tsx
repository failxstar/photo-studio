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

  return (
    <>
      {/* Load GA4, Meta Pixel, and Microsoft Clarity ONLY after explicit consent */}
      {consent === "accepted" && ga4Id && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${ga4Id}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {consent === "accepted" && clarityId && (
        <Script id="clarity-init" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${clarityId}");
          `}
        </Script>
      )}

      {consent === "accepted" && metaPixelId && (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${metaPixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}

      {consent === "unknown" && (
        <aside
          aria-label="Cookie consent"
          className="fixed bottom-20 md:bottom-5 left-3 right-3 md:right-auto md:max-w-md z-50 rounded-2xl border border-[var(--border-hairline)] bg-white p-4 shadow-xl space-y-3"
        >
          <p className="text-xs sm:text-sm text-[var(--ink)] leading-relaxed">
            We use essential cookies for booking security and optional analytics cookies (GA4 & Clarity) to improve our photography guides.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="btn-cta py-2 px-4 text-xs"
            >
              Accept Analytics
            </button>
            <button
              type="button"
              onClick={() => choose("declined")}
              className="btn-outline py-2 px-4 text-xs"
            >
              Essential Only
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
