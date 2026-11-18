import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Users, Ship } from "lucide-react";
import drone from "@/assets/belissima-drone.jpg.asset.json";
import { PageHero, Section } from "@/components/site/Layout";
import { REGULAR } from "@/lib/site";

export const Route = createFileRoute("/transfers")({
  head: () => ({
    meta: [
      { title: "Transfers — K-BEÇA Turismo" },
      { name: "description", content: "Compare o transfer regular de lancha Barreirinhas ⇄ Atins e o transfer privativo para o seu grupo." },
      { property: "og:title", content: "Transfers — K-BEÇA Turismo" },
      { property: "og:description", content: "Transfer regular compartilhado ou transfer privativo de 1 a 7 lugares." },
    ],
  }),
  component: Transfers,
});

function Transfers() {
  const opts = [
    { to: "/transfer-regular" as const, icon: Ship, title: "Transfer regular de lancha", text: `Compartilhado, Barreirinhas ⇄ Atins, todos os dias. ${REGULAR.price} ${REGULAR.priceNote} Traslado 4x4 incluso em Atins.` },
    { to: "/transfer-privativo" as const, icon: Users, title: "Transfer privativo", text: "Exclusivo para o seu grupo, de 1 a 7 lugares. A partir de R$ 700 por trecho." },
  ];
  return (
    <>
      <PageHero eyebrow="Transfers" title="Compartilhado ou exclusivo?" text="Escolha a forma de transporte que combina com a sua viagem." image={drone.url} />
      <Section className="grid gap-5 md:grid-cols-2">
        {opts.map((o) => (
          <Link key={o.to} to={o.to} className="group rounded-3xl border border-border bg-card p-7 shadow-card hover:border-primary">
            <o.icon className="h-9 w-9 text-ember" />
            <h2 className="mt-4 text-2xl font-bold">{o.title}</h2>
            <p className="mt-2 text-muted-foreground">{o.text}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-primary">Ver detalhes <ArrowRight className="h-4 w-4" /></span>
          </Link>
        ))}
      </Section>
    </>
  );
}
