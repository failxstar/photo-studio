"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  Camera,
  Film,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

export interface PackagePointItem {
  point: string;
  heading: string;
  description: string;
  photoSrc: string;
  photoAlt: string;
  photoPos?: string;
  videoSrc: string;
  posterSrc: string;
  audioSrc?: string;
  rotateVideo?: -90 | 0;
  crop16x9?: boolean;
  isLandscape?: boolean;
  cropCinema?: boolean;
  startOffset?: number;
  videoDuration?: string;
  videoLabel: string;
  instagramUrl: string;
}

export function PackagePointMedia({
  item,
  blurDataUrl,
}: {
  item: PackagePointItem;
  blurDataUrl: string;
}) {
  const [activeTab, setActiveTab] = useState<"video" | "photo">("video");
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [lightbox, setLightbox] = useState<"video" | "photo" | null>(null);
  const [modalPlaying, setModalPlaying] = useState(true);
  const [modalMuted, setModalMuted] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [videoReadyFrame, setVideoReadyFrame] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const modalAudioRef = useRef<HTMLAudioElement>(null);

  const isWidescreen =
    item.rotateVideo === -90 || Boolean(item.crop16x9) || Boolean(item.isLandscape);

  // Auto-play muted reel smoothly when card scrolls into view
  useEffect(() => {
    const el = containerRef.current;
    const v = videoRef.current;
    if (!el || !v || activeTab !== "video" || lightbox) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && !userPaused) {
          v.play()
            .then(() => {
              setPlaying(true);
              if (!muted && audioRef.current) {
                audioRef.current.currentTime = v.currentTime;
                audioRef.current.play().catch(() => {});
              }
            })
            .catch(() => {});
        } else {
          v.pause();
          audioRef.current?.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [activeTab, lightbox, muted, userPaused]);

  // Keep companion DASH audio synced
  useEffect(() => {
    const v = videoRef.current;
    const a = audioRef.current;
    if (!v || !a) return;
    if (playing && !muted) {
      if (Math.abs(a.currentTime - v.currentTime) > 0.35) {
        a.currentTime = v.currentTime;
      }
      a.play().catch(() => {});
    } else {
      a.pause();
    }
  }, [playing, muted]);

  // Lightbox keyboard & body lock
  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      v.play()
        .then(() => {
          setPlaying(true);
          if (!muted && audioRef.current) {
            audioRef.current.currentTime = v.currentTime;
            audioRef.current.play().catch(() => {});
          }
        })
        .catch(() => {});
    } else {
      setUserPaused(true);
      v.pause();
      audioRef.current?.pause();
      setPlaying(false);
    }
  };

  const toggleSound = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    const v = videoRef.current;
    if (v && !item.audioSrc) {
      v.muted = nextMuted;
    }
    if (v && audioRef.current) {
      audioRef.current.muted = nextMuted;
      if (!nextMuted && playing) {
        audioRef.current.currentTime = v.currentTime;
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const pct = Number(e.target.value);
    const targetTime = (pct / 100) * v.duration;
    v.currentTime = targetTime;
    if (audioRef.current) audioRef.current.currentTime = targetTime;
    setProgress(pct);
  };

  const openLightbox = (mode: "video" | "photo") => {
    videoRef.current?.pause();
    audioRef.current?.pause();
    setPlaying(false);
    setModalPlaying(true);
    setModalMuted(false);
    setLightbox(mode);
  };

  // Start fullscreen modal video & companion audio reliably on desktop + mobile
  useEffect(() => {
    if (lightbox !== "video") return;
    const v = modalVideoRef.current;
    const a = modalAudioRef.current;
    if (!v) return;

    v.muted = item.audioSrc ? true : modalMuted;
    v.play()
      .then(() => {
        setModalPlaying(true);
        if (a && !modalMuted) {
          a.muted = false;
          a.currentTime = v.currentTime;
          a.play().catch(() => {});
        }
      })
      .catch(() => {
        // Mobile browsers may block unmuted programmatic play; fall back to muted so frame still plays visibly
        v.muted = true;
        setModalMuted(true);
        v.play().then(() => setModalPlaying(true)).catch(() => setModalPlaying(false));
      });
  }, [lightbox, item.audioSrc]);

  const toggleModalPlay = () => {
    const v = modalVideoRef.current;
    const a = modalAudioRef.current;
    if (!v) return;
    if (v.paused) {
      v.play()
        .then(() => {
          setModalPlaying(true);
          if (a && !modalMuted) {
            a.currentTime = v.currentTime;
            a.play().catch(() => {});
          }
        })
        .catch(() => {});
    } else {
      v.pause();
      a?.pause();
      setModalPlaying(false);
    }
  };

  const toggleModalMute = () => {
    const nextMuted = !modalMuted;
    setModalMuted(nextMuted);
    const v = modalVideoRef.current;
    const a = modalAudioRef.current;
    if (v && !item.audioSrc) {
      v.muted = nextMuted;
    }
    if (a) {
      a.muted = nextMuted;
      if (!nextMuted && v && !v.paused) {
        a.currentTime = v.currentTime;
        a.play().catch(() => {});
      } else if (nextMuted) {
        a.pause();
      }
    }
  };

  const renderVideoElement = (
    vRef: React.RefObject<HTMLVideoElement | null>,
    isMuted: boolean,
    onProgress?: (pct: number) => void,
    withAutoPlay = false,
    isModal = false
  ) => {
    const classBase =
      item.rotateVideo === -90
        ? "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 w-[56.25%] aspect-[9/16] object-cover max-w-none"
        : item.crop16x9
          ? "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full aspect-[9/16] object-cover scale-[2.85] max-w-none"
          : item.cropCinema
            ? "w-full h-full object-cover scale-[1.32]"
            : "w-full h-full object-cover";

    const useNativeControls =
      isModal && item.rotateVideo !== -90 && !item.crop16x9 && !item.audioSrc;

    return (
      <video
        ref={vRef}
        src={item.videoSrc}
        poster={item.posterSrc}
        loop
        muted={item.audioSrc ? true : isMuted}
        autoPlay={withAutoPlay}
        controls={useNativeControls}
        playsInline
        preload="metadata"
        onPlay={() => {
          if (isModal) {
            setModalPlaying(true);
            const v = vRef.current;
            const a = modalAudioRef.current;
            if (v && a && !modalMuted) {
              a.currentTime = v.currentTime;
              a.play().catch(() => {});
            }
          }
        }}
        onPause={() => {
          if (isModal) {
            setModalPlaying(false);
            modalAudioRef.current?.pause();
          }
        }}
        onLoadedMetadata={(e) => {
          const v = e.currentTarget;
          if (item.startOffset && v.currentTime < item.startOffset && v.duration > item.startOffset + 1) {
            v.currentTime = item.startOffset;
          }
        }}
        onLoadedData={(e) => {
          const v = e.currentTarget;
          if (item.startOffset && v.currentTime < item.startOffset && v.duration > item.startOffset + 1) {
            v.currentTime = item.startOffset;
          }
        }}
        onTimeUpdate={() => {
          const v = vRef.current;
          if (!v) return;
          if (v.currentTime > 0.2 && !videoReadyFrame) {
            setVideoReadyFrame(true);
          }
          if (isModal && modalAudioRef.current && !modalMuted && !v.paused) {
            if (Math.abs(modalAudioRef.current.currentTime - v.currentTime) > 0.35) {
              modalAudioRef.current.currentTime = v.currentTime;
            }
          }
          if (v.duration && onProgress) {
            onProgress((v.currentTime / v.duration) * 100);
          }
        }}
        className={classBase}
      />
    );
  };

  return (
    <div ref={containerRef} className="space-y-3">
      {/* Top Interactive Mode Switcher: Real Marriage Video Reel <-> Valid Sample Photo */}
      <div className="flex items-center justify-between gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-alabaster)] p-1">
        <button
          type="button"
          onClick={() => setActiveTab("video")}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all duration-300 cursor-pointer ${
            activeTab === "video"
              ? "bg-[var(--ink)] text-white shadow-sm"
              : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
          }`}
        >
          <Film className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Marriage Reel</span>
          {item.videoDuration && (
            <span className="opacity-75 font-normal">({item.videoDuration})</span>
          )}
        </button>
        <button
          type="button"
          onClick={() => {
            videoRef.current?.pause();
            audioRef.current?.pause();
            setPlaying(false);
            setActiveTab("photo");
          }}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all duration-300 cursor-pointer ${
            activeTab === "photo"
              ? "bg-[var(--accent-cta)] text-white shadow-sm"
              : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
          }`}
        >
          <Camera className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Sample Photo</span>
        </button>
      </div>

      {/* Main Stage (Auto-adjusted aspect for upright 16:9 cinema vs 4:5 portrait) */}
      <div
        className={`group relative overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-black shadow-sm transition-all duration-500 ${
          isWidescreen
            ? activeTab === "video"
              ? "aspect-video w-full"
              : "aspect-[4/5] w-full max-w-[360px] mx-auto"
            : "aspect-[4/5] w-full max-w-[360px] mx-auto"
        }`}
      >
        {activeTab === "video" ? (
          <div className="relative w-full h-full animate-slide-fade">
            {renderVideoElement(videoRef, muted, setProgress, false)}
            {item.audioSrc && (
              <audio ref={audioRef} src={item.audioSrc} loop preload="none" muted={muted} />
            )}

            {/* Crisp upright poster overlay until video advances past 0.2s fade-in */}
            <Image
              src={item.posterSrc}
              alt={item.videoLabel}
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              placeholder="blur"
              blurDataURL={blurDataUrl}
              className={`object-cover pointer-events-none transition-opacity duration-500 ${
                videoReadyFrame ? "opacity-0" : "opacity-100"
              }`}
            />

            {/* Click surface to play/pause */}
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? `Pause ${item.videoLabel}` : `Play ${item.videoLabel}`}
              className="absolute inset-0 flex items-center justify-center cursor-pointer"
            >
              {!playing && (
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[var(--ink)] shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                </span>
              )}
            </button>

            {/* Bottom Controls + PiP Photo Switcher */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-3 space-y-2">
              <div className="flex items-center justify-between gap-2 text-white">
                <div className="flex items-center gap-1.5 min-w-0">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={playing ? "Pause reel" : "Play reel"}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 hover:bg-white/35 backdrop-blur-sm cursor-pointer transition-colors"
                  >
                    {playing ? (
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={toggleSound}
                    aria-label={muted ? "Unmute audio" : "Mute audio"}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 hover:bg-white/35 backdrop-blur-sm cursor-pointer transition-colors"
                  >
                    {muted ? (
                      <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5 text-[#f6c453]" aria-hidden="true" />
                    )}
                  </button>
                  <span className="text-[11px] font-medium truncate text-white/90">
                    {item.videoLabel}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => openLightbox("video")}
                    aria-label="Open full-screen reel"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20 hover:bg-white/35 text-white backdrop-blur-sm cursor-pointer transition-colors"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Seek bar */}
              <input
                type="range"
                min={0}
                max={100}
                step={0.5}
                value={progress}
                onChange={handleSeek}
                aria-label={`Seek ${item.videoLabel}`}
                className="w-full h-1 accent-[#f6c453] cursor-pointer block"
              />
            </div>
          </div>
        ) : (
          <div className="relative w-full h-full animate-slide-fade bg-[var(--bg-sand)]">
            <Image
              src={item.photoSrc}
              alt={item.photoAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              placeholder="blur"
              blurDataURL={blurDataUrl}
              className={`object-cover ${item.photoPos || "object-top"} transition-transform duration-700 group-hover:scale-105`}
            />
            <button
              type="button"
              onClick={() => openLightbox("photo")}
              aria-label={`Zoom ${item.photoAlt}`}
              className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 text-xs font-medium text-white hover:bg-black transition-colors cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Zoom Photo
            </button>
          </div>
        )}
      </div>

      {/* Always-Visible Paired Preview Strip (Shows BOTH Valid Photo & Reel Side-by-Side) */}
      <div className="grid grid-cols-2 gap-2.5 max-w-[360px] mx-auto">
        <button
          type="button"
          onClick={() => setActiveTab("video")}
          className={`flex items-center gap-2 rounded-xl border p-1.5 text-left transition-all cursor-pointer ${
            activeTab === "video"
              ? "border-[var(--ink)] bg-[var(--bg-alabaster)] shadow-sm"
              : "border-[var(--border-hairline)] bg-white hover:border-[var(--ink-muted)]"
          }`}
        >
          <div className="relative h-11 w-14 shrink-0 overflow-hidden rounded-lg bg-black">
            <Image
              src={item.posterSrc}
              alt={item.videoLabel}
              fill
              sizes="64px"
              className="object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/30">
              <Play className="h-3.5 w-3.5 text-white fill-current" aria-hidden="true" />
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent-cta)]">
              Video Reel
            </p>
            <p className="text-[11px] font-medium text-[var(--ink)] truncate">
              {item.videoDuration || "Highlight"}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            videoRef.current?.pause();
            audioRef.current?.pause();
            setPlaying(false);
            setActiveTab("photo");
          }}
          className={`flex items-center gap-2 rounded-xl border p-1.5 text-left transition-all cursor-pointer ${
            activeTab === "photo"
              ? "border-[var(--accent-cta)] bg-[var(--bg-alabaster)] shadow-sm"
              : "border-[var(--border-hairline)] bg-white hover:border-[var(--ink-muted)]"
          }`}
        >
          <div className="relative h-11 w-14 shrink-0 overflow-hidden rounded-lg bg-[var(--bg-sand)]">
            <Image
              src={item.photoSrc}
              alt={item.photoAlt}
              fill
              sizes="64px"
              className={`object-cover ${item.photoPos || "object-top"}`}
            />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Still Photo
            </p>
            <p className="text-[11px] font-medium text-[var(--ink)] truncate">
              View Frame
            </p>
          </div>
        </button>
      </div>

      {/* Theater / Fullscreen Modal — rendered into document.body to escape ancestor transform/will-change stacking contexts */}
      {mounted &&
        lightbox &&
        createPortal(
          <div
            data-fullscreen-modal="package-point"
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-black/95 p-3 sm:p-6 backdrop-blur-sm overscroll-contain"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox === "video" ? item.videoLabel : item.photoAlt}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close fullscreen view"
              className="fixed top-3 right-3 sm:top-5 sm:right-5 z-[130] inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div
              className="w-full max-w-4xl flex flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2 rounded-full bg-white/10 p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setLightbox("video")}
                  className={`rounded-full px-4 py-1.5 font-semibold cursor-pointer transition-colors ${
                    lightbox === "video" ? "bg-[#f6c453] text-black" : "text-white hover:bg-white/10"
                  }`}
                >
                  Watch Reel
                </button>
                <button
                  type="button"
                  onClick={() => setLightbox("photo")}
                  className={`rounded-full px-4 py-1.5 font-semibold cursor-pointer transition-colors ${
                    lightbox === "photo" ? "bg-[#f6c453] text-black" : "text-white hover:bg-white/10"
                  }`}
                >
                  Inspect Photo
                </button>
              </div>

              {lightbox === "video" ? (
                <div
                  className={`relative overflow-hidden rounded-2xl bg-black border border-white/15 shadow-2xl ${
                    isWidescreen
                      ? "w-[min(92vw,840px)] aspect-video max-h-[70dvh]"
                      : "h-[min(70dvh,640px)] max-w-[90vw] aspect-[9/16]"
                  }`}
                >
                  {renderVideoElement(modalVideoRef, modalMuted, undefined, true, true)}
                  {item.audioSrc && (
                    <audio
                      ref={modalAudioRef}
                      src={item.audioSrc}
                      muted={modalMuted}
                      loop
                    />
                  )}
                  {(item.rotateVideo === -90 || item.crop16x9 || item.audioSrc) && (
                    <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={toggleModalPlay}
                        aria-label={modalPlaying ? "Pause video" : "Play video"}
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
                        aria-label={modalMuted ? "Unmute sound" : "Mute sound"}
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
              ) : (
                <div className="relative w-[min(92vw,720px)] h-[min(72dvh,640px)] rounded-2xl overflow-hidden bg-black border border-white/15">
                  <Image
                    src={item.photoSrc}
                    alt={item.photoAlt}
                    fill
                    sizes="90vw"
                    className="object-contain"
                  />
                </div>
              )}

              <p className="text-xs sm:text-sm text-white/85 text-center max-w-xl px-2">
                {item.heading} — <span className="text-[#f6c453]">{item.point}</span>
              </p>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
