# Supabase database

For your own deployment, create a Supabase project and apply `schema.sql` to it.
Set the project URL and publishable key in `.env.local` using `.env.example`.

## Files

- **`schema.sql`** — the complete schema: two tables (`profiles`, `progress`),
  RLS, explicit grants, limits and the RPCs `confirm_age()` and
  `delete_my_account()`. Source of truth; the header lists the principles.
- **`migrations/`** — incremental schema changes for the hosted project.
- **`tests/rls_check.sql`** — 19 behaviour checks (13+ gate, write throttle,
  isolation between users, size cap, anon lockout, cascade delete) run in a
  transaction that rolls back. Re-run after every schema change.
- **`tests/account_retention_check.sql`** — retention and permission checks on
  an isolated database, using fictional accounts in a transaction that rolls back.

## Contract for the app

- Signing up creates an empty profile (no name, nothing copied from Google).
- Call `rpc('confirm_age')` once the user confirms 13+; until then progress
  writes are refused by RLS (reads still work).
- Progress: read `module, data, updated_at` for the owner. Insert a missing row, or update its data only if the owner, module and original `updated_at` match. On a duplicate insert or an update returning zero rows, read again and merge the pending local progress before retrying.
  `data` is a JSON object ≤ 256 KB. Writes to the same row less than 2 s apart
  fail with `too_many_writes` (SQLSTATE 54000): debounce syncs (≥ 5 s) and
  retry later on that error.
- `rpc('delete_my_account')` removes the auth user, profile and progress.

## Changing the schema

Write a migration in `migrations/`, apply it to the new project, fold it into
`schema.sql`, re-run `tests/rls_check.sql`, and check the security advisor.

## Incomplete account retention

An account qualifies after both its auth record and profile are 30 days old, if
the profile has no age confirmation and the account has no cloud progress.
The maintenance function is accessible to the database administrator. Each run
deletes up to 100 qualifying auth accounts and their profiles. The migration
installs the function without scheduling it.

Before activation, use the SQL Editor as `postgres` to count eligible accounts:

```sql
SELECT count(*) AS eligible_accounts
FROM public.profiles AS p
JOIN auth.users AS u ON u.id = p.id
WHERE p.age_confirmed_at IS NULL
  AND u.created_at <= now() - interval '30 days'
  AND p.created_at <= now() - interval '30 days'
  AND NOT EXISTS (SELECT 1 FROM public.progress AS pr WHERE pr.user_id = p.id);
```

After reviewing the count and obtaining approval for activation, apply the
retention migration. In the Supabase dashboard, open **Integrations → Cron**
and enable `pg_cron` if it is off. Then schedule the job as `postgres`:

```sql
SELECT cron.schedule(
  'bisectriz-expire-unconfirmed-accounts',
  '7 * * * *',
  $$SELECT bisectriz_maintenance.purge_unconfirmed_accounts();$$
);
```

The job runs at minute 7 of each hour. In **Integrations → Cron → Jobs**, check
the job is active and use **History** to verify its first run succeeded. To stop
future runs, deactivate the job in Cron or use:

```sql
SELECT cron.unschedule('bisectriz-expire-unconfirmed-accounts');
```

## Accepted advisor warnings

Lint 0029 (signed-in users can execute a SECURITY DEFINER function) on
`confirm_age()` and `delete_my_account()`: both are meant to be called by
signed-in users and act only on `auth.uid()`.

## Dashboard settings (not SQL)

- **Google**: [configure the Google provider](https://supabase.com/docs/guides/auth/social-login/auth-google) for your project.
- **Authentication → URL Configuration**: set the Site URL to your production origin.
  Add the exact `/cuenta` URL on that origin under Redirect URLs. For local
  development, add `http://localhost:5173/cuenta`. Bisectriz uses
  `https://bisectriz.com` and `https://bisectriz.com/cuenta` in production.
  Use exact URLs for any other environments you control.
- **Emails**: configure [custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp)
  and the magic-link template for your own sending domain.
