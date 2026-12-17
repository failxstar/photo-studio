import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Camera, Heart, MapPin, ShieldCheck } from "lucide-react";
import { getStudioConfig } from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";

export const metadata: Metadata = {
  title: "About Avis Studio Tiruppur | Story, Studio & Craft Since 2014",
  description:
    "Meet Avis Studio in Kumar Nagar East, Tiruppur. Over 12 years documenting weddings, portraits, baby milestones, and fine photo restoration across Tamil Nadu.",
};

export default function AboutPage() {
  const studio = getStudioConfig();
  const blur = getBlurDataUrl();

  const values = [
    {
      icon: Heart,
      title: "Unrushed Human Presence",
      body: "Whether it is a 5 AM temple muhurtham or a sleepy 10-day newborn, we match your family's pace—never barking orders or blocking relatives.",
    },
    {
      icon: Camera,
      title: "True-to-Life Silk & Skin Tones",
      body: "We calibrate every gallery by hand in our Kumar Nagar digital lab so Kanjeevaram colors and natural skin textures look timeless years from now.",
    },
    {
      icon: ShieldCheck,
      title: "Dual-Card & Cloud Redundancy",
      body: "Every camera records to dual cards simultaneously, backed up onto mirrored studio drives the very evening of your celebration.",
    },
  ];

  return (
    <div className="pt-28 pb-16 space-y-16">
      <section className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            Established {studio.brand.establishedYear} • Kumar Nagar East, Tiruppur
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            Twelve Years of Quietly Preserving Tiruppur’s Milestones
          </h1>
          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            Founded in Tiruppur in {studio.brand.establishedYear}, Avis Studio began with a simple belief: wedding and family photographs should feel like the day actually felt—warm, unhurried, and true to your people.
          </p>
          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            From our studio on Old 60 Feet Road near Bishop School, we pair candid storytelling with an in-house retouching and framing lab, serving over {studio.brand.clientsServed} families across Tiruppur, Coimbatore, Erode, and Pollachi.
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

        <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-sand)]">
          <Image
            src="/images/about-studio.webp"
            alt="Avis Studio lead photographer behind the camera in Tiruppur"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            placeholder="blur"
            blurDataURL={blur}
            className="object-cover"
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
              Credentials & Featured Recognition
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-[var(--ink-muted)]">
            {studio.credentials.map((c) => (
              <li key={c}>• {c}</li>
            ))}
            <li>• Rated {studio.brand.googleRating}★ across {studio.brand.googleReviewCount}+ local client reviews</li>
            <li>• Consistently listed among top-rated wedding & portrait studios in Tiruppur</li>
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
