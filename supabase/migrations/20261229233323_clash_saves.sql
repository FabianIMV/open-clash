-- ============================================================================
-- Cloud copies of the progress of Open Clash.
--
-- There are no accounts: each copy has a secret code of 100 random bits, and
-- only its hash is stored. The table lives in a schema that the API does not
-- expose, so the only way in is through the two functions at the end, and each
-- one touches a single row: the one whose code you already know.
-- ============================================================================

create extension if not exists pgcrypto with schema extensions;

create schema if not exists clash;
revoke all on schema clash from public, anon, authenticated;

create table clash.saves (
  code_hash bytea primary key,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint saves_data_is_small check (jsonb_typeof(data) = 'object' and pg_column_size(data) <= 8192)
);
create index saves_created_at on clash.saves (created_at);
alter table clash.saves enable row level security;
revoke all on clash.saves from public, anon, authenticated;

-- Keeps only what a save can hold: counters, flags and one level of groups.
create function clash.clean(data jsonb, depth int default 0) returns jsonb
language sql immutable set search_path = '' as $$
  select coalesce(jsonb_object_agg(k, v), '{}'::jsonb)
  from (
    select e.key as k,
      case jsonb_typeof(e.value)
        when 'boolean' then e.value
        when 'number' then to_jsonb(least(greatest(floor((e.value #>> '{}')::numeric), 0), 1000000000))
        when 'object' then case when depth < 1 then clash.clean(e.value, depth + 1) end
      end as v
    from jsonb_each(case when jsonb_typeof(data) = 'object' then data else '{}'::jsonb end) e
    where e.key ~ '^[A-Za-z][A-Za-z0-9_]{0,31}$'
    order by e.key
    limit 64
  ) s
  where v is not null
$$;

-- The best of both: the larger number, a flag that is on in either. Progress
-- never goes back, whichever phone was the last to talk.
create function clash.best(a jsonb, b jsonb) returns jsonb
language sql immutable set search_path = '' as $$
  select coalesce(jsonb_object_agg(k, v), '{}'::jsonb)
  from (
    select coalesce(x.key, y.key) as k,
      case
        when x.value is null then y.value
        when y.value is null or jsonb_typeof(x.value) <> jsonb_typeof(y.value) then x.value
        when jsonb_typeof(x.value) = 'number' then greatest(x.value, y.value)
        when jsonb_typeof(x.value) = 'boolean' then to_jsonb(x.value = 'true'::jsonb or y.value = 'true'::jsonb)
        when jsonb_typeof(x.value) = 'object' then clash.best(x.value, y.value)
        else x.value
      end as v
    from jsonb_each(a) x full join jsonb_each(b) y on x.key = y.key
  ) s
$$;

create function clash.hash(code text) returns bytea
language sql immutable set search_path = '' as $$
  select extensions.digest(upper(regexp_replace(coalesce(code, ''), '[^A-Za-z0-9]', '', 'g')), 'sha256')
$$;

-- A new copy. Answers its code, which is never stored.
create function public.clash_save_new(data jsonb) returns text
language plpgsql security definer set search_path = '' as $$
declare
  letters constant text := '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  bytes bytea;
  code text := '';
begin
  if pg_column_size(data) > 8192 then
    raise exception 'too large' using errcode = 'PT413';
  end if;
  -- So that nobody can fill the disk
  if (select count(*) from clash.saves s where s.created_at > now() - interval '1 hour') >= 200 then
    raise exception 'too many new copies' using errcode = 'PT429';
  end if;
  bytes := extensions.gen_random_bytes(20);
  for i in 0..19 loop
    code := code || substr(letters, (get_byte(bytes, i) & 31) + 1, 1);
  end loop;
  insert into clash.saves (code_hash, data) values (clash.hash(code), clash.clean(data));
  return code;
end
$$;

-- Joins the progress of a phone with its copy, and answers the result. Null
-- when there is no copy with that code.
create function public.clash_save_sync(code text, data jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  joined jsonb;
begin
  if pg_column_size(data) > 8192 then
    raise exception 'too large' using errcode = 'PT413';
  end if;
  update clash.saves s
    set data = clash.best(s.data, clash.clean(clash_save_sync.data)), updated_at = now()
    where s.code_hash = clash.hash(clash_save_sync.code)
    returning s.data into joined;
  return joined;
end
$$;

revoke all on all functions in schema clash from public, anon, authenticated;
revoke all on function public.clash_save_new(jsonb), public.clash_save_sync(text, jsonb) from public, anon, authenticated;
grant execute on function public.clash_save_new(jsonb), public.clash_save_sync(text, jsonb) to anon;
