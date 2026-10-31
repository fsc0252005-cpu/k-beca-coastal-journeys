import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Flame } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

// Promotional urgency counter (not real seat inventory). Decrements on quote send, resets 5 → 40 in DB.
export function SpotsBanner({ showButton = true }: { showButton?: boolean }) {
  const [spots, setSpots] = useState<number | null>(null);
  useEffect(() => {
    supabase.rpc("get_spots").then(({ data }) => { if (typeof data === "number") setSpots(data); }, () => undefined);
  }, []);
  if (spots === null) return null;
  return (
    <div className="flex flex-col items-start gap-3 rounded-3xl border border-primary/40 bg-secondary p-5 text-secondary-foreground shadow-card sm:flex-row sm:items-center sm:justify-between">
      <p className="flex items-center gap-3 text-sm md:text-base">
        <Flame className="h-6 w-6 shrink-0 text-primary" />
        <span>Saídas da semana Barreirinhas ⇄ Atins: restam apenas <strong className="text-lg text-primary">{spots} vagas</strong></span>
      </p>
      {showButton && (
        <Link to="/orcamento" className="inline-flex h-11 shrink-0 items-center rounded-full bg-destructive px-5 text-sm font-bold text-destructive-foreground">Fazer orçamento</Link>
      )}
    </div>
  );
}

export function takeSpotSilently() {
  try { void supabase.rpc("take_spot").then(() => undefined, () => undefined); } catch { /* ignore */ }
}
