create table if not exists public.site_visits (
  id uuid primary key default gen_random_uuid(),
  visitor_id uuid not null,
  path text,
  referrer text,
  created_at timestamptz not null default now(),
  check (char_length(coalesce(path, '')) <= 300),
  check (char_length(coalesce(referrer, '')) <= 500)
);
create index if not exists site_visits_created_idx on public.site_visits (created_at desc);
create index if not exists site_visits_visitor_idx on public.site_visits (visitor_id);
alter table public.site_visits enable row level security;

drop policy if exists "admin all" on public.site_visits;
create policy "admin all" on public.site_visits for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- visitors can log a visit but never read any
drop policy if exists "visitors log visits" on public.site_visits;
create policy "visitors log visits" on public.site_visits for insert to anon, authenticated with check (true);

create or replace function public.visit_stats() returns json
language sql stable security definer set search_path = public as $$
  select case when public.is_admin() then json_build_object(
    'total',  (select count(*) from public.site_visits),
    'unique', (select count(distinct visitor_id) from public.site_visits),
    'day',    (select count(distinct visitor_id) from public.site_visits where created_at > now() - interval '24 hours'),
    'week',   (select count(distinct visitor_id) from public.site_visits where created_at > now() - interval '7 days'),
    'month',  (select count(distinct visitor_id) from public.site_visits where created_at > now() - interval '30 days')
  ) else null end
$$;
revoke all on function public.visit_stats() from public, anon;
grant execute on function public.visit_stats() to authenticated;