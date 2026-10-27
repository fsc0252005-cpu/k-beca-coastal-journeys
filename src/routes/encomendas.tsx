import { createFileRoute, Link } from "@tanstack/react-router";
import { Package } from "lucide-react";
import rio from "@/assets/rio-preguicas.jpg";
import { PageHero, PendingNote, Section } from "@/components/site/Layout";

export const Route = createFileRoute("/encomendas")({
  head: () => ({
    meta: [
      { title: "Encomendas e bagagens extras — K-BEÇA Turismo" },
      { name: "description", content: "Transporte de encomendas e volumes adicionais junto à linha diária de Atins, conforme espaço e condições." },
      { property: "og:title", content: "Encomendas e bagagens extras — K-BEÇA Turismo" },
      { property: "og:description", content: "Envie volumes junto à linha diária Barreirinhas ⇄ Atins." },
    ],
  }),
  component: Encomendas,
});

function Encomendas() {
  return (
    <>
      <PageHero eyebrow="Encomendas" title="Encomendas e bagagens extras." text="Transporte de encomendas e volumes adicionais junto à linha diária de Atins." image={rio} />
      <Section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-lg text-muted-foreground">
          <Package className="h-10 w-10 text-ember" />
          <p>Precisa enviar uma caixa, mercadoria ou bagagem além da franquia? A K-BEÇA transporta volumes adicionais junto à linha diária de Atins, conforme as condições operacionais.</p>
          <PendingNote>o envio depende de confirmação da equipe e do espaço disponível na lancha. Não há preço fixo e nem todo tipo de carga é aceito.</PendingNote>
        </div>
        <div className="rounded-3xl border border-border bg-card p-6">
          <h2 className="text-xl font-bold">Informe no pedido</h2>
          <ul className="mt-4 space-y-2 text-muted-foreground">
            {["Tipo de volume", "Quantidade", "Destino", "Data desejada", "Observações"].map((x) => <li key={x} className="flex gap-2"><span className="text-primary">●</span>{x}</li>)}
          </ul>
          <Link to="/orcamento" search={{ servico: "encomendas" }} className="mt-6 flex h-12 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground hover:brightness-110">Solicitar orçamento de envio</Link>
        </div>
      </Section>
    </>
  );
}
