import type {
  BlogPost,
  GalleryItem,
  LocationItem,
  PricingData,
  ReviewItem,
  ServiceItem,
  StudioConfig,
} from "./cms";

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
    alternateName: [
      studio.brand.legalName,
      "Avis Photo Studio Tiruppur",
      "அவிஸ் ஸ்டுடியோ",
    ],
    description:
      "Full-service photo studio on 60 Feet Road, Kumar Nagar, Tiruppur for wedding photography, candid photos, studio portraits, passport photos, photo framing, photo editing, commercial garment shoots, and HD album printing across Tamil Nadu.",
    slogan: studio.brand.tagline,
    url: `${siteUrl}/`,
    telephone: studio.brand.phoneHref.replace(/^tel:/, ""),
    email: studio.brand.email,
    priceRange: studio.brand.priceRange,
    foundingDate: String(studio.brand.establishedYear),
    founder: studio.brand.owner
      ? { "@type": "Person", name: studio.brand.owner }
      : undefined,
    image: `${siteUrl}/images/ig-extra-kerala-couple.webp`,
    logo: `${siteUrl}/images/avis-logo.webp`,
    hasMap: studio.brand.address.directionsUrl,
    sameAs: [studio.brand.instagramUrl],
    geo: {
      "@type": "GeoCoordinates",
      latitude: 11.1217165,
      longitude: 77.3340158,
    },
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Bank Transfer",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: studio.brand.phoneHref.replace(/^tel:/, ""),
      contactType: "customer service",
      areaServed: "IN-TN",
      availableLanguage: ["Tamil", "English"],
    },
    knowsAbout: [
      "Photo Studio Services",
      "Wedding Photography",
      "Candid Wedding Photography",
      "Traditional Videography",
      "Passport Photos",
      "Photo Framing and Lamination",
      "Photo Editing and Old Photo Restoration",
      "Baby, Kids & Newborn Photo Studio",
      "Commercial & Garment Photo Shoot Tiruppur",
      "HD Wedding Photo Album Printing",
    ],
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

export function buildPackageSchema(
  pkg: PricingData["packages"][number],
  currency: string,
  image?: string
) {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/packages/${pkg.id}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    url,
    name: pkg.name,
    serviceType: "Wedding photography and videography",
    description: pkg.subtitle,
    ...(image ? { image: `${siteUrl}${image}` } : {}),
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: { "@type": "State", name: "Tamil Nadu" },
    offers: {
      "@type": "Offer",
      url,
      price: pkg.price.replace(/[₹,]/g, ""),
      priceCurrency: currency,
      availability: "https://schema.org/InStock",
    },
  };
}

export function buildOfferCatalogSchema(
  pricing: PricingData,
  studio: StudioConfig
) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `${studio.brand.name} Wedding Photography Packages`,
    url: `${siteUrl}/pricing`,
    itemListElement: pricing.packages.map((pkg, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Offer",
        name: pkg.name,
        description: pkg.subtitle,
        url: `${siteUrl}/packages/${pkg.id}`,
        price: pkg.price.replace(/[₹,]/g, ""),
        priceCurrency: pricing.currency,
        availability: "https://schema.org/InStock",
      },
    })),
  };
}

export function buildReviewsSchema(reviews: ReviewItem[], studio: StudioConfig) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Verified Google Reviews for ${studio.brand.name}`,
    url: `${siteUrl}/reviews`,
    itemListElement: reviews.map((rev, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Review",
        author: { "@type": "Person", name: rev.reviewer },
        datePublished: rev.date,
        reviewBody: rev.quote,
        reviewRating: {
          "@type": "Rating",
          ratingValue: rev.rating,
          bestRating: 5,
          worstRating: 1,
        },
        itemReviewed: { "@id": `${siteUrl}/#business` },
      },
    })),
  };
}

export function buildServicesListSchema(services: ServiceItem[]) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Avis Studio Photography & Printing Services",
    url: `${siteUrl}/services`,
    itemListElement: services.map((s, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: s.title,
      url: `${siteUrl}/services/${s.slug}`,
    })),
  };
}

export function buildCollectionSchema(
  title: string,
  description: string,
  path: string,
  galleries: GalleryItem[]
) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: `${siteUrl}${path}`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: galleries.map((g, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: g.title,
        url: `${siteUrl}/portfolio/${g.slug}`,
      })),
    },
  };
}

export function buildAboutPageSchema(studio: StudioConfig) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${studio.brand.name}`,
    url: `${siteUrl}/about`,
    mainEntity: { "@id": `${siteUrl}/#business` },
  };
}

export function buildAreaServiceSchema(
  location: LocationItem,
  studio: StudioConfig
) {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/areas/${location.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name: `Wedding Photography & Photo Studio Coverage in ${location.city}`,
    serviceType: "Wedding Photography, Candid Cinema & Studio Portraits",
    description: location.seoDescription,
    image: `${siteUrl}/images/ig-extra-kerala-couple.webp`,
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: {
      "@type": "City",
      name: location.city,
      containedInPlace: { "@type": "State", name: studio.brand.address.state },
    },
  };
}

export function buildVideoReelsSchema(studio: StudioConfig) {
  const siteUrl = getSiteUrl();
  const reels = [
    {
      name: "Grand Tamil Muhurtham & Flower Shower Film — AVIS STUDIO",
      description:
        "Full stage choreography, auspicious South Indian muhurtham rituals, and cinema lighting by Avis Studio Tiruppur.",
      thumbnailUrl: `${siteUrl}/images/reel-wed-grand-poster.webp`,
      contentUrl: `${siteUrl}/videos/reel-wed-grand.mp4`,
      duration: "PT1M12S",
    },
    {
      name: "Traditional Silk Bridal Portrait Reel — AVIS STUDIO",
      description:
        "Warm golden temple lamps and classic South Indian bridal jewellery portrait reel by Avis Studio.",
      thumbnailUrl: `${siteUrl}/images/reel-traditional-bride-poster.webp`,
      contentUrl: `${siteUrl}/videos/reel-traditional-bride.mp4`,
      duration: "PT13S",
    },
    {
      name: "Bridal Lehenga & Mehndi Cinema Film — AVIS STUDIO",
      description:
        "Slow-motion silk embroidery and candid bridal moments captured in Tamil Nadu.",
      thumbnailUrl: `${siteUrl}/images/reel-wed-extra-37s-poster.webp`,
      contentUrl: `${siteUrl}/videos/reel-wed-extra-37s.mp4`,
      duration: "PT37S",
    },
    {
      name: "Courtyard Silk & Veshti Wedding Walk — AVIS STUDIO",
      description:
        "Dynamic courtyard couple entrance and traditional South Indian wedding cinema.",
      thumbnailUrl: `${siteUrl}/images/reel-wed-celebration-clip-poster.webp`,
      contentUrl: `${siteUrl}/videos/reel-wed-celebration-clip.mp4`,
      duration: "PT11S",
    },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${studio.brand.name} Wedding & Studio Cinema Reels`,
    itemListElement: reels.map((reel, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "VideoObject",
        name: reel.name,
        description: reel.description,
        thumbnailUrl: reel.thumbnailUrl,
        contentUrl: reel.contentUrl,
        uploadDate: "2026-10-01T00:00:00+05:30",
        duration: reel.duration,
        publisher: { "@id": `${siteUrl}/#business` },
      },
    })),
  };
}

export function buildContactPageSchema(studio: StudioConfig) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact & Book ${studio.brand.name}`,
    url: `${siteUrl}/contact`,
    mainEntity: { "@id": `${siteUrl}/#business` },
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
