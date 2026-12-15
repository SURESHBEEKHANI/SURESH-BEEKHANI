drop function if exists public.subscribe_newsletter(text, text, text);

create or replace function public.subscribe_newsletter(
  p_email text,
  p_source text
)
returns boolean
language plpgsql
set search_path = ''
as $$
declare
  subscriber_id uuid;
begin
  insert into public.newsletter_signups as existing (
    email,
    status,
    source,
    subscribed_at,
    unsubscribed_at
  )
  values (
    lower(btrim(p_email)),
    'subscribed',
    p_source,
    now(),
    null
  )
  on conflict (email) do update
  set status = excluded.status,
      source = excluded.source,
      subscribed_at = excluded.subscribed_at,
      unsubscribed_at = null
  where existing.status <> 'subscribed'
  returning id into subscriber_id;

  return subscriber_id is not null;
end;
$$;

revoke all on function public.subscribe_newsletter(text, text) from public;
revoke all on function public.subscribe_newsletter(text, text) from anon, authenticated;
grant execute on function public.subscribe_newsletter(text, text) to service_role;

drop index if exists public.newsletter_signups_unsubscribe_token_hash_key;
alter table public.newsletter_signups
  drop column if exists unsubscribe_token_hash;
