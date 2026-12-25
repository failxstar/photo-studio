import type { Metadata } from "next";
import { getSiteUrl, siteName } from "./schema";

type PageInfo = {
  path: `/${string}`;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  video?: string;
  publishedTime?: string;
};

export function pageMetadata({
  path, title, description, image, imageAlt, publishedTime, video,
}: PageInfo): Metadata {
  const canonical = new URL(path, getSiteUrl()).href;
  const images = [{
    url: new URL(image ?? "/images/og-preview.jpg", getSiteUrl()).href,
    ...(!image ? { width: 1200, height: 630 } : {}),
    alt: imageAlt ?? "Avis Studio wedding photography in Tiruppur",
  }];
  return {
    title,
    description,
    category: "Photography Studio",
    alternates: { canonical },
    openGraph: {
      ...(video
        ? { type: "video.other", videos: [{ url: new URL(video, getSiteUrl()).href, type: "video/mp4" }] }
        : publishedTime ? { type: "article", publishedTime } : { type: "website" }),
      locale: "en_IN",
      siteName,
      url: canonical,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
