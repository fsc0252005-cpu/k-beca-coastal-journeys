import { useQuery } from "@tanstack/react-query";
import { Flame } from "lucide-react";
import { fetchSeats, SEATS_MAX } from "@/lib/seats";

// Urgency banner: shows remaining seats and refreshes periodically.
// Purely promotional — real availability is always confirmed via WhatsApp.
export function SeatsCounter() {
  const { data: seats } = useQuery({
    queryKey: ["site-seats"],
    queryFn: fetchSeats,
    refetchInterval: 30_000,
    staleTime: 10_000,
  });
  const remaining = seats ?? SEATS_MAX;

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/10 px-4 py-2 text-sm font-semibold text-ember">
      <Flame className="h-4 w-4 shrink-0" aria-hidden />
      <span>
        Saídas da semana: restam apenas <strong className="text-base">{remaining}</strong> vagas
      </span>
    </div>
  );
}
