-- Requires public.is_blog_admin() from blog-admin-security-migration.sql.
-- storage.objects and storage.buckets are owned by Supabase Storage; the
-- current Supabase SQL migration role cannot modify them. Apply these policies
-- through Supabase Storage > Policies (or as the Storage table owner).

begin;

drop policy if exists "Anyone can upload to blog-images." on storage.objects;
drop policy if exists "Anyone can update blog-images" on storage.objects;
drop policy if exists "blog_images_insert" on storage.objects;
drop policy if exists "blog_images_select" on storage.objects;
drop policy if exists "blog_images_update" on storage.objects;
drop policy if exists "blog_images_delete" on storage.objects;
drop policy if exists "Blog admins can upload blog images" on storage.objects;
drop policy if exists "Blog admins can update blog images" on storage.objects;
drop policy if exists "Blog admins can delete blog images" on storage.objects;
drop policy if exists "Public can read blog images" on storage.objects;

create policy "Public can read blog images"
on storage.objects
for select
to public
using (bucket_id = 'blog-images');

create policy "Blog admins can upload blog images"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'blog-images'
  and (select public.is_blog_admin())
);

create policy "Blog admins can update blog images"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'blog-images'
  and (select public.is_blog_admin())
)
with check (
  bucket_id = 'blog-images'
  and (select public.is_blog_admin())
);

create policy "Blog admins can delete blog images"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'blog-images'
  and (select public.is_blog_admin())
);

-- Match the existing 1 MiB limit and only accept formats supported by the UI.
update storage.buckets
set file_size_limit = 1048576,
    allowed_mime_types = array[
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
      'image/avif'
    ]::text[]
where id = 'blog-images';

commit;
