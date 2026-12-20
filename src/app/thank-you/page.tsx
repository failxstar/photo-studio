import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getStudioConfig } from "@/lib/cms";
import { ThankYouContent } from "@/components/ThankYouContent";

export const metadata: Metadata = {
  title: "Thank You — Inquiry Received | Avis Studio Tiruppur",
  description: "Thank you for contacting Avis Studio Tiruppur. Here is what happens next.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  const studio = getStudioConfig();

  return (
    <div className="pt-32 pb-20">
      <div className="container-editorial max-w-2xl">
        <Suspense fallback={<div className="rounded-3xl bg-white p-12 h-80" />}>
          <ThankYouContent
            phoneHref={studio.brand.phoneHref}
            phoneDisplay={studio.brand.phoneDisplay}
            responsePromise={studio.brand.responsePromise}
            whatsappNumber={studio.brand.whatsappNumber}
          />
        </Suspense>
      </div>
    </div>
  );
}
