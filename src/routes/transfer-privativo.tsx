import { createFileRoute, Link } from "@tanstack/react-router";
import cristal from "@/assets/cristal-dia.jpg.asset.json";
import cristalSol from "@/assets/cristal-por-do-sol.jpg.asset.json";
import { CtaBand, PageHero, PendingNote, Section } from "@/components/site/Layout";

export const Route = createFileRoute("/transfer-privativo")({
  head: () => ({
    meta: [
      { title: "Transfer privativo — K-BEÇA Turismo" },
      { name: "description", content: "Transfers privativos de 1 a 7 lugares em Barreirinhas, Atins e região. Consulte opções para o seu grupo." },
      { property: "og:title", content: "Transfer privativo — K-BEÇA Turismo" },
      { property: "og:description", content: "Mais exclusividade para o seu trajeto: opções de 1 a 7 lugares." },
    ],
  }),
  component: Privativo,
});

function Privativo() {
  return (
    <>
      <PageHero eyebrow="Transfer privativo · 1 a 7 lugares" title="Mais exclusividade para o seu trajeto." text="Consulte opções de transporte privativo para você e seu grupo, sem dividir com outros passageiros." image={cristal.url} />
      <Section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-lg text-muted-foreground">
          <p>A K-BEÇA Turismo oferece opções privativas de <strong className="text-foreground">1 a 7 lugares</strong>, como a <strong className="text-foreground">Lancha Cristal</strong>.</p>
          <img src={cristalSol.url} alt="Lancha Cristal ao pôr do sol no Rio Preguiças" loading="lazy" className="aspect-[4/5] w-full rounded-3xl object-cover md:aspect-[4/3]" />
          <p>Conte para nós a origem, o destino, a data e quantas pessoas viajam. A equipe verifica qual opção atende ao seu trajeto e envia o orçamento.</p>
          <PendingNote>tipos de veículo, trechos atendidos, valores e duração são informados no atendimento, conforme disponibilidade e capacidade.</PendingNote>
        </div>
        <div className="rounded-3xl border border-border bg-card p-6">
          <h2 className="text-xl font-bold">O que informar no pedido</h2>
          <ul className="mt-4 space-y-2 text-muted-foreground">
            {["Origem", "Destino", "Data desejada", "Quantidade de passageiros", "Local de embarque", "Observações"].map((x) => <li key={x} className="flex gap-2"><span className="text-primary">●</span>{x}</li>)}
          </ul>
          <Link to="/orcamento" search={{ servico: "privativo" }} className="mt-6 flex h-12 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground hover:brightness-110">Consultar transfer privativo</Link>
        </div>
      </Section>
      <CtaBand title="Viaje no seu ritmo." text="Envie seu pedido e a equipe confirma a melhor opção." servico="privativo" label="Consultar transfer privativo" />
    </>
  );
}
