DROP POLICY IF EXISTS "Anyone can update seats counter" ON public.site_seats;
REVOKE UPDATE ON public.site_seats FROM anon, authenticated;
CREATE OR REPLACE FUNCTION public.decrement_seats(p_passengers integer)
RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE qty integer; result integer;
BEGIN
  qty := LEAST(GREATEST(COALESCE(p_passengers,1),1),40);
  UPDATE public.site_seats
    SET seats_remaining = CASE WHEN seats_remaining - qty <= 5 THEN 40 ELSE seats_remaining - qty END,
        updated_at = now()
    WHERE id = true
    RETURNING seats_remaining INTO result;
  RETURN result;
END $$;
REVOKE EXECUTE ON FUNCTION public.decrement_seats(integer) FROM public;
GRANT EXECUTE ON FUNCTION public.decrement_seats(integer) TO anon, authenticated, service_role;