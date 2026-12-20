"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const SPLASH_KEY = "avis_splash_shown";

export function LogoSplashIntro() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"visible" | "fading" | "done">("visible");

  useEffect(() => {
    // Only show splash on first visit to Home ("/") per browser tab session
    if (pathname !== "/") {
      setPhase("done");
      return;
    }

    try {
      if (window.sessionStorage.getItem(SPLASH_KEY) === "1") {
        setPhase("done");
        return;
      }
      window.sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {
      // ignore storage errors
    }

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const fadeDelay = reduceMotion ? 450 : 1650;
    const hideDelay = reduceMotion ? 650 : 2150;

    const t1 = window.setTimeout(() => setPhase("fading"), fadeDelay);
    const t2 = window.setTimeout(() => setPhase("done"), hideDelay);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname]);

  function dismissNow() {
    try {
      window.sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {
      // ignore
    }
    setPhase("fading");
    window.setTimeout(() => setPhase("done"), 350);
  }

  if (phase === "done") return null;

  return (
    <div
      id="avis-logo-splash"
      role="dialog"
      aria-label="AVIS Photography Welcome"
      onClick={dismissNow}
      className={`fixed inset-0 z-[95] flex flex-col items-center justify-center bg-[#0f1012] text-white transition-opacity duration-500 ease-out cursor-pointer select-none ${
        phase === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative flex flex-col items-center px-6 text-center animate-avis-logo-reveal">
        <div className="relative h-56 w-56 sm:h-72 sm:w-72 overflow-hidden rounded-3xl [mask-image:radial-gradient(ellipse_at_center,black_62%,transparent_100%)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/avis-logo.webp"
            alt="AVIS Photography Logo"
            width={360}
            height={360}
            fetchPriority="high"
            className="h-full w-full object-contain"
          />
        </div>

        <p className="mt-3 font-label text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#f6c453]/90">
          Clear View • Clear Click
        </p>

        <div className="mt-5 h-[2px] w-28 overflow-hidden rounded-full bg-white/15">
          <div className="h-full bg-[#f6c453] animate-avis-splash-bar" />
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          dismissNow();
        }}
        className="mt-8 rounded-full border border-white/20 px-4 py-1.5 font-label text-[10px] uppercase tracking-[0.2em] text-white/65 hover:text-white hover:border-white/50 transition-colors cursor-pointer"
      >
        Skip
      </button>
    </div>
  );
}
