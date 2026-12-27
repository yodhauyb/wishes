-- Apply after secure_gift_links.sql during the checkout cutover.
-- Set the owner's trusted app_metadata.wishmaker_admin to true before cutover.
begin;
alter table public.user_profiles add column if not exists premium_until timestamptz;
alter table public.user_profiles alter column is_premium set default false;
alter table public.user_profiles alter column created_at set default now();
revoke insert,update,delete on public.user_profiles from public, anon, authenticated;
grant insert(id,email) on public.user_profiles to authenticated;
grant select,update on public.user_profiles to service_role;

create table if not exists public.wm_orders (
  order_id text primary key,
  owner uuid not null references public.user_profiles(id),
  amount integer not null check(amount in (2450,4900)),
  payment_id text unique,
  activated_until timestamptz,
  created_at timestamptz not null default now()
);
alter table public.wm_orders enable row level security;
revoke all on public.wm_orders from public,anon,authenticated;
grant select,insert,update on public.wm_orders to service_role;

create or replace function public.wm_activate_order(p_order text,p_owner uuid,p_payment text)
returns timestamptz language plpgsql security invoker set search_path='' as $$
declare
  item public.wm_orders%rowtype;
  expires timestamptz;
begin
  select * into strict item from public.wm_orders where order_id=p_order and owner=p_owner for update;
  if p_payment is null or p_payment='' then raise exception 'Missing payment'; end if;
  if item.payment_id is not null then
    if item.payment_id<>p_payment then raise exception 'Order already paid'; end if;
    return item.activated_until;
  end if;
  update public.user_profiles set is_premium=true,
    premium_until=greatest(now(),premium_until)+interval '1 year'
    where id=p_owner returning premium_until into strict expires;
  update public.wm_orders set payment_id=p_payment,activated_until=expires where order_id=p_order;
  return expires;
end $$;
revoke all on function public.wm_activate_order(text,uuid,text) from public,anon,authenticated;
grant execute on function public.wm_activate_order(text,uuid,text) to service_role;

-- Keep existing memberships without recorded billing dates until reconciled.
alter table public.surprises enable row level security;
drop policy if exists wm_active_plan on public.surprises;
create policy wm_active_plan on public.surprises as restrictive for insert to authenticated
with check (
  (select auth.jwt())->'app_metadata'->>'wishmaker_admin'='true'
  or exists (select 1 from public.user_profiles p where p.id=(select auth.uid()) and
    (p.created_at > now()-interval '24 hours'
     or (p.is_premium and (p.premium_until is null or p.premium_until>now()))))
);
notify pgrst,'reload schema';
commit;
