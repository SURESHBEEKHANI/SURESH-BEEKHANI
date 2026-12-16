-- Remove the obsolete auth.users trigger that references a missing profiles table.
drop trigger if exists on_auth_user_created on auth.users;
