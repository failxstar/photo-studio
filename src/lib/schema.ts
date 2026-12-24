import type { BlogPost, GalleryItem, PricingData, ServiceItem, StudioConfig } from "./cms";

export function getSiteUrl(): string {
  // Keep preview deployments and www aliases out of all public URLs.
  return "https://avisstudio.in";
}

export function buildWebsiteSchema(studio: StudioConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${getSiteUrl()}/#website`,
    name: studio.brand.name,
    alternateName: studio.brand.legalName,
    url: `${getSiteUrl()}/`,
    inLanguage: "en-IN",
    publisher: { "@id": `${getSiteUrl()}/#business` },
  };
}

export function buildLocalBusinessSchema(studio: StudioConfig) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#business`,
    name: studio.brand.name,
    alternateName: studio.brand.legalName,
    description: "Photography studio in Kumar Nagar, Tiruppur for weddings, films, family portraits, garment photography and album printing.",
    slogan: studio.brand.tagline,
    url: `${siteUrl}/`,
    telephone: studio.brand.phoneHref.replace(/^tel:/, ""),
    email: studio.brand.email,
    priceRange: studio.brand.priceRange,
    foundingDate: String(studio.brand.establishedYear),
    image: `${siteUrl}/images/ig-extra-kerala-couple.webp`,
    logo: `${siteUrl}/images/avis-logo.webp`,
    hasMap: studio.brand.address.directionsUrl,
    sameAs: [studio.brand.instagramUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: studio.brand.address.street,
      addressLocality: studio.brand.address.city,
      addressRegion: studio.brand.address.state,
      postalCode: studio.brand.address.postalCode,
      addressCountry: studio.brand.address.country,
    },
    areaServed: studio.brand.serviceAreas.map((area) =>
      area === "All Over Tamil Nadu"
        ? { "@type": "State", name: "Tamil Nadu" }
        : { "@type": "City", name: area }
    ),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:30",
        closes: "20:30",
      },
    ],
  };
}

export function buildServiceSchema(service: ServiceItem) {
  const url = `${getSiteUrl()}/services/${service.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name: service.title,
    description: service.summary,
    image: `${getSiteUrl()}${service.heroImage}`,
    provider: { "@id": `${getSiteUrl()}/#business` },
    areaServed: { "@type": "City", name: "Tiruppur" },
  };
}

export function buildPackageSchema(pkg: PricingData["packages"][number], currency: string) {
  const url = `${getSiteUrl()}/packages/${pkg.id}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    url,
    name: pkg.name,
    serviceType: "Wedding photography and videography",
    description: pkg.subtitle,
    provider: { "@id": `${getSiteUrl()}/#business` },
    offers: {
      "@type": "Offer",
      url,
      price: pkg.price.replace(/[₹,]/g, ""),
      priceCurrency: currency,
    },
  };
}

export function buildGallerySchema(gallery: GalleryItem) {
  const url = `${getSiteUrl()}/portfolio/${gallery.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    url,
    name: gallery.title,
    description: gallery.storyIntro,
    image: gallery.images.map((photo) => ({
      "@type": "ImageObject",
      contentUrl: `${getSiteUrl()}${photo.src}`,
      name: photo.alt,
      caption: photo.caption,
      creator: { "@id": `${getSiteUrl()}/#business` },
    })),
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function buildArticleSchema(post: BlogPost, studio: StudioConfig) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `${siteUrl}${post.coverImage}`,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: post.author,
      url: `${siteUrl}/about`,
    },
    publisher: {
      "@id": `${siteUrl}/#business`,
      "@type": "Organization",
      name: studio.brand.name,
    },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
