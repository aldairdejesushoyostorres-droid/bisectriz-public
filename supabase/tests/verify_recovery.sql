-- On the restored fixture only. Treat every unexpected result as a failure.
BEGIN;
DO $$
BEGIN
  IF current_database() <> 'restored_db' OR (SELECT count(*) FROM auth.users) <> 2
    OR (SELECT count(*) FROM public.profiles) <> 2 OR (SELECT count(*) FROM public.progress) <> 2
    OR (SELECT count(*) FROM pg_class WHERE relrowsecurity
        AND oid IN ('public.profiles'::regclass, 'public.progress'::regclass)) <> 2 THEN
    RAISE EXCEPTION 'Restored fixture or RLS state is incomplete';
  END IF;
END $$;

SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims','{}',true);
DO $$
BEGIN
  IF EXISTS (SELECT FROM public.profiles) OR EXISTS (SELECT FROM public.progress) THEN
    RAISE EXCEPTION 'Rows visible without a subject';
  END IF;
  BEGIN
    PERFORM public.confirm_age();
    RAISE EXCEPTION 'Age confirmation accepted without a subject';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  BEGIN
    PERFORM public.delete_my_account();
    RAISE EXCEPTION 'Deletion accepted without a subject';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;

SELECT set_config('request.jwt.claims','{"sub":"aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa"}',true);
DO $$
BEGIN
  IF (SELECT count(*) FROM public.profiles) <> 1
    OR (SELECT display_name FROM public.profiles) IS DISTINCT FROM 'Primera'
    OR (SELECT count(*) FROM public.progress) <> 1
    OR (SELECT module FROM public.progress) IS DISTINCT FROM 'sat' THEN
    RAISE EXCEPTION 'First user isolation failed';
  END IF;
  UPDATE public.progress SET data = '{}' WHERE user_id <> auth.uid();
  IF FOUND THEN RAISE EXCEPTION 'Another user’s progress changed'; END IF;
  UPDATE public.profiles SET display_name = 'Unexpected' WHERE id <> auth.uid();
  IF FOUND THEN RAISE EXCEPTION 'Another user’s profile changed'; END IF;
  BEGIN
    UPDATE public.progress SET user_id = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
    RAISE EXCEPTION 'Ownership transfer was accepted';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  UPDATE public.progress SET data = '{"v":1,"answers":{}}' WHERE module = 'sat';
  IF NOT FOUND THEN RAISE EXCEPTION 'Owner update failed'; END IF;
END $$;
SELECT public.delete_my_account();
DO $$
BEGIN
  IF EXISTS (SELECT FROM public.profiles) OR EXISTS (SELECT FROM public.progress) THEN
    RAISE EXCEPTION 'Deleted account still visible';
  END IF;
END $$;

SELECT set_config('request.jwt.claims','{"sub":"bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb"}',true);
DO $$
BEGIN
  IF (SELECT display_name FROM public.profiles) IS DISTINCT FROM 'Segunda'
    OR (SELECT data FROM public.progress) IS DISTINCT FROM
      '{"v":1,"answers":{"ol-p5-015":{"tries":2,"best":1}}}'::jsonb THEN
    RAISE EXCEPTION 'Second account changed';
  END IF;
END $$;
RESET ROLE;
DO $$
BEGIN
  IF (SELECT count(*) FROM auth.users) <> 1 OR (SELECT count(*) FROM public.profiles) <> 1
    OR (SELECT count(*) FROM public.progress) <> 1 THEN
    RAISE EXCEPTION 'Unexpected cascade';
  END IF;
END $$;
ROLLBACK;
