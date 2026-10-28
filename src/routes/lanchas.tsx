import { createFileRoute, Link } from "@tanstack/react-router";
import cabure from "@/assets/cabure.jpg";
import cristalSol from "@/assets/cristal-por-do-sol.jpg.asset.json";
import hero from "@/assets/hero-lencois.jpg";
import { PageHero, PendingNote, Section } from "@/components/site/Layout";

export const Route = createFileRoute("/lanchas")({
  head: () => ({
    meta: [
      { title: "Fretamento de lanchas — K-BEÇA Turismo" },
      { name: "description", content: "Fretamento de lanchas para grupos: Caburé, trecho Barreirinhas ⇄ Atins e lanchas de até 40 lugares. Solicite orçamento." },
      { property: "og:title", content: "Fretamento de lanchas — K-BEÇA Turismo" },
      { property: "og:description", content: "Lancha exclusiva para o seu grupo em Barreirinhas, Atins e Caburé." },
    ],
  }),
  component: Lanchas,
});

const OPTIONS = [
  { title: "Fretamento para Caburé", img: cabure, text: "Opção de consulta para grupos que desejam uma lancha exclusiva com destino a Caburé. Percurso, duração e valor são definidos no atendimento." },
  { title: "Fretamento Barreirinhas ⇄ Atins", img: cristalSol.url, text: "Lancha privativa só para o seu grupo no trecho — diferente do transfer regular, que é compartilhado e tem horários fixos." },
  { title: "Lanchas de maior capacidade", img: hero, text: "A agência informa lanchas de até 40 lugares, sujeitas à confirmação da embarcação e do trajeto." },
];

function Lanchas() {
  return (
    <>
      <PageHero eyebrow="Fretamento náutico" title="Uma lancha só para o seu grupo." text="Fretamentos para grupos, famílias e eventos pelos rios da região." image={cabure} />
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {OPTIONS.map((o) => (
            <article key={o.title} className="overflow-hidden rounded-3xl bg-card shadow-card">
              <img src={o.img} alt="" loading="lazy" width={1280} height={912} className="aspect-[4/3] w-full object-cover" />
              <div className="p-6">
                <h2 className="text-xl font-bold">{o.title}</h2>
                <p className="mt-2 text-muted-foreground">{o.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 space-y-4">
          <PendingNote>nem todas as embarcações atendem a todos os percursos. Valores são definidos caso a caso no orçamento.</PendingNote>
          <Link to="/orcamento" search={{ servico: "fretamento" }} className="flex h-13 items-center justify-center rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground hover:brightness-110 md:inline-flex">Solicitar orçamento para meu grupo</Link>
        </div>
      </Section>
    </>
  );
}
