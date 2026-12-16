/**
 * Google Analytics 4, loaded only after a visitor accepts (POPIA).
 * Nothing is requested from Google until consent is given.
 */
export const GA_ID = 'G-6W6J3PP679';
const KEY = 'analytics-consent';

type Choice = 'granted' | 'denied' | null;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const getConsent = (): Choice => {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
};

export const setConsent = (choice: 'granted' | 'denied') => {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    /* storage unavailable: choice lasts for this visit only */
  }
  if (choice === 'granted') loadAnalytics();
};

let loaded = false;

export const loadAnalytics = () => {
  if (loaded || typeof document === 'undefined') return;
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
  if (!window.gtag) return;
  window.gtag('event', 'page_view', {
    page_path: window.location.pathname + window.location.search,
    page_location: window.location.href,
    page_title: document.title,
  });
};
