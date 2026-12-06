import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { isPublishedBlogPost } from '../src/lib/blog-publication.mjs';

const now = new Date('2026-12-05T12:00:00+05:30').getTime();
const entry = (status, date) => ({ data: { status, publicationDate: new Date(date) } });

test('only explicitly published posts with a current publication date are visible', () => {
  assert.equal(isPublishedBlogPost(entry('published', '2026-12-05T11:00:00+05:30'), now), true);
  assert.equal(isPublishedBlogPost(entry('draft', '2026-12-04'), now), false);
  assert.equal(isPublishedBlogPost(entry(undefined, '2026-12-04'), now), false);
  assert.equal(isPublishedBlogPost(entry('published', '2026-12-06'), now), false);
  assert.equal(isPublishedBlogPost(entry('published', 'invalid'), now), false);
});

test('blog publication date stays in India across deployment time zones', () => {
  const moduleUrl = new URL('../src/lib/blog-publication.mjs', import.meta.url).href;
  for (const TZ of ['UTC', 'America/Los_Angeles']) {
    const child = spawnSync(process.execPath, ['--input-type=module', '-e', `
      import { formatBlogDate } from ${JSON.stringify(moduleUrl)};
      console.log(formatBlogDate(new Date('2026-12-07T01:34:16+05:30')));
    `], { encoding: 'utf8', env: { ...process.env, TZ } });
    assert.equal(child.status, 0, child.stderr);
    assert.equal(child.stdout.trim(), 'Dec 7, 2026', TZ);
  }
});
