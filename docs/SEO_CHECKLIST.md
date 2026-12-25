# Local SEO, Google Business Profile & Deployment Checklist — Avis Studio Tiruppur

## 1. Google Business Profile (Highest-Impact Local Lever)
- **Primary Category:** `Wedding Photographer` (or `Photography Studio`)
- **Secondary Categories:** `Portrait Studio`, `Video Production Service`, `Photo Restoration Service`, `Commercial Photographer`
- **Exact NAP (must match website footer & citations):**
  - **Name:** Avis Studio
  - **Address:** LG Shop, 60 Feet Road, near Bishop School, Kumar Nagar East, Tiruppur, Tamil Nadu 641603
  - **Phone:** +91 95979 73182
- **Service Areas:** Tiruppur, Avinashi, Palladam, Coimbatore, Erode, Pollachi, Kangeyam
- **Weekly Posting Schedule:**
  - Monday: 1 wedding/portrait highlight photo + link to `/portfolio`
  - Thursday: 1 before/after editing comparison or seasonal availability update linking to `/contact`
- **Post-Job Review Request Script (WhatsApp):**
   > "Hi [Name], thank you for choosing Avis Studio. Would you share an honest review of your experience? [Google Review Link]"

---

## 2. Local Citation Directories
Keep Name, Address, and Phone identical across:
- Google Business Profile
- Bing Places for Business
- Justdial & Sulekha
- WedMeGood & WeddingWire India
- Facebook Page & Instagram (`@avisstudiotirupur`)

---

## 3. Deployment Checklist (Vercel)
1. **Domain & SSL:** Serve `https://avisstudio.in` directly. The app permanently redirects `www.avisstudio.in`, `photo-studio-three-gray.vercel.app` and `photo-studio-iiu9.vercel.app` to the same path and query on the main domain. Check both Vercel projects after each release. Keep preview deployments protected.
2. **Environment Variables:** Add all production keys from `.env.example` in Vercel -> Project Settings.
3. **Google Search Console:** The `https://avisstudio.in/` URL-prefix property was verified by HTML tag on 25 December 2026. Keep the public tag in `src/app/layout.tsx`. On that date Google reported 62 pages discovered in `/sitemap.xml` and 25 videos discovered in `/video-sitemap.xml`. Run `npm run seo:live` after deployments. Check Google's selected canonical after recrawling. DNS verification is optional for a domain property covering all protocols and subdomains.
4. **Form & Email Testing:**
   - Submit a live test inquiry on `/contact`
   - Verify owner receives notification email (`STUDIO_NOTIFICATION_EMAIL`)
   - Verify customer receives auto-reply email
   - Verify redirect to `/thank-you` and GA4 Realtime conversion event
5. **Performance & Accessibility Audit:** Run Lighthouse on mobile & desktop for `/`, `/services/wedding-photography`, and `/contact` (Target: 90+ across Performance, Accessibility, Best Practices, SEO; LCP < 2.5s; CLS < 0.1).

---

## 4. Checks and search terms

- Run `npm run build`, then `npm start`. In another terminal run `npm run seo:check` (or `npm run seo:check -- 43168` for a custom port). It reads the local production site and checks all sitemap pages, links, markup, images, redirects and exclusions.
- After `npm run build`, run `npm run seo:queries -- --write` to refresh `docs/seo-queries.csv` (brand, service and location phrases mapped to pages), `docs/seo-prefixes.csv` (one prefix per row) and `docs/seo-prefixes.txt` (one arrow chain per word). The generator reads the search list and the initial HTML for each sitemap page, including titles, descriptions, accessibility labels and image alt text. It ignores scripts, punctuation and standalone numbers. It groups Tamil combining characters with their base letters. These are research suggestions without volume or ranking data. Keep them out of public page copy and metadata. Treat Tirupur and Tiruppur as the same market.
- In Search Console → Performance, filter queries by the regular expression `(?i)^avis\s*(photo(graphy)?\s*)?studio(\s+tirupp?ur)?$`. Compare the homepage and `/areas/tiruppur` using the Pages tab. Check mobile and desktop separately. Track average position, clicks and impressions after the first full 28 days.
- Before publishing, confirm current prices, client permissions for public photography, studio hours, contact details and review sources against the actual Business Profile. Ask all clients for honest feedback.
- After launch, record Search Console clicks, impressions, click-through rate and bookings by landing page for 28 days. Compare to the prior period, accounting for wedding season. Check Web and Image results separately. Match real queries to the suggested destinations and improve answers for the highest-impression gaps.
- Only add a location page when the studio has specific coverage and useful local information. Add a real, authorised shoot example when available. Keep one page for each distinct customer need.

## 5. Video indexing

- `src/lib/films.ts` drives `/films`, the individual watch pages and `/video-sitemap.xml`. Each entry needs an authorised MP4, a unique poster and title, an accurate description, a publication date and duration. Four entries (newborn basket, yellow collection, baby with parents and mehndi portraits) use the web asset’s first recorded upload date because the original social post date was unavailable.
- Record the original publication day as `datePublished` and the first successful website deployment containing the MP4 as `uploadDate` with time and time zone. Check `npm run seo:live` after publishing. It compares watch page markup with the video sitemap, tests poster availability and requests the first 64 bytes of each MP4. Expect HTTP 206. Keep `/videos/` and `/images/` crawlable.
- Track `/video-sitemap.xml` in Search Console → Sitemaps, then check Video indexing and individual watch URLs. A successful sitemap submission or a valid VideoObject does not confirm inclusion in Google Video.
