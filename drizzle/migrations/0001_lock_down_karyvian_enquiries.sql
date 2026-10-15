REVOKE ALL ON public.karyvian_enquiries FROM anon;
REVOKE ALL ON public.karyvian_enquiries FROM authenticated;
DROP POLICY "Allow anonymous enquiry submissions" ON public.karyvian_enquiries;
DROP POLICY "Authenticated staff can manage enquiries" ON public.karyvian_enquiries;
GRANT ALL ON public.karyvian_enquiries TO service_role;