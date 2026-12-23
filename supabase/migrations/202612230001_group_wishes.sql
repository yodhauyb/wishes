begin;
alter table public.surprises add column if not exists extras jsonb;
create table public.wm_inbox (
 token uuid primary key default gen_random_uuid(),
 owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 expires_at timestamptz not null default now()+interval '14 days'
);
create table public.wm_notes (
 id uuid primary key default gen_random_uuid(),
 inbox uuid not null references public.wm_inbox(token) on delete cascade,
 author text not null check (char_length(author) between 1 and 48),
 body text not null check (char_length(body) between 1 and 400),
 created_at timestamptz not null default now()
);
alter table public.wm_inbox enable row level security;
alter table public.wm_notes enable row level security;
revoke all on public.wm_inbox,public.wm_notes from public,anon,authenticated;
grant select,delete on public.wm_inbox to authenticated;
grant select on public.wm_notes to authenticated;
create policy own_inbox on public.wm_inbox for select to authenticated using (owner_id=auth.uid());
create policy close_inbox on public.wm_inbox for delete to authenticated using (owner_id=auth.uid());
create policy read_notes on public.wm_notes for select to authenticated using (
 exists(select 1 from public.wm_inbox where token=inbox and owner_id=auth.uid())
);
create function public.wm_invite() returns uuid language plpgsql security definer set search_path='' as $$
declare invitation uuid;
begin
 if auth.uid() is null then raise exception 'Sign in first'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(auth.uid()::text));
 delete from public.wm_inbox where owner_id=auth.uid() and expires_at<=now();
 if (select count(*) from public.wm_inbox where owner_id=auth.uid())>=10 then raise exception 'Close an existing invite first'; end if;
 insert into public.wm_inbox default values returning token into invitation;
 return invitation;
end $$;
create function public.wm_contribute(invitation uuid, guest text, note text) returns void language plpgsql security definer set search_path='' as $$
begin
 perform 1 from public.wm_inbox where token=invitation and expires_at>now() for update;
 if not found then raise exception 'Invite unavailable'; end if;
 if (select count(*) from public.wm_notes where inbox=invitation)>=30 then raise exception 'Invite full'; end if;
 insert into public.wm_notes(inbox,author,body) values(invitation,btrim(guest),btrim(note));
end $$;
revoke all on function public.wm_invite(),public.wm_contribute(uuid,text,text) from public,anon,authenticated;
grant execute on function public.wm_invite() to authenticated;
grant execute on function public.wm_contribute(uuid,text,text) to anon,authenticated;
commit;
