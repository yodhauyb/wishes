-- Deploy the RPC-aware reader first. Existing gift links act as bearer links.
begin;
create or replace function public.wm_gift_by_slug(gift_slug text)
returns jsonb language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object(
    'slug', slug, 'name', name, 'sender_name', sender_name,
    'event_type', event_type, 'birthday_date', birthday_date,
    'intro', intro, 'message', message, 'letter', letter, 'theme', theme,
    'photos', photos, 'memories', memories, 'music', music, 'extras', extras
  ) from public.surprises
  where slug = gift_slug and length(trim(gift_slug)) > 0 limit 1
$$;
revoke all on function public.wm_gift_by_slug(text) from public;
grant execute on function public.wm_gift_by_slug(text) to anon, authenticated;
revoke select, insert on public.surprises from public, anon, authenticated;
grant insert on public.surprises to authenticated;
notify pgrst, 'reload schema';
commit;
