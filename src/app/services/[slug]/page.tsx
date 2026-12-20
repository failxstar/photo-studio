import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MapPin, Phone } from "lucide-react";
import {
  getLocations,
  getServiceBySlug,
  getServices,
  getStudioConfig,
} from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import { FaqAccordion } from "@/components/FaqAccordion";

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    openGraph: { images: [service.heroImage] },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const studio = getStudioConfig();
  const locations = getLocations();
  const blur = getBlurDataUrl();
  const faqSchema = buildFaqSchema(service.faqs);
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ]);

  return (
    <div className="pt-28 pb-16 space-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      {/* Hero Section */}
      <section className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            <Link href="/services" className="hover:underline">Services</Link>
            <span aria-hidden="true">/</span>
            <span>Tiruppur & Nearby</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            {service.title} in Tiruppur
          </h1>
          <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed">
            {service.summary}
          </p>
          <div className="rounded-xl bg-[var(--bg-sand)] p-4 text-sm space-y-1">
            <p className="font-semibold text-[var(--ink)]">
              Starting Investment: <span className="text-[var(--accent-cta)]">{service.startingPrice}</span>
            </p>
            <p className="text-xs text-[var(--ink-muted)]">
              Ideal for: {service.whoItsFor}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={`/contact?service=${encodeURIComponent(service.title)}`}
              className="btn-cta"
            >
              Check Date Availability
            </Link>
            <a href={studio.brand.phoneHref} className="btn-outline">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {studio.brand.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-sand)]">
          <Image
            src={service.heroImage}
            alt={service.heroAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            placeholder="blur"
            blurDataURL={blur}
            className="object-cover object-[center_12%]"
          />
        </div>
      </section>

      {/* What's Included & Local Examples */}
      <section className="py-14 bg-[var(--bg-sand)]">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-2xl border border-[var(--border-hairline)] bg-white p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">
              What Is Included
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-[var(--ink-muted)]">
              {service.whatsIncluded.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="h-5 w-5 mt-0.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[var(--border-hairline)] bg-white p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">
              Recent Local Sessions
            </h2>
            <ul className="space-y-3 text-sm text-[var(--ink-muted)]">
              {service.localExamples.map((ex) => (
                <li key={ex} className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 mt-1 shrink-0 text-[var(--accent-cta)]" aria-hidden="true" />
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap gap-2">
              {locations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/areas/${loc.slug}`}
                  className="rounded-full bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-3 py-1 text-xs font-medium text-[var(--ink)] hover:border-[var(--primary)]"
                >
                  {loc.city}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="container-editorial space-y-8">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
          How Your Session Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {service.process.map((step, i) => (
            <div
              key={step.title}
              className="rounded-2xl border border-[var(--border-hairline)] bg-white p-6 space-y-2"
            >
              <span className="font-display text-3xl font-semibold text-[var(--accent-cta)]">
                0{i + 1}
              </span>
              <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                {step.title}
              </h3>
              <p className="text-sm text-[var(--ink-muted)]">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Top 5 Service FAQs */}
      <section className="container-editorial max-w-4xl space-y-6">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
          Top 5 Questions Clients Ask About {service.shortTitle}
        </h2>
        <FaqAccordion items={service.faqs} />
      </section>
    </div>
  );
}
