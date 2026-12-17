# Local SEO, Google Business Profile & Deployment Checklist — Avis Studio Tiruppur

## 1. Google Business Profile (Highest-Impact Local Lever)
- **Primary Category:** `Wedding Photographer` (or `Photography Studio`)
- **Secondary Categories:** `Portrait Studio`, `Video Production Service`, `Photo Restoration Service`, `Commercial Photographer`
- **Exact NAP (must match website footer & citations):**
  - **Name:** Avis Studio
  - **Address:** LG Shop, Near Old 60 Feet Rd, near Bishop School, Kumar Nagar East, Tiruppur, Tamil Nadu 641603
  - **Phone:** +91 95979 73182
- **Service Areas:** Tiruppur, Avinashi, Palladam, Coimbatore, Erode, Pollachi, Kangeyam
- **Weekly Posting Schedule:**
  - Monday: 1 wedding/portrait highlight photo + link to `/portfolio`
  - Thursday: 1 before/after editing comparison or seasonal availability update linking to `/contact`
- **Post-Job Review Request Script (WhatsApp):**
  > "Hi [Name], thank you for celebrating with Avis Studio! Here is your 7-day sneak-peek link. If you loved the experience, could you spare 30 seconds to share a quick Google review? [Google Review Link]"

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
1. **Domain & SSL:** Connect `avisstudiotirupur.com` in Vercel Dashboard -> Domains (auto-provisioned TLS/SSL).
2. **Environment Variables:** Add all production keys from `.env.example` in Vercel -> Project Settings.
3. **Google Search Console:** Verify domain ownership via DNS TXT record and submit `https://avisstudiotirupur.com/sitemap.xml`.
4. **Form & Email Testing:**
   - Submit a live test inquiry on `/contact`
   - Verify owner receives notification email (`STUDIO_NOTIFICATION_EMAIL`)
   - Verify customer receives auto-reply email
   - Verify redirect to `/thank-you` and GA4 Realtime conversion event
5. **Performance & Accessibility Audit:** Run Lighthouse on mobile & desktop for `/`, `/services/wedding-photography`, and `/contact` (Target: 90+ across Performance, Accessibility, Best Practices, SEO; LCP < 2.5s; CLS < 0.1).

---

## 4. 30-Day Launch Plan
- **Week 1 — Setup & Tracking:** Replace placeholder `.webp` images with real Avis Studio galleries, connect Resend/Formspree + GA4 + Clarity, deploy to Vercel, submit `sitemap.xml` to Search Console.
- **Week 2 — Google Business Profile & Reviews:** Update GBP categories, upload 20 geo-tagged studio & wedding photos, message the last 15 happy couples/families for Google reviews.
- **Week 3 — Content & Local Links:** Publish 2 new local case studies in `content/blog/` (e.g., Velan Greenfields wedding timeline, Pollachi pre-wedding permit tips) and link them to `/services/wedding-photography`.
- **Week 4 — Review & Optimize:** Inspect GA4 conversion paths (`form_start` vs `form_submit`, `click_to_call`), review Microsoft Clarity scroll/drop-off recordings, and refine hero CTA or pricing copy based on top-converting pages.
