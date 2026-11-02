CREATE TABLE public.karyvian_project_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  company_name text,
  project_type text NOT NULL,
  project_description text NOT NULL,
  estimated_budget text NOT NULL,
  expected_timeline text NOT NULL,
  additional_details text,
  consent_given boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT ALL ON public.karyvian_project_enquiries TO service_role;

ALTER TABLE public.karyvian_project_enquiries ENABLE ROW LEVEL SECURITY;