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

Write a migration in `migrations/`, fold it into `schema.sql`, run the drill
below, then review the migration separately before applying it. Check the
hosted security advisor after any change.

## Recovery drill

With Docker and Bash, run `bash supabase/tests/recovery.sh` from the repo
root. The disposable PostgreSQL 17 container has no network and mounts only
this directory read-only. It creates stub Auth objects and uses the checked-in
schema. Never run the test files or cleanup fixtures against a hosted project.

The drill runs the 19 access checks and the retention cases before and after a
custom-format dump and transactional restore to a second database. It compares
all synthetic auth, profile and progress rows, tests access with and without a
subject and deletes one fictional account while verifying the other survives.
A mismatch stops the job. Restore time covers only the tiny fixture.

This exercises database behaviour with simulated claims. It does not back up
the live project or cover Supabase Auth sessions, storage, cron configuration,
migration history or provider recovery time. For an actual incident, first
confirm a usable backup and its timestamp, restore into a separate restricted
project with outbound email and cron off, validate counts, permissions and
sign-in with test accounts, and require owner approval before any cutover.
Keep dumps out of Git, CI logs and artifacts.

### Automated checks

GitHub Actions → Maintenance runs the drill and an npm audit (including dev
packages, failing at moderate severity) for pull requests and pushes to main.
The private repository repeats them Mondays at 08:23 UTC. Its availability job
also runs every six hours at minute 37 UTC and on PRs and pushes to main.
Use Run workflow for a manual repeat. The scheduled jobs require this workflow
on the default branch.

Run `node --test scripts/release/production-checks.mjs` for the monitor tests
and `node scripts/release/check-production.mjs` to check the public homepage,
entry script, base and math stylesheets and two figures. The monitor checks
the current public build, independently of the PR preview. If it fails, check
the reported path and release against the deployment and recent Sentry events.
If the bundler or sample paths change intentionally, update the check and its
fixtures together. Actions failures rely on GitHub notification settings.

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
