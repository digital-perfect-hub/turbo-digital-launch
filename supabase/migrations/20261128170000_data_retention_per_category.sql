-- Retention job: one switch per category instead of one for all.
--
-- Decision of the owner (28.11.2026): page views are deleted after 14 months;
-- inquiries stay counted only, because the status 'new' alone does not prove
-- that no contract followed; accounts stay counted only; the hold stays.
--
-- Switch on page views:  update public.data_retention_settings set page_views_deletion_enabled = true, updated_at = now() where id;

alter table public.data_retention_settings
  add column if not exists page_views_deletion_enabled boolean not null default false,
  add column if not exists leads_deletion_enabled boolean not null default false;

alter table public.data_retention_settings drop column if exists deletion_enabled;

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
  if s.page_views_deletion_enabled then
    delete from public.page_views where created_at < v_cutoff and created_at >= v_hold;
    get diagnostics v_deleted = row_count;
  end if;
  if v_due > 0 then
    insert into public.data_retention_log (category, cutoff, due_count, held_count, deleted_count, deletion_enabled)
    values ('page_views', v_cutoff, v_due, v_held, v_deleted, s.page_views_deletion_enabled);
  end if;

  -- Inquiries without a contract
  v_cutoff := now() - interval '6 months';
  select count(*), count(*) filter (where created_at < v_hold)
    into v_due, v_held
    from public.leads
   where status = 'new' and created_at < v_cutoff;
  v_deleted := 0;
  if s.leads_deletion_enabled then
    delete from public.leads where status = 'new' and created_at < v_cutoff and created_at >= v_hold;
    get diagnostics v_deleted = row_count;
  end if;
  if v_due > 0 then
    insert into public.data_retention_log (category, cutoff, due_count, held_count, deleted_count, deletion_enabled)
    values ('leads_without_contract', v_cutoff, v_due, v_held, v_deleted, s.leads_deletion_enabled);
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
