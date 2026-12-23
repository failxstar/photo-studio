"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Phone,
  Star,
} from "lucide-react";
import type { StudioConfig } from "@/lib/cms";
import { trackEvent } from "@/lib/analytics";

interface HeroSlide {
  src: string;
  alt: string;
  posClass: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/ig-extra-kerala-couple.webp",
    alt: "Heritage kasavu saree and veshti wedding couple portrait — AVIS STUDIO",
    posClass: "object-[center_20%]",
  },
  {
    src: "/images/hero-ig-DLVEA0svpW.webp",
    alt: "Nantha & Kaviya wedding couple portrait beneath a natural double rainbow — AVIS STUDIO",
    posClass: "object-[center_45%]",
  },
  {
    src: "/images/hero-ig-DK94aW8vWg4.webp",
    alt: "Traditional Kerala-style muhurtham hand-holding ritual with floral garlands — AVIS STUDIO",
    posClass: "object-[center_35%]",
  },
  {
    src: "/images/ig-extra-kerala-groom.webp",
    alt: "Groom portrait beneath warm golden fairy lights in traditional veshti — AVIS STUDIO",
    posClass: "object-[center_25%]",
  },
  {
    src: "/images/ig-extra-rec-couple.webp",
    alt: "Tiruppur reception couple in embroidered lehenga and cream sherwani — AVIS STUDIO",
    posClass: "object-[center_20%]",
  },
  {
    src: "/images/hero-ig-DLINU1evaad-1.webp",
    alt: "Joyful wedding couple seated in gold silk and sunglasses — AVIS STUDIO Tiruppur",
    posClass: "object-[center_58%]",
  },
];

export function Hero({
  studio,
  blurDataUrl,
}: {
  studio: StudioConfig;
  blurDataUrl: string;
}) {
  const [slideState, setSlideState] = useState({ active: 0, prev: 0 });
  const activeSlide = slideState.active;
  const prevSlide = slideState.prev;
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setSlideState((curr) => ({
        active: (curr.active + 1) % HERO_SLIDES.length,
        prev: curr.active,
      }));
    }, 4200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const selectSlide = (next: number) =>
    setSlideState((curr) =>
      curr.active === next ? curr : { active: next, prev: curr.active }
    );
  const goPrev = () =>
    setSlideState((curr) => ({
      active: (curr.active - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
      prev: curr.active,
    }));
  const goNext = () =>
    setSlideState((curr) => ({
      active: (curr.active + 1) % HERO_SLIDES.length,
      prev: curr.active,
    }));

  return (
    <section className="bg-white">
      {/* Upper Black Full-Screen Auto-Sliding Multi-Genre Editorial Hero */}
      <div
        className="relative min-h-[100dvh] pt-20 md:pt-28 flex items-end bg-[#090706] text-white overflow-hidden touch-pan-y"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta =
            (e.changedTouches[0]?.clientX ?? touchStartX.current) -
            touchStartX.current;
          if (delta > 45) goPrev();
          if (delta < -45) goNext();
          touchStartX.current = null;
        }}
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          const isPrev = idx === prevSlide && idx !== activeSlide;
          return (
            <div
              key={slide.src}
              aria-hidden={!isActive}
              className={`absolute inset-0 ${
                isActive
                  ? "z-[2] opacity-85 transition-opacity duration-700 ease-out"
                  : isPrev
                    ? "z-[1] opacity-85"
                    : "z-0 opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority
                loading="eager"
                sizes="100vw"
                placeholder="blur"
                blurDataURL={blurDataUrl}
                className={`object-cover ${slide.posClass}`}
              />
            </div>
          );
        })}

        <div
          className="absolute inset-0 z-[3] bg-gradient-to-t from-black/90 via-black/45 to-black/15 pointer-events-none"
          aria-hidden="true"
        />

        {/* Slide Arrows (Desktop) */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous hero photo"
          className="hidden sm:inline-flex absolute left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white/85 hover:bg-black/75 hover:text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next hero photo"
          className="hidden sm:inline-flex absolute right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white/85 hover:bg-black/75 hover:text-white transition-colors cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="container-editorial relative z-10 pt-24 pb-24 sm:pt-32 sm:pb-6 md:pt-36 md:pb-8 text-center max-w-4xl mx-auto space-y-3 sm:space-y-3.5">
          <div className="animate-hero-stagger-1 inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 border border-white/30 bg-black/45 backdrop-blur-sm px-3 sm:px-4 py-1.5 text-[10px] sm:text-[11px] font-label uppercase tracking-[0.14em] sm:tracking-[0.18em] text-white">
            <a
              href={studio.brand.address.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="View verified Google Maps reviews for AVIS STUDIO"
              className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 underline decoration-amber-300/40 underline-offset-4 no-underline hover:underline"
            >
              <Star className="h-3.5 w-3.5 fill-amber-300" aria-hidden="true" />
              {studio.brand.googleRating} ({studio.brand.googleReviewCount}+ Reviews)
            </a>
            <span aria-hidden="true">•</span>
            <span>{studio.hero.badge}</span>
          </div>

          <h1 className="animate-hero-stagger-2 font-display text-3xl sm:text-5xl lg:text-[64px] font-normal italic text-white leading-[1.12]">
            {studio.hero.headline}
          </h1>

          <p className="animate-hero-stagger-3 text-sm sm:text-base text-white/85 max-w-2xl mx-auto font-light leading-relaxed">
            {studio.hero.subheadline}
          </p>

          <div className="animate-hero-stagger-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2">
            <Link
              href="/contact"
              onClick={() => trackEvent("cta_click", { location: "hero_primary" })}
              className="btn-cta w-full sm:w-auto px-8 py-3.5"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              {studio.hero.primaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={studio.brand.phoneHref}
              onClick={() => trackEvent("click_to_call", { location: "hero" })}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-white/60 bg-black/35 px-7 py-3.5 font-label text-xs uppercase tracking-[0.16em] text-white hover:bg-white hover:text-black transition-colors no-underline"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {studio.hero.secondaryCta}
            </a>
          </div>

          {/* Slide Dots */}
          <div
            className="flex items-center justify-center gap-1.5 pt-1"
            role="tablist"
            aria-label="Hero showcase slides"
          >
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={idx === activeSlide}
                aria-label={`Hero photo ${idx + 1}`}
                onClick={() => selectSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeSlide
                    ? "w-6 bg-[#f6c453]"
                    : "w-1.5 bg-white/40 hover:bg-white/75"
                }`}
              />
            ))}
          </div>

          {/* Scroll More cue below slide dots */}
          <div className="pt-1">
            <a
              href="#hero-showcase"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("hero-showcase")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group inline-flex flex-col items-center gap-1 text-[10px] sm:text-[11px] font-label uppercase tracking-[0.22em] text-white/80 hover:text-[#f6c453] transition-colors no-underline"
            >
              <span>Scroll More</span>
              <ChevronDown
                className="h-4 w-4 motion-safe:animate-bounce text-[#f6c453]"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Editorial Asymmetric Collage Triptych */}
      <div id="hero-showcase" className="bg-white py-8 sm:py-14 md:py-18">
        <div className="container-editorial">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-3.5 sm:gap-6 lg:gap-10 items-center">
            <div className="col-span-1 md:col-span-4 md:translate-y-4">
              <div className="group relative aspect-[4/5] overflow-hidden bg-[var(--bg-alabaster)]">
                <Image
                  src="/images/ig-bride-pastel.webp"
                  alt="Pastel and gold reception duo portrait in blue window light by Avis Studio Tiruppur"
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  placeholder="blur"
                  blurDataURL={blurDataUrl}
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </div>

            <div className="col-span-1 md:col-span-4">
              <div className="group relative aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-[var(--bg-alabaster)] shadow-sm">
                <Image
                  src="/images/triptych-center.webp"
                  alt="Golden backlit couple silhouette portrait by Avis Studio Tiruppur"
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  placeholder="blur"
                  blurDataURL={blurDataUrl}
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </div>

            <div className="col-span-2 md:col-span-4 md:translate-y-6 space-y-3 sm:space-y-5">
              <div className="group relative aspect-[16/9] overflow-hidden bg-[var(--bg-alabaster)]">
                <Image
                  src="/images/ig-extra-kerala-bride.webp"
                  alt="Bride in golden kasavu silk saree beside white heritage columns"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  placeholder="blur"
                  blurDataURL={blurDataUrl}
                  className="object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <p className="font-script text-2xl sm:text-3xl md:text-4xl text-[var(--ink)] text-right pr-1">
                Capturing your joy • Est. {studio.brand.establishedYear}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
