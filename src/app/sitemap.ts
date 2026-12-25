import type { MetadataRoute } from "next";
import {
  getBlogPosts,
  getGalleries,
  getLocations,
  getPricing,
  getServices,
} from "@/lib/cms";
import { getSiteUrl } from "@/lib/schema";
import media from "../../content/cms/portfolio-media.json";
import { films } from "@/lib/films";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const page = (
    path: string,
    {
      images = [],
      priority = 0.8,
      changeFrequency = "monthly",
    }: {
      images?: string[];
      priority?: number;
      changeFrequency?: MetadataRoute.Sitemap[number]["changeFrequency"];
    } = {}
  ) => ({
    url: `${baseUrl}${path}`,
    changeFrequency,
    priority,
    images: images.map((image) => `${baseUrl}${image}`),
  });

  return [
    page("/", {
      images: [
        "/images/ig-extra-kerala-couple.webp",
        "/images/ig-extra-garland-bride.webp",
        "/images/ig-extra-sisters-moon.webp",
        "/images/ig-col-90.webp",
        "/images/service-editing.webp",
      ],
      priority: 1.0,
      changeFrequency: "weekly",
    }),
    page("/pricing", { priority: 0.9, changeFrequency: "weekly" }),
    page("/services", { priority: 0.9, changeFrequency: "monthly" }),
    page("/portfolio", {
      images: [
        ...media.slice(0, 8).filter((item) => !item.video).map((item) => item.src),
        ...getGalleries().map((gallery) => gallery.coverImage),
      ],
      priority: 0.9,
      changeFrequency: "weekly",
    }),
    page("/reviews", { priority: 0.85, changeFrequency: "weekly" }),
    page("/blog", { priority: 0.8, changeFrequency: "weekly" }),
    page("/films", { changeFrequency: "weekly" }),
    ...films.map((film) => page(film.path, { images: [film.poster] })),
    page("/about", { images: ["/images/siva-avis-studio.webp"], priority: 0.7, changeFrequency: "monthly" }),
    page("/contact", { priority: 0.85, changeFrequency: "monthly" }),
    ...getPricing().packages.map((pkg) =>
      page(`/packages/${pkg.id}`, { priority: 0.9, changeFrequency: "monthly" })
    ),
    ...getServices().map((s) =>
      page(`/services/${s.slug}`, { images: [s.heroImage], priority: 0.9, changeFrequency: "monthly" })
    ),
    ...getLocations().map((l) =>
      page(`/areas/${l.slug}`, { priority: 0.85, changeFrequency: "monthly" })
    ),
    ...getGalleries().map((g) =>
      page(`/portfolio/${g.slug}`, {
        images: g.images.map((image) => image.src),
        priority: 0.8,
        changeFrequency: "monthly",
      })
    ),
    ...getBlogPosts().map((p) =>
      page(`/blog/${p.slug}`, { images: [p.coverImage], priority: 0.8, changeFrequency: "monthly" })
    ),
  ];
}
