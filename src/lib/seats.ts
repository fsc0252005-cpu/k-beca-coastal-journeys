import { supabase } from "@/integrations/supabase/client";

// Urgency counter for the public site. Cosmetic only: it never reaches zero
// and never blocks a real booking — the attendant always confirms via WhatsApp.
export const SEATS_MAX = 40;
export const SEATS_RESET_THRESHOLD = 5;

// Pure rule, kept separate so it can be unit-tested.
export function nextSeats(current: number, passengers: number): number {
  const qty = Number.isInteger(passengers) && passengers > 0 ? passengers : 1;
  const next = current - qty;
  return next <= SEATS_RESET_THRESHOLD ? SEATS_MAX : next;
}

export async function fetchSeats(): Promise<number> {
  const { data, error } = await supabase
    .from("site_seats")
    .select("seats_remaining")
    .eq("id", true)
    .maybeSingle();
  if (error || !data) return SEATS_MAX;
  return data.seats_remaining;
}

// Silent, fire-and-forget decrement when a quote is sent to WhatsApp.
// Never blocks or shows errors to the visitor.
export function decrementSeatsSilently(passengers: number) {
  void (async () => {
    try {
      const current = await fetchSeats();
      await supabase
        .from("site_seats")
        .update({ seats_remaining: nextSeats(current, passengers), updated_at: new Date().toISOString() })
        .eq("id", true);
    } catch {
      /* ignore */
    }
  })();
}
