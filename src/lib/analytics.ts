/**
 * Google Analytics 4. Loads for everyone (legitimate interests under POPIA)
 * unless the visitor has opted out on the privacy page.
 */
export const GA_ID = 'G-6W6J3PP679';
const KEY = 'analytics-consent';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const isOptedOut = (): boolean => {
  try {
    return localStorage.getItem(KEY) === 'denied';
  } catch {
    return false;
  }
};

export const setOptOut = (optOut: boolean) => {
  try {
    if (optOut) localStorage.setItem(KEY, 'denied');
    else localStorage.removeItem(KEY);
  } catch {
    /* storage unavailable: choice lasts for this visit only */
  }
  // Takes effect immediately for this visit as well
  (window as any)[`ga-disable-${GA_ID}`] = optOut;
  if (!optOut) loadAnalytics();
};

let loaded = false;

export const loadAnalytics = () => {
  if (loaded || isOptedOut() || typeof document === 'undefined') return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the raw `arguments` object, not an array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  // Page views are sent manually on route change (single-page app).
  window.gtag('config', GA_ID, { send_page_view: false, anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  trackPageView();
};

export const trackPageView = () => {
  if (!window.gtag || isOptedOut()) return;
  window.gtag('event', 'page_view', {
    page_path: window.location.pathname + window.location.search,
    page_location: window.location.href,
    page_title: document.title,
  });
};
