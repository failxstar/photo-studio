import React from "react";
import Image from "next/image";
import { Instagram } from "lucide-react";
import { getBlurDataUrl } from "@/lib/blur";

interface InstaPost {
  id: string;
  mediaUrl: string;
  permalink: string;
  caption: string;
}

const FALLBACK_POSTS: InstaPost[] = [
  {
    id: "ig-1",
    mediaUrl: "/images/hero-wedding.webp",
    permalink: "https://www.instagram.com/avisstudiotirupur/p/DS2dIqDDzUG/?hl=en",
    caption: "Candlelit burgundy editorial portrait by @avisstudiotirupur",
  },
  {
    id: "ig-2",
    mediaUrl: "/images/triptych-left.webp",
    permalink: "https://www.instagram.com/avisstudiotirupur/p/DadtC1Hk2Y8/?hl=en",
    caption: "Sunlit Kanjeevaram bridal portrait — @avisstudiotirupur",
  },
  {
    id: "ig-3",
    mediaUrl: "/images/triptych-center.webp",
    permalink: "https://www.instagram.com/avisstudiotirupur/p/DeD8Fi1D-bk/?hl=en",
    caption: "Golden hour couple silhouette by Avis Studio Tiruppur",
  },
  {
    id: "ig-4",
    mediaUrl: "/images/service-portrait-clean.webp",
    permalink: "https://www.instagram.com/avisstudiotirupur/p/Dc2X0o-j3Pa/?hl=en",
    caption: "Fine-art studio portrait — Avis Photography Tiruppur",
  },
  {
    id: "ig-5",
    mediaUrl: "/images/service-baby.webp",
    permalink: "https://www.instagram.com/avisstudiotirupur/p/DTFrUXmjwX9/?hl=en",
    caption: "Creative baby & kids milestone shoot by @avisstudiotirupur",
  },
  {
    id: "ig-6",
    mediaUrl: "/images/edit-after.webp",
    permalink: "https://www.instagram.com/swastikk_boutique06/p/DguIJ0Ik4gG/?hl=en",
    caption: "Bridal saree & jewelry editorial by @avisstudiotirupur",
  },
];

async function fetchLiveInstagram(): Promise<InstaPost[]> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return FALLBACK_POSTS;

  try {
    const res = await fetch(
      `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&limit=6&access_token=${encodeURIComponent(
        token
      )}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return FALLBACK_POSTS;
    const json = (await res.json()) as {
      data?: Array<{
        id: string;
        caption?: string;
        media_url?: string;
        thumbnail_url?: string;
        permalink?: string;
      }>;
    };
    const items = (json.data || [])
      .filter((item) => item.media_url || item.thumbnail_url)
      .slice(0, 6)
      .map((item) => ({
        id: item.id,
        mediaUrl: item.thumbnail_url || item.media_url || "/images/gallery-wedding-1.webp",
        permalink:
          item.permalink || "https://www.instagram.com/avisstudiotirupur/?hl=en",
        caption: item.caption || "Avis Studio Tiruppur",
      }));

    return items.length > 0 ? items : FALLBACK_POSTS;
  } catch {
    return FALLBACK_POSTS;
  }
}

export async function InstagramFeed({
  handle,
  profileUrl,
}: {
  handle: string;
  profileUrl: string;
}) {
  const posts = await fetchLiveInstagram();
  const blur = getBlurDataUrl(10, 10);

  return (
    <section className="pt-14 pb-0 bg-[var(--bg-alabaster)]">
      <div className="container-editorial pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="font-label text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
            {handle}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl italic font-normal text-[var(--ink)]">
            be the first to see it
          </h2>
        </div>

        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-editorial-square"
        >
          <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
          Follow {handle}
        </a>
      </div>

      {/* Edge-to-edge 6-column Instagram grid matching reference sib-instagram */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[2px] bg-[var(--bg-alabaster)]">
        {posts.map((post) => (
          <a
            key={post.id}
            href={post.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square overflow-hidden bg-white"
          >
            <Image
              src={post.mediaUrl}
              alt={post.caption}
              fill
              sizes="(max-width: 640px) 50vw, 16vw"
              placeholder="blur"
              blurDataURL={blur}
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
