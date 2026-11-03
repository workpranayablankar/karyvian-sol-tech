CREATE TABLE public.karyvian_plan_intents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_name text NOT NULL,
  plan_price numeric NOT NULL,
  full_name text NOT NULL,
  phone text NOT NULL,
  email text,
  consent_given boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT ALL ON public.karyvian_plan_intents TO service_role;

ALTER TABLE public.karyvian_plan_intents ENABLE ROW LEVEL SECURITY;

-- No anon or authenticated policies: plan details are collected and written
-- exclusively through the validated server path, keeping customer PII private.