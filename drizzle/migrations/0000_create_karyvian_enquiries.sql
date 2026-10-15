CREATE TABLE public.karyvian_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_type text NOT NULL CHECK (enquiry_type IN ('candidate', 'employer')),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  qualification_or_profession text,
  experience_level text,
  preferred_service text,
  career_goal text,
  company_name text,
  contact_person text,
  business_email text,
  hiring_requirements text,
  job_roles_and_openings text,
  expected_timeline text,
  additional_details text,
  consent_given boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.karyvian_enquiries TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.karyvian_enquiries TO authenticated;
GRANT ALL ON public.karyvian_enquiries TO service_role;
ALTER TABLE public.karyvian_enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow anonymous enquiry submissions" ON public.karyvian_enquiries FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Authenticated staff can manage enquiries" ON public.karyvian_enquiries FOR ALL TO authenticated USING (true) WITH CHECK (true);