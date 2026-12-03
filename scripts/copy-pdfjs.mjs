import fs from 'node:fs';
import path from 'node:path';

const projectRoot = process.cwd();
const srcDir = path.join(projectRoot, 'node_modules', 'pdfjs-dist', 'build');
const outDir = path.join(projectRoot, 'public', 'vendor', 'pdfjs');

fs.mkdirSync(outDir, { recursive: true });

const filesToCopy = ['pdf.min.mjs', 'pdf.worker.min.mjs'];
for (const file of filesToCopy) {
  const from = path.join(srcDir, file);
  const to = path.join(outDir, file);
  if (fs.existsSync(from)) {
    fs.copyFileSync(from, to);
    console.log(`[copy-pdfjs] Copied ${file} -> public/vendor/pdfjs/${file}`);
  } else {
    console.warn(`[copy-pdfjs] Missing ${from}`);
  }
}
