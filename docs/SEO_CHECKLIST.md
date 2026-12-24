# Local SEO, Google Business Profile & Deployment Checklist — Avis Studio Tiruppur

## 1. Google Business Profile (Highest-Impact Local Lever)
- **Primary Category:** `Wedding Photographer` (or `Photography Studio`)
- **Secondary Categories:** `Portrait Studio`, `Video Production Service`, `Photo Restoration Service`, `Commercial Photographer`
- **Exact NAP (must match website footer & citations):**
  - **Name:** Avis Studio
  - **Address:** LG Shop, 60 Feet Road, near Bishop School, Kumar Nagar East, Tiruppur, Tamil Nadu 641602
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
1. **Domain & SSL:** Connect both domains. Serve `https://avisstudio.in` directly. The app permanently redirects `www.avisstudio.in` to the same path and query on the main domain. Remove any conflicting redirect to www before release.
2. **Environment Variables:** Add all production keys from `.env.example` in Vercel -> Project Settings.
3. **Google Search Console:** Verify the `avisstudio.in` domain property via DNS TXT and submit `https://avisstudio.in/sitemap.xml` once it is live. For URL-prefix verification, use the `GOOGLE_SITE_VERIFICATION` token from the HTML tag. Inspect `/`, `/pricing`, `/services/wedding-photography` and `/areas/coimbatore`. Check Google's selected canonical after recrawling. Test a service page and an article with Google's Rich Results Test.
4. **Form & Email Testing:**
   - Submit a live test inquiry on `/contact`
   - Verify owner receives notification email (`STUDIO_NOTIFICATION_EMAIL`)
   - Verify customer receives auto-reply email
   - Verify redirect to `/thank-you` and GA4 Realtime conversion event
5. **Performance & Accessibility Audit:** Run Lighthouse on mobile & desktop for `/`, `/services/wedding-photography`, and `/contact` (Target: 90+ across Performance, Accessibility, Best Practices, SEO; LCP < 2.5s; CLS < 0.1).

---

## 4. Checks and search terms

- Run `npm run build`, then `npm start`. In another terminal run `npm run seo:check` (or `npm run seo:check -- 43168` for a custom port). It reads the local production site and checks all sitemap pages, links, markup, images, redirects and exclusions.
- Run `npm run --silent seo:queries > queries.csv` for service-first and location-first phrases. These are research suggestions without volume or ranking data. Keep the CSV offline. Treat Tirupur and Tiruppur as the same market.
- Before publishing, confirm current prices, client permissions for public photography, studio hours, contact details and review sources against the actual Business Profile. Ask all clients for honest feedback.
- After launch, record Search Console clicks, impressions, click-through rate and bookings by landing page for 28 days. Compare to the prior period, accounting for wedding season. Check Web and Image results separately. Match real queries to the suggested destinations and improve answers for the highest-impression gaps.
- Only add a location page when the studio has specific coverage and useful local information. Add a real, authorised shoot example when available. Keep one page for each distinct customer need.
