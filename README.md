# Avis Studio Tiruppur — Photography & Lead-Generation Website

Production-ready, SEO-optimized multi-page website built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS** for **AVIS STUDIO** (60 Feet Road, near Bishop School, Kumar Nagar East, Tiruppur, Tamil Nadu 641602 — serving all over Tamil Nadu, open all 7 days).

---

## 1. Quick Start

```bash
npm install
npm run generate:placeholders   # Generates local WebP placeholder images in public/images/
npm run dev                     # http://localhost:3000
```

Before deploying to production:
```bash
npm run typecheck
npm run lint
npm run build
```

---

## 2. Environment Variables

Copy `.env.example` to `.env.local` and configure:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production domain (`https://avisstudiotirupur.com`) |
| `NEXT_PUBLIC_GA4_ID` | Google Analytics 4 Measurement ID (loaded only after cookie consent) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Optional Meta Pixel ID (loaded only after cookie consent) |
| `NEXT_PUBLIC_CLARITY_ID` | Optional Microsoft Clarity ID (heatmaps & session recordings) |
| `RESEND_API_KEY` | Sends instant owner lead alerts + customer auto-reply emails |
| `FORMSPREE_ENDPOINT` | Optional Formspree endpoint for contact form submissions |
| `STUDIO_NOTIFICATION_EMAIL` | Owner email that receives new leads immediately |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` / `RECAPTCHA_SECRET_KEY` | Optional Google reCAPTCHA v3 spam verification |
| `MAILCHIMP_*` / `CONVERTKIT_*` | Double opt-in newsletter & lead-magnet email delivery |
| `INSTAGRAM_ACCESS_TOKEN` | Optional Meta Graph API token for live `@avisstudiotirupur` feed |
| `GOOGLE_CALENDAR_ICAL_URL` | Optional Google Calendar secret iCal URL to gray out booked dates |

---

## 3. How to Edit Content Without Touching Code (CMS)

All studio copy, services, pricing, reviews, galleries, blocked dates, and blog articles live in `content/`:

- **Brand, Hero, Trust Bar, FAQ, Urgency Notice:** `content/cms/studio.json`
- **Services (`/services/[slug]`):** `content/cms/services.json`
- **Service Area Pages (`/areas/[slug]`):** `content/cms/locations.json`
- **Packages, Add-ons & Pricing FAQs (`/pricing`):** `content/cms/pricing.json`
- **Portfolio Galleries (`/portfolio` & `/portfolio/[slug]`):** `content/cms/galleries.json`
- **Testimonials & Google Reviews (`/reviews`):** `content/cms/reviews.json`
- **Unavailable / Booked Calendar Dates:** `content/cms/availability.json`
- **Client Portal Passcodes & Deliveries (`/portal`):** `content/cms/portal.json`
- **Blog / Planning Guides (`/blog/[slug]`):** Add `.mdx` files inside `content/blog/`

### Adding a New Location Page
1. Open `content/cms/locations.json`.
2. Duplicate any city object and update `slug` (e.g., `"salem"`), `city`, `seoTitle`, `seoDescription`, `neighborhoods`, `popularVenues`, and unique `localHighlight` copy.
3. Next.js automatically generates `/areas/salem` and includes it in `sitemap.xml`.

### Replacing Placeholder Images
Replace the `.webp` files in `public/images/` (keeping exact filenames or updating paths in `content/cms/*.json`). Always include descriptive `alt` text inside the CMS JSON for WCAG 2.1 AA and Google Image SEO.

---

## 4. Analytics & Conversion Tracking

Events tracked via `src/lib/analytics.ts` (activated after visitor accepts cookies):
- `cta_click` (header, hero, sticky mobile bar)
- `click_to_call` (all `tel:+919597973182` links)
- `whatsapp_click` (floating chat widget)
- `form_start` & `form_submit` (multi-step inquiry form)
- `quote_request` (pricing cards & `/thank-you` conversion trigger)
- `email_signup` & `lead_magnet_download`
- `gallery_view` & `chat_start`

---

## 5. Additional Guides

- [SEO, Google Business Profile & 30-Day Launch Plan](docs/SEO_CHECKLIST.md)
- [Brand Voice, Automated Follow-Up Emails & Monthly Dashboard](docs/BRAND_VOICE_AND_CMS_GUIDE.md)
