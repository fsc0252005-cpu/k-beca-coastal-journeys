CREATE TABLE public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text,
  phone text,
  service text,
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  message text
);
GRANT INSERT ON public.quote_requests TO anon, authenticated;
GRANT ALL ON public.quote_requests TO service_role;
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a quote" ON public.quote_requests
  FOR INSERT TO anon, authenticated
  WITH CHECK (octet_length(data::text) < 20000 AND coalesce(length(message),0) < 10000);