import type { MetadataRoute } from "next";
import {
  getBlogPosts,
  getGalleries,
  getLocations,
  getPricing,
  getServices,
} from "@/lib/cms";
import { getSiteUrl } from "@/lib/schema";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  // A rebuild or a shoot date is not a content modification date.
  const page = (path: string, images: string[] = []) => ({
    url: `${baseUrl}${path}`,
    images: images.map((image) => `${baseUrl}${image}`),
  });
  return [
    page("/", ["/images/ig-extra-kerala-couple.webp"]),
    page("/about", ["/images/siva-avis-studio.webp"]),
    ...["/portfolio", "/services", "/pricing", "/reviews", "/blog", "/contact"].map((path) => page(path)),
    ...getPricing().packages.map((pkg) => page(`/packages/${pkg.id}`)),
    ...getServices().map((s) => page(`/services/${s.slug}`, [s.heroImage])),
    ...getLocations().map((l) => page(`/areas/${l.slug}`)),
    ...getGalleries().map((g) => page(`/portfolio/${g.slug}`, g.images.map((image) => image.src))),
    ...getBlogPosts().map((p) => page(`/blog/${p.slug}`, [p.coverImage])),
  ];
}
