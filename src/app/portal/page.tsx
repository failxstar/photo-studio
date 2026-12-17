import type { Metadata } from "next";
import { getPortalGalleries } from "@/lib/cms";
import { ClientPortalView } from "@/components/ClientPortalView";

export const metadata: Metadata = {
  title: "Client Gallery Portal | Avis Studio Tiruppur",
  description: "Private password-protected gallery delivery for Avis Studio clients.",
  robots: { index: false, follow: false },
};

export default function ClientPortalPage() {
  const galleries = getPortalGalleries();

  return (
    <div className="pt-28 pb-16">
      <div className="container-editorial space-y-8">
        <header className="max-w-2xl mx-auto text-center space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            Client Gallery Delivery
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            Private Client Portal
          </h1>
          <p className="text-sm sm:text-base text-[var(--ink-muted)]">
            Select favorite frames for your heirloom album and download print-ready high-resolution images.
          </p>
        </header>

        <ClientPortalView galleries={galleries} />
      </div>
    </div>
  );
}
