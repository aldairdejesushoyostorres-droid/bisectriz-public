-- Install the administrator-only routine. Scheduling it is a separate step.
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
