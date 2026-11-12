ALTER TABLE public.karyvian_plan_intents
  ADD COLUMN payment_reference text,
  ADD COLUMN payment_date date,
  ADD COLUMN amount_paid numeric(10,2),
  ADD COLUMN proof_path text,
  ADD COLUMN status text NOT NULL DEFAULT 'Payment Pending',
  ADD COLUMN status_reason text;

ALTER TABLE public.karyvian_plan_intents
  ADD CONSTRAINT karyvian_plan_intents_status_check
    CHECK (status IN ('Payment Pending', 'Under Verification', 'Payment Verified', 'Service In Progress', 'Completed', 'Payment Rejected')),
  ADD CONSTRAINT karyvian_plan_intents_amount_paid_positive_check
    CHECK (amount_paid IS NULL OR amount_paid > 0);

CREATE POLICY "Service role manages career payment proofs"
ON storage.objects
FOR ALL
TO service_role
USING (bucket_id = 'career-payment-proofs')
WITH CHECK (bucket_id = 'career-payment-proofs');