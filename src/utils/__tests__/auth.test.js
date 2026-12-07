import { afterEach, expect, it, vi } from 'vitest';
import { createClient } from '@supabase/supabase-js';
import { acceptSession, peekUser, pullProgress, pushProgress } from '../auth';
import { supabase } from '../supabase';

vi.mock('../env', () => ({ env: { supabaseUrl: 'https://example.test', supabaseAnonKey: 'test' } }));
vi.mock('../supabase', () => ({ supabase: { auth: { setSession: vi.fn() }, from: vi.fn() } }));

const user = { id: 'student', email: 'student@example.test' };

it('uses the exact revision in the REST update and detects competing inserts and updates', async () => {
  const revision = '2026-12-06T09:30:45.123456+00:00';
  const data = { v: 1 };
  const request = vi.fn()
    .mockResolvedValueOnce(Response.json([{ module: 'sat', data, updated_at: revision }]))
    .mockResolvedValueOnce(Response.json([]))
    .mockResolvedValueOnce(Response.json([{ module: 'sat' }]))
    .mockResolvedValueOnce(Response.json({ code: '23505', message: 'duplicate key' }, { status: 409 }))
    .mockResolvedValueOnce(new Response(null, { status: 201 }))
    .mockResolvedValueOnce(Response.json({ code: '42501', message: 'permission denied' }, { status: 403 }));
  const client = createClient('https://example.test', 'test', {
    accessToken: async () => 'test', global: { fetch: request },
  });
  supabase.from.mockImplementation((table) => client.from(table));

  const [row] = await pullProgress(user.id, ['sat']);
  expect(new URL(request.mock.calls[0][0]).searchParams.get('select')).toBe('module,data,updated_at');
  expect(await pushProgress(user.id, 'sat', data, row.updated_at)).toBe(false);
  const [url, options] = request.mock.calls[1];
  expect(options.method).toBe('PATCH');
  expect(Object.fromEntries(new URL(url).searchParams)).toMatchObject({
    user_id: 'eq.student', module: 'eq.sat', updated_at: 'eq.' + revision, select: 'module',
  });
  expect(await pushProgress(user.id, 'sat', data, revision)).toBe(true);
  expect(await pushProgress(user.id, 'sat', data, null)).toBe(false);
  expect(request.mock.calls[3][1].method).toBe('POST');
  expect(new Headers(request.mock.calls[3][1].headers).get('prefer') ?? '').not.toContain('merge-duplicates');
  expect(await pushProgress(user.id, 'sat', data, null)).toBe(true);
  await expect(pushProgress(user.id, 'sat', data, null)).rejects.toMatchObject({ code: '42501' });
});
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
