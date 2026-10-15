GRANT INSERT ON public.karyvian_enquiries TO anon;
CREATE POLICY "Allow server-validated enquiry submissions" ON public.karyvian_enquiries FOR INSERT TO anon WITH CHECK (true);