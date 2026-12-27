import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getPricing, getStudioConfig } from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";
import { buildBreadcrumbSchema, buildFaqSchema, buildOfferCatalogSchema } from "@/lib/schema";
import { WeddingQuotationsSection } from "@/components/WeddingQuotationsSection";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata = pageMetadata({
  path: "/pricing",
  title: "Wedding Photography Packages in Tiruppur | Avis Studio",
  description:
    "Compare four wedding packages from ₹50,000 to ₹1,80,000. See which include candid photography, videography, couple shoots, HD albums and framed prints.",
});

const PACKAGE_VISUALS = [
  {
    src: "/images/ig-bride-jhumka.webp",
    title: "Traditional & Bridal",
    alt: "South Indian half-saree & bridal temple portrait",
  },
  {
    src: "/images/ig-couple-intimate.webp",
    title: "Candid & Reception",
    alt: "Backlit silhouettes of a couple against a gold background",
  },
  {
    src: "/images/ig-col-77.webp",
    title: "Family & Newborn",
    alt: "Parents smiling with baby inside Kumar Nagar studio",
  },
  {
    src: "/images/ig-col-83.webp",
    title: "Themes, Gifts & Albums",
    alt: "Child in traditional costume with a peacock in a themed studio portrait",
  },
];

export default function PricingPage() {
  const pricing = getPricing();
  const studio = getStudioConfig();
  const blur = getBlurDataUrl();
  const faqSchema = buildFaqSchema(pricing.faqs);
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Wedding Packages & Pricing", path: "/pricing" },
  ]);

  return (
    <div className="pt-20 md:pt-24 pb-16 space-y-14">
      <JsonLd data={breadcrumb} />
      <JsonLd data={buildOfferCatalogSchema(pricing, studio)} />
      <JsonLd data={faqSchema} />

      {/* Quotations with EN / Tamil Switch + Mobile Price Tabs + Obsidian/Gold WhatsApp CTAs */}
      <WeddingQuotationsSection
        standalone
        packages={pricing.packages}
        urgencyNote={pricing.urgencyNote}
        whatsappNumber={studio.brand.whatsappNumber}
      />

      {/* Visual Proof Strip of Deliverables */}
      <section className="container-editorial space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            Quality Included Across Every Plan
          </p>
          <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">
            Latest Full-Frame Sharpness &amp; Premium HD Album Finish
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {PACKAGE_VISUALS.map((item) => (
            <div
              key={item.src}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-sand)]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                placeholder="blur"
                blurDataURL={blur}
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-3.5">
                <p className="text-xs font-semibold text-white">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-14 bg-[var(--bg-sand)]">
        <div className="container-editorial space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                Studio &amp; Custom Add-Ons
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
                Studio Sessions, Commercial &amp; Framing
              </h2>
            </div>
            <Link href="/contact" className="btn-cta text-sm">
              Build a Custom Quote
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pricing.addons.map((addon) => (
              <div
                key={addon.name}
                className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border-hairline)] bg-white p-5"
              >
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)]">
                  <Plus className="h-4 w-4 text-[var(--accent-cta)] shrink-0" aria-hidden="true" />
                  {addon.name}
                </span>
                <span className="text-sm font-semibold text-[var(--primary)] whitespace-nowrap">
                  {addon.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking, Payment & Rescheduling Transparency */}
      <section className="container-editorial max-w-4xl">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-sand)] p-6 sm:p-7 space-y-2.5 text-sm text-[var(--ink-muted)]">
          <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
            Booking, Payments &amp; Rescheduling Terms
          </h2>
          <p>
            Event dates are confirmed with an advance booking payment (accepted via Cash, UPI, or Bank Transfer) after checking crew availability over phone or studio visit.
          </p>
          <p>
            If your muhurtham or hall date changes, notify us early and we transfer your advance to the next available date cleanly. Sneak-peek photos arrive within 7 days, full wedding galleries within 3–4 weeks, and HD albums within 2–3 weeks of final sheet selection.
          </p>
        </div>
      </section>

      {/* Pricing FAQs */}
      <section className="container-editorial max-w-4xl space-y-6">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
          Common Questions About Pricing
        </h2>
        <FaqAccordion items={pricing.faqs} />
      </section>
    </div>
  );
}
