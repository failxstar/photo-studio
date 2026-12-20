"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Lightbox, type LightboxImage } from "@/components/Lightbox";
import { trackEvent } from "@/lib/analytics";

export interface InstaPost {
  id: string;
  mediaUrl: string;
  permalink: string;
  caption: string;
  objectPos?: string;
}

export function InstagramGridClient({
  posts,
  blurDataUrl,
}: {
  posts: InstaPost[];
  blurDataUrl: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const lightboxImages: LightboxImage[] = posts.map((post) => ({
    src: post.mediaUrl,
    alt: post.caption,
    width: 1080,
    height: 1080,
    caption: post.caption,
    permalink: post.permalink,
  }));

  return (
    <>
      <div className="grid grid-cols-3 lg:grid-cols-6 gap-[2px] bg-[var(--bg-alabaster)]">
        {posts.map((post, idx) => (
          <button
            key={post.id}
            type="button"
            onClick={() => {
              setActiveIndex(idx);
              trackEvent("gallery_view", {
                gallery: "instagram_home_grid",
                photo_id: post.id,
              });
            }}
            aria-label={`View photo: ${post.caption}`}
            className="group relative aspect-square overflow-hidden bg-white cursor-pointer"
          >
            <Image
              src={post.mediaUrl}
              alt={post.caption}
              fill
              sizes="(max-width: 1024px) 33vw, 16vw"
              placeholder="blur"
              blurDataURL={blurDataUrl}
              className={`object-cover ${post.objectPos || "object-top"} transition-transform duration-500 group-hover:scale-105`}
            />
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <Lightbox
          images={lightboxImages}
          initialIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </>
  );
}
