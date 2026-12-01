import { beforeEach, describe, expect, it } from 'vitest';
import {
  authLinkError, claimDevice, clearLocalAppData, clearLocalProgress, hasStoredSession, isAuthCallback, linkTokens,
} from '../device';

beforeEach(() => localStorage.clear());

const PROGRESS_KEYS = ['progress-v1:sat', 'diagnostic-v1:sat', 'mock-v1:sat', 'exam-v1:olimpiada'];

describe('the way back from sign-in', () => {
  it('reads both tokens from the fragment only', () => {
    expect(linkTokens('https://x.test/cuenta#access_token=a&refresh_token=b')).toEqual({ accessToken: 'a', refreshToken: 'b' });
    expect(linkTokens('https://x.test/cuenta#access_token=a')).toBeNull();
    expect(linkTokens('https://x.test/cuenta?access_token=a&refresh_token=b')).toBeNull();
    expect(linkTokens('https://x.test/cuenta#error=access_denied')).toBeNull();
  });
});

describe('clearing the device', () => {
  it('removes everything personal, under the keys the app really uses', () => {
    const keys = [...PROGRESS_KEYS, 'sb-abc-auth-token', 'account-v1:owner'];
    keys.forEach((key) => localStorage.setItem(key, '{}'));
    clearLocalAppData();
    keys.forEach((key) => expect(localStorage.getItem(key)).toBeNull());
  });

  it('keeps the theme and the language', () => {
    localStorage.setItem('bisectriz-theme', 'dark');
    localStorage.setItem('bisectriz-lang', 'en');
    clearLocalAppData();
    expect(localStorage.getItem('bisectriz-theme')).toBe('dark');
    expect(localStorage.getItem('bisectriz-lang')).toBe('en');
  });

  it('can clear the progress and leave the session', () => {
    localStorage.setItem('progress-v1:sat', '{}');
    localStorage.setItem('sb-abc-auth-token', '{}');
    clearLocalProgress();
    expect(localStorage.getItem('progress-v1:sat')).toBeNull();
    expect(localStorage.getItem('sb-abc-auth-token')).toBe('{}');
  });
});

describe('knowing without Supabase whether it is needed', () => {
  it('sees a stored session', () => {
    expect(hasStoredSession()).toBe(false);
    localStorage.setItem('sb-abc-auth-token', '{}');
    expect(hasStoredSession()).toBe(true);
  });

  it('sees the way back from signing in, and why it failed', () => {
    expect(isAuthCallback('https://x.app/cuenta')).toBe(false);
    expect(isAuthCallback('https://x.app/cuenta#access_token=a&type=magiclink')).toBe(true);
    expect(authLinkError('https://x.app/cuenta#access_token=a')).toBeNull();
    expect(authLinkError('https://x.app/cuenta#error=access_denied&error_code=otp_expired')).toBe('expired');
    expect(authLinkError('https://x.app/cuenta?error=server_error')).toBe('failed');
  });
});

describe('claimDevice', () => {
  it('keeps the progress of the same person, and of whoever had no account', () => {
    localStorage.setItem('progress-v1:sat', '{}');
    claimDevice('ana');
    expect(localStorage.getItem('progress-v1:sat')).toBe('{}');
    claimDevice('ana');
    expect(localStorage.getItem('progress-v1:sat')).toBe('{}');
  });

  it('never joins one student\'s progress to another\'s account', () => {
    claimDevice('ana');
    localStorage.setItem('progress-v1:sat', '{}');
    claimDevice('luis');
    expect(localStorage.getItem('progress-v1:sat')).toBeNull();
    expect(localStorage.getItem('account-v1:owner')).toBe('luis');
  });
});
