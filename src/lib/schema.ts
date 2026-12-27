import type {
  BlogPost,
  GalleryItem,
  LocationItem,
  PricingData,
  ServiceItem,
  StudioConfig,
} from "./cms";

export function getSiteUrl(): string {
  // Keep preview deployments and www aliases out of all public URLs.
  return "https://avisstudio.in";
}

export const siteName = "Avis Studio";
const localName = `${siteName} Tiruppur`;

export function buildWebsiteSchema(studio: StudioConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${getSiteUrl()}/#website`,
    name: siteName,
    alternateName: [localName, studio.brand.legalName, "avisstudio.in"],
    url: `${getSiteUrl()}/`,
    inLanguage: "en-IN",
    publisher: { "@id": `${getSiteUrl()}/#business` },
  };
}

export function buildImageObjectSchema({
  contentUrl,
  name,
  caption,
}: {
  contentUrl: string;
  name?: string;
  caption?: string;
}) {
  const siteUrl = getSiteUrl();
  return {
    "@type": "ImageObject",
    contentUrl,
    url: contentUrl,
    ...(name ? { name } : {}),
    ...(caption ? { caption } : {}),
    creator: {
      "@type": "Organization",
      "@id": `${siteUrl}/#business`,
      name: siteName,
      url: `${siteUrl}/`,
    },
    creditText: `${siteName} Tiruppur`,
    copyrightNotice: "© 2026 AVIS STUDIO — AVIS Photography & Digital Studio",
    license: `${siteUrl}/about#license`,
    acquireLicensePage: `${siteUrl}/contact`,
  };
}

export function buildHomePageSchema(page: { title: string; description: string }) {
  const url = `${getSiteUrl()}/`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#homepage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${url}#website` },
    mainEntity: { "@id": `${url}#business` },
    about: { "@id": `${url}#business` },
    primaryImageOfPage: buildImageObjectSchema({
      contentUrl: `${url}images/ig-extra-kerala-couple.webp`,
      name: page.title,
    }),
  };
}

export function buildLocalBusinessSchema(studio: StudioConfig) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#business`,
    name: siteName,
    legalName: studio.brand.legalName,
    alternateName: [
      localName,
      "Avis Studio Tirupur",
      "Avis Photo Studio Tiruppur",
      "Avis Photo Studio Tirupur",
      "Avis Studio Thiruppur",
      "Avis Photography",
      "அவிஸ் ஸ்டுடியோ",
      "அவிஸ் ஸ்டுடியோ திருப்பூர்",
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
      ? {
          "@type": "Person",
          "@id": `${siteUrl}/about#founder`,
          name: studio.brand.owner,
          jobTitle: "Founder and lead photographer",
          url: `${siteUrl}/about`,
          image: `${siteUrl}/images/siva-avis-studio.webp`,
          worksFor: { "@id": `${siteUrl}/#business` },
        }
      : undefined,
    image: `${siteUrl}/images/ig-extra-kerala-couple.webp`,
    logo: `${siteUrl}/images/avis-logo.webp`,
    hasMap: studio.brand.address.directionsUrl,
    sameAs: [studio.brand.address.directionsUrl, studio.brand.instagramUrl.split("?")[0]],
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
      "Digital Photo Studio",
      "Wedding Photography",
      "Candid Wedding Photography",
      "Traditional Wedding Videography",
      "Candid Wedding Videography",
      "Engagement & Reception Photography",
      "Pre-Wedding & Post-Wedding Photography",
      "Baby Shower, Valaikappu & Puberty Ceremony Photography",
      "Instant Passport & Visa Photos",
      "Family, Kids & Individual Studio Portraits",
      "Newborn & Maternity Photoshoot",
      "Photo Framing and Lamination",
      "Photo Editing and Old Photo Restoration",
      "Commercial, Garment, Hosiery & Textile Photography",
      "Industrial & Factory Photography",
      "Showroom, Branding & Corporate Event Photography",
      "HD Layflat Wedding Photo Album Printing",
      "Customized Photo Gifts & Calendar Printing",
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
    "@id": `${siteUrl}/about#page`,
    name: `About ${localName}`,
    url: `${siteUrl}/about`,
    isPartOf: { "@id": `${siteUrl}/#website` },
    mentions: studio.brand.owner ? { "@id": `${siteUrl}/about#founder` } : undefined,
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
    name: location.headline,
    serviceType: "Wedding Photography, Candid Cinema & Studio Portraits",
    description: location.seoDescription,
    image: `${siteUrl}/images/ig-extra-kerala-couple.webp`,
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: location.city.split(" & ").map((city) => ({
      "@type": "City",
      name: city,
      containedInPlace: { "@type": "State", name: studio.brand.address.state },
    })),
  };
}

export function buildVideoSchema(film: import("./films").Film) {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${film.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${url}#video`,
    url,
    mainEntityOfPage: url,
    name: film.title,
    description: film.description,
    thumbnailUrl: `${siteUrl}${film.poster}`,
    contentUrl: `${siteUrl}${film.src}`,
    datePublished: film.date,
    uploadDate: film.uploadDate,
    duration: `PT${film.seconds}S`,
    isAccessibleForFree: true,
    publisher: { "@id": `${siteUrl}/#business` },
  };
}

export function buildContactPageSchema(studio: StudioConfig) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${siteUrl}/contact#page`,
    name: `Contact ${siteName} ${studio.brand.address.city}`,
    url: `${siteUrl}/contact`,
    isPartOf: { "@id": `${siteUrl}/#website` },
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
    image: gallery.images.map((photo) =>
      buildImageObjectSchema({
        contentUrl: `${getSiteUrl()}${photo.src}`,
        name: photo.alt,
        caption: photo.caption,
      })
    ),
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
