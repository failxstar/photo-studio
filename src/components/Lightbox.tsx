"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { GalleryImage } from "@/lib/cms";

export interface LightboxImage extends Pick<GalleryImage, "src" | "alt" | "caption"> {
  permalink?: string;
  video?: string;
}

export function Lightbox({
  images,
  initialIndex,
  onClose,
}: {
  images: LightboxImage[];
  initialIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initialIndex);
  const [zoomed, setZoomed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = images[index];
  const hasVideos = images.some((image) => image.video);
  const [failedVideo, setFailedVideo] = useState<string>();

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const trigger = document.activeElement;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    return () => {
      element.close();
      document.body.style.overflow = previous;
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);

  const next = useCallback(() => {
    setZoomed(false);
    setIndex((i) => (i + 1) % images.length);
  }, [images.length]);

  const prev = useCallback(() => {
    setZoomed(false);
    setIndex((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLVideoElement) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      if (current?.video) return;
      if (e.key === "+" || e.key === "=") setZoomed(true);
      if (e.key === "-") setZoomed(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, current?.video]);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(next, 3500);
    return () => clearInterval(id);
  }, [playing, next]);

  if (!current) return null;

  return (
    <dialog
      ref={dialog}
      onCancel={onClose}
      aria-label="Gallery viewer"
      className="fixed inset-0 m-0 h-dvh w-full max-h-none max-w-none bg-black/95 backdrop:bg-transparent text-white open:flex flex-col justify-between p-4 sm:p-6 animate-page-enter"
      onTouchStart={(e) => {
        touchStartX.current = e.target instanceof HTMLVideoElement ? null : e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        if (delta > 50) prev();
        if (delta < -50) next();
        touchStartX.current = null;
      }}
    >
      {/* Top Toolbar */}
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm text-white/80">
          {index + 1} / {images.length}
        </span>

        <div className="flex items-center gap-2">
          {!current.video && (
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-medium"
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
            >
              {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              <span className="hidden sm:inline">{zoomed ? "Reset Zoom" : "Zoom"}</span>
            </button>
          )}

          {!hasVideos && (
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-medium"
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span className="hidden sm:inline">{playing ? "Pause" : "Slideshow"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 p-2.5"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="relative min-h-0 flex-1 my-4 flex items-center justify-center overflow-hidden">
        <button
          type="button"
          onClick={prev}
          aria-label={hasVideos ? "Previous item" : "Previous photo"}
          className="absolute left-2 sm:left-4 z-10 rounded-full bg-black/55 hover:bg-black/80 p-3 text-white border border-white/20"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        {current.video ? (
          failedVideo === current.video ? (
            <p role="alert" className="px-16 text-center">This reel couldn’t play in your browser.</p>
          ) : (
            <video
              key={current.video}
              src={current.video}
              poster={current.src}
              aria-label={current.alt}
              className="max-h-full max-w-full object-contain"
              controls
              playsInline
              muted
              autoPlay
              onError={() => setFailedVideo(current.video)}
            />
          )
        ) : (
          <div
            className={`relative h-full w-full max-w-5xl transition-transform duration-300 ${
              zoomed ? "scale-125 cursor-zoom-out" : "scale-100 cursor-zoom-in"
            }`}
            onClick={() => setZoomed((z) => !z)}
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="95vw"
              className="object-contain"
            />
          </div>
        )}

        <button
          type="button"
          onClick={next}
          aria-label={hasVideos ? "Next item" : "Next photo"}
          className="absolute right-2 sm:right-4 z-10 rounded-full bg-black/55 hover:bg-black/80 p-3 text-white border border-white/20"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Caption & optional Instagram link */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-center text-sm text-white/80 max-w-2xl mx-auto">
        <span>{current.caption || current.alt}</span>
        {current.permalink && (
          <a
            href={current.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-white/30 px-3.5 py-1 text-xs font-medium text-[#f6c453] hover:bg-white hover:text-black transition-colors no-underline shrink-0"
          >
            View on Instagram →
          </a>
        )}
      </div>
    </dialog>
  );
}
