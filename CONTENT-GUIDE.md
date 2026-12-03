# CONTENT-GUIDE.md — Managing Content Collections

All website content lives as plain Markdown/MDX files inside `src/content/`. Reusable starter templates are stored in `templates/content/`.

## Collections Overview

| Section | Folder | Template |
| --- | --- | --- |
| Knowledge Library | `src/content/library/` | `templates/content/library.md` |
| Books | `src/content/books/` | `templates/content/book.md` |
| Portfolio Case Studies | `src/content/portfolio/` | `templates/content/portfolio.md` |
| Podcasts | `src/content/podcasts/` | `templates/content/podcast.md` |
| YouTube Videos | `src/content/videos/` | `templates/content/video.md` |
| Innovation Lab | `src/content/lab/` | `templates/content/lab.md` |
| Articles | `src/content/articles/` | `templates/content/article.md` |
| Creative Gallery | `src/content/gallery/` | `templates/content/gallery.md` |

## How Drafts vs. Published Items Work

- Every entry has a `status` field: `"draft"` or `"published"`.
- Entries marked `"draft"` are excluded from the rendered website, sitemap, and RSS feed.
- **Security Warning:** On a public GitHub repository, files marked `status: "draft"` still exist inside the repository source code. Never commit unpublished confidential PDFs or private drafts to a public repository.

## Adding a Knowledge Library PDF Publication

1. Keep the reading PDF lightweight and same-origin (inside `public/documents/`), or host it on a CORS-enabled URL so PDF.js can render it.
2. For tracked downloads, upload the release PDF to **GitHub Releases** (see `PUBLISHING-GUIDE.md`).
3. Copy `templates/content/library.md` into `src/content/library/your-slug.md`.
4. Assign a unique persistent `publicationId` (e.g., `PD-LIB-2026-002`).
5. Set `status: "published"` and commit. The homepage and `/library/` update automatically.

## Adding a YouTube Video or Short

1. Copy `templates/content/video.md` into `src/content/videos/your-video-slug.md`.
2. Paste only the 11-character `youtubeId` (for `https://youtu.be/ABC123xyz`, the ID is `ABC123xyz`).
3. Set `videoType: "short"` for vertical 9:16 Shorts or `"standard"` for 16:9 videos.
4. Set `status: "published"`.
