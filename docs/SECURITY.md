# Security and privacy

How the platform protects its users, many of whom are minors. The database
section describes the Supabase project `ifwtmbcmtlwfuvgqfwam`, created on
2026-11-01. It had its pre-launch audit on 2026-11-07 (10 agents, source only). Re-audit
after any change to auth, the database schema, or third-party services.

## Sessions on the device

- The session lives in `localStorage` (`sb-*`), the supabase-js default, and the CSP
  allows no third-party scripts. The way back from sign-in uses the implicit flow: the
  token arrives in the URL fragment, which never reaches a server, Sentry strips it, and
  the app removes it at once. PKCE was left out on purpose: its links fail when opened
  in another browser, which is the usual case for a phone's mail app.
- A session in the URL is not trusted by itself: anyone can craft a link with their own
  account. supabase-js does not read the URL (`detectSessionInUrl: false`). Every return shows the verified email for confirmation.
  After acceptance, an isolated in-memory client refreshes the credentials. Only a
  server-issued session matching that account can enter the app and start sync.
  New accounts confirm age after sign-in, before practice can sync.
- The way back is always `/cuenta` on our own origin, and Supabase only accepts listed URLs.
  The list has exact addresses: no wildcard over `vercel.app`, a domain anyone can use.
- Signing out erases the progress from the device, so the next person on a shared
  computer does not inherit it, also when the server cannot be told. If a session ended without signing out, the device
  remembers whose progress it holds (`account-v1:owner`) and clears it before another
  account joins it. If the cloud cannot be reached, the app warns before signing out.

## Who can get in

- **Accounts are optional.** Anyone practises without one; progress stays on
  the device. Sign-in (Google or magic link, at `/cuenta`) only adds a cloud copy.
- **13+ only.** A new account stores no progress until the user confirms their age
  (`confirm_age()`); RLS refuses progress writes before that, so the rule holds
  against direct API calls.
- **No client roles.** There is no `role` column and no staff policy; the
  owner administers the project from the Supabase dashboard.

## What the database allows

- Row-level security on both tables (`profiles`, `progress`). A user reads and
  writes **only their own rows**; anonymous visitors can read nothing and call
  no function.
- Explicit column grants: a user can change only their display name and their
  progress data. Profiles are created by the signup trigger, which copies
  nothing from the auth user (no email, no Google name, no metadata).
- Limits: display name 1–60 characters; each progress document is a JSON
  object ≤ 256 KB, one per path (`sat`, `olympiad`, `primary`), measured in binary
  because a number like `1e131000` grows when turned into text, so numbers beyond
  10^15 or below 10^-15 are refused; a second write to the same row within 2 seconds is
  refused (`too_many_writes`), and clients cannot delete a row, which would reset it.
- Every function pins `search_path = ''`. Trigger functions are not callable
  over the API. Default privileges give future tables no client grants.
- `delete_my_account()` deletes the caller's auth user; profile and progress
  cascade.
- Full schema: [`supabase/schema.sql`](../supabase/schema.sql); behaviour
  checks: [`supabase/tests/rls_check.sql`](../supabase/tests/rls_check.sql).

## What the browser loads

- **No third-party runtime requests.** Scripts, styles, fonts (including KaTeX
  and its fonts) are served from our own origin. Network requests go only to
  Supabase, to Sentry when a crash is reported, and to Vercel Web Analytics,
  which is served from our own origin, with no cookies and no personal data.
- **Strict Content-Security-Policy** (`vercel.json`): `script-src 'self'`, no
  `eval`, `frame-ancestors 'none'`, plus `nosniff`, `X-Frame-Options: DENY`, a
  strict referrer policy, and camera/microphone/geolocation disabled. HSTS comes from
  Vercel, not from this file: check it on the launch domain.
- No source maps in production.
- Math is rendered by KaTeX with `trust: false`, and all surrounding text is
  HTML-escaped (tested, including `\href` and injected tags).
- The calculator uses its own expression parser (`calcEval.js`), never `eval`.

## Personal data

- Without an account, nothing leaves the device: progress stays in the browser.
- With an account: the email used to sign in (held by Supabase Auth, never
  copied to our tables), an optional display name, the 13+ confirmation and
  practice progress. Nothing else: no birth date, phone, location or contacts.
- Error reports (Sentry) are crash-only: no session replay, no IP, no cookies.
  The user appears only as an opaque id, and emails in messages are redacted.
- Privacy notice in Spanish and English at `/privacidad`. Accounts come with
  self-serve deletion, which also clears the data kept on the device.

## Accepted risks

| Item | Why it is accepted |
|---|---|
| Supabase "leaked password protection" off | Pro-plan feature, and there are no passwords: sign-in is Google or a magic link. |
| Advisor lint 0029 on `confirm_age()` and `delete_my_account()` | Intentional: signed-in users must call them. Each acts only on the caller's own account. |

## Checks to repeat

```bash
npm audit --omit=dev           # production dependencies: expect 0
npm run lint && npm run test:run
npm run check:public
curl -sI https://bisectriz.com/ | grep -i content-security-policy
```

When adding a function: revoke `EXECUTE` from `public` by hand; default privileges do
not cover it.

When adding a table: owner-only RLS on every operation (`TO authenticated`),
`ON DELETE CASCADE` from `profiles`, a size limit on any JSON blob, and explicit
column grants (default privileges grant nothing). Then re-run
`supabase/tests/rls_check.sql`.

Also review the Supabase security advisor (expect only lint 0029 on
`confirm_age()` and `delete_my_account()`, both intended), and run the SAT originality gate before shipping new
questions (`scripts/sat-bank/README.md`).
