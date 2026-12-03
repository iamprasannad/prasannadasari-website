export type AnalyticsEventName =
  | 'publication_view'
  | 'pdf_reader_open'
  | 'pdf_download_click'
  | 'pdf_page_view'
  | 'reading_progress'
  | 'video_play'
  | 'podcast_open'
  | 'project_open'
  | 'external_link_click'
  | 'resume_download'
  | 'search'
  | 'share_click';

export const CONSENT_STORAGE_KEY = 'pd_privacy_consent_v1';

export interface ConsentState {
  analytics: boolean;
  embeds: boolean;
  updatedAt: string;
}

export function getConsentState(): ConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    return {
      analytics: Boolean(parsed.analytics),
      embeds: Boolean(parsed.embeds),
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function getStoredUtmParams(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const params = new URLSearchParams(window.location.search);
    const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
    const found: Record<string, string> = {};
    for (const k of keys) {
      const val = params.get(k);
      if (val) found[k] = val;
    }
    if (Object.keys(found).length > 0) {
      window.sessionStorage.setItem('pd_utm_params', JSON.stringify(found));
      return found;
    }
    const cached = window.sessionStorage.getItem('pd_utm_params');
    return cached ? (JSON.parse(cached) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export function trackEvent(
  name: AnalyticsEventName,
  params: Record<string, string | number | boolean | undefined> = {}
): void {
  if (typeof window === 'undefined') return;
  const consent = getConsentState();
  if (!consent?.analytics) return;

  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag !== 'function') return;

  const utms = getStoredUtmParams();
  gtag('event', name, {
    ...utms,
    ...params,
  });
}
