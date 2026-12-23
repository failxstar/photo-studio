"use client";

import React from "react";
import Image from "next/image";
import { ExternalLink, Instagram } from "lucide-react";

const FALLBACK_POSTS = [
  {
    id: "ig1",
    caption: "Mirror reflections of royal silk brides",
    image: "/images/ig-col-33.webp",
    pos: "object-top",
    permalink: "https://www.instagram.com/avisstudiotirupur/?hl=en",
  },
  {
    id: "ig2",
    caption: "Orange & green pattu silk bridal stage portrait",
    image: "/images/ig-bridal-detail.webp",
    pos: "object-top",
    permalink: "https://www.instagram.com/avisstudiotirupur/?hl=en",
  },
  {
    id: "ig3",
    caption: "Warm diya-lit romantic wedding portrait",
    image: "/images/ig-col-51.webp",
    pos: "object-top",
    permalink: "https://www.instagram.com/avisstudiotirupur/?hl=en",
  },
  {
    id: "ig4",
    caption: "Only Us — monochrome engagement rings closeup",
    image: "/images/ig-col-59.webp",
    pos: "object-center",
    permalink: "https://www.instagram.com/avisstudiotirupur/?hl=en",
  },
  {
    id: "ig5",
    caption: "Smiling newlywed couple walking through ancient stone temple mandapam",
    image: "/images/ig-new-saree-couple-2.webp",
    pos: "object-top",
    permalink: "https://www.instagram.com/avisstudiotirupur/?hl=en",
  },
  {
    id: "ig6",
    caption: "South Indian silk saree bride outdoor botanical portrait",
    image: "/images/ig-extra-swastikk-bride.webp",
    pos: "object-top",
    permalink: "https://www.instagram.com/avisstudiotirupur/?hl=en",
  },
  {
    id: "ig7",
    caption: "Studio silk wedding couple portrait in vibrant blue light",
    image: "/images/ig-col-81.webp",
    pos: "object-top",
    permalink: "https://www.instagram.com/avisstudiotirupur/?hl=en",
  },
  {
    id: "ig8",
    caption: "Golden hour floral close-up couple frame",
    image: "/images/ig-col-89.webp",
    pos: "object-top",
    permalink: "https://www.instagram.com/avisstudiotirupur/?hl=en",
  },
  {
    id: "ig9",
    caption: "Golden backlit smoky silhouette reception couple",
    image: "/images/ig-couple-intimate.webp",
    pos: "object-center",
    permalink: "https://www.instagram.com/avisstudiotirupur/?hl=en",
  },
  {
    id: "ig10",
    caption: "Golden doorway playful toddler studio portrait",
    image: "/images/ig-col-72.webp",
    pos: "object-top",
    permalink: "https://www.instagram.com/avisstudiotirupur/?hl=en",
  },
  {
    id: "ig11",
    caption: "Maroon tulle gown fine-art kids portrait",
    image: "/images/ig-col-82.webp",
    pos: "object-top",
    permalink: "https://www.instagram.com/avisstudiotirupur/?hl=en",
  },
  {
    id: "ig12",
    caption: "Classical Bharatanatyam gold silk kids portrait",
    image: "/images/ig-col-86.webp",
    pos: "object-top",
    permalink: "https://www.instagram.com/avisstudiotirupur/?hl=en",
  },
];

export function InstagramFeed({
  blurDataUrl,
  handle = "@avisstudiotirupur",
  profileUrl = "https://www.instagram.com/avisstudiotirupur/?hl=en",
}: {
  blurDataUrl?: string;
  handle?: string;
  profileUrl?: string;
}) {
  return (
    <section
      className="py-12 sm:py-16 bg-[var(--bg-ivory)]"
      aria-labelledby="ig-feed-heading"
    >
      <div className="container-editorial space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="font-label text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)] inline-flex items-center gap-1.5">
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              {handle}
            </p>
            <h2
              id="ig-feed-heading"
              className="font-display text-3xl sm:text-4xl italic font-normal text-[var(--ink)]"
            >
              Fresh From Our Studio Instagram
            </h2>
          </div>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial-square"
          >
            Follow {handle}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {FALLBACK_POSTS.map((post) => (
            <a
              key={post.id}
              href={post.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-[4/5] rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-stone)] transition-all duration-300 hover:shadow-md"
              aria-label={`View Instagram post: ${post.caption}`}
            >
              <Image
                src={post.image}
                alt={post.caption}
                fill
                loading="eager"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                placeholder={blurDataUrl ? "blur" : "empty"}
                blurDataURL={blurDataUrl}
                className={`object-cover ${post.pos} transition-transform duration-500 group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                <span className="text-[11px] font-medium text-white line-clamp-2">
                  {post.caption}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
