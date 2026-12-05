/**
 * All blog surfaces use the same publication gate.
 * @param {{data: {status: string, publicationDate: Date}}} entry
 * @param {number} now
 */
export function isPublishedBlogPost(entry, now = Date.now()) {
  const publishedAt = entry.data.publicationDate.getTime();
  return entry.data.status === 'published' && Number.isFinite(publishedAt) && publishedAt <= now;
}
