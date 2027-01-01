-- Private, account-bound feedback. Apply before publishing /review.
create table if not exists public.wishmaker_feedback (
  user_id uuid primary key references auth.users(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  message text not null check (char_length(trim(message)) between 10 and 2000),
  created_at timestamptz not null default now()
);
alter table public.wishmaker_feedback enable row level security;
revoke all on public.wishmaker_feedback from anon, authenticated;
grant select, insert, update on public.wishmaker_feedback to authenticated;
create policy feedback_own_read on public.wishmaker_feedback for select to authenticated using ((select auth.uid()) = user_id);
create policy feedback_own_insert on public.wishmaker_feedback for insert to authenticated with check ((select auth.uid()) = user_id);
create policy feedback_own_update on public.wishmaker_feedback for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
