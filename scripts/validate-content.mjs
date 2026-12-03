import fs from 'node:fs';
import path from 'node:path';
import { loadPublicationApprovals, isApprovedFile } from './publication-approvals.mjs';

const contentDir = path.join(process.cwd(), 'src', 'content');
const approvals = loadPublicationApprovals(process.cwd());
const forbiddenPatterns = [
  /delimitation\s*bills?\s*2026/i,
  /delimitation-bills-2026/i,
];

let errors = 0;

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (/\.(md|mdx|json|yaml|yml)$/i.test(entry.name)) {
      const text = fs.readFileSync(full, 'utf8');
      for (const pattern of forbiddenPatterns) {
        if (pattern.test(text) && !isApprovedFile(process.cwd(), full, approvals)) {
          console.error(`[validate-content] SECURITY BLOCK: Restricted reference found in ${full}`);
          errors++;
        }
      }
    }
  }
}

walk(contentDir);

// Also check public/ for any accidental restricted PDF upload
const publicDir = path.join(process.cwd(), 'public');
function walkPublic(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkPublic(full);
    } else if (/delimitation/i.test(entry.name) && !isApprovedFile(process.cwd(), full, approvals)) {
      console.error(`[validate-content] SECURITY BLOCK: Restricted file found in public/: ${full}`);
      errors++;
    }
  }
}
walkPublic(publicDir);

if (errors > 0) {
  console.error(`[validate-content] Failed with ${errors} security/validation error(s).`);
  process.exit(1);
}

console.log('[validate-content] Content safety & schema pre-check passed.');
