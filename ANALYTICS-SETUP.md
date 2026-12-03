# ANALYTICS-SETUP.md — Google Analytics 4 & Search Console

## Privacy-First Design

- Analytics is **disabled by default** until a real GA4 Measurement ID (`G-XXXXXXXXXX`) is configured.
- Even when configured, the GA4 script loads **only** if a visitor clicks **Accept All** or enables **Anonymous usage analytics** in the Privacy Preferences banner.
- No fake measurement IDs or fabricated counters exist anywhere in the codebase.

## 1. Enable Google Analytics 4

1. Create a GA4 Web Stream at [analytics.google.com](https://analytics.google.com) for `https://prasannadasari.com`.
2. Copy your Measurement ID (`G-...`).
3. Either:
   - Set `PUBLIC_GA4_MEASUREMENT_ID` in GitHub Repository **Settings → Secrets and variables → Actions → Variables** (recommended), **or**
   - Set `analytics.ga4MeasurementId` in `src/config/site.ts`.

## 2. Events Tracked Automatically (When Consented)

- `publication_view` (Knowledge Library document page)
- `pdf_reader_open` (Interactive PDF.js reader opened)
- `pdf_page_view` (Page navigation inside PDF.js)
- `reading_progress` (25% / 50% / 75% / 100% milestones)
- `pdf_download_click` (PDF download button clicks)
- `video_play` (Consent-aware YouTube player loaded)
- `podcast_open` (Consent-aware podcast embed loaded)
- `project_open` (Innovation Lab live application launch)
- `resume_download` (Resume download button click)
- `search` (Pagefind global search queries)
- `share_click` (Share, copy link, and copy citation actions)

## 3. UTM Campaign Tracking

Incoming query parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`) from LinkedIn, YouTube, Instagram, Facebook, WhatsApp, or Reddit are preserved in `sessionStorage` and attached to consented GA4 events.

## 4. Enable Google Search Console

1. Add `https://prasannadasari.com` as a property in Google Search Console.
2. Choose **HTML tag** verification and copy only the `content="..."` token.
3. Set `PUBLIC_GSC_VERIFICATION` in GitHub Actions Variables (or `analytics.gscVerificationToken` in `src/config/site.ts`).
4. Deploy and click **Verify** in Search Console, then submit `https://prasannadasari.com/sitemap-index.xml`.
