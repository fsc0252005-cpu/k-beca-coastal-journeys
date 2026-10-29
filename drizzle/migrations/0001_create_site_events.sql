CREATE TABLE public.site_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  visitor_id text,
  event_type text NOT NULL,
  path text,
  label text,
  referrer text,
  city text,
  region text,
  country text,
  device text
);
GRANT ALL ON public.site_events TO service_role;
ALTER TABLE public.site_events ENABLE ROW LEVEL SECURITY;
CREATE INDEX site_events_created_idx ON public.site_events (created_at DESC);