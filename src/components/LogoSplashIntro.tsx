"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function LogoSplashIntro() {
  const pathname = usePathname();
  const [done, setDone] = useState(pathname !== "/");

  useEffect(() => {
    if (pathname !== "/" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }
    // CSS starts the intro at paint. Clean up if it finished before hydration.
    const dismiss = () => setDone(true);
    const cleanup = window.setTimeout(dismiss, 820);
    window.addEventListener("pointerdown", dismiss, { once: true });
    return () => {
      window.clearTimeout(cleanup);
      window.removeEventListener("pointerdown", dismiss);
    };
  }, [pathname]);

  if (done || pathname !== "/") return null;

  return (
    <div
      id="avis-logo-splash"
      data-nosnippet=""
      onAnimationEnd={(event) => {
        if (event.currentTarget === event.target) setDone(true);
      }}
      className="pointer-events-none fixed inset-0 z-[95] flex flex-col items-center justify-center bg-[#0a0b0d] text-white select-none"
    >
      <div className="relative flex flex-col items-center px-6 text-center animate-avis-logo-reveal">
        <div className="relative h-56 w-56 sm:h-72 sm:w-72 overflow-hidden rounded-3xl [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_94%)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/avis-logo.webp"
            alt="AVIS Photography Logo"
            width={288}
            height={288}
            loading="eager"
            decoding="sync"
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
        onClick={() => setDone(true)}
        className="pointer-events-auto mt-8 rounded-full border border-white/20 px-4 py-1.5 font-label text-[10px] uppercase tracking-[0.2em] text-white/90 hover:text-white hover:border-white/50 transition-colors cursor-pointer"
      >
        Skip
      </button>
    </div>
  );
}
