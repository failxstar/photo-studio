"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Download, Heart, Lock } from "lucide-react";
import type { PortalGallery } from "@/lib/cms";

export function ClientPortalView({ galleries }: { galleries: PortalGallery[] }) {
  const [code, setCode] = useState("");
  const [unlockedGallery, setUnlockedGallery] = useState<PortalGallery | null>(null);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    const match = galleries.find(
      (g) => g.accessCode.toUpperCase() === code.trim().toUpperCase()
    );
    if (!match) {
      setError("Incorrect gallery passcode. Try demo passcode: AVIS2026");
      return;
    }
    setError("");
    setUnlockedGallery(match);
  }

  function toggleFavorite(id: string) {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function handleDownloadAll() {
    if (!unlockedGallery) return;
    unlockedGallery.photos.forEach((p, idx) => {
      setTimeout(() => {
        const a = document.createElement("a");
        a.href = p.src;
        a.download = p.filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }, idx * 250);
    });
  }

  if (!unlockedGallery) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-[var(--border-hairline)] bg-white p-7 space-y-5">
        <div className="flex items-center gap-2 text-[var(--primary)]">
          <Lock className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
            Private Client Delivery
          </h2>
        </div>
        <p className="text-sm text-[var(--ink-muted)]">
          Enter the gallery passcode sent to your email/WhatsApp to view, favorite for album printing, and download high-resolution files. (Demo passcode: <strong>AVIS2026</strong>)
        </p>
        <form onSubmit={handleUnlock} className="space-y-3">
          <label htmlFor="portal-passcode" className="sr-only">
            Gallery Passcode
          </label>
          <input
            id="portal-passcode"
            type="text"
            required
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter passcode (e.g. AVIS2026)"
            className="w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-4 py-3 text-sm"
          />
          {error && <p className="text-xs text-red-700">{error}</p>}
          <button type="submit" className="btn-cta w-full text-sm">
            Unlock My Gallery
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">
            {unlockedGallery.title}
          </h2>
          <p className="text-sm text-[var(--ink-muted)]">
            {unlockedGallery.venue} • {unlockedGallery.eventDate} • Favorites selected:{" "}
            <strong>{favorites.size}</strong>
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleDownloadAll}
            className="btn-cta text-xs py-2.5 px-5"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download All ({unlockedGallery.photos.length} Files)
          </button>
          <button
            type="button"
            onClick={() => setUnlockedGallery(null)}
            className="btn-outline text-xs py-2.5 px-5"
          >
            Lock Gallery
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {unlockedGallery.photos.map((photo) => {
          const fav = favorites.has(photo.id);
          return (
            <div
              key={photo.id}
              className="rounded-2xl border border-[var(--border-hairline)] bg-white overflow-hidden"
            >
              <div className="relative aspect-[4/3] bg-[var(--bg-sand)]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-2">
                <span className="text-xs text-[var(--ink-muted)] truncate">
                  {photo.filename}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleFavorite(photo.id)}
                    aria-label={fav ? "Remove from album favorites" : "Add to album favorites"}
                    className={`rounded-full p-2 border cursor-pointer ${
                      fav
                        ? "border-[var(--accent-cta)] bg-[var(--accent-cta)] text-white"
                        : "border-[var(--border-hairline)] text-[var(--ink-muted)]"
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${fav ? "fill-white" : ""}`} />
                  </button>
                  <a
                    href={photo.src}
                    download={photo.filename}
                    aria-label={`Download ${photo.filename}`}
                    className="rounded-full p-2 border border-[var(--border-hairline)] text-[var(--ink)] hover:bg-[var(--bg-sand)]"
                  >
                    <Download className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
