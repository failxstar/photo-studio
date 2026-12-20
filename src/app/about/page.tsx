import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Camera, Heart, MapPin, ShieldCheck } from "lucide-react";
import { getStudioConfig } from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";

export const metadata: Metadata = {
  title: "About AVIS STUDIO Tiruppur | Dhanapal (Siva) • 11+ Years, 1,000+ Weddings",
  description:
    "Meet Dhanapal (Siva) and AVIS Photography & Digital Studio in Tiruppur. 11+ years experience, 1,000+ weddings covered with Nikon Z6 II full-frame cameras.",
};

export default function AboutPage() {
  const studio = getStudioConfig();
  const blur = getBlurDataUrl();

  const values = [
    {
      icon: Heart,
      title: "Our Vision",
      body: studio.brand.vision || "To deliver timeless memories through creative photography, professional service and premium-quality products.",
    },
    {
      icon: Camera,
      title: "Nikon Z6 II Full-Frame Precision",
      body: "Equipped with Nikon Z6 II full-frame cameras, professional Nikon lenses, gimbal stabilization, and dedicated studio lighting for crisp results in any venue.",
    },
    {
      icon: ShieldCheck,
      title: "11+ Years & 1,000+ Weddings",
      body: "Led by Dhanapal (Siva), AVIS Photography & Digital Studio pairs personalized customer service with in-house photo/video editing and 12×36 HD non-tearable album craft.",
    },
  ];

  return (
    <div className="pt-28 pb-16 space-y-16">
      <section className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            {studio.brand.legalName} • Led by {studio.brand.owner}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            Clear View, Clear Click — 11+ Years &amp; 1,000+ Weddings in Tiruppur
          </h1>
          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            AVIS STUDIO is a professional photography and digital studio based in Tiruppur, Tamil Nadu, with 11 years of experience in photography and videography.
          </p>
          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            Led by <strong>{studio.brand.owner}</strong>, we have covered more than {studio.brand.clientsServed} wedding functions and continue to deliver wedding, candid, studio portrait, commercial &amp; garment photography, and HD non-tearable album production with personalized service.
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

        <div className="lg:col-span-6 relative aspect-[4/5] max-w-md mx-auto w-full rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-sand)]">
          <Image
            src="/images/about-studio.webp"
            alt="Avis Studio lead photographer behind the camera in Tiruppur"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 448px"
            placeholder="blur"
            blurDataURL={blur}
            className="object-cover object-[center_12%]"
          />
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

      {/* Credentials & Local Recognition */}
      <section className="container-editorial grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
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
            <li>• Rated {studio.brand.googleRating}★ across {studio.brand.googleReviewCount}+ local reviews</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] p-7 space-y-3">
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
            Landmark: {studio.brand.address.landmark}
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={studio.brand.address.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline py-2 px-4 text-xs"
            >
              Open Google Maps
            </a>
            <Link href="/contact" className="btn-cta py-2 px-4 text-xs">
              Schedule Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
