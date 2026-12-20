import React from "react";
import { Instagram } from "lucide-react";
import { getBlurDataUrl } from "@/lib/blur";
import { InstagramGridClient, type InstaPost } from "@/components/InstagramGridClient";

const FALLBACK_POSTS: InstaPost[] = [
  {
    id: "ig-1",
    mediaUrl: "/images/ig-bride-mustard.webp",
    permalink: "https://www.instagram.com/avisstudiotirupur/p/Dd9sGXcE47a/?hl=en",
    caption: "Mustard and green Kanjeevaram silk bridal portrait",
  },
  {
    id: "ig-2",
    mediaUrl: "/images/ig-bride-pastel.webp",
    permalink: "https://www.instagram.com/avisstudiotirupur/p/Dd9u92gk5lq/?hl=en",
    caption: "Pastel & gold studio portrait in natural blue window light",
  },
  {
    id: "ig-3",
    mediaUrl: "/images/ig-kid-bluegown.webp",
    permalink: "https://www.instagram.com/avisstudiotirupur/p/DS2ZjrjDyya/?hl=en",
    caption: "Kids royal blue gown portrait inside AVIS STUDIO",
    objectPos: "object-[center_30%]",
  },
  {
    id: "ig-4",
    mediaUrl: "/images/ig-bride-jhumka.webp",
    permalink: "https://www.instagram.com/swastikk_boutique06/p/Dbut_1SE_0B/?hl=en",
    caption: "Temple courtyard half-saree ceremony portrait",
  },
  {
    id: "ig-5",
    mediaUrl: "/images/ig-kid-ladder.webp",
    permalink: "https://www.instagram.com/avisstudiotirupur/p/DS2ZxMtj3fv/?hl=en",
    caption: "Kids traditional pink pavadai studio shoot",
    objectPos: "object-[center_28%]",
  },
  {
    id: "ig-6",
    mediaUrl: "/images/ig-boy-chair.webp",
    permalink: "https://www.instagram.com/avisstudiotirupur/p/DSfL0r-j4J2/?hl=en",
    caption: "Couple maternity portrait at AVIS STUDIO Tiruppur",
  },
  {
    id: "ig-7",
    mediaUrl: "/images/ig-bride-moody.webp",
    permalink: "https://www.instagram.com/avisstudiotirupur/p/Dd4wBCLE5-L/?hl=en",
    caption: "Warm sunlit reception gown bridal portrait",
  },
  {
    id: "ig-8",
    mediaUrl: "/images/ig-newborn-family.webp",
    permalink: "https://www.instagram.com/avisstudiotirupur/p/DSkLp7UD1hP/?hl=en",
    caption: "Father and newborn baby portrait in studio",
  },
  {
    id: "ig-9",
    mediaUrl: "/images/ig-maternity-bangle.webp",
    permalink: "https://www.instagram.com/avisstudiotirupur/reel/DbBO4JIPyUy/?hl=en",
    caption: "Black-and-white bangle ceremony maternity frame",
  },
  {
    id: "ig-10",
    mediaUrl: "/images/service-portrait-clean.webp",
    permalink: "https://www.instagram.com/avisstudiotirupur/p/Dc2X0o-j3Pa/?hl=en",
    caption: "Traditional pavadai fine-art studio child portrait",
  },
  {
    id: "ig-11",
    mediaUrl: "/images/service-baby.webp",
    permalink: "https://www.instagram.com/avisstudiotirupur/p/DTFrUXmjwX9/?hl=en",
    caption: "Creative baby studio portrait — @avisstudiotirupur",
  },
  {
    id: "ig-12",
    mediaUrl: "/images/gallery-wedding-4.webp",
    permalink: "https://www.instagram.com/avisstudiotirupur/?hl=en",
    caption: "Evening reception bridal portrait — AVIS STUDIO Tiruppur",
    objectPos: "object-[center_18%]",
  },
];

async function fetchLiveInstagram(): Promise<InstaPost[]> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return FALLBACK_POSTS;

  try {
    const res = await fetch(
      `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&limit=12&access_token=${encodeURIComponent(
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
      .slice(0, 12)
      .map((item) => ({
        id: item.id,
        mediaUrl: item.thumbnail_url || item.media_url || "/images/ig-bride-closeup.webp",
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
    <section className="pt-12 pb-0 bg-[var(--bg-alabaster)]">
      <div className="container-editorial pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="font-label text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
            {handle}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl italic font-normal text-[var(--ink)]">
            More Photos From Instagram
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

      {/* 3x4 mobile grid / 6x2 desktop grid with instant Lightbox preview */}
      <InstagramGridClient posts={posts} blurDataUrl={blur} />
    </section>
  );
}
