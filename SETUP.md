# SETUP.md — Local Development & Initial Configuration

## Prerequisites

- **Node.js** (v20 or newer; verified on v26.13.0)
- **Git** (optional locally; required to push to GitHub)

## 1. Install Dependencies

Open a terminal inside the project folder (`prasannadasari-website`):

```bash
npm install
```

> **Windows PowerShell note:** If `npm.ps1` is blocked by execution policy, use `npm.cmd install` and `npm.cmd run dev`.

## 2. Prepare PDF.js & Branding Assets (Already Generated)

The repository already includes generated light/dark logo variants, favicons, Open Graph image, and local PDF.js files. If you ever update the source files in `public/branding/original/`:

```bash
node scripts/generate-branding.mjs
npm run prepare:pdfjs
```

## 3. Configure Personal Profile & Site Settings

Edit [`src/config/site.ts`](src/config/site.ts) to add your verified details:
- `profile.photoUrl`: Path to your portrait image inside `public/images/`
- `profile.resumeUrl`: Path to your resume PDF inside `public/documents/`
- `stats`: Change `verified: true` and set `value` only for verified figures
- `socials`: Add verified LinkedIn, GitHub, X, or Instagram URLs
- `contact.email` & `contact.formEndpoint`: Your public inquiry email and optional Formspree/Web3Forms endpoint
- `github.owner` / `github.repo`: Your GitHub username and repository name

Edit [`src/config/about.ts`](src/config/about.ts) to add verified career timeline milestones, education, and certifications (`verified: true`).

## 4. Run Locally

```bash
npm run dev
```

Open the local URL printed in the terminal (default `http://localhost:4321`).

## 5. Run Full Production Build & Search Preview

Pagefind search indexes the compiled `dist/` folder, so to test Global Search locally:

```bash
npm run build
npm run preview
```
