#!/usr/bin/env bash
# Launch with bash supabase/tests/recovery.sh. Never connect to an external database.
set -euo pipefail
cd "$(dirname "$0")/.."
docker run -i --rm --network none --user postgres --entrypoint bash \
  --mount "type=bind,source=$PWD,target=/checks,readonly" \
  postgres:17 -seu <<'DRILL'
set -o pipefail
cd /checks
work=$(mktemp -d)
export PGHOST="$work"
initdb -D "$work/data" -A trust --no-locale -E UTF8 > /dev/null
pg_ctl -D "$work/data" -l "$work/postgres.log" -o "-c listen_addresses='' -k $work" -w start
trap 'pg_ctl -D "$work/data" -m fast -w stop' EXIT
sql() { psql -X -q -v ON_ERROR_STOP=1 -d "$@"; }
createdb source_db
sql source_db -f tests/auth_fixture.sql -f schema.sql
checks() {
  sql "$1" -f tests/rls_check.sql -f tests/account_retention_check.sql
}
checks source_db
sql source_db -f tests/seed_recovery.sql
snapshot() {
  sql "$1" -At <<'SQL'
SELECT to_jsonb(u) FROM auth.users u ORDER BY id;
SELECT to_jsonb(p) FROM public.profiles p ORDER BY id;
SELECT to_jsonb(p) FROM public.progress p ORDER BY user_id, module;
SQL
}
snapshot source_db > "$work/before"
pg_dump -Fc -f "$work/test.dump" source_db
createdb restored_db
start=$(date +%s%3N)
pg_restore --exit-on-error --single-transaction -d restored_db "$work/test.dump"
echo "Synthetic restore time (ms): $(( $(date +%s%3N) - start ))"
snapshot restored_db > "$work/after"
cmp "$work/before" "$work/after"
checks restored_db
# Let the two-second write throttle expire before testing ownership checks.
sleep 2
sql restored_db -f tests/verify_recovery.sql
echo "PASS: restore, ownership, age, cleanup and account deletion"
DRILL
