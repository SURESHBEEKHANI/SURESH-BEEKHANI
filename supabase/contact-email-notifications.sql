begin;

create table if not exists public.contact_notification_tracking (
  inquiry_id uuid primary key references public."Contact Us"(id) on delete cascade,
  email_status text not null default 'Pending'
    check (email_status in ('Pending', 'Sent', 'Failed')),
  provider_message_id text,
  sent_at timestamptz,
  error_details text,
  attempts integer not null default 0 check (attempts >= 0),
  claimed_at timestamptz,
  claim_token uuid,
  updated_at timestamptz not null default now()
);

create index if not exists contact_notification_tracking_status_idx
  on public.contact_notification_tracking (email_status, updated_at desc);

alter table public.contact_notification_tracking enable row level security;

revoke all on table public.contact_notification_tracking from public, anon, authenticated;
grant select on table public.contact_notification_tracking to authenticated;

create or replace function public.create_contact_notification_tracking()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.contact_notification_tracking (inquiry_id)
  values (new.id)
  on conflict (inquiry_id) do nothing;
  return new;
exception when others then
  raise warning 'Could not initialize contact email tracking: %', sqlerrm;
  return new;
end;
$$;

revoke all on function public.create_contact_notification_tracking() from public, anon, authenticated;

drop trigger if exists create_contact_notification_tracking on public."Contact Us";
create trigger create_contact_notification_tracking
after insert on public."Contact Us"
for each row execute function public.create_contact_notification_tracking();

create or replace function public.claim_contact_notification(
  p_inquiry_id uuid,
  p_claim_token uuid
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.role() is distinct from 'service_role' then
    raise exception 'Service role access required' using errcode = '42501';
  end if;

  update public.contact_notification_tracking
  set
    email_status = 'Pending',
    attempts = attempts + 1,
    claimed_at = now(),
    claim_token = p_claim_token,
    updated_at = now()
  where inquiry_id = p_inquiry_id
    and email_status <> 'Sent'
    and (
      claimed_at is null
      or claimed_at < now() - interval '5 minutes'
    );

  return found;
end;
$$;

revoke all on function public.claim_contact_notification(uuid, uuid) from public, anon, authenticated;
grant execute on function public.claim_contact_notification(uuid, uuid) to service_role;

create or replace function public.complete_contact_notification(
  p_inquiry_id uuid,
  p_claim_token uuid,
  p_provider_message_id text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.role() is distinct from 'service_role' then
    raise exception 'Service role access required' using errcode = '42501';
  end if;

  update public.contact_notification_tracking
  set
    email_status = 'Sent',
    provider_message_id = p_provider_message_id,
    sent_at = now(),
    error_details = null,
    claimed_at = null,
    claim_token = null,
    updated_at = now()
  where inquiry_id = p_inquiry_id
    and claim_token = p_claim_token;
end;
$$;

revoke all on function public.complete_contact_notification(uuid, uuid, text) from public, anon, authenticated;
grant execute on function public.complete_contact_notification(uuid, uuid, text) to service_role;

create or replace function public.fail_contact_notification(
  p_inquiry_id uuid,
  p_claim_token uuid,
  p_error_details text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.role() is distinct from 'service_role' then
    raise exception 'Service role access required' using errcode = '42501';
  end if;

  update public.contact_notification_tracking
  set
    email_status = 'Failed',
    error_details = left(coalesce(p_error_details, 'Unknown email error'), 4000),
    claimed_at = null,
    claim_token = null,
    updated_at = now()
  where inquiry_id = p_inquiry_id
    and claim_token = p_claim_token;
end;
$$;

revoke all on function public.fail_contact_notification(uuid, uuid, text) from public, anon, authenticated;
grant execute on function public.fail_contact_notification(uuid, uuid, text) to service_role;

create or replace function public.admin_list_contact_inquiries()
returns table (
  inquiry_id uuid,
  created_at timestamptz,
  name text,
  email text,
  company text,
  interest text,
  message text,
  email_status text,
  provider_message_id text,
  sent_at timestamptz,
  error_details text,
  attempts integer,
  updated_at timestamptz
)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if public.blog_user_role() not in ('super_admin', 'admin') then
    raise exception 'Blog administrator access required' using errcode = '42501';
  end if;

  return query
  select
    c.id,
    c.created_at,
    btrim(c.first_name || ' ' || c.last_name),
    c.email,
    c.company_organization,
    c.subject,
    c.message,
    coalesce(t.email_status, 'Pending'),
    t.provider_message_id,
    t.sent_at,
    t.error_details,
    coalesce(t.attempts, 0),
    coalesce(t.updated_at, c.created_at)
  from public."Contact Us" c
  left join public.contact_notification_tracking t on t.inquiry_id = c.id
  order by c.created_at desc;
end;
$$;

revoke all on function public.admin_list_contact_inquiries() from public, anon, authenticated;
grant execute on function public.admin_list_contact_inquiries() to authenticated;

create or replace function public.admin_retry_contact_notification(p_inquiry_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if public.blog_user_role() not in ('super_admin', 'admin') then
    raise exception 'Blog administrator access required' using errcode = '42501';
  end if;

  update public.contact_notification_tracking
  set
    email_status = 'Pending',
    provider_message_id = null,
    sent_at = null,
    error_details = null,
    claimed_at = null,
    claim_token = null,
    updated_at = now()
  where inquiry_id = p_inquiry_id;

  if not found then
    raise exception 'Contact inquiry not found' using errcode = 'P0002';
  end;
end;
$$;

revoke all on function public.admin_retry_contact_notification(uuid) from public, anon, authenticated;
grant execute on function public.admin_retry_contact_notification(uuid) to authenticated;

commit;
