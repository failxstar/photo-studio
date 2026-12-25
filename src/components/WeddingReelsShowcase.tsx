"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { useReelCaptions } from "./useReelCaptions";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  Maximize2,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

export interface RealMarriageReelItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Muhurtham & Grand" | "Couple & Save the Date" | "Bridal & Silk";
  duration: string;
  videoSrc: string;
  posterSrc: string;
  audioSrc?: string;
  rotateVideo?: -90 | 0;
  startOffset?: number;
  instagramUrl: string;
  packageHref: string;
  packageLabel: string;
}

const MARRIAGE_REELS: RealMarriageReelItem[] = [
  {
    id: "wed-grand",
    title: "Grand Tamil Muhurtham & Flower Shower",
    subtitle: "Full stage choreography, auspicious rituals, and cinema lighting.",
    category: "Muhurtham & Grand",
    duration: "1:12",
    videoSrc: "/videos/reel-wed-grand.mp4",
    posterSrc: "/images/reel-wed-grand-poster.webp",
    rotateVideo: -90,
    startOffset: 6,
    instagramUrl: "https://www.instagram.com/avisstudiotirupur/reel/Dgp0slZzJ1Z/?hl=en",
    packageHref: "/packages/classic-50k",
    packageLabel: "Included in ₹50k & ₹1.2L Plans",
  },
  {
    id: "traditional-bride",
    title: "Traditional Silk Bridal Portrait Reel",
    subtitle: "Warm golden temple lamps and classic South Indian bridal jewellery framing.",
    category: "Bridal & Silk",
    duration: "0:13",
    videoSrc: "/videos/reel-traditional-bride.mp4",
    posterSrc: "/images/reel-traditional-bride-poster.webp",
    audioSrc: "/videos/reel-traditional-bride-audio.mp4",
    rotateVideo: 0,
    instagramUrl: "https://www.instagram.com/avisstudiotirupur/reel/Dd9q7tAzVE0/?hl=en",
    packageHref: "/packages/wedding-80k",
    packageLabel: "Explore ₹80,000 Wedding + Candid",
  },
  {
    id: "wed-extra-37s",
    title: "Bridal Lehenga & Mehndi Cinema Film",
    subtitle: "Slow-motion silk embroidery and candid bridal smiles in crisp color.",
    category: "Bridal & Silk",
    duration: "0:37",
    videoSrc: "/videos/reel-wed-extra-37s.mp4",
    posterSrc: "/images/reel-wed-extra-37s-poster.webp",
    rotateVideo: -90,
    instagramUrl: "https://www.instagram.com/avisstudiotirupur/reels/?hl=en",
    packageHref: "/packages/premium-120k",
    packageLabel: "Most Booked ₹1,20,000 Plan",
  },
  {
    id: "wed-celebration-clip",
    title: "Courtyard Silk & Veshti Wedding Walk",
    subtitle: "Dynamic overhead and traditional couple frames captured live.",
    category: "Couple & Save the Date",
    duration: "0:11",
    videoSrc: "/videos/reel-wed-celebration-clip.mp4",
    posterSrc: "/images/reel-wed-celebration-clip-poster.webp",
    rotateVideo: 0,
    instagramUrl: "https://www.instagram.com/avisstudiotirupur/reel/Df1d2oeTBM9/?hl=en",
    packageHref: "/packages/royal-180k",
    packageLabel: "See ₹1,80,000 Signature",
  },
  {
    id: "silk-celebration",
    title: "Traditional Silk Confetti & Stage Highlights",
    subtitle: "Slow-motion stage portrait capture with celebratory confetti lighting.",
    category: "Bridal & Silk",
    duration: "0:32",
    videoSrc: "/videos/reel-user-Db7P9hNPFoK.mp4",
    posterSrc: "/images/reel-user-Db7P9hNPFoK-poster.webp",
    rotateVideo: 0,
    startOffset: 3,
    instagramUrl: "https://www.instagram.com/reel/Db7P9hNPFoK/?hl=en",
    packageHref: "/packages/wedding-80k",
    packageLabel: "View Ceremony Packages",
  },
];

const CATEGORIES = [
  "All",
  "Muhurtham & Grand",
  "Couple & Save the Date",
  "Bridal & Silk",
] as const;

export function WeddingReelsShowcase({
  heading = "Real Marriage Video Reels From Instagram",
  subtext = "Authentic wedding muhurtham, bridal cinema, and couple films by @avisstudiotirupur — auto-playing live with instant theater view.",
  showIntro = true,
  compact = false,
  whatsappNumber = "919597973182",
  instagramUrl = "https://www.instagram.com/avisstudiotirupur/reels/?hl=en",
}: {
  heading?: string;
  subtext?: string;
  showIntro?: boolean;
  compact?: boolean;
  whatsappNumber?: string;
  instagramUrl?: string;
}) {
  const [category, setCategory] = useState<string>("All");
  const filteredReels =
    category === "All"
      ? MARRIAGE_REELS
      : MARRIAGE_REELS.filter((r) => r.category === category);

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoTour, setAutoTour] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPlaying, setModalPlaying] = useState(true);
  const [modalMuted, setModalMuted] = useState(false);
  const [mounted, setMounted] = useState(false);

  const mainVideoRef = useRef<HTMLVideoElement>(null);
  const mainAudioRef = useRef<HTMLAudioElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const modalAudioRef = useRef<HTMLAudioElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeReel = filteredReels[activeIndex] || filteredReels[0];
  const captions = useReelCaptions(activeReel.videoSrc, !modalOpen);
  const theaterCaptions = useReelCaptions(activeReel.videoSrc, modalOpen);

  // Reset activeIndex cleanly when switching category tabs
  const selectCategory = (nextCat: string) => {
    setCategory(nextCat);
    setActiveIndex(0);
    setProgress(0);
  };

  const goNext = useCallback(() => {
    setProgress(0);
    setActiveIndex((prev) => (prev + 1) % filteredReels.length);
  }, [filteredReels.length]);

  const goPrev = useCallback(() => {
    setProgress(0);
    setActiveIndex((prev) => (prev - 1 + filteredReels.length) % filteredReels.length);
  }, [filteredReels.length]);

  // Auto-play active spotlight reel when section enters viewport
  useEffect(() => {
    const vid = mainVideoRef.current;
    if (!vid || modalOpen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          vid.play().then(() => setPlaying(true)).catch(() => {});
        } else {
          vid.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(vid);
    return () => observer.disconnect();
  }, [activeReel.id, modalOpen]);

  useEffect(() => {
    const vid = mainVideoRef.current;
    const aud = mainAudioRef.current;
    if (!vid || !aud) return;
    if (playing && !muted) {
      aud.currentTime = vid.currentTime;
      aud.play().catch(() => {});
    } else {
      aud.pause();
    }
  }, [playing, muted, activeReel.id]);

  // Start fullscreen theater video + companion audio reliably on desktop & mobile
  useEffect(() => {
    if (!modalOpen) return;
    const vid = modalVideoRef.current;
    const aud = modalAudioRef.current;
    if (!vid) return;

    vid.muted = activeReel.audioSrc ? true : modalMuted;
    vid.play()
      .then(() => {
        setModalPlaying(true);
        if (aud && !modalMuted) {
          aud.muted = false;
          aud.currentTime = vid.currentTime;
          aud.play().catch(() => {});
        }
      })
      .catch(() => {
        vid.muted = true;
        setModalMuted(true);
        vid.play().then(() => setModalPlaying(true)).catch(() => setModalPlaying(false));
      });
  }, [modalOpen, activeReel.id, activeReel.audioSrc]);

  const toggleModalPlay = () => {
    const vid = modalVideoRef.current;
    const aud = modalAudioRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play()
        .then(() => {
          setModalPlaying(true);
          if (aud && !modalMuted) {
            aud.currentTime = vid.currentTime;
            aud.play().catch(() => {});
          }
        })
        .catch(() => {});
    } else {
      vid.pause();
      aud?.pause();
      setModalPlaying(false);
    }
  };

  const toggleModalMute = () => {
    const nextMuted = !modalMuted;
    setModalMuted(nextMuted);
    const vid = modalVideoRef.current;
    const aud = modalAudioRef.current;
    if (vid && !activeReel.audioSrc) {
      vid.muted = nextMuted;
    }
    if (aud) {
      aud.muted = nextMuted;
      if (!nextMuted && vid && !vid.paused) {
        aud.currentTime = vid.currentTime;
        aud.play().catch(() => {});
      } else if (nextMuted) {
        aud.pause();
      }
    }
  };

  // Modal keyboard controls
  useEffect(() => {
    if (!modalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [modalOpen, goNext, goPrev]);

  const togglePlay = () => {
    const vid = mainVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (mainVideoRef.current && !activeReel.audioSrc) mainVideoRef.current.muted = next;
    if (mainAudioRef.current) mainAudioRef.current.muted = next;
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vid = mainVideoRef.current;
    if (!vid || !vid.duration) return;
    const val = Number(e.target.value);
    vid.currentTime = (val / 100) * vid.duration;
    setProgress(val);
  };

  const isRotated = activeReel.rotateVideo === -90;

  return (
    <section
      id="wedding-reels"
      className={compact ? "space-y-6" : "py-12 sm:py-16 bg-[#161514] text-white"}
    >
      <div className={compact ? "space-y-6" : "container-editorial space-y-7"}>
        {showIntro && (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <p className="inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.22em] text-[#f6c453]">
                <Film className="h-3.5 w-3.5" aria-hidden="true" />
                Live Cinema Showcase • @avisstudiotirupur
              </p>
              <h2 className="font-display text-3xl sm:text-4xl italic font-normal text-white">
                {heading}
              </h2>
              <p className="text-sm text-white/75">{subtext}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setAutoTour((p) => !p)}
                aria-pressed={autoTour}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  autoTour
                    ? "bg-[#f6c453] text-[#161514]"
                    : "border border-white/25 bg-white/5 text-white hover:bg-white/15"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Auto-Play Queue {autoTour ? "ON" : "OFF"}
              </button>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors no-underline"
              >
                All Instagram Reels
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  "Hi AVIS STUDIO Tiruppur, I watched your wedding reels showcase and would like to check my wedding date availability."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#161514] px-4 py-2 text-xs font-semibold hover:bg-[#f6c453] transition-colors no-underline"
              >
                Enquire This Style
              </a>
            </div>
          </div>
        )}

        {/* Marriage Reel Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter real marriage video reels"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            const count =
              cat === "All"
                ? MARRIAGE_REELS.length
                : MARRIAGE_REELS.filter((r) => r.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 cursor-pointer ${
                  active
                    ? "bg-[#f6c453] text-[#161514] shadow-sm"
                    : "border border-white/20 bg-white/5 text-white/80 hover:bg-white/15 hover:text-white"
                }`}
              >
                {cat === "All" ? `All Marriage Reels (${count})` : `${cat} (${count})`}
              </button>
            );
          })}
        </div>

        {/* Interactive Theater Stage + Playlist Queue */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
          {/* Main Cinema Stage */}
          <div
            className="lg:col-span-7 space-y-3"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const diff = e.changedTouches[0].clientX - touchStartX.current;
              touchStartX.current = null;
              if (diff > 45) goPrev();
              else if (diff < -45) goNext();
            }}
          >
            <div
              key={activeReel.id}
              className="animate-slide-fade relative overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl aspect-video w-full"
            >
              <video
                ref={mainVideoRef}
                aria-label={activeReel.title}
                src={activeReel.videoSrc}
                poster={activeReel.posterSrc}
                muted={activeReel.audioSrc ? true : muted}
                loop={!autoTour}
                playsInline
                preload="none"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onLoadedMetadata={(e) => {
                  const v = e.currentTarget;
                  if (activeReel.startOffset && v.currentTime < activeReel.startOffset && v.duration > activeReel.startOffset + 1) {
                    v.currentTime = activeReel.startOffset;
                  }
                }}
                onLoadedData={(e) => {
                  const v = e.currentTarget;
                  if (activeReel.startOffset && v.currentTime < activeReel.startOffset && v.duration > activeReel.startOffset + 1) {
                    v.currentTime = activeReel.startOffset;
                  }
                }}
                onEnded={() => {
                  if (autoTour) goNext();
                }}
                onTimeUpdate={() => {
                  const v = mainVideoRef.current;
                  if (v && v.duration) {
                    setProgress((v.currentTime / v.duration) * 100);
                  }
                }}
                className={
                  isRotated
                    ? "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 w-[56.25%] aspect-[9/16] object-cover max-w-none"
                    : "w-full h-full object-contain bg-black"
                }
              >
                {captions.track}
              </video>
              {captions.overlay}
              {activeReel.audioSrc && (
                <audio ref={mainAudioRef} src={activeReel.audioSrc} loop preload="none" muted={muted} />
              )}

              {/* Prev / Next Navigation Arrows */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous marriage reel"
                className="hidden sm:inline-flex absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next marriage reel"
                className="hidden sm:inline-flex absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* Top Duration Badge */}
              <div className="absolute top-3 left-3 flex items-center gap-2 pointer-events-none">
                <span className="rounded-full bg-black/75 border border-white/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#f6c453]">
                  {activeReel.category} • {activeReel.duration}
                </span>
              </div>

              {/* Bottom Controls + Seek Scrubber */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent px-4 pt-8 pb-3 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={playing ? "Pause reel" : "Play reel"}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#161514] hover:bg-[#f6c453] transition-colors cursor-pointer"
                    >
                      {playing ? (
                        <Pause className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={muted ? "Unmute sound" : "Mute sound"}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30 transition-colors cursor-pointer"
                    >
                      {muted ? (
                        <VolumeX className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-4 w-4 text-[#f6c453]" aria-hidden="true" />
                      )}
                    </button>
                    {captions.toggle}
                    <span className="text-xs text-white/85 hidden sm:inline">
                      {muted ? "Tap to unmute audio" : "Playing with live audio"}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      mainVideoRef.current?.pause();
                      mainAudioRef.current?.pause();
                      setPlaying(false);
                      setModalPlaying(true);
                      setModalMuted(false);
                      setModalOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/25 transition-colors cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Theater View
                  </button>
                </div>

                <input
                  type="range"
                  min={0}
                  max={100}
                  step={0.5}
                  value={progress}
                  onChange={handleSeek}
                  aria-label={`Seek ${activeReel.title}`}
                  className="w-full h-1.5 accent-[#f6c453] cursor-pointer block"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
              <div>
                <h3 className="font-display text-xl sm:text-2xl text-white">
                  {activeReel.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/70">{activeReel.subtitle}</p>
              </div>
              <Link
                href={activeReel.packageHref}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#f6c453] px-4 py-2 text-xs font-semibold text-[#161514] hover:bg-[#e5b340] transition-colors no-underline"
              >
                {activeReel.packageLabel}
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right/Bottom Playlist Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {filteredReels.map((reel, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setProgress(0);
                  }}
                  className={`group flex items-center gap-3.5 rounded-xl border p-2.5 text-left transition-all duration-300 cursor-pointer ${
                    selected
                      ? "border-[#f6c453] bg-white/12 shadow-md"
                      : "border-white/12 bg-white/5 hover:border-white/30 hover:bg-white/10"
                  }`}
                >
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-black">
                    <Image
                      src={reel.posterSrc}
                      alt=""
                      fill
                      sizes="112px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute inset-0 flex items-center justify-center transition-colors ${
                        selected ? "bg-black/20" : "bg-black/40 group-hover:bg-black/25"
                      }`}
                    >
                      {selected ? (
                        <span className="rounded-full bg-[#f6c453] px-2 py-0.5 text-[9px] font-bold uppercase text-black">
                          Playing
                        </span>
                      ) : (
                        <Play className="h-4 w-4 text-white fill-current" aria-hidden="true" />
                      )}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#f6c453]">
                      {reel.category} • {reel.duration}
                    </p>
                    <p className="font-display text-sm sm:text-base font-medium text-white truncate">
                      {reel.title}
                    </p>
                    <p className="text-xs text-white/65 line-clamp-1">{reel.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen Theater Modal — portaled to document.body to escape ancestor transform/will-change stacking contexts */}
      {mounted &&
        modalOpen &&
        createPortal(
          <div
            data-fullscreen-modal="wedding-reels"
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-black/95 p-3 sm:p-6 backdrop-blur-sm overscroll-contain"
            onClick={() => setModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={activeReel.title}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close theater viewer"
              className="fixed top-3 right-3 sm:top-5 sm:right-5 z-[130] inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous reel"
              className="hidden sm:inline-flex fixed left-4 top-1/2 -translate-y-1/2 z-[130] h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next reel"
              className="hidden sm:inline-flex fixed right-4 top-1/2 -translate-y-1/2 z-[130] h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <div
              className="w-full max-w-4xl flex flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-[min(92vw,840px)] aspect-video max-h-[70dvh] overflow-hidden rounded-2xl bg-black border border-white/15 shadow-2xl">
                <video
                  ref={modalVideoRef}
                  aria-label={activeReel.title}
                  key={`modal-${activeReel.id}`}
                  src={activeReel.videoSrc}
                  poster={activeReel.posterSrc}
                  autoPlay
                  muted={activeReel.audioSrc ? true : modalMuted}
                  controls={!isRotated && !activeReel.audioSrc}
                  playsInline
                  onLoadedMetadata={(e) => {
                    const v = e.currentTarget;
                    if (
                      activeReel.startOffset &&
                      v.currentTime < activeReel.startOffset &&
                      v.duration > activeReel.startOffset + 1
                    ) {
                      v.currentTime = activeReel.startOffset;
                    }
                  }}
                  onPlay={() => {
                    setModalPlaying(true);
                    const vid = modalVideoRef.current;
                    const aud = modalAudioRef.current;
                    if (vid && aud && !modalMuted) {
                      aud.currentTime = vid.currentTime;
                      aud.play().catch(() => {});
                    }
                  }}
                  onPause={() => {
                    setModalPlaying(false);
                    modalAudioRef.current?.pause();
                  }}
                  onTimeUpdate={() => {
                    const vid = modalVideoRef.current;
                    const aud = modalAudioRef.current;
                    if (vid && aud && !modalMuted && !vid.paused) {
                      if (Math.abs(aud.currentTime - vid.currentTime) > 0.35) {
                        aud.currentTime = vid.currentTime;
                      }
                    }
                  }}
                  onEnded={goNext}
                  className={
                    isRotated
                      ? "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 w-[56.25%] aspect-[9/16] object-cover max-w-none"
                      : "w-full h-full object-contain bg-black"
                  }
                >
                  {theaterCaptions.track}
                </video>
                {theaterCaptions.overlay}
                {activeReel.audioSrc && (
                  <audio
                    ref={modalAudioRef}
                    key={`modal-audio-${activeReel.id}`}
                    src={activeReel.audioSrc}
                    muted={modalMuted}
                    loop
                  />
                )}
                {(isRotated || activeReel.audioSrc) && (
                  <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleModalPlay}
                      aria-label={modalPlaying ? "Pause theater video" : "Play theater video"}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black border border-white/20 cursor-pointer"
                    >
                      {modalPlaying ? (
                        <Pause className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={toggleModalMute}
                      aria-label={modalMuted ? "Unmute theater audio" : "Mute theater audio"}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black border border-white/20 cursor-pointer"
                    >
                      {modalMuted ? (
                        <VolumeX className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-4 w-4 text-[#f6c453]" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-center px-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous reel"
                  className="sm:hidden inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                {theaterCaptions.toggle}
                <p className="text-xs sm:text-sm text-white font-medium">{activeReel.title}</p>
                <a
                  href={activeReel.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#f6c453] hover:underline"
                >
                  View on Instagram ↗
                </a>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next reel"
                  className="sm:hidden inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
