import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MapPin, Phone } from "lucide-react";
import {
  getLocationBySlug,
  getLocations,
  getServices,
  getStudioConfig,
} from "@/lib/cms";
import { buildBreadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return getLocations().map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return {};
  return {
    title: location.seoTitle,
    description: location.seoDescription,
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();

  const studio = getStudioConfig();
  const services = getServices();
  const otherAreas = getLocations().filter((l) => l.slug !== slug);
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: location.city, path: `/areas/${location.slug}` },
  ]);

  return (
    <div className="pt-28 pb-16 space-y-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <header className="container-editorial max-w-4xl space-y-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-sand)] px-3.5 py-1 text-xs font-semibold text-[var(--primary)]">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {location.regionLabel}
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
          {location.headline}
        </h1>
        <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed">
          {location.intro}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link href="/contact" className="btn-cta">
            Check Date Availability in {location.city}
          </Link>
          <a href={studio.brand.phoneHref} className="btn-outline">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {studio.brand.phoneDisplay}
          </a>
        </div>
      </header>

      <section className="py-14 bg-[var(--bg-sand)]">
        <div className="container-editorial grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-7 space-y-4">
            <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">
              Neighborhoods We Cover in {location.city}
            </h2>
            <div className="flex flex-wrap gap-2">
              {location.neighborhoods.map((n) => (
                <span
                  key={n}
                  className="rounded-full bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)]"
                >
                  {n}
                </span>
              ))}
            </div>
            <p className="text-sm text-[var(--ink-muted)] pt-2">{location.travelNote}</p>
          </div>

          <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-7 space-y-4">
            <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">
              Popular Mandapams & Venues
            </h2>
            <ul className="space-y-2.5 text-sm text-[var(--ink-muted)]">
              {location.popularVenues.map((v) => (
                <li key={v} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-1 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  <span>{v}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-[var(--ink)] font-medium pt-2">
              {location.localHighlight}
            </p>
          </div>
        </div>
      </section>

      <section className="container-editorial space-y-6">
        <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">
          Services Available in {location.city}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="rounded-xl border border-[var(--border-hairline)] bg-white p-5 hover:border-[var(--primary)] no-underline space-y-1.5"
            >
              <p className="text-xs font-semibold text-[var(--accent-cta)]">
                From {s.startingPrice}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                {s.shortTitle}
              </h3>
              <p className="text-xs text-[var(--ink-muted)]">{s.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-editorial border-t border-[var(--border-hairline)] pt-10 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[var(--ink-muted)]">
          Also serving nearby regions:
        </p>
        <div className="flex flex-wrap gap-2">
          {otherAreas.map((area) => (
            <Link key={area.slug} href={`/areas/${area.slug}`} className="btn-outline py-2 px-4 text-xs">
              {area.city}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
