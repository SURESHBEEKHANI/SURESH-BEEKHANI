-- Contact records contain personal information and must only be accessed server-side.
DROP POLICY IF EXISTS "Enable read access for all users" ON public."Contact Us";
REVOKE ALL ON TABLE public."Contact Us" FROM PUBLIC, anon, authenticated;
