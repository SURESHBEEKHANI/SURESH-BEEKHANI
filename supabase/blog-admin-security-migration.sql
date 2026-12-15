-- Secure blog administration with Supabase Auth app_metadata.
-- Assign approved users {"role":"blog_admin"} in Auth > Users > app_metadata.
-- Do not use user_metadata for roles; users can change their own user_metadata.
-- Existing published blog reads remain available. Storage policies are in
-- supabase/blog-images-storage-policies.sql because storage.objects is managed
-- by the Supabase Storage owner role.

begin;

create or replace function public.is_blog_admin()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce(
    ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'blog_admin',
    false
  );
$$;

revoke all on function public.is_blog_admin() from public, anon, authenticated;
grant execute on function public.is_blog_admin() to authenticated;

alter table public.blogs enable row level security;

revoke all privileges on table public.blogs from public, anon, authenticated;
grant select on table public.blogs to anon, authenticated;
grant insert, update, delete on table public.blogs to authenticated;

drop policy if exists "Allow public read access to published blogs" on public.blogs;
drop policy if exists "Public can read published blogs" on public.blogs;
drop policy if exists "Authenticated users can insert blogs" on public.blogs;
drop policy if exists "Authenticated users can update blogs" on public.blogs;
drop policy if exists "Authenticated users can delete blogs" on public.blogs;
drop policy if exists "Authenticated users can read blogs" on public.blogs;
drop policy if exists "blogs insert drafts" on public.blogs;
drop policy if exists "Public can read published blogs" on public.blogs;
drop policy if exists "Blog admins can read all blogs" on public.blogs;
drop policy if exists "Blog admins can insert blogs" on public.blogs;
drop policy if exists "Blog admins can update blogs" on public.blogs;
drop policy if exists "Blog admins can delete blogs" on public.blogs;

create policy "Public can read published blogs"
on public.blogs
for select
to anon, authenticated
using (status = 'published');

create policy "Blog admins can read all blogs"
on public.blogs
for select
to authenticated
using ((select public.is_blog_admin()));

create policy "Blog admins can insert blogs"
on public.blogs
for insert
to authenticated
with check ((select public.is_blog_admin()));

create policy "Blog admins can update blogs"
on public.blogs
for update
to authenticated
using ((select public.is_blog_admin()))
with check ((select public.is_blog_admin()));

create policy "Blog admins can delete blogs"
on public.blogs
for delete
to authenticated
using ((select public.is_blog_admin()));

-- View counts remain public through a narrow RPC; direct public UPDATE is revoked.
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
    and status = 'published';
end;
$$;

revoke all on function public.increment_blog_view(uuid) from public, anon, authenticated;
grant execute on function public.increment_blog_view(uuid) to anon, authenticated;

commit;

-- After applying:
-- 1. In Supabase Dashboard > Authentication > Users, set the approved user's
--    app_metadata to {"role":"blog_admin"} (never user_metadata).
-- 2. Have that user sign out and back in so the JWT includes the role.
-- 3. Apply supabase/blog-images-storage-policies.sql using a role that owns
--    storage.objects (or the Supabase Storage Policies dashboard).
-- 4. Verify with:
--    select policyname, cmd, roles, qual, with_check
--    from pg_policies
--    where schemaname = 'public' and tablename = 'blogs';
