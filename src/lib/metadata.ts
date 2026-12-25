import type { Metadata } from "next";
import { getSiteUrl } from "./schema";
import studio from "../../content/cms/studio.json";

type PageInfo = {
  path: `/${string}`;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  publishedTime?: string;
  keywords?: string[];
};

export function pageMetadata({
  path, title, description, image, imageAlt, publishedTime, keywords,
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
    ...(keywords ? { keywords } : {}),
    category: "Photography Studio",
    alternates: { canonical },
    openGraph: {
      ...(publishedTime ? { type: "article", publishedTime } : { type: "website" }),
      locale: "en_IN",
      siteName: studio.brand.name,
      url: canonical,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
