-- Run with recovery.sh on an isolated fixture only. Fail on unexpected
-- SQL states and unexpected results, even when the query itself succeeds.
BEGIN;
INSERT INTO auth.users (id, instance_id, aud, role, email, raw_app_meta_data, raw_user_meta_data, created_at, updated_at)
VALUES ('11111111-1111-1111-1111-111111111111','00000000-0000-0000-0000-000000000000','authenticated','authenticated','a@test.test','{}','{"role":"admin","display_name":"x"}',now(),now()),
       ('22222222-2222-2222-2222-222222222222','00000000-0000-0000-0000-000000000000','authenticated','authenticated','b@test.test','{}','{}',now(),now());
CREATE TEMP TABLE r(step text PRIMARY KEY, ok text NOT NULL) ON COMMIT DROP;
GRANT ALL ON r TO authenticated, anon;

SET LOCAL role authenticated;
SELECT set_config('request.jwt.claims','{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}',true);
-- Signup metadata (role, name) is ignored.
INSERT INTO r SELECT 'profile_auto_created_name_null', (SELECT (display_name IS NULL)::text FROM public.profiles);
INSERT INTO r SELECT 'sees_only_own_profile', (SELECT count(*)::text FROM public.profiles);
DO $$ BEGIN INSERT INTO public.progress(user_id,module,data) VALUES ('11111111-1111-1111-1111-111111111111','sat','{}'); INSERT INTO r VALUES ('write_before_age','ALLOWED (BAD)'); EXCEPTION WHEN insufficient_privilege THEN INSERT INTO r VALUES ('write_before_age','refused: '||SQLERRM); END $$;
SELECT public.confirm_age();
INSERT INTO public.progress(user_id,module,data) VALUES ('11111111-1111-1111-1111-111111111111','sat','{"a":1}');
INSERT INTO r VALUES ('write_after_age','ok');
DO $$ BEGIN UPDATE public.progress SET data='{"a":2}' WHERE module='sat'; INSERT INTO r VALUES ('throttle','ALLOWED (BAD)'); EXCEPTION WHEN program_limit_exceeded THEN INSERT INTO r VALUES ('throttle','refused: '||SQLERRM); END $$;
DO $$ BEGIN INSERT INTO public.progress(user_id,module,data) VALUES ('22222222-2222-2222-2222-222222222222','sat','{}'); INSERT INTO r VALUES ('write_other_user','ALLOWED (BAD)'); EXCEPTION WHEN insufficient_privilege THEN INSERT INTO r VALUES ('write_other_user','refused: '||SQLERRM); END $$;
DO $$ BEGIN UPDATE public.profiles SET age_confirmed_at = NULL; INSERT INTO r VALUES ('edit_age_column','ALLOWED (BAD)'); EXCEPTION WHEN insufficient_privilege THEN INSERT INTO r VALUES ('edit_age_column','refused: '||SQLERRM); END $$;
DO $$ BEGIN INSERT INTO public.progress(user_id,module,data) VALUES ('11111111-1111-1111-1111-111111111111','olympiad',jsonb_build_object('x',repeat('a',300000))); INSERT INTO r VALUES ('size_limit','ALLOWED (BAD)'); EXCEPTION WHEN check_violation THEN INSERT INTO r VALUES ('size_limit','refused: '||SQLERRM); END $$;
DO $$ BEGIN INSERT INTO public.progress(user_id,module,data) VALUES ('11111111-1111-1111-1111-111111111111','olympiad','{"a":1e1000}'); INSERT INTO r VALUES ('huge_number','ALLOWED (BAD)'); EXCEPTION WHEN check_violation THEN INSERT INTO r VALUES ('huge_number','refused: '||SQLERRM); END $$;
DO $$ BEGIN INSERT INTO public.progress(user_id,module,data) VALUES ('11111111-1111-1111-1111-111111111111','olympiad','{"a":[{"b":1e-1000}]}'); INSERT INTO r VALUES ('tiny_number','ALLOWED (BAD)'); EXCEPTION WHEN check_violation THEN INSERT INTO r VALUES ('tiny_number','refused: '||SQLERRM); END $$;
INSERT INTO public.progress(user_id,module,data) VALUES ('11111111-1111-1111-1111-111111111111','primary','{"at":1793000000000,"x":0,"y":0.5}');
INSERT INTO r VALUES ('real_numbers_pass','ok');
DO $$ BEGIN DELETE FROM public.progress WHERE module='sat'; INSERT INTO r VALUES ('delete_row','ALLOWED (BAD)'); EXCEPTION WHEN insufficient_privilege THEN INSERT INTO r VALUES ('delete_row','refused: '||SQLERRM); END $$;
DO $$ BEGIN UPDATE public.progress SET user_id='22222222-2222-2222-2222-222222222222' WHERE module='primary'; INSERT INTO r VALUES ('reassign_row','ALLOWED (BAD)'); EXCEPTION WHEN program_limit_exceeded OR insufficient_privilege THEN INSERT INTO r VALUES ('reassign_row','refused: '||SQLERRM); END $$;
DO $$ BEGIN INSERT INTO public.profiles(id) VALUES ('33333333-3333-3333-3333-333333333333'); INSERT INTO r VALUES ('insert_profile','ALLOWED (BAD)'); EXCEPTION WHEN insufficient_privilege THEN INSERT INTO r VALUES ('insert_profile','refused: '||SQLERRM); END $$;
UPDATE public.profiles SET display_name='Ana';
INSERT INTO r SELECT 'rename', (SELECT (display_name = 'Ana')::text FROM public.profiles);
RESET role;

-- The second user sees none of the first user's rows.
SET LOCAL role authenticated;
SELECT set_config('request.jwt.claims','{"sub":"22222222-2222-2222-2222-222222222222","role":"authenticated"}',true);
INSERT INTO r SELECT 'read_other_progress', (SELECT count(*)::text FROM public.progress) || ' rows (0 expected)';
RESET role;

SET LOCAL role anon;
SELECT set_config('request.jwt.claims','{"role":"anon"}',true);
DO $$ BEGIN PERFORM count(*) FROM public.profiles; INSERT INTO r VALUES ('anon_read','ALLOWED (BAD)'); EXCEPTION WHEN insufficient_privilege THEN INSERT INTO r VALUES ('anon_read','refused: '||SQLERRM); END $$;
DO $$ BEGIN PERFORM public.delete_my_account(); INSERT INTO r VALUES ('anon_rpc','ALLOWED (BAD)'); EXCEPTION WHEN insufficient_privilege THEN INSERT INTO r VALUES ('anon_rpc','refused: '||SQLERRM); END $$;
RESET role;

SET LOCAL role authenticated;
SELECT set_config('request.jwt.claims','{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}',true);
SELECT public.delete_my_account();
RESET role;
INSERT INTO r SELECT 'cascade_delete', (SELECT count(*)::text FROM public.progress WHERE user_id='11111111-1111-1111-1111-111111111111') || ' rows, profile ' || (SELECT count(*)::text FROM public.profiles WHERE id='11111111-1111-1111-1111-111111111111');

SELECT * FROM r ORDER BY step;
DO $$
BEGIN
  IF (SELECT count(*) FROM r) <> 19 OR EXISTS (
    SELECT FROM r WHERE NOT CASE
      WHEN step IN ('profile_auto_created_name_null','rename') THEN ok = 'true'
      WHEN step = 'sees_only_own_profile' THEN ok = '1'
      WHEN step = 'read_other_progress' THEN ok = '0 rows (0 expected)'
      WHEN step = 'cascade_delete' THEN ok = '0 rows, profile 0'
      WHEN step IN ('write_after_age','real_numbers_pass') THEN ok = 'ok'
      ELSE ok LIKE 'refused: %'
    END
  ) THEN
    RAISE EXCEPTION 'Unexpected results in account isolation checks';
  END IF;
END $$;
ROLLBACK;
