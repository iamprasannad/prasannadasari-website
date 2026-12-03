import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

export function loadPublicationApprovals(root) {
  const file = path.join(root, 'publication-approvals.json');
  return fs.existsSync(file)
    ? JSON.parse(fs.readFileSync(file, 'utf8')).approvedPublications || []
    : [];
}

export function isApprovedFile(root, file, approvals) {
  const relative = path.relative(root, file).split(path.sep).join('/');
  const approved = approvals.flatMap((entry) => entry.files).find((entry) => entry.path === relative);
  if (!approved || !fs.existsSync(file)) return false;
  return createHash('sha256').update(fs.readFileSync(file)).digest('hex') === approved.sha256;
}

export function verifyApprovedAssets(distRoot, approvals) {
  return approvals.flatMap((entry) => entry.files)
    .filter((entry) => entry.path.startsWith('public/'))
    .filter((entry) => {
      const file = path.join(distRoot, entry.path.slice('public/'.length));
      return !fs.existsSync(file) ||
        createHash('sha256').update(fs.readFileSync(file)).digest('hex') !== entry.sha256;
    });
}

export function approvedHtmlPaths(approvals) {
  return new Set(approvals.flatMap((entry) => entry.htmlPaths || []));
}
