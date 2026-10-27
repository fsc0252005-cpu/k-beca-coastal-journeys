import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero-lencois.jpg";
import { PageHero, Section } from "@/components/site/Layout";

export const Route = createFileRoute("/outros-servicos")({
  head: () => ({
    meta: [
      { title: "Consulte outros serviços — K-BEÇA Turismo" },
      { name: "description", content: "Procura outra opção na região dos Lençóis Maranhenses? Pergunte à equipe da K-BEÇA Turismo." },
      { property: "og:title", content: "Consulte outros serviços — K-BEÇA Turismo" },
      { property: "og:description", content: "Fale com a equipe sobre outras opções na região." },
    ],
  }),
  component: Outros,
});

function Outros() {
  return (
    <>
      <PageHero eyebrow="Outros serviços" title="Consulte outros serviços." text="Procura outra experiência ou deslocamento na região? Pergunte à nossa equipe." image={hero} />
      <Section className="max-w-3xl">
        <p className="text-lg text-muted-foreground">
          Além dos transfers, fretamentos e encomendas, você pode perguntar sobre outras opções na região dos Lençóis Maranhenses — como circuitos de lagoas, passeios pelo Rio Preguiças, Santo Amaro, quadriciclos ou transfer São Luís ⇄ Barreirinhas.
        </p>
        <p className="mt-4 rounded-xl bg-sand/70 px-4 py-3 text-sm text-muted-foreground">
          Essas opções não estão disponíveis para contratação pelo site. A equipe informa se pode atender ou indicar alternativas.
        </p>
        <Link to="/orcamento" search={{ servico: "outros" }} className="mt-8 inline-flex h-12 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:brightness-110">Perguntar à equipe</Link>
      </Section>
    </>
  );
}
