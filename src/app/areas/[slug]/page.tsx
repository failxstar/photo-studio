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
import { buildAreaServiceSchema, buildBreadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";

export const dynamicParams = false;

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
  return pageMetadata({
    path: `/areas/${location.slug}`,
    title: location.seoTitle,
    description: location.seoDescription,
    image: "/images/ig-extra-kerala-couple.webp",
    imageAlt: `Avis Studio wedding and portrait photography coverage in ${location.city}`,
  });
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
      <JsonLd data={breadcrumb} />
      <JsonLd data={buildAreaServiceSchema(location, studio)} />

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
          {slug === "tiruppur" ? (
            <a href={studio.brand.address.directionsUrl} className="btn-cta">
              <MapPin className="h-4 w-4" aria-hidden="true" /> Get directions
            </a>
          ) : (
            <Link href="/contact" className="btn-cta">
              Check Date Availability in {location.city}
            </Link>
          )}
          <a href={studio.brand.phoneHref} className="btn-outline">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {studio.brand.phoneDisplay}
          </a>
        </div>
        {slug === "tiruppur" && (
          <>
            <p className="text-sm text-[var(--ink-muted)]">
              <Link href="/" className="underline">Avis Studio Tiruppur</Link>
              {" · "}<Link href="/contact" className="underline">Check date availability</Link>
            </p>
            <div lang="ta" className="border-l-2 border-[var(--accent-cta)] pl-4 text-sm leading-loose text-[var(--ink-muted)]">
              <h2 className="font-semibold text-[var(--ink)]">அவிஸ் ஸ்டுடியோ, திருப்பூர்</h2>
              <p>
                குமார் நகர் கிழக்கு, 60 அடி சாலையில் பிஷப் பள்ளி அருகே எல்.ஜி. கடையில் எங்கள் ஸ்டுடியோ உள்ளது.
                திருமணப் புகைப்படம் மற்றும் வீடியோ முன்பதிவுக்கு{" "}
                <a className="underline whitespace-nowrap" href={studio.brand.phoneHref}>{studio.brand.phoneDisplay}</a> என்ற எண்ணில் அழைக்கவும்.
              </p>
            </div>
          </>
        )}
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
          Planning a shoot in {location.city}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {location.shoots.map((shoot) => {
            const service = services.find((item) => item.slug === shoot.service);
            if (!service) throw new Error(`Unknown service ${shoot.service} in ${slug}`);
            return (
              <Link
                key={shoot.title}
                href={`/services/${service.slug}`}
                className="rounded-xl border border-[var(--border-hairline)] bg-white p-6 hover:border-[var(--primary)] no-underline space-y-3"
              >
                <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                  {shoot.title}
                </h3>
                <p className="text-base leading-relaxed text-[var(--ink-muted)]">{shoot.tip}</p>
                <p className="text-sm font-semibold text-[var(--accent-cta)]">{service.shortTitle} →</p>
              </Link>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/pricing" className="btn-outline">Compare wedding package prices</Link>
          <Link href="/services" className="btn-outline">All studio services</Link>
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
