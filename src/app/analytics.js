// Vercel Web Analytics (spec 6): page views only, no cookies, no personal data.
// The script is served from the site itself (/_vercel/insights), so the CSP needs
// nothing new. URLs lose their query string and fragment before they are sent.
import { inject } from '@vercel/analytics';

/** The address without ?query or #fragment (they may carry search terms or tokens). */
export function stripUrl(url) {
  return String(url).split(/[?#]/)[0];
}

/** Count page views in deployed builds only (dev and tests send nothing). */
export function initAnalytics() {
  if (!import.meta.env.PROD) return;
  inject({ mode: 'production', beforeSend: (event) => ({ ...event, url: stripUrl(event.url) }) });
}
