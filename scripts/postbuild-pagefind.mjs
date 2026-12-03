import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.join(process.cwd(), 'dist');
if (!fs.existsSync(distDir)) {
  console.error('[postbuild-pagefind] dist/ directory does not exist.');
  process.exit(1);
}

console.log('[postbuild-pagefind] Indexing static site with Pagefind...');
execSync('npx pagefind --site dist', { stdio: 'inherit' });
console.log('[postbuild-pagefind] Pagefind index generated in dist/pagefind.');
