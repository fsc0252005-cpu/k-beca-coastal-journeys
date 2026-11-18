import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, Play } from "lucide-react";
import videoAsset from "@/assets/kbeca-video.mp4.asset.json";
import posterAsset from "@/assets/kbeca-poster.jpg.asset.json";
import hero from "@/assets/hero-lencois.jpg";
import rio from "@/assets/rio-preguicas.jpg";
import cabure from "@/assets/cabure.jpg";
import cristal from "@/assets/cristal-dia.jpg.asset.json";
import drone from "@/assets/belissima-drone.jpg.asset.json";
import { Section } from "@/components/site/Layout";
import { GoogleReviews } from "@/components/site/GoogleReviews";
import { SeatsCounter } from "@/components/site/SeatsCounter";
import { REGULAR, RESERVA_TEXT, SITE } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "K-BEÇA Turismo — Sua aventura pelos Lençóis começa aqui" },
      { name: "google-site-verification", content: "m-2v3c5W29VU7Z7_EClvvyyrpsDnGiZ6enxa_Ax4aAs" },
      { name: "description", content: "Transfer regular de lancha Barreirinhas ⇄ Atins, transfers privativos e fretamento de lanchas. Solicite orçamento pelo WhatsApp." },
      { property: "og:title", content: "K-BEÇA Turismo — Sua aventura pelos Lençóis começa aqui" },
      { property: "og:description", content: "Transportes e fretamentos entre Barreirinhas, Atins e região." },
      { property: "og:url", content: "https://kbecaturismo.com.br/" },
      { name: "twitter:title", content: "K-BEÇA Turismo — Sua aventura pelos Lençóis começa aqui" },
      { name: "twitter:description", content: "Transportes e fretamentos entre Barreirinhas, Atins e região." },
    ],
    links: [{ rel: "canonical", href: "https://kbecaturismo.com.br/" }],
  }),
  component: Index,
});

const SERVICES = [
  { to: "/transfer-regular", tag: "Compartilhado · diário", title: "Transfer regular de lancha", sub: "Barreirinhas ⇄ Atins", text: `Lancha voadeira compartilhada, todos os dias. ${REGULAR.price} ${REGULAR.priceNote}, com traslado 4x4 incluso em Atins.`, img: rio },
  { to: "/transfer-privativo", tag: "Exclusivo · 1 a 7 lugares", title: "Transfer privativo", sub: "Para o seu grupo", text: "Transporte só para você e seus acompanhantes, a bordo da Lancha Cristal. A partir de R$ 700 por trecho.", img: cristal.url },
  { to: "/lanchas", tag: "Grupos · até 40 lugares", title: "Fretamento de lanchas", sub: "Caburé e Atins", text: "Lancha fretada para o seu grupo, com embarcação confirmada pela equipe.", img: cabure },
] as const;

function Index() {
  return (
    <>
      <section className="relative isolate flex min-h-[72svh] items-end md:min-h-[88svh] overflow-hidden bg-secondary text-secondary-foreground">
        <img src={hero} alt="Dunas e lagoas dos Lençóis Maranhenses" className="absolute inset-0 -z-10 h-full w-full object-cover" width={1920} height={1088} fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-secondary via-secondary/45 to-transparent" />
        <div className="mx-auto w-full max-w-6xl px-4 pb-6 md:pb-20">
          <p className="inline-flex rounded-full bg-background/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-sun backdrop-blur">Barreirinhas · Atins · Lençóis</p>
          <h1 className="mt-3 max-w-3xl text-[2.2rem] font-extrabold leading-[1.02] md:mt-4 md:text-7xl">
            Sua aventura pelos Lençóis <span className="text-sun">começa aqui.</span>
          </h1>
          <p className="mt-3 max-w-xl text-base opacity-90 md:mt-4 md:text-lg">
            Conheça as opções de transporte e fretamento da K-BEÇA Turismo entre Barreirinhas, Atins e a região.
          </p>
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row md:mt-7 md:gap-3">
            <a href="#servicos" className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground hover:brightness-110">
              Conhecer os serviços <ArrowRight className="h-4 w-4" />
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-secondary-foreground/40 bg-background/10 px-6 py-3.5 font-semibold backdrop-blur hover:bg-background/20">
              <MessageCircle className="h-4 w-4" /> Falar pelo WhatsApp
            </a>
          </div>
          <a href="#video" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sun md:mt-5 hover:underline">
            <Play className="h-4 w-4 fill-current" /> Ver como é a viagem (1 min)
          </a>
        </div>
      </section>

      <Section className="grid gap-8 md:grid-cols-[1fr_1.3fr] md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Quem somos</p>
          <h2 className="mt-2 text-3xl font-bold md:text-5xl">Daqui de Barreirinhas, para os seus caminhos.</h2>
        </div>
        <div className="space-y-4 text-lg text-muted-foreground">
          <p>A {SITE.name} é uma empresa de Barreirinhas, no Maranhão, que atua com transporte na região dos Lençóis Maranhenses.</p>
          <p>Oferecemos transfer regular de lancha entre Barreirinhas e Atins, transfers privativos e fretamento de lanchas para grupos.</p>
          <p className="font-display text-xl italic text-foreground">“{SITE.slogan}”</p>
        </div>
      </Section>

      <section id="video" className="scroll-mt-20 bg-secondary text-secondary-foreground">
        <div className="mx-auto max-w-5xl px-4 py-14 md:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sun">Em 1 minuto</p>
          <h2 className="mt-2 text-3xl font-bold md:text-5xl">Viva a experiência K-BEÇA</h2>
          <p className="mt-3 max-w-xl opacity-80">Veja como é a viagem pelo Rio Preguiças, entre Barreirinhas, Caburé e Atins.</p>
          <video
            className="mt-8 aspect-video w-full rounded-2xl bg-background/10 object-cover shadow-2xl"
            src={videoAsset.url}
            poster={posterAsset.url}
            controls
            playsInline
            preload="none"
          />
        </div>
      </section>

      <section id="servicos" className="scroll-mt-20 bg-sand/50">
        <Section>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Serviços</p>
          <h2 className="mt-2 max-w-xl text-3xl font-bold md:text-5xl">Escolha como quer se deslocar.</h2>
          <div className="mt-5"><SeatsCounter /></div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Link key={s.to} to={s.to} className="group overflow-hidden rounded-3xl bg-card shadow-card transition hover:-translate-y-1">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={s.img} alt="" loading="lazy" width={1280} height={912} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold">{s.tag}</span>
                  <span className="absolute bottom-4 right-4 font-display text-5xl font-extrabold text-background/80">0{i + 1}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold">{s.title}</h3>
                  <p className="text-sm font-semibold text-ember">{s.sub}</p>
                  <p className="mt-3 text-muted-foreground">{s.text}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-primary">Ver detalhes <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </div>
              </Link>
            ))}
          </div>
                  </Section>
      </section>

      <Section>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Nossa frota</p>
        <h2 className="mt-2 text-3xl font-bold md:text-5xl">Lanchas de verdade, no Rio Preguiças.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[
            { img: cristal.url, name: "Lancha Cristal", tag: "1 a 7 lugares · privativa", text: "Para famílias e pequenos grupos que querem viajar no próprio ritmo.", to: "/transfer-privativo" as const },
            { img: drone.url, name: "Lancha Belíssima", tag: "Rio Preguiças · Atins", text: "Navegando entre as dunas, pelo caminho até Atins.", to: "/transfers" as const },
          ].map((b) => (
            <Link key={b.name} to={b.to} className="group overflow-hidden rounded-3xl bg-card shadow-card">
              <div className="aspect-[4/5] overflow-hidden md:aspect-[4/3]">
                <img src={b.img} alt={`${b.name} da K-BEÇA Turismo`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="text-sm font-semibold text-ember">{b.tag}</p>
                <h3 className="mt-1 text-2xl font-bold">{b.name}</h3>
                <p className="mt-2 text-muted-foreground">{b.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <section className="bg-sand/50">
        <Section>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Avaliações no Google</p>
          <h2 className="mt-2 text-3xl font-bold md:text-5xl">Quem viajou com a gente.</h2>
          <GoogleReviews />
        </Section>
      </section>

      <Section>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Como contratar</p>
        <h2 className="mt-2 text-3xl font-bold md:text-5xl">Três passos simples.</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {["Escolha o serviço.", "Informe os detalhes da viagem.", "Solicite disponibilidade e orçamento pelo WhatsApp."].map((t, i) => (
            <li key={t} className="relative rounded-3xl border border-border bg-card p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sun-gradient font-display text-xl font-extrabold text-secondary">{i + 1}</span>
              <p className="mt-4 text-xl font-semibold">{t}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-2xl text-muted-foreground">A equipe da K-BEÇA confirma disponibilidade, valores e condições antes da contratação. Enviar a solicitação não garante reserva.</p>
        <div className="mt-4 max-w-2xl"><p className="rounded-2xl border border-primary/30 bg-primary/5 p-4 text-sm font-medium text-foreground">💳 {RESERVA_TEXT}</p></div>
        <Link to="/orcamento" className="mt-6 inline-flex h-12 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:brightness-110">Solicitar orçamento</Link>
      </Section>
    </>
  );
}
