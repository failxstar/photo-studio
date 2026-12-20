# Brand Voice, Automated Follow-Up Sequence & Monthly Lead Dashboard

## 1. Sample Brand Voice Note
> **Tone:** Warm, confident, personal, and never salesy.  
> Write to Tiruppur and Kongu Nadu families the way our studio team speaks in person over filter coffee on 60 Feet Road: clear, respectful of elders and traditions, honest about pricing, and focused on how photographs will *feel* 20 years from now rather than camera jargon.

---

## 2. Automated 3-Step Email Follow-Up Sequence (For New Inquiries)

### Email 1 — Instant Confirmation (Within 1 Minute — automated in `/api/contact`)
- **Subject:** We received your inquiry — Avis Studio Tiruppur
- **Goal:** Reassure speed-to-lead ("Open all 7 days — call +91 95979 73182 to confirm your booking") and give direct phone/WhatsApp access (`+91 95979 73182`).

### Email 2 — 24-Hour Check-In (If consultation not yet booked)
- **Subject:** Sample full wedding gallery + available slots for [Event Date]
- **Body:** Share 1 direct `/portfolio/[slug]` link matching their venue/event type + invite them to our Kumar Nagar studio for a 15-minute album preview.

### Email 3 — Day 3 Value Guide
- **Subject:** 5 lighting tips for Tiruppur & Coimbatore mandapams (our free guide)
- **Body:** Link `/blog/wedding-photography-cost-tiruppur` and `/pricing` transparently so they can compare studios confidently.

---

## 3. Monthly Lead & Analytics Dashboard Template

| Metric | Source | Target / Notes |
| --- | --- | --- |
| Total Organic Sessions (Tiruppur / Coimbatore / Erode) | Google Analytics 4 + Search Console | Track `/services/*` and `/areas/*` |
| Phone Calls (`click_to_call`) | GA4 Events + GBP Insights | Track mobile sticky bar vs header |
| Quote Form Starts vs Submissions (`form_start` -> `form_submit`) | GA4 Funnel | Target >= 35% completion rate |
| WhatsApp Inquiries (`whatsapp_click`) | GA4 Events | Response SLA under 15 mins |
| Lead Magnet Downloads (`lead_magnet_download`) | GA4 + Mailchimp/ConvertKit | Nurture into consultation bookings |
| Top Converting Landing Pages | GA4 Conversions by Page | Expand local content around winners |
| Cost Per Lead (if running Google/Meta Ads) | Ads Manager / Total Booked Leads | Keep separate from organic GBP calls |
