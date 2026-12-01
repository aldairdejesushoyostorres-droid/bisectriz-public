-- Run on an isolated test database with the retention migration installed.
BEGIN;

INSERT INTO auth.users (id, instance_id, aud, role, email, raw_app_meta_data, raw_user_meta_data, created_at, updated_at)
SELECT id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
       email, '{}', '{}', now() - age, now()
FROM (VALUES
  ('11111111-1111-1111-1111-111111111111'::uuid, 'expired@example.test', interval '31 days'),
  ('22222222-2222-2222-2222-222222222222', 'exactly@example.test', interval '30 days'),
  ('33333333-3333-3333-3333-333333333333', 'recent@example.test', interval '30 days' - interval '1 second'),
  ('44444444-4444-4444-4444-444444444444', 'confirmed@example.test', interval '45 days'),
  ('55555555-5555-5555-5555-555555555555', 'with-progress@example.test', interval '45 days'),
  ('66666666-6666-6666-6666-666666666666', 'recent-profile@example.test', interval '45 days'),
  ('77777777-7777-7777-7777-777777777777', 'missing-profile@example.test', interval '45 days'),
  ('88888888-8888-8888-8888-888888888888', 'recent-auth@example.test', interval '1 day')
) AS fixtures(id, email, age);

UPDATE public.profiles AS p
SET created_at = u.created_at
FROM auth.users AS u
WHERE p.id = u.id AND u.email LIKE '%@example.test'
  AND u.email NOT IN ('recent-profile@example.test', 'recent-auth@example.test');

UPDATE public.profiles SET created_at = now() - interval '45 days'
WHERE id = '88888888-8888-8888-8888-888888888888';
DELETE FROM public.profiles WHERE id = '77777777-7777-7777-7777-777777777777';

SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims', '{"sub":"44444444-4444-4444-4444-444444444444","role":"authenticated"}', true);
SELECT public.confirm_age();
INSERT INTO public.progress (user_id, module, data)
VALUES ('44444444-4444-4444-4444-444444444444', 'sat', '{"attempts":10}');
RESET ROLE;

-- A pre-existing row without age confirmation must also be protected.
INSERT INTO public.progress (user_id, module, data)
VALUES ('55555555-5555-5555-5555-555555555555', 'sat', '{"attempts":2}');

DO $$
DECLARE
  app_role text;
BEGIN
  FOREACH app_role IN ARRAY ARRAY['anon', 'authenticated', 'service_role'] LOOP
    IF has_schema_privilege(app_role, 'bisectriz_maintenance', 'USAGE')
      OR has_function_privilege(app_role, 'bisectriz_maintenance.purge_unconfirmed_accounts()', 'EXECUTE') THEN
      RAISE EXCEPTION 'Unexpected cleanup privileges for %', app_role;
    END IF;
  END LOOP;

  IF bisectriz_maintenance.purge_unconfirmed_accounts() <> 2 THEN
    RAISE EXCEPTION 'Expected to delete the two accounts that reached 30 days';
  END IF;
  IF EXISTS (SELECT 1 FROM auth.users WHERE email IN ('expired@example.test', 'exactly@example.test'))
    OR EXISTS (SELECT 1 FROM public.profiles WHERE id IN (
      '11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222'
    )) THEN
    RAISE EXCEPTION 'Expired users and their profiles should be gone';
  END IF;
  IF (SELECT count(*) FROM auth.users WHERE email LIKE '%@example.test') <> 6
    OR (SELECT data FROM public.progress WHERE user_id = '44444444-4444-4444-4444-444444444444')
      IS DISTINCT FROM '{"attempts":10}'::jsonb
    OR (SELECT data FROM public.progress WHERE user_id = '55555555-5555-5555-5555-555555555555')
      IS DISTINCT FROM '{"attempts":2}'::jsonb THEN
    RAISE EXCEPTION 'Protected accounts and their progress should be preserved';
  END IF;
  IF bisectriz_maintenance.purge_unconfirmed_accounts() <> 0 THEN
    RAISE EXCEPTION 'Repeating the cleanup should have no effect';
  END IF;
END;
$$;

ROLLBACK;
