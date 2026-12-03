import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

const sentryMock = vi.hoisted(() => ({
  init: vi.fn(),
  setUser: vi.fn(),
  captureException: vi.fn(),
  withScope: vi.fn((fn) => fn({ setTag: vi.fn() })),
}));
vi.mock('../sentryClient.js', () => sentryMock);

// Fresh module per test: errorReporting keeps "initialized" state at module level.
const load = async () => {
  vi.resetModules();
  return import('../errorReporting.js');
};

describe('scrubEvent', () => {
  it('keeps only the opaque user id (drops email, name, IP)', async () => {
    const { scrubEvent } = await load();
    const out = scrubEvent({
      user: { id: 'u-1', email: 'kid@school.example', username: 'Ana', ip_address: '1.2.3.4' },
    });
    expect(out.user).toEqual({ id: 'u-1' });
  });

  it('drops the user entirely when there is no id', async () => {
    const { scrubEvent } = await load();
    expect(scrubEvent({ user: { ip_address: '1.2.3.4' } }).user).toBeUndefined();
  });

  it('removes cookies, headers and query strings from the request', async () => {
    const { scrubEvent } = await load();
    const out = scrubEvent({
      request: {
        url: 'https://bisectriz.vercel.app/auth?code=secret#access_token=abc',
        cookies: { sb: 'x' },
        headers: { 'User-Agent': 'x' },
        query_string: 'code=secret',
      },
    });
    expect(out.request).toEqual({ url: 'https://bisectriz.vercel.app/auth' });
  });

  it('redacts email addresses in messages, exceptions and breadcrumbs', async () => {
    const { scrubEvent } = await load();
    const out = scrubEvent({
      message: 'login failed for ana.perez@school.example',
      exception: { values: [{ value: 'No profile for Kid@Example.com' }] },
      breadcrumbs: [{ message: 'typed a@b.co', data: { url: 'https://x.supabase.co/rest/v1/p?select=*' } }],
    });
    expect(out.message).toBe('login failed for [email]');
    expect(out.exception.values[0].value).toBe('No profile for [email]');
    expect(out.breadcrumbs[0].message).toBe('typed [email]');
    expect(out.breadcrumbs[0].data.url).toBe('https://x.supabase.co/rest/v1/p');
  });
});

describe('initErrorReporting', () => {
  beforeEach(() => vi.clearAllMocks());
  afterEach(() => vi.unstubAllEnvs());

  it('is a no-op without a DSN', async () => {
    vi.stubEnv('VITE_SENTRY_DSN', '');
    const { initErrorReporting } = await load();
    await initErrorReporting();
    expect(sentryMock.init).not.toHaveBeenCalled();
  });

  it('initializes Sentry with privacy-safe options', async () => {
    vi.stubEnv('VITE_SENTRY_DSN', 'https://key@o1.ingest.sentry.io/1');
    const { initErrorReporting, scrubEvent } = await load();
    await initErrorReporting();

    expect(sentryMock.init).toHaveBeenCalledOnce();
    const opts = sentryMock.init.mock.calls[0][0];
    expect(opts.sendDefaultPii).toBe(false);
    expect(opts.tracesSampleRate).toBe(0);
    expect(opts).not.toHaveProperty('replaysSessionSampleRate');
    expect(opts).not.toHaveProperty('replaysOnErrorSampleRate');
    expect(opts.beforeSend).toBe(scrubEvent);
    const ignored = (message) => opts.ignoreErrors.some((pattern) => (
      typeof pattern === 'string' ? message.includes(pattern) : pattern.test(message)
    ));
    expect(ignored('Failed to fetch')).toBe(true);
    expect(ignored('Failed to fetch dynamically imported module')).toBe(false);

    const defaults = ['Breadcrumbs', 'Console', 'BrowserSession', 'GlobalHandlers'].map((name) => ({ name }));
    expect(opts.integrations(defaults).map((i) => i.name)).toEqual(['Breadcrumbs', 'GlobalHandlers']);
  });

  it('captures a root crash during SDK startup exactly once', async () => {
    vi.stubEnv('VITE_SENTRY_DSN', 'https://key@o1.ingest.sentry.io/1');
    const { initErrorReporting, captureError } = await load();
    const ready = initErrorReporting();
    const error = new Error('Early render failure');
    const reference = '0123456789abcdef0123456789abcdef';
    captureError(error, { boundary: 'root' }, reference);
    await ready;
    expect(sentryMock.captureException).toHaveBeenCalledExactlyOnceWith(error, { event_id: reference });
  });

  it('setUser forwards only the id, and null on logout', async () => {
    vi.stubEnv('VITE_SENTRY_DSN', 'https://key@o1.ingest.sentry.io/1');
    const { initErrorReporting, setUser } = await load();
    await initErrorReporting();

    setUser({ id: 'u-1', email: 'kid@school.example', role: 'student' });
    expect(sentryMock.setUser).toHaveBeenLastCalledWith({ id: 'u-1' });
    setUser(null);
    expect(sentryMock.setUser).toHaveBeenLastCalledWith(null);
  });
});
