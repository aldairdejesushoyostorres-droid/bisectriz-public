import { clearExamDrafts } from '../practice/examDraft';
import { browserStorage } from '../app/browserStorage';
// What accounts leave on this device. No Supabase here: the home page reads it on
// every visit, and a visitor without an account must never download the client.

// Everything personal the app keeps in the browser. Theme and language stay: they
// say nothing about the person.
const PROGRESS_PREFIXES = ['progress-v1:', 'diagnostic-v1:', 'mock-v1:', 'exam-v1:', 'account-v1:'];
const SESSION_PREFIX = 'sb-';
const OWNER_KEY = 'account-v1:owner';
function removeKeys(prefixes, storage) {
  clearExamDrafts();
  try {
    Object.keys(storage)
      .filter((k) => prefixes.some((prefix) => k.startsWith(prefix)))
      .forEach((k) => storage.removeItem(k));
  } catch {
    // storage unavailable: nothing to clear
  }
}

/** Progress and results, not the session (after signing out, or for another person). */
export const clearLocalProgress = (storage = browserStorage()) => removeKeys(PROGRESS_PREFIXES, storage);

/** Everything personal, the session included. */
export const clearLocalAppData = (storage = browserStorage()) => removeKeys([...PROGRESS_PREFIXES, SESSION_PREFIX], storage);

export function hasStoredSession(storage = browserStorage()) {
  try {
    return Object.keys(storage).some((k) => /^sb-.+-auth-token$/.test(k));
  } catch {
    return false;
  }
}

/** This page load is the way back from Google or from the sign-in link. */
export function isAuthCallback(url = globalThis.location?.href ?? '') {
  return /[#?&](access_token|error|error_code|error_description)=/.test(url);
}

/** Why the way back failed: 'expired' for a used or old link, 'failed' for the rest. */
export function authLinkError(url = globalThis.location?.href ?? '') {
  if (!/[#?&](error|error_code|error_description)=/.test(url)) return null;
  return /otp_expired/.test(url) ? 'expired' : 'failed';
}

/** The tokens in the fragment of the way back, or null. */
export function linkTokens(url = globalThis.location?.href ?? '') {
  const at = url.indexOf('#');
  if (at < 0) return null;
  const params = new URLSearchParams(url.slice(at + 1));
  const accessToken = params.get('access_token');
  const refreshToken = params.get('refresh_token');
  return accessToken && refreshToken ? { accessToken, refreshToken } : null;
}

/**
 * Mark this device's progress as this person's. If it belonged to someone else
 * (a shared computer whose session ended without signing out), it is cleared
 * first, so one student's answers never join another's account.
 */
export function claimDevice(userId, storage = browserStorage()) {
  try {
    const owner = storage.getItem(OWNER_KEY);
    if (owner && owner !== userId) clearLocalProgress(storage);
    storage.setItem(OWNER_KEY, userId);
  } catch {
    // storage unavailable: there is no local progress to protect
  }
}
