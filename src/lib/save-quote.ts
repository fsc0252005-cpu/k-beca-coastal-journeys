import { supabase } from "@/integrations/supabase/client";
import type { QuoteData } from "@/lib/whatsapp";

// Silent, fire-and-forget copy of the submitted quote for the owner. Never blocks or shows errors.
export function saveQuoteSilently(q: QuoteData, message: string) {
  try {
    void supabase
      .from("quote_requests")
      .insert({ name: q.nome || null, service: q.servico || null, data: q as never, message })
      .then(() => undefined, () => undefined);
  } catch {
    /* ignore */
  }
}
