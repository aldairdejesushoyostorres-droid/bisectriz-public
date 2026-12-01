-- ============================================================================
-- Bisectriz — database schema (Supabase project ifwtmbcmtlwfuvgqfwam)
--
-- The whole schema of the NEW project, created clean for the relaunch
-- (F2-2, 2026-11-01). Applied as migrations `baseline_v1` and
-- `is_age_confirmed_invoker`; this file is the source of truth. Later changes
-- go in `migrations/` and are folded back here.
--
-- Principles:
--   * Accounts are optional: anyone practises without one, progress lives on the
--     device. The cloud only mirrors progress for signed-in users.
--   * Minimal data: an optional display name, the auth email (held by Supabase
--     Auth, not copied here) and progress. Nothing else.
--   * Accounts are 13+ only: the age is confirmed once (confirm_age()), and the
--     database refuses to store progress until it is.
--   * No client roles. There is no `role` column and no staff policy; the
--     owner manages the project from the Supabase dashboard (service_role).
--   * RLS on every table, explicit grants, size limits and a write throttle.
--   * Designed so classes/teachers can be added later as new tables that
--     reference profiles(id) — nothing here needs to change for that.
--
-- ============================================================================


-- is_age_confirmed() (SQL) reads profiles, which is created further down.
SET check_function_bodies = off;

-- ─── Functions ──────────────────────────────────────────────────────────────
-- All pin `search_path = ''`; object names are fully qualified as a result.

-- Stamp updated_at on every row update (profiles: renames and the age
-- confirmation, which can follow signup within a second, so no throttle).
CREATE OR REPLACE FUNCTION public.touch()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Same, and refuse a second write to the same progress row within 2 seconds
-- (abuse limit on writes; the app debounces its syncs well above that).
CREATE OR REPLACE FUNCTION public.touch_and_throttle()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  IF TG_OP = 'UPDATE' AND OLD.updated_at > now() - interval '2 seconds' THEN
    RAISE EXCEPTION 'too_many_writes' USING ERRCODE = '54000';
  END IF;
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Create the (empty) profile on signup. Nothing is copied from the auth user:
-- no email, no name from Google, no client-supplied metadata.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (id) VALUES (NEW.id);
  RETURN NEW;
END;
$$;

-- The signed-in user confirms they are 13 or older. Idempotent: the first
-- confirmation time is kept.
CREATE OR REPLACE FUNCTION public.confirm_age()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  uid uuid := auth.uid();
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'not_signed_in' USING ERRCODE = '42501';
  END IF;
  UPDATE public.profiles
     SET age_confirmed_at = now()
   WHERE id = uid AND age_confirmed_at IS NULL;
END;
$$;

-- The signed-in user permanently deletes their own account; the cascade
-- removes their profile and progress. Intentionally SECURITY DEFINER +
-- EXECUTE for `authenticated` (advisor lint 0029; it only acts on auth.uid()).
CREATE OR REPLACE FUNCTION public.delete_my_account()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  uid uuid := auth.uid();
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'not_signed_in' USING ERRCODE = '42501';
  END IF;
  DELETE FROM auth.users WHERE id = uid;
END;
$$;

-- True when the signed-in user has confirmed their age. Used by the progress
-- RLS policies; SECURITY INVOKER is enough, since a user can read their own
-- profile row (migration `is_age_confirmed_invoker`).
CREATE OR REPLACE FUNCTION public.is_age_confirmed()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
     WHERE id = (SELECT auth.uid()) AND age_confirmed_at IS NOT NULL
  );
$$;


-- ─── Tables ─────────────────────────────────────────────────────────────────

-- One row per account (1:1 with auth.users).
CREATE TABLE IF NOT EXISTS public.profiles (
  id               uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name     text CHECK (display_name IS NULL OR char_length(display_name) BETWEEN 1 AND 60),
  age_confirmed_at timestamptz,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now()
);

-- Progress, one JSON document per user and path (the cloud copy of the
-- device's local progress; the app merges the two on sign-in).
CREATE TABLE IF NOT EXISTS public.progress (
  user_id    uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  module     text NOT NULL CHECK (module IN ('sat', 'olympiad', 'primary')),
  data       jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, module)
);

-- 256 KB, measured without building the document as text: a JSON number such as
-- 1e131000 is a few bytes in the request and 131,000 digits as text. Progress holds
-- counts and timestamps, so numbers that large or that small are refused outright.
ALTER TABLE public.progress DROP CONSTRAINT IF EXISTS progress_data_check;
ALTER TABLE public.progress ADD CONSTRAINT progress_data_check CHECK (
  jsonb_typeof(data) = 'object'
  AND pg_column_size(data) <= 262144
  AND NOT jsonb_path_exists(data, '$.** ? (@.type() == "number" && (@.abs() > 1e15 || (@ != 0 && @.abs() < 1e-15)))')
);


-- ─── Triggers ───────────────────────────────────────────────────────────────
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

DROP TRIGGER IF EXISTS profiles_touch ON public.profiles;
CREATE TRIGGER profiles_touch
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.touch();

DROP TRIGGER IF EXISTS progress_touch ON public.progress;
CREATE TRIGGER progress_touch
  BEFORE INSERT OR UPDATE ON public.progress
  FOR EACH ROW EXECUTE FUNCTION public.touch_and_throttle();


-- ─── Row Level Security ─────────────────────────────────────────────────────
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.progress ENABLE ROW LEVEL SECURITY;

-- profiles — the owner reads and renames their own row. Rows are created only
-- by the signup trigger and removed when the auth user is deleted (no policies).
DROP POLICY IF EXISTS profiles_select_own ON public.profiles;
CREATE POLICY profiles_select_own ON public.profiles
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = id);
DROP POLICY IF EXISTS profiles_update_own ON public.profiles;
CREATE POLICY profiles_update_own ON public.profiles
  FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = id) WITH CHECK ((SELECT auth.uid()) = id);

-- progress — the owner reads freely; writes need the 13+ check. Rows are never deleted
-- one by one: that would reset the write throttle, and deleting the account cascades.
DROP POLICY IF EXISTS progress_select_own ON public.progress;
CREATE POLICY progress_select_own ON public.progress
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
DROP POLICY IF EXISTS progress_insert_own ON public.progress;
CREATE POLICY progress_insert_own ON public.progress
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT auth.uid()) = user_id AND (SELECT public.is_age_confirmed()));
DROP POLICY IF EXISTS progress_update_own ON public.progress;
CREATE POLICY progress_update_own ON public.progress
  FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id AND (SELECT public.is_age_confirmed()));
DROP POLICY IF EXISTS progress_delete_own ON public.progress;


-- ─── Grants (explicit; nothing relies on Supabase's defaults) ───────────────
REVOKE ALL ON public.profiles, public.progress FROM anon, authenticated, public;

GRANT SELECT                       ON public.profiles TO authenticated;
GRANT UPDATE (display_name)        ON public.profiles TO authenticated;
GRANT SELECT                       ON public.progress TO authenticated;
GRANT INSERT (user_id, module, data) ON public.progress TO authenticated;
-- user_id/module too, because a PostgREST upsert SETs every column it sends;
-- RLS still pins user_id to the caller and the key keeps one row per module.
GRANT UPDATE (user_id, module, data) ON public.progress TO authenticated;

-- Future tables in public get no client grants until a migration adds them.
ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES    FROM anon, authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON FUNCTIONS FROM anon, authenticated, public;
ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON SEQUENCES FROM anon, authenticated;

-- Trigger/helper functions are not RPC endpoints.
REVOKE EXECUTE ON FUNCTION public.touch()              FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.touch_and_throttle() FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.handle_new_user()    FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.is_age_confirmed()   FROM anon, public;
GRANT  EXECUTE ON FUNCTION public.is_age_confirmed()   TO authenticated;   -- evaluated inside RLS

-- Callable RPC: signed-in users only.
REVOKE EXECUTE ON FUNCTION public.confirm_age()       FROM anon, public;
GRANT  EXECUTE ON FUNCTION public.confirm_age()       TO authenticated;
REVOKE EXECUTE ON FUNCTION public.delete_my_account() FROM anon, public;
GRANT  EXECUTE ON FUNCTION public.delete_my_account() TO authenticated;


-- ─── Account retention ─────────────────────────────────────────────────────
CREATE SCHEMA IF NOT EXISTS bisectriz_maintenance;
REVOKE ALL ON SCHEMA bisectriz_maintenance FROM PUBLIC, anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION bisectriz_maintenance.purge_unconfirmed_accounts()
RETURNS bigint
LANGUAGE sql
SECURITY INVOKER
SET search_path = ''
AS $$
  WITH candidates AS (
    SELECT p.id
    FROM public.profiles AS p
    JOIN auth.users AS u ON u.id = p.id
    WHERE p.age_confirmed_at IS NULL
      AND u.created_at <= now() - interval '30 days'
      AND p.created_at <= now() - interval '30 days'
      AND NOT EXISTS (SELECT 1 FROM public.progress AS pr WHERE pr.user_id = p.id)
    ORDER BY p.created_at, p.id
    LIMIT 100
    -- Skip accounts being confirmed or otherwise updated. Keep both rows
    -- locked until the auth deletion and its cascades commit.
    FOR UPDATE OF p, u SKIP LOCKED
  ), deleted AS (
    DELETE FROM auth.users AS u
    USING candidates AS c
    WHERE u.id = c.id
    RETURNING u.id
  )
  SELECT count(*) FROM deleted;
$$;

REVOKE ALL ON FUNCTION bisectriz_maintenance.purge_unconfirmed_accounts()
  FROM PUBLIC, anon, authenticated, service_role;
