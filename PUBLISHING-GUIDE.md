# PUBLISHING-GUIDE.md — Stage A GitHub-Native Publishing Workflow

You can publish new content from GitHub's web interface or from your computer without needing an external backend server.

## Step 1: Publish a Large PDF via GitHub Releases (Recommended)

1. Open your repository on GitHub (`github.com/YOUR_USERNAME/prasannadasari-website`).
2. Click **Releases** → **Draft a new release**.
3. Create a tag (for example, `pub-pd-lib-2026-002-v1`).
4. Upload your final PDF file as a Release Asset (note the exact filename, e.g. `constitutional-guide-v1.pdf`).
5. Publish the release. Copy the asset download URL.

> **Important Note on PDF.js vs. GitHub Releases:** GitHub Release asset URLs redirect to cloud object storage that may block cross-origin `fetch` requests in browser PDF.js readers. Therefore:
> - Set `pdfDownloadUrl` to the GitHub Release asset URL (for tracked downloads and genuine `download_count` stats).
> - Set `pdfReadUrl` to a same-origin file inside `public/documents/` (e.g. `/documents/my-doc.pdf`) so the online PDF.js reader works reliably in every browser.

## Step 2: Add the Publication Markdown Entry

1. In GitHub, navigate to `src/content/library/`.
2. Click **Add file → Create new file**, name it `your-publication-slug.md`.
3. Paste the template from `templates/content/library.md` and fill in `githubRelease` (`owner`, `repo`, `tag`, `assetName`).
4. Commit directly to `main`.

## Step 3: Automated Validation & Deployment

Every push to `main` automatically runs `.github/workflows/deploy.yml`:
1. Checks for any restricted or prohibited file references (`npm run validate:content`).
2. Validates all Astro TypeScript types and content schemas (`npm run check`).
3. Builds static HTML + Pagefind search index (`npm run build`).
4. Publishes to GitHub Pages automatically.

## Revising a Publication Without Losing Download History

When releasing a 2nd edition of an existing PDF:
1. Create a new GitHub Release tag (e.g. `pub-pd-lib-2026-002-v2`).
2. Move the previous release `{ version, tag, assetName }` into the `historicalAssets` array in the Markdown file.
3. Update `tag`, `assetName`, `version`, and `lastUpdatedDate`. The page will accurately sum historical and current GitHub Release downloads.

## Updating an explicitly approved restricted publication

The Delimitation publication has an owner-approved exception in `publication-approvals.json`. Its publication entry, PDF and cover are fingerprinted. After an approved revision, update the matching SHA-256 values, run `npm run test:publication-safety`, validate content, build and verify the output. Do not remove the restriction globally or add private drafts to the public repository.
