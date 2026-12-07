/** Build share dialogs without loading third-party scripts or tracking pixels. */
export function buildShareLinks({ url, title, image }) {
  const resource = new URL(url);
  if (!['https:', 'http:'].includes(resource.protocol)) throw new Error('Sharing requires a public web URL.');
  const link = (base, params) => `${base}?${new URLSearchParams(params)}`;
  let media;
  if (image) {
    const candidate = new URL(image);
    if (['https:', 'http:'].includes(candidate.protocol) && !/\.svg$/i.test(candidate.pathname)) media = candidate.href;
  }
  return {
    linkedin: link('https://www.linkedin.com/sharing/share-offsite/', { url }),
    facebook: link('https://www.facebook.com/sharer/sharer.php', { u: url }),
    pinterest: link('https://www.pinterest.com/pin/create/button/', { url, description: title, ...(media ? { media } : {}) }),
    x: link('https://twitter.com/intent/tweet', { url, text: title }),
    whatsapp: link('https://wa.me/', { text: `${title}\n${url}` }),
    telegram: link('https://t.me/share/url', { url, text: title }),
    email: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${title}\n${url}`)}`,
  };
}

/** @param {{title: string, url: string}} data
 * @param {{share?: (data: {title: string, url: string}) => Promise<void>}} device
 */
export async function shareWithDevice(data, device) {
  if (typeof device.share !== 'function') return 'unavailable';
  try {
    await device.share(data);
    return 'shared';
  } catch (error) {
    return error?.name === 'AbortError' ? 'cancelled' : 'unavailable';
  }
}
