import { afterEach, expect, it, vi } from 'vitest';
import { acceptSession, peekUser } from '../auth';
import { supabase } from '../supabase';

vi.mock('../env', () => ({ env: { supabaseUrl: 'https://example.test', supabaseAnonKey: 'test' } }));
vi.mock('../supabase', () => ({ supabase: { auth: { setSession: vi.fn() } } }));

const user = { id: 'student', email: 'student@example.test' };
function refreshResponse(identity) {
  vi.stubGlobal('fetch', vi.fn(async () => Response.json({
    access_token: 'issued-access', refresh_token: 'issued-refresh',
    expires_in: 3600, token_type: 'bearer', user: identity,
  })));
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

it('installs only credentials returned together by the auth service', async () => {
  refreshResponse(user);
  supabase.auth.setSession.mockResolvedValue({ data: {}, error: null });
  await acceptSession({ user, refreshToken: 'incoming-refresh' });
  expect(supabase.auth.setSession).toHaveBeenCalledWith({
    access_token: 'issued-access', refresh_token: 'issued-refresh',
  });
});

it.each([{ ...user, id: 'other' }, { ...user, email: 'other@example.test' }])(
  'keeps a different identity out of the persistent session', async (identity) => {
    refreshResponse(identity);
    await expect(acceptSession({ user, refreshToken: 'incoming-refresh' })).rejects.toThrow();
    expect(supabase.auth.setSession).not.toHaveBeenCalled();
  },
);

it('checks a revoked link without removing the active session', async () => {
  localStorage.setItem('sb-example-auth-token', 'current-session');
  vi.stubGlobal('fetch', vi.fn(async () => Response.json(
    { code: 'session_not_found', message: 'Session expired' },
    { status: 403, headers: { 'X-Supabase-Api-Version': '2024-01-01' } },
  )));
  await expect(peekUser('expired')).rejects.toThrow();
  expect(fetch).toHaveBeenCalled();
  expect(localStorage.getItem('sb-example-auth-token')).toBe('current-session');
  localStorage.removeItem('sb-example-auth-token');
});
