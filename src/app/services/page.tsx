import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { getServices, getStudioConfig } from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";

export const metadata: Metadata = {
  title: "Photography & Photo Editing Services in Tiruppur",
  description:
    "Explore wedding & candid photography, studio portraits, baby & maternity shoots, and precision photo editing at Avis Studio Tiruppur.",
};

export default function ServicesIndexPage() {
  const services = getServices();
  const studio = getStudioConfig();
  const blur = getBlurDataUrl();

  return (
    <div className="pt-28 pb-16">
      <div className="container-editorial space-y-12">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            What We Do Since {studio.brand.establishedYear}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            Photography & Editing Services in Tiruppur
          </h1>
          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            Every ceremony, family portrait, and heirloom print receives attentive direction, natural skin-tone color grading, and clear upfront pricing.
          </p>
        </header>

        <div className="space-y-8">
          {services.map((service) => (
            <article
              key={service.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl border border-[var(--border-hairline)] bg-white p-6 sm:p-8 items-center"
            >
              <div className="lg:col-span-5 relative aspect-[4/3] rounded-xl overflow-hidden bg-[var(--bg-sand)]">
                <Image
                  src={service.heroImage}
                  alt={service.heroAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  placeholder="blur"
                  blurDataURL={blur}
                  className="object-cover object-[center_12%]"
                />
              </div>
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                    {service.primaryKeyword}
                  </span>
                  <span className="rounded-full bg-[var(--bg-sand)] px-3.5 py-1 text-xs font-semibold text-[var(--ink)]">
                    Starting at {service.startingPrice}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
                  {service.title}
                </h2>
                <p className="text-sm sm:text-base text-[var(--ink-muted)]">
                  {service.summary}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[var(--ink)]">
                  {service.whatsIncluded.slice(0, 4).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="h-4 w-4 mt-1 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                      <span className="text-xs sm:text-sm text-[var(--ink-muted)]">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link href={`/services/${service.slug}`} className="btn-cta text-sm">
                    Explore {service.shortTitle}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="btn-outline text-sm"
                  >
                    Get an Exact Quote
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
