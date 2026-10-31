CREATE TABLE public.spots_counter (id int PRIMARY KEY DEFAULT 1 CHECK (id = 1), spots int NOT NULL DEFAULT 40, updated_at timestamptz NOT NULL DEFAULT now());
GRANT ALL ON public.spots_counter TO service_role;
ALTER TABLE public.spots_counter ENABLE ROW LEVEL SECURITY;
INSERT INTO public.spots_counter (id, spots) VALUES (1, 40);

CREATE OR REPLACE FUNCTION public.get_spots() RETURNS int LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$ SELECT spots FROM public.spots_counter WHERE id = 1 $$;

CREATE OR REPLACE FUNCTION public.take_spot() RETURNS int LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE n int;
BEGIN
  UPDATE public.spots_counter SET spots = CASE WHEN spots - 1 <= 5 THEN 40 ELSE spots - 1 END, updated_at = now() WHERE id = 1 RETURNING spots INTO n;
  RETURN n;
END $$;

GRANT EXECUTE ON FUNCTION public.get_spots() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.take_spot() TO anon, authenticated;