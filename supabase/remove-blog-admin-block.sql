-- Allow every authenticated account to manage all blog content.
-- Apply after the existing blog-content-management.sql migration.

begin;

create or replace function public.is_blog_admin()
returns boolean
language sql
stable
set search_path = ''
as $$
  select (select auth.uid()) is not null;
$$;

revoke all on function public.is_blog_admin() from public, anon, authenticated;
grant execute on function public.is_blog_admin() to authenticated;

drop policy if exists "Blog administrators can read all blogs" on public.blogs;
drop policy if exists "Editors can read their own blogs" on public.blogs;
drop policy if exists "Blog administrators can insert blogs" on public.blogs;
drop policy if exists "Editors can create drafts" on public.blogs;
drop policy if exists "Blog administrators can update blogs" on public.blogs;
drop policy if exists "Editors can update their own drafts" on public.blogs;
drop policy if exists "Blog administrators can delete blogs" on public.blogs;

create policy "Authenticated users can read all blogs"
on public.blogs
for select
to authenticated
using ((select public.is_blog_admin()));

create policy "Authenticated users can insert blogs"
on public.blogs
for insert
to authenticated
with check ((select public.is_blog_admin()));

create policy "Authenticated users can update blogs"
on public.blogs
for update
to authenticated
using ((select public.is_blog_admin()))
with check ((select public.is_blog_admin()));

create policy "Authenticated users can delete blogs"
on public.blogs
for delete
to authenticated
using ((select public.is_blog_admin()));

drop policy if exists "Blog administrators manage categories" on public.blog_categories;
drop policy if exists "Authenticated users manage categories" on public.blog_categories;
create policy "Authenticated users manage categories"
on public.blog_categories
for all
to authenticated
using ((select public.is_blog_admin()))
with check ((select public.is_blog_admin()));

drop policy if exists "Blog administrators manage tags" on public.blog_tags;
drop policy if exists "Authenticated users manage tags" on public.blog_tags;
create policy "Authenticated users manage tags"
on public.blog_tags
for all
to authenticated
using ((select public.is_blog_admin()))
with check ((select public.is_blog_admin()));

drop policy if exists "Blog administrators manage post tags" on public.blog_post_tags;
drop policy if exists "Authenticated users manage post tags" on public.blog_post_tags;
create policy "Authenticated users manage post tags"
on public.blog_post_tags
for all
to authenticated
using ((select public.is_blog_admin()))
with check ((select public.is_blog_admin()));

create or replace function public.set_blog_post_tags(target_blog_id uuid, tag_slugs text[])
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select auth.uid()) is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;

  if not exists (
    select 1
    from public.blogs b
    where b.id = target_blog_id
  ) then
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

commit;
