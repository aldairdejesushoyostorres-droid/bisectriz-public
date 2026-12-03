/**
 * Error Reporting Service — privacy-first Sentry wrapper.
 *
 * Users include minors, so this reports CRASHES ONLY and collects the minimum
 * needed to fix them:
 *   - no session replay, no performance tracing, no session tracking
 *   - no default PII (sendDefaultPii: false → no IP address, no cookies)
 *   - user identified only by their opaque account id (never email or name)
 *   - console output is not recorded; URLs lose query strings and fragments
 *   - any email address that slips into an event is redacted
 *
 * No-op unless VITE_SENTRY_DSN is set, so dev/test builds report nothing.
 *
 * Usage:
 *   initErrorReporting();                       // main.jsx, once
 *   captureError(error, { component: 'SATApp' });
 *   setUser({ id: user.id });                   // after login; null on logout
 */

let _sentry = null;
let _initialized = false;
// Retain a few early crashes in memory only while the optional SDK loads.
let startupErrors = null;

// Integrations dropped from Sentry's defaults (see getDefaultIntegrations):
// Console records console.* calls as breadcrumbs; BrowserSession sends a ping
// on every page load. Neither is needed to diagnose a crash.
const DROPPED_INTEGRATIONS = new Set(['Console', 'BrowserSession']);

const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;

/** Remove the query string and fragment (may carry tokens or search terms). */
export const stripUrl = (url) =>
  typeof url === 'string' ? url.split(/[?#]/)[0] : url;

const redact = (value) =>
  typeof value === 'string' ? value.replace(EMAIL_RE, '[email]') : value;

/**
 * Strip personal data from an event before it leaves the browser.
 * Exported for tests; used as Sentry's beforeSend.
 */
export function scrubEvent(event) {
  if (event.user) {
    event.user = event.user.id ? { id: event.user.id } : undefined;
  }
  if (event.request) {
    delete event.request.cookies;
    delete event.request.headers;
    delete event.request.query_string;
    event.request.url = stripUrl(event.request.url);
  }
  event.message = redact(event.message);
  for (const ex of event.exception?.values || []) {
    ex.value = redact(ex.value);
  }
  for (const crumb of event.breadcrumbs || []) {
    crumb.message = redact(crumb.message);
    if (crumb.data?.url) crumb.data.url = stripUrl(crumb.data.url);
    if (crumb.data?.from) crumb.data.from = stripUrl(crumb.data.from);
    if (crumb.data?.to) crumb.data.to = stripUrl(crumb.data.to);
  }
  return event;
}

/**
 * Initialize error reporting. Call once at app startup.
 * If VITE_SENTRY_DSN is not set, this is a no-op and the app works normally.
 */
export async function initErrorReporting() {
  if (_initialized) return;
  _initialized = true;

  const dsn = import.meta.env.VITE_SENTRY_DSN;
  if (!dsn) return;
  startupErrors = [];

  try {
    // Separate chunk: only downloaded when reporting is configured.
    const Sentry = await import('./sentryClient.js');

    Sentry.init({
      dsn,
      environment: import.meta.env.MODE,
      release: import.meta.env.VITE_APP_VERSION || '0.0.0',

      sendDefaultPii: false,
      integrations: (defaults) =>
        defaults.filter((i) => !DROPPED_INTEGRATIONS.has(i.name)),
      // No tracing, no replay: neither integration is added.
      tracesSampleRate: 0,
      maxBreadcrumbs: 30,

      // Filter out noisy errors
      ignoreErrors: [
        // Browser extensions
        /Extensions/i,
        /chrome-extension/i,
        // Ordinary fetch failures. Keep module-specific failures reported by lazyRoute.
        /^(?:Failed to fetch|Load failed|NetworkError(?: when attempting to fetch resource\.)?)$/i,
        // ResizeObserver (benign browser noise)
        'ResizeObserver loop',
      ],

      beforeSend: scrubEvent,
    });
    _sentry = Sentry;
    for (const [error, context, reference] of startupErrors) captureError(error, context, reference);
  } catch {
    // Reporting is optional — never let it break the app.
  } finally {
    startupErrors = null;
  }
}

/**
 * Capture an error with optional context.
 * @param {Error} error
 * @param {Record<string, string>} [context] - Extra context tags
 */
export function captureError(error, context, reference) {
  if (_sentry) {
    _sentry.withScope((scope) => {
      if (context) {
        Object.entries(context).forEach(([key, value]) => {
          scope.setTag(key, value);
        });
      }
      _sentry.captureException(error, reference ? { event_id: reference } : undefined);
    });
  } else if (startupErrors && startupErrors.length < 8) {
    startupErrors.push([error, context, reference]);
  }
}

/**
 * Capture a message (non-error event).
 * @param {string} message
 * @param {'info' | 'warning' | 'error'} [level='info']
 */
export function captureMessage(message, level = 'info') {
  if (_sentry) {
    _sentry.captureMessage(message, level);
  }
}

/**
 * Set the current user for error attribution — by opaque id only.
 * Any other fields passed in (email, name, role) are deliberately dropped.
 * Call after login; call with null on logout.
 * @param {{ id: string } | null} user
 */
export function setUser(user) {
  if (_sentry) {
    _sentry.setUser(user?.id ? { id: user.id } : null);
  }
}

/**
 * Add breadcrumb for debugging context.
 * @param {{ category: string, message: string, level?: string }} breadcrumb
 */
export function addBreadcrumb(breadcrumb) {
  if (_sentry) {
    _sentry.addBreadcrumb(breadcrumb);
  }
}
