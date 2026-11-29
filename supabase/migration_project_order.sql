-- Puts a project at a position and shifts the others automatically (new or existing project).
create or replace function public.place_project(p_id uuid, p_position int) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not authorised'; end if;
  with others as (
    select id, row_number() over (order by coalesce(sort_order, 0), created_at, id) as rn
    from public.projects where id <> p_id
  ),
  target as (
    select greatest(1, least(coalesce(p_position, 1), (select count(*) from others) + 1))::int as pos
  ),
  ranked as (
    select id, (case when rn >= (select pos from target) then rn + 1 else rn end)::int as new_order from others
    union all
    select p_id, (select pos from target)
  )
  update public.projects p set sort_order = r.new_order from ranked r where p.id = r.id;
end $$;
revoke all on function public.place_project(uuid, int) from public, anon;
grant execute on function public.place_project(uuid, int) to authenticated;