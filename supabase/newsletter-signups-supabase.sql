-- Extend existing newsletter records rather than dropping or recreating them.
alter table public.newsletter_signups
  add column if not exists status text not null default 'subscribed',
  add column if not exists source text not null default 'legacy',
  add column if not exists subscribed_at timestamptz not null default now(),
  add column if not exists unsubscribed_at timestamptz;

update public.newsletter_signups
set email = lower(btrim(email)),
    subscribed_at = coalesce(created_at, now());

alter table public.newsletter_signups
  drop constraint if exists newsletter_signups_email_normalized_check,
  drop constraint if exists newsletter_signups_status_check,
  drop constraint if exists newsletter_signups_source_check;

alter table public.newsletter_signups
  add constraint newsletter_signups_email_normalized_check
    check (email = lower(btrim(email))),
  add constraint newsletter_signups_status_check
    check (status in ('subscribed', 'unsubscribed')),
  add constraint newsletter_signups_source_check
    check (source in ('legacy', 'footer', 'blogs'));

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

alter table public.newsletter_signups enable row level security;

drop policy if exists "Allow public newsletter signups" on public.newsletter_signups;
drop policy if exists "Enable read access for all users" on public.newsletter_signups;

revoke all on table public.newsletter_signups from public, anon, authenticated;
grant select, insert, update, delete on table public.newsletter_signups to service_role;

revoke all on function public.subscribe_newsletter(text, text) from public;
revoke all on function public.subscribe_newsletter(text, text) from anon, authenticated;
grant execute on function public.subscribe_newsletter(text, text) to service_role;
