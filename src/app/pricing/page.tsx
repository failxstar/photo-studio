import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, Plus } from "lucide-react";
import { getPricing } from "@/lib/cms";
import { buildFaqSchema } from "@/lib/schema";
import { PricingCard } from "@/components/PricingCard";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Wedding & Portrait Photography Packages & Pricing in Tiruppur",
  description:
    "Transparent wedding photography, candid + cinema packages, studio portrait rates, and photo editing add-ons at Avis Studio Tiruppur.",
};

export default function PricingPage() {
  const pricing = getPricing();
  const faqSchema = buildFaqSchema(pricing.faqs);

  return (
    <div className="pt-28 pb-16 space-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="container-editorial max-w-3xl space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-sand)] px-4 py-1.5 text-xs font-semibold text-[var(--accent-cta)]">
          <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
          {pricing.urgencyNote}
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
          Transparent Packages & Investment
        </h1>
        <p className="text-base text-[var(--ink-muted)] leading-relaxed">
          Every celebration is different—use these starting packages to benchmark your budget, then request an exact quote tailored to your ritual hours and venue.
        </p>
      </header>

      <section className="container-editorial grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
        {pricing.packages.map((pkg) => (
          <PricingCard key={pkg.id} pkg={pkg} />
        ))}
      </section>

      {/* Add-ons */}
      <section className="py-14 bg-[var(--bg-sand)]">
        <div className="container-editorial space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                Studio & Custom Add-Ons
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
                À La Carte Sessions, Drone & Photo Framing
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

      {/* Pricing FAQs */}
      <section className="container-editorial max-w-4xl space-y-6">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
          Frequently Asked Questions on Pricing
        </h2>
        <FaqAccordion items={pricing.faqs} />
      </section>
    </div>
  );
}
