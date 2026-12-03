# DOMAIN-SETUP.md — GitHub Pages, Hostinger DNS & Domain Migration

## 1. Initial GitHub Repository & GitHub Pages Setup

1. Create a public GitHub repository named `prasannadasari-website`.
2. Push this project to the `main` branch.
3. Go to **Repository → Settings → Pages**:
   - Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Wait for the **Deploy PRASANNADASARI.COM to GitHub Pages** workflow in the **Actions** tab to complete.

## 2. Configure Hostinger DNS for `prasannadasari.com`

Log into **Hostinger hPanel → Domains → prasannadasari.com → DNS / Nameservers** and configure:

### Root Domain (`@`) — Four GitHub Pages `A` Records

| Type | Name | Points to | TTL |
| --- | --- | --- | --- |
| `A` | `@` | `185.199.108.153` | `3600` (or default) |
| `A` | `@` | `185.199.109.153` | `3600` |
| `A` | `@` | `185.199.110.153` | `3600` |
| `A` | `@` | `185.199.111.153` | `3600` |

*(Optional IPv6 `AAAA` records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.)*

### `www` Subdomain — `CNAME` Record

| Type | Name | Target | TTL |
| --- | --- | --- | --- |
| `CNAME` | `www` | `YOUR_GITHUB_USERNAME.github.io` | `3600` |

> Remove any conflicting old Hostinger `A` or parking `CNAME` records for `@` or `www`.

## 3. Enable Custom Domain & HTTPS on GitHub

1. `public/CNAME` already contains `prasannadasari.com`.
2. In GitHub **Settings → Pages → Custom domain**, enter `prasannadasari.com` and click **Save**.
3. Wait for DNS propagation (usually 10–60 minutes), then check **Enforce HTTPS**.

## 4. Migrating to a Future Domain or Different Host

Because internal links are base-aware and canonical URLs/sitemaps read from centralized config:
1. Update `domain` and `siteUrl` in `src/config/site.ts`.
2. Update `public/CNAME` and `public/robots.txt` sitemap URL.
3. Update `PUBLIC_SITE_URL` in `.github/workflows/deploy.yml` (or GitHub Actions Variables).
4. Push to `main`. Zero content files need to be rewritten.
5. **Moving to Cloudflare Pages, Vercel, or Netlify:** Connect the same Git repository, set build command to `npm run build`, and output directory to `dist`.
