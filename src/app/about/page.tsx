import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { Award, Camera, Heart, MapPin, ShieldCheck } from "lucide-react";
import { getStudioConfig } from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";
import { buildAboutPageSchema, buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { StudioMapCard } from "@/components/StudioMapCard";

export const metadata = pageMetadata({
  path: "/about",
  title: "About Avis Studio Tiruppur | Meet Dhanapal (Siva)",
  image: "/images/siva-avis-studio.webp",
  imageAlt: "Dhanapal (Siva), founder and lead photographer at Avis Studio Tiruppur",
  description:
    "Meet Dhanapal (Siva), founder of Avis Studio in Kumar Nagar, Tiruppur. See how our team photographs weddings, lights portraits and makes albums in the studio.",
});

const STUDIO_PHOTOS = [
  {
    src: "/images/ig-bride-goldgown.webp",
    alt: "Controlled LED studio lighting setup at AVIS STUDIO Tiruppur",
    label: "Studio Lighting Rig",
    pos: "object-top",
  },
  {
    src: "/images/gallery-portrait-3.webp",
    alt: "Four people at a corporate presentation on stage",
    label: "Corporate Event Photography",
    pos: "object-center",
  },
  {
    src: "/images/ig-bride-closeup.webp",
    alt: "Close-up full-frame bridal portrait with true skin and jewelry tone",
    label: "Latest Full-Frame Sharpness",
    pos: "object-top",
  },
  {
    src: "/images/ig-extra-rec-bride.webp",
    alt: "Editorial reception portrait lighting at AVIS STUDIO Tiruppur",
    label: "Creative Reception Portraits",
    pos: "object-top",
  },
];

export default function AboutPage() {
  const studio = getStudioConfig();
  const blur = getBlurDataUrl();

  const values = [
    {
      icon: Heart,
      title: "Our Vision",
      body:
        studio.brand.vision ||
        "To deliver timeless memories through creative photography, professional service and premium-quality products.",
    },
    {
      icon: Camera,
      title: "Latest Full-Frame Precision",
      body: "Equipped with updated high-end full-frame cameras, precision prime/zoom lenses, gimbal stabilization, and dedicated studio lighting for crisp results in any venue.",
    },
    {
      icon: ShieldCheck,
      title: "13+ Years & 1,000+ Weddings",
      body: "Led by Dhanapal (Siva), AVIS Photography & Digital Studio pairs personalized customer service with in-house photo/video editing and high-quality HD non-tearable album craft.",
    },
  ];

  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About Avis Studio", path: "/about" },
  ]);

  return (
    <div className="pt-28 pb-16 space-y-16">
      <JsonLd data={breadcrumb} />
      <JsonLd data={buildAboutPageSchema(studio)} />
      <section id="founder" className="container-editorial scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            {studio.brand.legalName} • Since {studio.brand.establishedYear}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            Meet {studio.brand.owner}, founder of Avis Studio Tiruppur
          </h1>
          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            Siva leads our photography team on 60 Feet Road, near Bishop School in{" "}
            <Link href="/areas/tiruppur" className="underline">Kumar Nagar East, Tiruppur</Link>.
            We photograph weddings across Tamil Nadu and make the albums here at the studio.
            You can visit to compare prints, see the album finishes and plan your shoot with us.
          </p>
          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            You’ll also find us as Avis Photography on Instagram at{" "}
            <a href={studio.brand.instagramUrl} rel="me" className="underline">{studio.brand.instagramHandle}</a>.
            For bookings, call <a className="underline whitespace-nowrap" href={studio.brand.phoneHref}>{studio.brand.phoneDisplay}</a>.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/contact" className="btn-cta">
              Book a Studio Visit
            </Link>
            <Link href="/portfolio" className="btn-outline">
              View Our Work
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 relative aspect-square max-w-md mx-auto w-full rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-sand)]">
          <Image
            src="/images/siva-avis-studio.webp"
            alt="Dhanapal (Siva), founder and lead photographer at Avis Studio Tiruppur"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 448px"
            placeholder="blur"
            blurDataURL={blur}
            className="object-cover"
          />
        </div>
      </section>

      {/* Studio, Lighting & Craft Photo Strip */}
      <section className="container-editorial space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
              Studio &amp; Behind The Lens
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
              In-Studio Lighting, Portraits &amp; Color Craft
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STUDIO_PHOTOS.map((photo) => (
            <div
              key={photo.src}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-sand)]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                placeholder="blur"
                blurDataURL={blur}
                className={`object-cover ${photo.pos} transition-transform duration-500 group-hover:scale-105`}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-3.5">
                <p className="text-xs font-semibold text-white">{photo.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-14 bg-[var(--bg-sand)]">
        <div className="container-editorial space-y-8">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
            Why Families Choose Avis Studio
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-[var(--border-hairline)] bg-white p-6 space-y-3"
              >
                <v.icon className="h-6 w-6 text-[var(--accent-cta)]" aria-hidden="true" />
                <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                  {v.title}
                </h3>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials & Walk-In Studio Location */}
      <section className="container-editorial grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-7 space-y-4">
          <div className="flex items-center gap-2 text-[var(--primary)]">
            <Award className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
              Equipment &amp; Technology
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-[var(--ink-muted)]">
            {(studio.equipment || studio.credentials).map((item) => (
              <li key={item}>• {item}</li>
            ))}
            <li>• Rated {studio.brand.googleRating}★ on Google Maps</li>
          </ul>
          <p id="license" className="pt-2 border-t border-[var(--border-hairline)] text-xs text-[var(--ink-muted)] leading-relaxed">
            © 2026 {studio.brand.legalName} ({studio.brand.address.city}). All portfolio photographs and films remain studio copyright; reach us on the{" "}
            <Link href="/contact" className="underline">Contact page</Link> for commercial licensing or print permissions.
          </p>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] p-6 sm:p-7 space-y-3">
            <div className="flex items-center gap-2 text-[var(--primary)]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
                Visit Our Kumar Nagar Studio
              </h2>
            </div>
            <p className="text-sm text-[var(--ink-muted)]">
              {studio.brand.address.street}, {studio.brand.address.city}, {studio.brand.address.state}{" "}
              {studio.brand.address.postalCode}
            </p>
            <p className="text-xs text-[var(--ink-muted)]">
              Open All 7 Days (9:30 AM – 8:30 PM) • {studio.brand.address.landmark}
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <a
                href={studio.brand.address.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline py-2 px-4 text-xs"
              >
                Open Google Maps
              </a>
              <Link href="/contact" className="btn-cta py-2 px-4 text-xs">
                Schedule Visit
              </Link>
            </div>
          </div>

          <StudioMapCard
            directionsUrl={studio.brand.address.directionsUrl}
            street={studio.brand.address.street}
            landmark={studio.brand.address.landmark}
            cityLine={`${studio.brand.address.city} ${studio.brand.address.postalCode}`}
          />
        </div>
      </section>
    </div>
  );
}
