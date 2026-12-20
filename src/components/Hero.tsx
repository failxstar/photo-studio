"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Phone, Star } from "lucide-react";
import type { StudioConfig } from "@/lib/cms";
import { trackEvent } from "@/lib/analytics";

export function Hero({
  studio,
  blurDataUrl,
}: {
  studio: StudioConfig;
  blurDataUrl: string;
}) {
  return (
    <section className="pt-16 md:pt-24 bg-white">
      {/* Upper Black Editorial Hero Band (matches reference header-1 + hero overlay) */}
      <div className="relative min-h-[70svh] md:min-h-[min(84svh,780px)] flex items-end bg-[#090706] text-white overflow-hidden">
        {studio.hero.videoUrl ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={studio.hero.fallbackImage}
            className="absolute inset-0 h-full w-full object-cover object-top md:object-contain opacity-85"
          >
            <source src={studio.hero.videoUrl} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={studio.hero.fallbackImage}
            alt={studio.hero.fallbackAlt}
            fill
            priority
            sizes="100vw"
            placeholder="blur"
            blurDataURL={blurDataUrl}
            className="object-cover object-[50%_12%] md:object-contain md:object-center md:[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] opacity-85"
          />
        )}

        <div
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15"
          aria-hidden="true"
        />

        <div className="container-editorial relative z-10 pt-44 pb-8 sm:pt-48 sm:pb-12 md:pt-56 md:pb-14 text-center max-w-4xl mx-auto space-y-4 sm:space-y-5">
          <div className="animate-hero-stagger-1 inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 border border-white/30 bg-black/40 px-3 sm:px-4 py-1.5 text-[10px] sm:text-[11px] font-label uppercase tracking-[0.14em] sm:tracking-[0.18em] text-white">
            <span className="inline-flex items-center gap-1 text-amber-300">
              <Star className="h-3.5 w-3.5 fill-amber-300" aria-hidden="true" />
              {studio.brand.googleRating} ({studio.brand.googleReviewCount}+ Reviews)
            </span>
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
        </div>
      </div>

      {/* Editorial Asymmetric Collage Triptych */}
      <div className="bg-white py-8 sm:py-14 md:py-18">
        <div className="container-editorial">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-3.5 sm:gap-6 lg:gap-10 items-center">
            <div className="col-span-1 md:col-span-4 md:translate-y-4">
              <div className="group relative aspect-[4/5] overflow-hidden bg-[var(--bg-alabaster)]">
                <Image
                  src="/images/triptych-left.webp"
                  alt="South Indian bride in crimson Kanjeevaram silk photographed by Avis Studio Tiruppur"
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
                  src="/images/triptych-right.webp"
                  alt="Traditional couple portrait walking together captured by Avis Studio Tiruppur"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  placeholder="blur"
                  blurDataURL={blurDataUrl}
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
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
