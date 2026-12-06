/**
 * All blog surfaces use the same publication gate.
 * @param {{data: {status: string, publicationDate: Date}}} entry
 * @param {number} now
 */
export function isPublishedBlogPost(entry, now = Date.now()) {
  const publishedAt = entry.data.publicationDate.getTime();
  return entry.data.status === 'published' && Number.isFinite(publishedAt) && publishedAt <= now;
}

/** @param {Date} date */
export function formatBlogDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'Asia/Kolkata',
  }).format(date);
}
