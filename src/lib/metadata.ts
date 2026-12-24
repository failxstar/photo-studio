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
};

export function pageMetadata({
  path, title, description, image, imageAlt, publishedTime,
}: PageInfo): Metadata {
  const canonical = new URL(path, getSiteUrl()).href;
  const images = [{
    url: new URL(image ?? "/images/og-preview.jpg", getSiteUrl()).href,
    alt: imageAlt ?? "Avis Studio wedding photography in Tiruppur",
  }];
  return {
    title,
    description,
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
