import type { Metadata, Viewport } from "next";
import { Playfair_Display, Montserrat, Lato, Great_Vibes } from "next/font/google";
import "./globals.css";
import { getStudioConfig } from "@/lib/cms";
import { JsonLd } from "@/components/JsonLd";
import { buildLocalBusinessSchema, getSiteUrl } from "@/lib/schema";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { CookieConsentAndAnalytics } from "@/components/CookieConsentAndAnalytics";
import { LogoSplashIntro } from "@/components/LogoSplashIntro";
import { QuickChatWidget } from "@/components/QuickChatWidget";
import { LeadMagnetModal } from "@/components/LeadMagnetModal";
import { PageTransition } from "@/components/PageTransition";

const displayFont = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const labelFont = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-label",
  display: "swap",
});

const sansFont = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-sans",
  display: "swap",
});

const scriptFont = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "Avis Studio Tiruppur",
  robots: process.env.VERCEL_ENV === "preview"
    ? { index: false, follow: false }
    : { "max-image-preview": "large", "max-video-preview": -1, "max-snippet": -1 },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};

const showIntro = process.env.ENABLE_LOGO_INTRO === "true";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const studio = getStudioConfig();

  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${displayFont.variable} ${labelFont.variable} ${sansFont.variable} ${scriptFont.variable}`}
    >
      <head>
        {showIntro && <script
          dangerouslySetInnerHTML={{
            __html: `try{if(window.location.pathname!=='/'||window.sessionStorage.getItem('avis_splash_shown')==='1'){document.documentElement.classList.add('avis-splash-skip');}}catch(e){}`,
          }}
        />}
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--bg-ivory)] text-[var(--ink)]">
        {showIntro && <LogoSplashIntro />}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>

        <JsonLd data={buildLocalBusinessSchema(studio)} />

        <Header studio={studio} />

        <main id="main-content" className="flex-1 pb-24 md:pb-0">
          <PageTransition>{children}</PageTransition>
        </main>

        <Footer studio={studio} />

        <MobileActionBar
          phoneHref={studio.brand.phoneHref}
          phoneDisplay={studio.brand.phoneDisplay}
          whatsappNumber={studio.brand.whatsappNumber}
        />
        <QuickChatWidget
          whatsappNumber={studio.brand.whatsappNumber}
          phoneDisplay={studio.brand.phoneDisplay}
        />
        <LeadMagnetModal leadMagnet={studio.leadMagnet} />
        <CookieConsentAndAnalytics />
      </body>
    </html>
  );
}
