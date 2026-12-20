import fs from "fs";
import path from "path";
import matter from "gray-matter";

const CONTENT_ROOT = path.join(process.cwd(), "content");
const CMS_DIR = path.join(CONTENT_ROOT, "cms");
const BLOG_DIR = path.join(CONTENT_ROOT, "blog");

export interface StudioConfig {
  brand: {
    name: string;
    legalName: string;
    owner?: string;
    tagline: string;
    vision?: string;
    websiteDisplay?: string;
    establishedYear: number;
    yearsInBusiness: string;
    clientsServed: string;
    googleRating: number;
    googleReviewCount: number;
    googleReviewUrl: string;
    instagramHandle: string;
    instagramUrl: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string;
    email: string;
    responsePromise: string;
    availabilityNotice: string;
    address: {
      street: string;
      city: string;
      state: string;
      postalCode: string;
      country: string;
      landmark: string;
      mapEmbedQuery: string;
      directionsUrl: string;
    };
    hours: string[];
    serviceAreas: string[];
    priceRange: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    videoUrl: string;
    fallbackImage: string;
    fallbackAlt: string;
  };
  trustBar: { label: string; value: string }[];
  equipment?: string[];
  howItWorks: { step: string; title: string; description: string }[];
  beforeAfter: {
    title: string;
    subtitle: string;
    beforeImage: string;
    afterImage: string;
    beforeLabel: string;
    afterLabel: string;
  };
  credentials: string[];
  homeFaqs: { question: string; answer: string }[];
  leadMagnet: {
    title: string;
    subtitle: string;
    buttonText: string;
    badge: string;
  };
  brandVoiceNote: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  startingPrice: string;
  heroImage: string;
  heroAlt: string;
  summary: string;
  whoItsFor: string;
  whatsIncluded: string[];
  process: { title: string; detail: string }[];
  localExamples: string[];
  faqs: { question: string; answer: string }[];
}

export interface LocationItem {
  slug: string;
  city: string;
  regionLabel: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  intro: string;
  neighborhoods: string[];
  popularVenues: string[];
  travelNote: string;
  localHighlight: string;
}

export interface PricingData {
  currency: string;
  urgencyNote: string;
  packages: {
    id: string;
    name: string;
    subtitle: string;
    price: string;
    priceNote: string;
    hours: string;
    popular: boolean;
    deliverables: string[];
    ctaLabel: string;
  }[];
  addons: { name: string; price: string }[];
  faqs: { question: string; answer: string }[];
}

export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface GalleryItem {
  slug: string;
  title: string;
  coupleNames: string;
  category: string;
  location: string;
  venue: string;
  date: string;
  coverImage: string;
  coverAlt: string;
  width: number;
  height: number;
  featured: boolean;
  challenge: string;
  result: string;
  storyIntro: string;
  images: GalleryImage[];
}

export interface ReviewItem {
  id: string;
  reviewer: string;
  location: string;
  service: string;
  rating: number;
  source: string;
  date: string;
  quote: string;
  photo?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  excerpt: string;
  relatedService: string;
  relatedArea: string;
  readingTime: string;
  content: string;
}

export interface PortalGallery {
  id: string;
  title: string;
  accessCode: string;
  eventDate: string;
  venue: string;
  expiresOn: string;
  photos: {
    id: string;
    filename: string;
    src: string;
    alt: string;
  }[];
}

function readJson<T>(filename: string): T {
  const fullPath = path.join(CMS_DIR, filename);
  const raw = fs.readFileSync(fullPath, "utf8");
  return JSON.parse(raw) as T;
}

export function getStudioConfig(): StudioConfig {
  return readJson<StudioConfig>("studio.json");
}

export function getServices(): ServiceItem[] {
  return readJson<ServiceItem[]>("services.json");
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return getServices().find((s) => s.slug === slug);
}

export function getLocations(): LocationItem[] {
  return readJson<LocationItem[]>("locations.json");
}

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return getLocations().find((l) => l.slug === slug);
}

export function getPricing(): PricingData {
  return readJson<PricingData>("pricing.json");
}

export function getGalleries(): GalleryItem[] {
  return readJson<GalleryItem[]>("galleries.json");
}

export function getGalleryBySlug(slug: string): GalleryItem | undefined {
  return getGalleries().find((g) => g.slug === slug);
}

export function getReviews(): ReviewItem[] {
  return readJson<ReviewItem[]>("reviews.json");
}

export function getBookedDates(): string[] {
  const data = readJson<{ bookedDates: string[] }>("availability.json");
  return data.bookedDates;
}

export function getPortalGalleries(): PortalGallery[] {
  const data = readJson<{ galleries: PortalGallery[] }>("portal.json");
  return data.galleries;
}

function computeReadingTime(markdown: string): string {
  const words = markdown.trim().split(/\s+/).length;
  const mins = Math.max(2, Math.ceil(words / 200));
  return `${mins} min read`;
}

export function getBlogPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  const posts = files.map((file) => {
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const slug = (data.slug as string) || file.replace(/\.mdx?$/, "");

    return {
      slug,
      title: String(data.title || "Untitled Article"),
      category: String(data.category || "Guides"),
      date: String(data.date || "2026-01-01"),
      author: String(data.author || "Avis Studio Team"),
      coverImage: String(data.coverImage || "/images/gallery-wedding-1.webp"),
      coverAlt: String(data.coverAlt || ""),
      excerpt: String(data.excerpt || ""),
      relatedService: String(data.relatedService || "wedding-photography"),
      relatedArea: String(data.relatedArea || "tiruppur"),
      readingTime: computeReadingTime(content),
      content,
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getBlogPosts().find((p) => p.slug === slug);
}
