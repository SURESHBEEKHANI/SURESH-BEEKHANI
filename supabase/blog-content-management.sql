-- Blog content management: role-aware access, taxonomy, authorship, and scheduling.
-- Roles are trusted only from app_metadata. Bootstrap the first super_admin in
-- Supabase Authentication > Users by setting app_metadata.role to super_admin.

begin;

create or replace function public.blog_user_role()
returns text
language sql
stable
set search_path = ''
as $$
  select case ((select auth.jwt()) -> 'app_metadata' ->> 'role')
    when 'blog_admin' then 'admin'
    when 'super_admin' then 'super_admin'
    when 'admin' then 'admin'
    when 'editor' then 'editor'
    else null
  end;
$$;

revoke all on function public.blog_user_role() from public, anon, authenticated;
grant execute on function public.blog_user_role() to authenticated;

create or replace function public.is_blog_admin()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce((select public.blog_user_role()) in ('super_admin', 'admin'), false);
$$;

revoke all on function public.is_blog_admin() from public, anon, authenticated;
grant execute on function public.is_blog_admin() to authenticated;

create table if not exists public.blog_categories (
  slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null unique check (btrim(name) <> ''),
  created_at timestamptz not null default now()
);

create table if not exists public.blog_tags (
  slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null unique check (btrim(name) <> ''),
  created_at timestamptz not null default now()
);

alter table public.blogs
  add column if not exists author_name text not null default 'Velnix Solutions',
  add column if not exists created_by uuid references auth.users(id) on delete set null,
  add column if not exists scheduled_at timestamptz,
  add column if not exists published_at timestamptz,
  add column if not exists archived_at timestamptz,
  add column if not exists updated_at timestamptz not null default now();

update public.blogs
set published_at = coalesce(created_at, now())
where status = 'published' and published_at is null;

update public.blogs
set status = 'draft'
where status is null;

alter table public.blogs
  alter column status set default 'draft',
  alter column status set not null,
  drop constraint if exists blogs_status_check,
  add constraint blogs_status_check
    check (status in ('draft', 'published', 'scheduled', 'archived')),
  add constraint blogs_scheduled_at_check
    check (status <> 'scheduled' or scheduled_at is not null);

insert into public.blog_categories (slug, name) values
  ('custom-ai-engineering', 'Custom AI Engineering'),
  ('intelligent-automation', 'Intelligent Automation'),
  ('agentic-ai-systems', 'Agentic AI Systems'),
  ('conversational-ai-solutions', 'Conversational AI Solutions'),
  ('chatgpt-integration', 'ChatGPT Integration'),
  ('machine-learning', 'Machine Learning'),
  ('machine-deep-learning', 'Machine & Deep Learning'),
  ('computer-vision', 'Computer Vision'),
  ('predictive-modeling', 'Predictive Modeling'),
  ('nlp', 'Natural Language Processing'),
  ('natural-language-processing', 'Natural Language Processing Services'),
  ('ai-strategy', 'AI Strategy'),
  ('healthcare-in-ai', 'Healthcare in AI'),
  ('fintech-in-ai', 'Fintech in AI'),
  ('education-in-ai', 'Education in AI'),
  ('e-commerce-in-ai', 'E-Commerce in AI'),
  ('food-and-groceries-in-ai', 'Food & Groceries in AI'),
  ('travel-and-tourism-in-ai', 'Travel & Tourism in AI'),
  ('insurance-in-ai', 'Insurance in AI'),
  ('on-demand-in-ai', 'On-Demand in AI'),
  ('digital-product-development', 'Digital Product Development'),
  ('app-development', 'App Development'),
  ('custom-software-engineering', 'Custom Software Engineering'),
  ('big-data-analytics', 'Big Data Analytics'),
  ('devops', 'DevOps')
on conflict (slug) do nothing;

insert into public.blog_categories (slug, name)
select distinct
  category,
  initcap(replace(replace(category, '-', ' '), '_', ' '))
from public.blogs
where category is not null
  and btrim(category) <> ''
  and category ~ '^[a-z0-9]+(-[a-z0-9]+)*$'
on conflict (slug) do nothing;

alter table public.blogs
  drop constraint if exists blogs_category_slug_fkey,
  add constraint blogs_category_slug_fkey
    foreign key (category) references public.blog_categories(slug)
    on update cascade on delete set null;

create table if not exists public.blog_post_tags (
  blog_id uuid not null references public.blogs(id) on delete cascade,
  tag_slug text not null references public.blog_tags(slug) on update cascade on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blog_id, tag_slug)
);

create index if not exists blog_post_tags_tag_slug_idx
  on public.blog_post_tags (tag_slug, blog_id);

drop index if exists public.blogs_published_slug_unique;
create unique index if not exists blogs_active_slug_unique
  on public.blogs (slug)
  where status in ('published', 'scheduled')
    and slug is not null
    and btrim(slug) <> '';

create or replace function public.set_blog_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists set_blog_updated_at on public.blogs;
create trigger set_blog_updated_at
before update on public.blogs
for each row execute function public.set_blog_updated_at();

alter table public.blogs enable row level security;
alter table public.blog_categories enable row level security;
alter table public.blog_tags enable row level security;
alter table public.blog_post_tags enable row level security;

revoke all privileges on table public.blogs from public, anon, authenticated;
grant select on table public.blogs to anon, authenticated;
grant insert, update, delete on table public.blogs to authenticated;

drop policy if exists "Public can read published blogs" on public.blogs;
drop policy if exists "Blog admins can read all blogs" on public.blogs;
drop policy if exists "Blog admins can insert blogs" on public.blogs;
drop policy if exists "Blog admins can update blogs" on public.blogs;
drop policy if exists "Blog admins can delete blogs" on public.blogs;
drop policy if exists "Editors can read their own blogs" on public.blogs;
drop policy if exists "Editors can create drafts" on public.blogs;
drop policy if exists "Editors can update their own drafts" on public.blogs;

create policy "Public can read visible blogs"
on public.blogs
for select
to anon, authenticated
using (
  status = 'published'
  or (status = 'scheduled' and scheduled_at <= now())
);

create policy "Blog administrators can read all blogs"
on public.blogs
for select
to authenticated
using ((select public.is_blog_admin()));

create policy "Editors can read their own blogs"
on public.blogs
for select
to authenticated
using (
  (select public.blog_user_role()) = 'editor'
  and created_by = (select auth.uid())
);

create policy "Blog administrators can insert blogs"
on public.blogs
for insert
to authenticated
with check ((select public.is_blog_admin()));

create policy "Editors can create drafts"
on public.blogs
for insert
to authenticated
with check (
  (select public.blog_user_role()) = 'editor'
  and created_by = (select auth.uid())
  and status = 'draft'
);

create policy "Blog administrators can update blogs"
on public.blogs
for update
to authenticated
using ((select public.is_blog_admin()))
with check ((select public.is_blog_admin()));

create policy "Editors can update their own drafts"
on public.blogs
for update
to authenticated
using (
  (select public.blog_user_role()) = 'editor'
  and created_by = (select auth.uid())
  and status = 'draft'
)
with check (
  (select public.blog_user_role()) = 'editor'
  and created_by = (select auth.uid())
  and status = 'draft'
);

create policy "Blog administrators can delete blogs"
on public.blogs
for delete
to authenticated
using ((select public.is_blog_admin()));

revoke all privileges on table public.blog_categories, public.blog_tags from public, anon, authenticated;
grant select on table public.blog_categories, public.blog_tags to anon, authenticated;
grant insert, update, delete on table public.blog_categories, public.blog_tags to authenticated;

create policy "Anyone can read blog categories"
on public.blog_categories
for select
to anon, authenticated
using (true);

create policy "Blog administrators manage categories"
on public.blog_categories
for all
to authenticated
using ((select public.is_blog_admin()))
with check ((select public.is_blog_admin()));

create policy "Anyone can read blog tags"
on public.blog_tags
for select
to anon, authenticated
using (true);

create policy "Blog administrators manage tags"
on public.blog_tags
for all
to authenticated
using ((select public.is_blog_admin()))
with check ((select public.is_blog_admin()));

revoke all privileges on table public.blog_post_tags from public, anon, authenticated;
grant select on table public.blog_post_tags to anon, authenticated;
grant insert, delete on table public.blog_post_tags to authenticated;

create policy "Anyone can read tags for visible blogs"
on public.blog_post_tags
for select
to anon, authenticated
using (
  exists (
    select 1
    from public.blogs b
    where b.id = blog_post_tags.blog_id
      and (
        b.status = 'published'
        or (b.status = 'scheduled' and b.scheduled_at <= now())
      )
  )
);

create policy "Blog administrators manage post tags"
on public.blog_post_tags
for all
to authenticated
using ((select public.is_blog_admin()))
with check ((select public.is_blog_admin()));

create policy "Editors manage tags on their own drafts"
on public.blog_post_tags
for all
to authenticated
using (
  (select public.blog_user_role()) = 'editor'
  and exists (
    select 1 from public.blogs b
    where b.id = blog_post_tags.blog_id
      and b.created_by = (select auth.uid())
      and b.status = 'draft'
  )
)
with check (
  (select public.blog_user_role()) = 'editor'
  and exists (
    select 1 from public.blogs b
    where b.id = blog_post_tags.blog_id
      and b.created_by = (select auth.uid())
      and b.status = 'draft'
  )
);

create or replace function public.set_blog_post_tags(target_blog_id uuid, tag_slugs text[])
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_role text := public.blog_user_role();
begin
  if coalesce(current_role, '') not in ('super_admin', 'admin', 'editor') then
    raise exception 'Blog access required' using errcode = '42501';
  end if;

  if current_role = 'editor' and not exists (
    select 1
    from public.blogs b
    where b.id = target_blog_id
      and b.created_by = auth.uid()
      and b.status = 'draft'
  ) then
    raise exception 'Editors can only update tags on their own drafts' using errcode = '42501';
  end if;

  if not exists (select 1 from public.blogs b where b.id = target_blog_id) then
    raise exception 'Blog post not found' using errcode = 'P0002';
  end if;

  delete from public.blog_post_tags where blog_id = target_blog_id;
  insert into public.blog_post_tags (blog_id, tag_slug)
  select target_blog_id, distinct_tags.tag_slug
  from (
    select distinct unnest(coalesce(tag_slugs, array[]::text[])) as tag_slug
  ) as distinct_tags;
end;
$$;

revoke all on function public.set_blog_post_tags(uuid, text[]) from public, anon, authenticated;
grant execute on function public.set_blog_post_tags(uuid, text[]) to authenticated;

create or replace function public.admin_list_blog_users()
returns table (id uuid, email text, role text, created_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if public.blog_user_role() is distinct from 'super_admin' then
    raise exception 'Super admin access required' using errcode = '42501';
  end if;

  return query
  select
    u.id,
    u.email::text,
    case u.raw_app_meta_data ->> 'role'
      when 'blog_admin' then 'admin'
      when 'super_admin' then 'super_admin'
      when 'admin' then 'admin'
      when 'editor' then 'editor'
      else null
    end,
    u.created_at
  from auth.users u
  order by u.created_at desc;
end;
$$;

revoke all on function public.admin_list_blog_users() from public, anon, authenticated;
grant execute on function public.admin_list_blog_users() to authenticated;

create or replace function public.admin_set_blog_user_role(target_user_id uuid, requested_role text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if public.blog_user_role() is distinct from 'super_admin' then
    raise exception 'Super admin access required' using errcode = '42501';
  end if;

  if requested_role is not null and requested_role not in ('super_admin', 'admin', 'editor') then
    raise exception 'Invalid blog role' using errcode = '22023';
  end if;

  if target_user_id = auth.uid()
    and requested_role is distinct from 'super_admin'
    and not exists (
      select 1
      from auth.users u
      where u.id <> target_user_id
        and u.raw_app_meta_data ->> 'role' = 'super_admin'
    )
  then
    raise exception 'Cannot remove the last super admin' using errcode = '23514';
  end if;

  if requested_role is null then
    update auth.users
    set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) - 'role'
    where id = target_user_id;
  else
    update auth.users
    set raw_app_meta_data = jsonb_set(
      coalesce(raw_app_meta_data, '{}'::jsonb),
      '{role}',
      to_jsonb(requested_role),
      true
    )
    where id = target_user_id;
  end if;

  if not found then
    raise exception 'Auth user not found' using errcode = 'P0002';
  end if;
end;
$$;

revoke all on function public.admin_set_blog_user_role(uuid, text) from public, anon, authenticated;
grant execute on function public.admin_set_blog_user_role(uuid, text) to authenticated;

create or replace function public.increment_blog_view(blog_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.blogs
  set views = coalesce(views, 0) + 1
  where id = blog_id
    and (
      status = 'published'
      or (status = 'scheduled' and scheduled_at <= now())
    );
end;
$$;

revoke all on function public.increment_blog_view(uuid) from public, anon, authenticated;
grant execute on function public.increment_blog_view(uuid) to anon, authenticated;

commit;
