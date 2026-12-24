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

See `.env.example` for optional local configuration. The canonical origin is `https://avisstudio.in` in `src/lib/schema.ts`, with a permanent www redirect in `next.config.ts`.

| Variable | Purpose |
| --- | --- |
| `GOOGLE_SITE_VERIFICATION` | Optional Search Console URL-prefix verification token |
| `ENABLE_LOGO_INTRO` | Set to `true` to restore the full-screen welcome animation |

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
- **Blog / Planning Guides (`/blog/[slug]`):** Add `.mdx` files inside `content/blog/`

### Adding a New Location Page
1. Open `content/cms/locations.json`.
2. Add a city object with a new `slug` (e.g., `"salem"`), title, description, verified venues and original travel advice. Each `shoots` entry needs a `service` slug from `services.json`, a `title` and a practical local `tip`.
3. Next.js automatically generates `/areas/salem` and includes it in `sitemap.xml`.

### Replacing Placeholder Images
Replace the `.webp` files in `public/images/` (keeping exact filenames or updating paths in `content/cms/*.json`). Always include descriptive `alt` text inside the CMS JSON for WCAG 2.1 AA and Google Image SEO.

#### Client Photo Swap Checklist (For Dhanapal / Siva)
When real photos or video testimonials are ready from the studio, drop them into `public/images/` or `public/videos/` and update the matching file paths:

| Shot Needed | Target File / Slot |
| --- | --- |
| 3–4 Tiruppur Garment, Textile & Factory shoots | `content/cms/services.json` (`commercial-industrial-photography`) & `src/app/services/[slug]/page.tsx` |
| 2 Printed `12 × 36` HD Album & Wall Frame close-ups | `src/app/pricing/page.tsx` (`PACKAGE_VISUALS`) & `content/cms/services.json` (`photo-editing-restoration`) |
| 1 Outside Storefront + 1 Studio Interior (60 Feet Road) | `src/app/about/page.tsx` (`STUDIO_PHOTOS`) & `src/app/contact/page.tsx` (`STUDIO_THUMBS`) |
| 1–2 Short Couple Testimonial Clips (10–15 sec MP4) | `src/components/WeddingReelsShowcase.tsx` (`REEL_ITEMS`) |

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
