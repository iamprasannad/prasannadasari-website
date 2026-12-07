import fs from 'node:fs';
import path from 'node:path';
import { loadPublicationApprovals, approvedHtmlPaths, verifyApprovedAssets } from './publication-approvals.mjs';

const distDir = path.join(process.cwd(), 'dist');
if (!fs.existsSync(distDir)) {
  console.error('[verify-dist] dist/ folder missing.');
  process.exit(1);
}

const requiredFiles = [
  'index.html',
  'about/index.html',
  'portfolio/index.html',
  'library/index.html',
  'library/open-digital-knowledge-ecosystems/index.html',
  'books/index.html',
  'podcasts/index.html',
  'videos/index.html',
  'lab/index.html',
  'articles/index.html',
  'blog/index.html',
  'blog/rss.xml',
  'articles/portable-knowledge-systems/index.html',
  'gallery/index.html',
  'contact/index.html',
  'search/index.html',
  'privacy-policy/index.html',
  'terms-of-use/index.html',
  'copyright-notice/index.html',
  'publication-disclaimer/index.html',
  'accessibility/index.html',
  '404.html',
  'CNAME',
  'robots.txt',
  'rss.xml',
  'sitemap-index.xml',
  'favicon.ico',
  'favicon-32x32.png',
  'apple-touch-icon.png',
  'og/og-default.png',
  'branding/pd-logo-light.png',
  'branding/pd-logo-dark.png',
  'branding/pd-signature-light.png',
  'branding/pd-signature-dark.png',
  'documents/pd-ecosystem-guide-sample.pdf',
  'vendor/pdfjs/pdf.min.mjs',
  'vendor/pdfjs/pdf.worker.min.mjs',
  'pagefind/pagefind.js',
  'pagefind/pagefind-ui.js',
];

let missing = 0;
for (const rel of requiredFiles) {
  const full = path.join(distDir, rel);
  if (!fs.existsSync(full)) {
    console.error(`[verify-dist] MISSING: ${rel}`);
    missing++;
  }
}

// Verify all internal hrefs in HTML point to existing files in dist
const htmlFiles = [];
function collectHtml(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectHtml(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
collectHtml(distDir);

let brokenLinks = 0;
let restrictedHits = 0;
let sharingErrors = 0;
const approvals = loadPublicationApprovals(process.cwd());
const allowedHtml = approvedHtmlPaths(approvals);
const changedAssets = verifyApprovedAssets(distDir, approvals);
for (const asset of changedAssets) {
  console.error(`[verify-dist] Approved publication asset missing or changed: ${asset.path}`);
  restrictedHits++;
}
const hrefRe = /href="(\/[^"#?]*)"/g;
const imageRe = /<img\b[^>]*\bsrc="(\/[^"#?]*)(?:[?#][^"]*)?"/g;

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const relativeHtml = path.relative(distDir, file).split(path.sep).join('/');
  if (/^(library|books|articles|blog|lab|podcasts|portfolio)\/.+\/index\.html$/.test(relativeHtml)) {
    const expectedControls = ['data-share-bar', 'data-share-copy', 'data-share-instagram', ...['linkedin', 'facebook', 'pinterest', 'x', 'whatsapp', 'telegram', 'email'].map(id => `data-share-platform="${id}"`)];
    if (expectedControls.some(control => !html.includes(control))) {
      console.error(`[verify-dist] Resource sharing controls missing in ${relativeHtml}`);
      sharingErrors++;
    }
  }
  if (/delimitation/i.test(html) && (!allowedHtml.has(relativeHtml) || changedAssets.length > 0)) {
    console.error(`[verify-dist] RESTRICTED CONTENT HIT in ${path.relative(distDir, file)}`);
    restrictedHits++;
  }
  let match;
  while ((match = hrefRe.exec(html)) !== null) {
    const target = match[1];
    if (target.startsWith('//')) continue;
    const rel = target.replace(/^\/+/, '');
    const candidateExact = path.join(distDir, rel);
    const candidateIndex = path.join(distDir, rel, 'index.html');
    if (!fs.existsSync(candidateExact) && !fs.existsSync(candidateIndex)) {
      console.error(`[verify-dist] BROKEN LINK "${target}" in ${path.relative(distDir, file)}`);
      brokenLinks++;
    }
  }
  while ((match = imageRe.exec(html)) !== null) {
    const target = match[1];
    if (target.startsWith('//')) continue;
    if (!fs.existsSync(path.join(distDir, target.replace(/^\/+/, '')))) {
      console.error(`[verify-dist] MISSING IMAGE "${target}" in ${path.relative(distDir, file)}`);
      missing++;
    }
  }
}

console.log(
  `[verify-dist] Checked ${htmlFiles.length} HTML files, ${requiredFiles.length} required artifacts. Missing=${missing}, BrokenLinks=${brokenLinks}, RestrictedHits=${restrictedHits}, SharingErrors=${sharingErrors}`
);

if (missing > 0 || brokenLinks > 0 || restrictedHits > 0 || sharingErrors > 0) {
  process.exit(1);
}
