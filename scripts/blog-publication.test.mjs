import test from 'node:test';
import assert from 'node:assert/strict';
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
