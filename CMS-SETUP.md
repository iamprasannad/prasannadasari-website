# CMS-SETUP.md — Stage B Browser-Based CMS (Decap CMS)

## Why Additional Infrastructure Is Needed for Browser Login

GitHub Pages serves purely static files and cannot securely store a GitHub OAuth `client_secret` or exchange OAuth tokens. To log into `/admin/cms.html` from a browser and save changes back to your GitHub repository, you need a lightweight OAuth proxy.

**Current Status:** Prepared (`public/admin/config.yml` and `public/admin/cms.html` exist), **not yet active**. Do not treat browser CMS editing as active until the steps below are completed and tested.

## Free / Low-Cost OAuth Proxy Options

1. **Cloudflare Worker OAuth Proxy (Free Tier Available):** Deploy a tiny open-source Decap CMS GitHub OAuth worker (`decap-cms-github-oauth` or `sveltia-cms-auth`) on Cloudflare Workers.
2. **Netlify Identity / GitHub OAuth:** Host an OAuth relay on Netlify's free tier pointing to your GitHub repo.

## Step-by-Step Activation

1. In GitHub: **Settings → Developer settings → OAuth Apps → New OAuth App**.
   - Homepage URL: `https://prasannadasari.com`
   - Authorization callback URL: `https://<your-oauth-worker-domain>/callback`
2. Copy the **Client ID** and **Client Secret** into your OAuth proxy worker's encrypted environment variables (never commit them to this repository!).
3. Update `public/admin/config.yml`:
   - Set `backend.repo` to `YOUR_GITHUB_USERNAME/prasannadasari-website`.
   - Uncomment `backend.base_url` and set it to your OAuth worker URL.
4. Set `cms.enabled: true` and `cms.oauthBaseUrl` in `src/config/site.ts`.
5. Deploy and test logging in at `https://prasannadasari.com/admin/` and saving a test draft branch.
