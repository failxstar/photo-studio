import { BlogPost, ReviewItem, StudioConfig } from "./cms";

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "https://photo-studio-iiu9.vercel.app";
}

export function buildLocalBusinessSchema(studio: StudioConfig, reviews: ReviewItem[]) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${siteUrl}/#business`,
    name: studio.brand.name,
    alternateName: studio.brand.legalName,
    description: studio.brand.tagline,
    url: siteUrl,
    telephone: studio.brand.phoneDisplay,
    email: studio.brand.email,
    priceRange: studio.brand.priceRange,
    foundingDate: String(studio.brand.establishedYear),
    image: `${siteUrl}${studio.hero.fallbackImage}`,
    sameAs: [studio.brand.instagramUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: studio.brand.address.street,
      addressLocality: studio.brand.address.city,
      addressRegion: studio.brand.address.state,
      postalCode: studio.brand.address.postalCode,
      addressCountry: studio.brand.address.country,
    },
    areaServed: studio.brand.serviceAreas.map((area) => ({
      "@type": "City",
      name: area,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: studio.brand.googleRating,
      reviewCount: studio.brand.googleReviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    review: reviews.slice(0, 4).map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.reviewer },
      datePublished: r.date,
      reviewBody: r.quote,
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: 5,
      },
    })),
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
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${siteUrl}${post.coverImage}`,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: studio.brand.name,
    },
    publisher: {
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
