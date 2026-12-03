import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./validate-content.mjs', import.meta.url));
const fixtureRoot = path.resolve(path.dirname(script), '../../delimitation-publication/guard-tests');
const contentPath = 'src/content/library/indias-delimitation-bills-2026.md';
const pdfPath = 'public/documents/indias-delimitation-bills-2026.pdf';
const digest = (bytes) => createHash('sha256').update(bytes).digest('hex');

function fixture(name) {
  const root = path.join(fixtureRoot, name);
  for (const file of [contentPath, pdfPath]) {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  }
  fs.writeFileSync(path.join(root, contentPath), 'Title: India\u2019s Delimitation Bills 2026');
  fs.writeFileSync(path.join(root, pdfPath), 'Owner-approved publication bytes');
  const files = [contentPath, pdfPath].map((file) => ({
    path: file, sha256: digest(fs.readFileSync(path.join(root, file))),
  }));
  fs.writeFileSync(path.join(root, 'publication-approvals.json'), JSON.stringify({
    approvedPublications: [{ publicationId: 'PD-LIB-2026-002', files, htmlPaths: [] }],
  }));
  return root;
}

const run = (cwd) => spawnSync(process.execPath, [script], { cwd, encoding: 'utf8' });

test('permits the exact owner-approved publication and metadata', () => {
  const result = run(fixture('approved'));
  assert.equal(result.status, 0, result.stdout + result.stderr);
});

test('blocks another restricted document outside the approved paths', () => {
  const root = fixture('unapproved-copy');
  fs.writeFileSync(path.join(root, 'public/documents/delimitation-private-draft.pdf'), 'Private draft');
  assert.notEqual(run(root).status, 0);
});

test('blocks changed PDF bytes at an approved filename', () => {
  const root = fixture('changed-pdf');
  fs.appendFileSync(path.join(root, pdfPath), 'Unreviewed changes');
  assert.notEqual(run(root).status, 0);
});

test('blocks changed metadata until its approval record is updated', () => {
  const root = fixture('changed-metadata');
  fs.appendFileSync(path.join(root, contentPath), '\nUnreviewed publication');
  assert.notEqual(run(root).status, 0);
});
