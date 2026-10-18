REVOKE ALL PRIVILEGES ON TABLE public.karyvian_enquiries FROM anon, authenticated;
GRANT ALL PRIVILEGES ON TABLE public.karyvian_enquiries TO service_role;
ALTER TABLE public.karyvian_enquiries ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow anonymous enquiry submissions" ON public.karyvian_enquiries;
DROP POLICY IF EXISTS "Allow public enquiry submissions" ON public.karyvian_enquiries;
DROP POLICY IF EXISTS "Anyone can submit enquiries" ON public.karyvian_enquiries;
DROP POLICY IF EXISTS "Public can insert enquiries" ON public.karyvian_enquiries;
DROP POLICY IF EXISTS "anon insert enquiries" ON public.karyvian_enquiries;
DROP POLICY IF EXISTS "Allow anon insert" ON public.karyvian_enquiries;