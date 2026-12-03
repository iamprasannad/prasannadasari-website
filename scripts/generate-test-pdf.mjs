import fs from 'node:fs';
import path from 'node:path';

/**
 * Generates a lightweight, standards-compliant 3-page sample PDF in public/documents/
 * for testing the PDF.js reader and Knowledge Library download flow without using
 * any confidential or external third-party files.
 */
function buildPdf(pagesContent) {
  const objects = [];
  const addObj = (body) => {
    objects.push(body);
    return objects.length;
  };

  const catalogId = addObj(''); // placeholder 1
  const pagesId = addObj(''); // placeholder 2
  const fontRegularId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const fontBoldId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');

  const pageIds = [];
  for (const streamText of pagesContent) {
    const streamBytes = Buffer.from(streamText, 'utf8');
    const contentId = addObj(`<< /Length ${streamBytes.length} >>\nstream\n${streamText}\nendstream`);
    const pageId = addObj(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  }

  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }

  const xrefOffset = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return Buffer.from(pdf, 'utf8');
}

function escapePdfText(str) {
  return str.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function makePageStream(title, subtitle, paragraphs, pageNum, totalPages) {
  const lines = [
    'BT',
    '/F2 11 Tf',
    '0.16 0.78 0.72 rg',
    '54 740 Td',
    `(PD KNOWLEDGE LIBRARY  |  PUBLIC SAMPLE EDITION) Tj`,
    '0 0 0 rg',
    '/F2 22 Tf',
    '0 -42 Td',
    `(${escapePdfText(title)}) Tj`,
    '/F1 12 Tf',
    '0.35 0.42 0.52 rg',
    '0 -22 Td',
    `(${escapePdfText(subtitle)}) Tj`,
    '0.08 0.14 0.23 rg',
    '/F1 11 Tf',
    '0 -28 Td',
  ];

  for (const para of paragraphs) {
    lines.push(`(${escapePdfText(para)}) Tj`);
    lines.push('0 -18 Td');
  }

  lines.push('ET');
  lines.push('BT /F1 9 Tf 0.45 0.52 0.62 rg 54 42 Td');
  lines.push(`(Prasanna Dasari - Digital Knowledge Ecosystem  |  Page ${pageNum} of ${totalPages}) Tj`);
  lines.push('ET');
  return lines.join('\n');
}

const page1 = makePageStream(
  'Building Open Digital Knowledge Ecosystems',
  'Architecture, Static Publishing, and Long-Term Content Ownership',
  [
    'Author: Prasanna Dasari  |  Publisher: PD Publications',
    'Edition: 1.0 (Open Reference Sample)  |  Language: English',
    '',
    '1. Purpose of This Reference Guide',
    'This open reference document demonstrates the online PDF.js reader and',
    'downloadable publication pipeline built for the PD Knowledge Library.',
    '',
    '2. Core Principles of Sustainable Publishing',
    '- Maintain complete ownership of source files in portable Markdown and PDF.',
    '- Separate reading copies from tracked release downloads where appropriate.',
    '- Ensure accessibility, keyboard navigation, and zero paywall friction.',
    '- Preserve accurate metadata, citations, and transparent revision histories.',
  ],
  1,
  3
);

const page2 = makePageStream(
  'Domain-Independent Architecture & Portability',
  'Designing Websites That Outlast Individual Hosts or Platforms',
  [
    '3. Portable Content Modeling',
    'Every publication in the PD Knowledge Library carries a persistent ID,',
    'structured citation metadata, and relative internal links independent of',
    'any single domain name or hosting provider.',
    '',
    '4. Static-First Resilience',
    'By generating pure static HTML alongside client-side search indexing',
    '(Pagefind) and progressive PDF.js rendering, educational resources remain',
    'fast, resilient, and deployable on GitHub Pages or any static CDN.',
    '',
    '5. Privacy-Respecting Analytics',
    'Download counts rely exclusively on verified release asset telemetry',
    'without synthetic client-side counters or deceptive metrics.',
  ],
  2,
  3
);

const page3 = makePageStream(
  'Verification Checklist & Citation Format',
  'Reader Interaction, Accessibility, and Attribution',
  [
    '6. Online Reader Capabilities Verified in This Document',
    '- Multi-page navigation (previous, next, direct page jump)',
    '- Zoom controls, fit-width, fit-page, and fullscreen presentation',
    '- In-document text search and page thumbnail rail',
    '- Keyboard shortcuts and mobile-friendly touch controls',
    '',
    'Recommended Citation:',
    'Dasari, Prasanna. "Building Open Digital Knowledge Ecosystems."',
    'PD Publications, PD Knowledge Library, Version 1.0.',
    '',
    'License & Notice:',
    'Sample test document created specifically for verifying PD Knowledge Library.',
  ],
  3,
  3
);

const outDir = path.join(process.cwd(), 'public', 'documents');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'pd-ecosystem-guide-sample.pdf');
const pdfBytes = buildPdf([page1, page2, page3]);
fs.writeFileSync(outFile, pdfBytes);
console.log(`[test-pdf] Generated ${outFile} (${pdfBytes.length} bytes, 3 pages)`);
