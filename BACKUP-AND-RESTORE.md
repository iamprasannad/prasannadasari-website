# BACKUP-AND-RESTORE.md — Ownership, Backups & Rollbacks

You retain 100% ownership of all text, code, branding, and PDFs in open, portable formats.

## 1. Clone & Back Up the Website Repository

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/prasannadasari-website.git
```

Everything inside `src/content/`, `src/config/`, `public/branding/`, `public/covers/`, and `public/documents/` is plain Markdown, TypeScript, SVG/PNG, and PDF.

## 2. Back Up GitHub Release PDFs Separately

Git repositories do not automatically download Release assets on `git clone`. Keep a synchronized local/cloud archive (e.g., encrypted drive + secondary cloud backup) of every PDF uploaded to GitHub Releases.

## 3. Export Analytics Data

- **Google Analytics 4:** Open GA4 → **Reports** or **Explore** → click **Share / Export** to download CSV or Google Sheets snapshots periodically.
- **GitHub Release Counts:** Record monthly snapshots or export via `gh release view <tag> --json assets` using the GitHub CLI.

## 4. Restore a Previous Commit or Roll Back a Bad Deployment

```bash
# View recent commits
git log --oneline -n 10

# Safely create a revert commit without rewriting history
git revert <BAD_COMMIT_SHA>
git push origin main
```

GitHub Actions will immediately rebuild and redeploy the previous working state.
