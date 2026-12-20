"use client";

import React, { useEffect, useRef, useState } from "react";
import { Film, Instagram, MessageCircle, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface ReelItem {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  videoSrc: string;
  audioSrc: string;
  posterSrc: string;
  instagramUrl: string;
}

const REEL_ITEMS: ReelItem[] = [
  {
    id: "traditional-bride",
    title: "Traditional Bride",
    subtitle: "Muhurtham & Silk Portraits",
    duration: "0:13",
    videoSrc: "/videos/reel-traditional-bride.mp4",
    audioSrc: "/videos/reel-traditional-bride-audio.mp4",
    posterSrc: "/images/reel-traditional-bride-poster.webp",
    instagramUrl: "https://www.instagram.com/avisstudiotirupur/reel/Dd9q7tAzVE0/?hl=en",
  },
  {
    id: "white-gown",
    title: "Reception Gown",
    subtitle: "Cinematic Teaser Film",
    duration: "0:18",
    videoSrc: "/videos/reel-white-gown.mp4",
    audioSrc: "/videos/reel-white-gown-audio.mp4",
    posterSrc: "/images/reel-white-gown-poster.webp",
    instagramUrl: "https://www.instagram.com/avisstudiotirupur/reel/Dd4tYBWzTMC/?hl=en",
  },
  {
    id: "couple-moment",
    title: "Candid Couple Film",
    subtitle: "Highlight Story",
    duration: "0:30",
    videoSrc: "/videos/reel-couple-moment.mp4",
    audioSrc: "/videos/reel-couple-moment-audio.mp4",
    posterSrc: "/images/reel-couple-moment-poster.webp",
    instagramUrl: "https://www.instagram.com/avisstudiotirupur/reel/DaOPBU6zJUo/?hl=en",
  },
  {
    id: "baby-smile",
    title: "Baby & Kids Reel",
    subtitle: "Studio Milestone Film",
    duration: "0:09",
    videoSrc: "/videos/reel-baby-smile.mp4",
    audioSrc: "/videos/reel-baby-smile-audio.mp4",
    posterSrc: "/images/reel-baby-smile-poster.webp",
    instagramUrl: "https://www.instagram.com/avisstudiotirupur/reel/DaIN0eZv2hE/?hl=en",
  },
];

function ReelCard({
  reel,
  activeSoundId,
  onToggleSound,
}: {
  reel: ReelItem;
  activeSoundId: string | null;
  onToggleSound: (id: string) => void;
}) {
  const cardRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const isAudioOn = activeSoundId === reel.id;

  // Autoplay muted when scrolled into viewport (skip if user prefers reduced motion)
  useEffect(() => {
    const el = cardRef.current;
    const vid = videoRef.current;
    if (!el || !vid) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            vid.play().catch(() => undefined);
          } else {
            vid.pause();
            if (audioRef.current) audioRef.current.pause();
          }
        }
      },
      { threshold: 0.55 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Sync audio track with video whenever unmuted/muted changes
  useEffect(() => {
    const vid = videoRef.current;
    const aud = audioRef.current;
    if (!vid || !aud) return;

    if (isAudioOn) {
      aud.currentTime = vid.currentTime % (aud.duration || 999);
      if (vid.paused) vid.play().catch(() => undefined);
      aud.play().catch(() => undefined);
    } else {
      aud.pause();
    }
  }, [isAudioOn]);

  function togglePlay() {
    const vid = videoRef.current;
    const aud = audioRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => undefined);
      if (isAudioOn && aud) {
        aud.currentTime = vid.currentTime % (aud.duration || 999);
        aud.play().catch(() => undefined);
      }
      trackEvent("cta_click", { location: "ig_reel_play", reel_id: reel.id });
    } else {
      vid.pause();
      if (aud) aud.pause();
    }
  }

  return (
    <article
      ref={cardRef}
      className="min-w-[72%] sm:min-w-[44%] md:min-w-0 snap-center flex flex-col rounded-2xl border border-white/15 bg-[#1b1a18] overflow-hidden transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[9/14] overflow-hidden bg-black">
        <video
          ref={videoRef}
          src={reel.videoSrc}
          poster={reel.posterSrc}
          playsInline
          loop
          muted
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => {
            setPlaying(false);
            if (audioRef.current) audioRef.current.pause();
          }}
          className="h-full w-full object-cover"
        />
        <audio ref={audioRef} src={reel.audioSrc} loop preload="none" />

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25"
          aria-hidden="true"
        />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
          <span className="rounded-full bg-[#f6c453] px-2.5 py-0.5 text-[11px] font-semibold text-[#161514]">
            {reel.duration}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSound(reel.id);
            }}
            aria-label={isAudioOn ? "Mute sound" : "Turn on sound"}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-medium transition-colors cursor-pointer ${
              isAudioOn
                ? "bg-[#f6c453] text-[#161514]"
                : "bg-black/70 text-white hover:bg-black"
            }`}
          >
            {isAudioOn ? (
              <>
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sound On</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sound</span>
              </>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? `Pause ${reel.title}` : `Play ${reel.title}`}
          className="absolute inset-0 flex items-center justify-center cursor-pointer group"
        >
          <span
            className={`flex h-13 w-13 items-center justify-center rounded-full bg-white/90 text-[#161514] shadow-lg transition-all ${
              playing ? "opacity-0 group-hover:opacity-100 scale-90" : "opacity-100 group-hover:scale-105"
            }`}
          >
            {playing ? (
              <Pause className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Play className="h-5 w-5 ml-0.5" aria-hidden="true" />
            )}
          </span>
        </button>

        <div className="absolute inset-x-3.5 bottom-3 pointer-events-none space-y-0.5">
          <h3 className="font-display text-xl italic text-white leading-tight">
            {reel.title}
          </h3>
          <p className="text-[11px] text-[#f6c453]">{reel.subtitle}</p>
        </div>
      </div>

      <div className="px-3.5 py-2.5 flex items-center justify-between text-xs border-t border-white/10">
        <a
          href={reel.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/80 hover:text-[#f6c453] no-underline font-medium"
        >
          View on Instagram →
        </a>
      </div>
    </article>
  );
}

export function WeddingReelsShowcase({
  whatsappNumber,
  instagramUrl,
}: {
  whatsappNumber: string;
  instagramUrl: string;
  blurDataUrl?: string;
}) {
  const [activeSoundId, setActiveSoundId] = useState<string | null>(null);

  const sampleWhatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi AVIS STUDIO, I watched your wedding reels. Please send more video samples and pricing."
  )}`;

  return (
    <section className="py-12 sm:py-16 bg-[#121110] text-white">
      <div className="container-editorial space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="font-label text-[11px] uppercase tracking-[0.22em] text-[#f6c453] inline-flex items-center gap-2">
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              Real Videos From @avisstudiotirupur
            </p>
            <h2 className="font-display text-3xl sm:text-5xl italic font-normal text-white">
              Watch Our Wedding &amp; Baby Reels
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={sampleWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", { location: "wedding_reels_sample" })
              }
              className="inline-flex items-center gap-2 rounded-full bg-[#f6c453] px-4 py-2 text-xs font-semibold text-[#161514] hover:bg-[#e5b340] transition-colors no-underline"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask Video Quote on WhatsApp
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/35 px-4 py-2 text-xs font-medium text-white hover:bg-white hover:text-black transition-colors no-underline"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              More on Instagram
            </a>
          </div>
        </div>

        <div className="flex md:grid md:grid-cols-4 gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
          {REEL_ITEMS.map((reel) => (
            <ReelCard
              key={reel.id}
              reel={reel}
              activeSoundId={activeSoundId}
              onToggleSound={(id) =>
                setActiveSoundId((prev) => (prev === id ? null : id))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
