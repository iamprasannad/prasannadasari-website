import { siteConfig } from '../config/site';

export function withBase(path: string): string {
  if (!path) return '/';
  if (/^https?:\/\//i.test(path) || path.startsWith('mailto:') || path.startsWith('#')) {
    return path;
  }
  const base = siteConfig.basePath.endsWith('/')
    ? siteConfig.basePath.slice(0, -1)
    : siteConfig.basePath;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}` || '/';
}

export function canonicalUrl(pathname: string): string {
  const site = siteConfig.siteUrl.replace(/\/+$/, '');
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${site}${clean}`;
}

export function formatDate(dateInput: Date | string): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) return String(dateInput);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}
