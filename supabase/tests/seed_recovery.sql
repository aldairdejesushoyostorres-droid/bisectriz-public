-- Reserved addresses outside the separate retention test's fixture set.
BEGIN;
INSERT INTO auth.users (id, email) VALUES
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'first@recovery.invalid'),
  ('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', 'second@recovery.invalid');
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims','{"sub":"aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa"}',true);
SELECT public.confirm_age();
UPDATE public.profiles SET display_name = 'Primera';
INSERT INTO public.progress(user_id,module,data) VALUES
  (auth.uid(), 'sat', '{"v":1,"answers":{"ch19-02":{"tries":1,"best":1}}}');
SELECT set_config('request.jwt.claims','{"sub":"bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb"}',true);
SELECT public.confirm_age();
UPDATE public.profiles SET display_name = 'Segunda';
INSERT INTO public.progress(user_id,module,data) VALUES
  (auth.uid(), 'olympiad', '{"v":1,"answers":{"ol-p5-015":{"tries":2,"best":1}}}');
COMMIT;
