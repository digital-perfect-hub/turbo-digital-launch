-- Retention periods of the website, kept by a daily job (Supabase Cron, pg_cron).
--
--   page views                          14 months after the view
--   inquiries without a contract         6 months after they came in (status 'new')
--   accounts without a sign-in          24 months: counted for a review, never deleted here
--
-- Nothing is deleted until `deletion_enabled` is switched on; until then the job
-- only counts what would be due. Rows older than `hold_created_before` are kept
-- whatever their age (preservation of evidence), until the hold is lifted.
--
-- An inquiry that led to a contract is kept by giving it any status other than 'new'.
--
-- Switch on:      update public.data_retention_settings set deletion_enabled = true, updated_at = now();
-- Lift the hold:  update public.data_retention_settings set hold_created_before = null, hold_reason = null, updated_at = now();

create extension if not exists pg_cron with schema pg_catalog;
grant usage on schema cron to postgres;
grant all privileges on all tables in schema cron to postgres;

create table if not exists public.data_retention_settings (
  id boolean primary key default true check (id),
  deletion_enabled boolean not null default false,
  hold_created_before timestamptz,
  hold_reason text,
  updated_at timestamptz not null default now()
);

-- One row per category and run in which something was due. Counts only, no personal data.
create table if not exists public.data_retention_log (
  id bigint generated always as identity primary key,
  run_at timestamptz not null default now(),
  category text not null,
  cutoff timestamptz not null,
  due_count integer not null,
  held_count integer not null,
  deleted_count integer not null,
  deletion_enabled boolean not null
);

-- No policies: only the database owner and the service role reach these tables.
alter table public.data_retention_settings enable row level security;
alter table public.data_retention_log enable row level security;
revoke all on public.data_retention_settings from anon, authenticated;
revoke all on public.data_retention_log from anon, authenticated;

insert into public.data_retention_settings (id, deletion_enabled, hold_created_before, hold_reason)
values (true, false, now(), 'preservation of evidence, open security incident')
on conflict (id) do nothing;

create or replace function public.run_data_retention()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  s public.data_retention_settings%rowtype;
  v_hold timestamptz;
  v_cutoff timestamptz;
  v_due integer;
  v_held integer;
  v_deleted integer;
begin
  select * into s from public.data_retention_settings where id;
  if not found then
    raise exception 'data_retention_settings has no row';
  end if;
  v_hold := coalesce(s.hold_created_before, '-infinity'::timestamptz);

  -- Page views
  v_cutoff := now() - interval '14 months';
  select count(*), count(*) filter (where created_at < v_hold)
    into v_due, v_held
    from public.page_views
   where created_at < v_cutoff;
  v_deleted := 0;
  if s.deletion_enabled then
    delete from public.page_views where created_at < v_cutoff and created_at >= v_hold;
    get diagnostics v_deleted = row_count;
  end if;
  if v_due > 0 then
    insert into public.data_retention_log (category, cutoff, due_count, held_count, deleted_count, deletion_enabled)
    values ('page_views', v_cutoff, v_due, v_held, v_deleted, s.deletion_enabled);
  end if;

  -- Inquiries without a contract
  v_cutoff := now() - interval '6 months';
  select count(*), count(*) filter (where created_at < v_hold)
    into v_due, v_held
    from public.leads
   where status = 'new' and created_at < v_cutoff;
  v_deleted := 0;
  if s.deletion_enabled then
    delete from public.leads where status = 'new' and created_at < v_cutoff and created_at >= v_hold;
    get diagnostics v_deleted = row_count;
  end if;
  if v_due > 0 then
    insert into public.data_retention_log (category, cutoff, due_count, held_count, deleted_count, deletion_enabled)
    values ('leads_without_contract', v_cutoff, v_due, v_held, v_deleted, s.deletion_enabled);
  end if;

  -- Accounts without a role and without a sign-in: a count for the monthly review.
  -- An account is removed by hand, because other tables depend on it.
  if extract(day from now()) = 1 then
    v_cutoff := now() - interval '24 months';
    select count(*), count(*) filter (where u.created_at < v_hold)
      into v_due, v_held
      from auth.users u
     where coalesce(u.last_sign_in_at, u.created_at) < v_cutoff
       and not exists (select 1 from public.user_roles r where r.user_id = u.id)
       and not exists (select 1 from public.user_site_roles r where r.user_id = u.id);
    if v_due > 0 then
      insert into public.data_retention_log (category, cutoff, due_count, held_count, deleted_count, deletion_enabled)
      values ('accounts_inactive_to_review', v_cutoff, v_due, v_held, 0, false);
    end if;
  end if;

  -- The job's own run history
  delete from cron.job_run_details where end_time < now() - interval '30 days';
end;
$$;

revoke all on function public.run_data_retention() from public, anon, authenticated;

select cron.schedule('dp-data-retention', '23 3 * * *', $job$select public.run_data_retention()$job$);
