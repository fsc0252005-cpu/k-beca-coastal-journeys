CREATE TABLE public.site_seats (
  id BOOLEAN PRIMARY KEY DEFAULT TRUE CHECK (id),
  seats_remaining INTEGER NOT NULL DEFAULT 40 CHECK (seats_remaining >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT, UPDATE ON public.site_seats TO anon;
GRANT SELECT, UPDATE ON public.site_seats TO authenticated;
GRANT ALL ON public.site_seats TO service_role;

ALTER TABLE public.site_seats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read seats counter"
ON public.site_seats
FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Anyone can update seats counter"
ON public.site_seats
FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);