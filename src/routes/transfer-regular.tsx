import { rio } from "@/assets/brand-images";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Luggage, MapPin, Info, Ship } from "lucide-react";
import { PageHero, Section } from "@/components/site/Layout";
import { REGULAR, RESERVA_TEXT, TRASLADO_4X4 } from "@/lib/site";

export const Route = createFileRoute("/transfer-regular")({
  head: () => ({
    meta: [
      { title: "Transfer regular de lancha Barreirinhas ⇄ Atins — K-BEÇA Turismo" },
      { name: "description", content: "Lancha voadeira compartilhada todos os dias: Atins → Barreirinhas às 07h e Barreirinhas → Atins às 12h30. R$ 90 por pessoa, por trecho." },
      { property: "og:title", content: "Transfer regular Barreirinhas ⇄ Atins — K-BEÇA Turismo" },
      { property: "og:description", content: "Lancha voadeira compartilhada, todos os dias, com saídas às 07h e 12h30." },
    ],
  }),
  component: Regular,
});

function Block({ icon: Icon, title, children }: { icon: typeof Clock; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-6">
      <div className="flex items-center gap-3"><Icon className="h-6 w-6 text-ember" /><h2 className="text-xl font-bold">{title}</h2></div>
      <div className="mt-4 space-y-2 text-muted-foreground">{children}</div>
    </div>
  );
}

function Regular() {
  const d = REGULAR.directions;
  return (
    <>
      <PageHero eyebrow="Transporte compartilhado · todos os dias" title="Transfer regular de lancha — Barreirinhas ⇄ Atins" text="Lancha tipo voadeira compartilhada, ligando Barreirinhas e Atins pelo Rio Preguiças." image={rio.url} />
      <Section className="space-y-5">
        <div className="flex flex-col gap-4 rounded-3xl bg-secondary p-6 text-secondary-foreground md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm opacity-70">Valor por pessoa</p>
            <p className="font-display text-5xl font-extrabold text-sun">{REGULAR.price}</p>
            <p className="opacity-80">{REGULAR.priceNote}</p>
          </div>
          <Link to="/orcamento" search={{ servico: "regular" }} className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:brightness-110">Solicitar este transfer</Link>
        </div>
        <div className="rounded-3xl border-2 border-sun bg-sun/10 p-6"><p className="text-xl font-bold">🚙 Diferencial K-BEÇA: traslado 4x4 incluso em Atins</p><p className="mt-2 text-muted-foreground">Você não fica a pé na areia com as malas. {TRASLADO_4X4}</p></div>
        <p className="rounded-2xl border border-primary/30 bg-primary/5 p-4 text-sm font-medium text-foreground">💳 {RESERVA_TEXT}</p>

        <div className="grid gap-5 md:grid-cols-2">
          <Block icon={Ship} title="Sobre o transfer">
            <p>Transporte compartilhado em lancha tipo voadeira, com outros passageiros.</p>
            <p>Duração máxima informada: 1h30 por trecho.</p>
          </Block>
          <Block icon={Clock} title="Sentidos e horários">
            {Object.values(d).map((x) => (
              <p key={x.label}><strong className="text-foreground">{x.label}</strong> — saída às {x.time}, todos os dias.</p>
            ))}
          </Block>
          <Block icon={MapPin} title="Pontos de embarque">
            <p><strong className="text-foreground">Atins → Barreirinhas:</strong> embarque no {d["atins-bhs"].boarding}; desembarque na {d["atins-bhs"].landing}. Traslado 4x4 incluso da sua pousada em Atins até o porto.</p>
            <p><strong className="text-foreground">Barreirinhas → Atins:</strong> embarque na {d["bhs-atins"].boarding}; desembarque no {d["bhs-atins"].landing}. Traslado 4x4 incluso do porto até a porta da casa, hotel ou pousada em Atins.</p>
            <p>Não há traslado da hospedagem em Barreirinhas até o ponto de embarque.</p>
          </Block>
          <Block icon={Luggage} title="Bagagem">
            <p>Uma mala e/ou uma mochila por pessoa.</p>
            <p>Cargas extras podem ser cobradas.</p>
          </Block>
          <Block icon={Info} title="Informações importantes">
            <p>Vagas limitadas.</p>
            <p>Crianças a partir de 1 ano pagam passagem normal, mesmo no colo, pois precisam de assento.</p>
            <p>Alterações dependem de disponibilidade.</p>
          </Block>
          <div className="flex flex-col justify-between rounded-3xl bg-sun-gradient p-6 text-secondary">
            <div>
              <h2 className="text-xl font-bold">Solicitação de orçamento</h2>
              <p className="mt-2">Informe sentido, data e passageiros. A equipe confirma vaga e valores pelo WhatsApp.</p>
            </div>
            <Link to="/orcamento" search={{ servico: "regular" }} className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-secondary px-6 font-semibold text-secondary-foreground">Solicitar este transfer</Link>
          </div>
        </div>
      </Section>
    </>
  );
}
