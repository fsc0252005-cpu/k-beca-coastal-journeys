import { Link } from "@tanstack/react-router";
import { ArrowLeft, Mail, MapPin, Menu, MessageCircle, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import logo from "@/assets/kbeca-logo.png.asset.json";
import { SITE, type ServiceId } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/transfers", label: "Transfers" },
  { to: "/lanchas", label: "Lanchas" },
  { to: "/contato", label: "Contato" },
] as const;

export function Logo({ className = "h-10" }: { className?: string }) {
  return <img src={logo.url} alt="K-BEÇA Turismo — Ação, Aventura e Recordação" className={`${className} w-auto`} width={900} height={404} />;
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link to="/" aria-label="Página inicial" onClick={() => setOpen(false)}>
          <Logo className="h-11" />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
              className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
              activeProps={{ className: "!text-foreground bg-muted" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/orcamento" className="hidden rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110 sm:inline-flex">
            Solicitar orçamento
          </Link>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border lg:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-4 pb-5 pt-2 lg:hidden" aria-label="Menu móvel">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: n.to === "/" }}
              className="block border-b border-border/60 py-3.5 text-lg font-medium"
              activeProps={{ className: "text-primary" }}>
              {n.label}
            </Link>
          ))}
          <Link to="/orcamento" onClick={() => setOpen(false)} className="mt-4 flex h-12 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">
            Solicitar orçamento
          </Link>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="h-1 bg-sun-gradient" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="inline-block rounded-2xl bg-background p-3"><Logo className="h-14" /></div>
          <p className="mt-4 font-display text-lg italic text-sun">{SITE.slogan}</p>
          <p className="mt-2 text-sm opacity-70">Transportes e fretamentos em Barreirinhas, Atins e região dos Lençóis Maranhenses.</p>
        </div>
        <div className="space-y-3 text-sm">
          <h3 className="text-base font-semibold">Contato</h3>
          <a className="flex items-center gap-2 hover:text-sun" href={whatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" /> WhatsApp {SITE.whatsappDisplay}</a>
          <a className="flex items-center gap-2 hover:text-sun" href={`mailto:${SITE.email}`}><Mail className="h-4 w-4" /> {SITE.email}</a>
          <a className="flex items-start gap-2 hover:text-sun" href={SITE.mapsUrl} target="_blank" rel="noreferrer"><MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {SITE.address}</a>
        </div>
        <div className="space-y-2 text-sm">
          <h3 className="text-base font-semibold">Navegação</h3>
          {NAV.map((n) => <Link key={n.to} to={n.to} className="block opacity-80 hover:text-sun hover:opacity-100">{n.label}</Link>)}
        </div>
      </div>
      <div className="border-t border-secondary-foreground/10 px-4 py-5 text-center text-xs opacity-60">
        {SITE.name} · CNPJ {SITE.cnpj} · Imagens ilustrativas da região.
        <span className="mt-1 block">
          Site por{" "}
          <a
            className="font-semibold underline-offset-2 hover:text-sun hover:underline"
            href={`https://wa.me/5598984409878?text=${encodeURIComponent("Olá, J.Cardoso! Vi o site da K-BEÇA Turismo e gostaria de fazer um orçamento de site.")}`}
            target="_blank"
            rel="noreferrer"
          >
            J.Cardoso
          </a>
        </span>
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, text, image, back = true }: { eyebrow: string; title: string; text: string; image: string; back?: boolean }) {
  return (
    <section className="relative isolate overflow-hidden bg-secondary text-secondary-foreground">
      <img src={image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-55" width={1280} height={912} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-secondary via-secondary/60 to-secondary/10" />
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-6 md:pb-16">
        {back && (
          <Link to="/" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-background/15 px-3 text-sm font-medium backdrop-blur hover:bg-background/25">
            <ArrowLeft className="h-4 w-4" /> Início
          </Link>
        )}
        <p className="mt-16 text-xs font-bold uppercase tracking-[0.2em] text-sun md:mt-24">{eyebrow}</p>
        <h1 className="mt-2 max-w-2xl text-4xl font-extrabold leading-[1.05] md:text-6xl">{title}</h1>
        <p className="mt-4 max-w-xl text-base opacity-85 md:text-lg">{text}</p>
      </div>
    </section>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`mx-auto max-w-6xl px-4 py-12 md:py-20 ${className}`}>{children}</section>;
}

export function PendingNote({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border border-dashed border-ember/60 bg-sand/60 px-4 py-3 text-sm text-muted-foreground">
      <strong className="text-foreground">Em validação:</strong> {children}
    </p>
  );
}

export function CtaBand({ title, text, to = "/orcamento", servico, label }: { title: string; text: string; to?: "/orcamento"; servico?: ServiceId; label: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16">
      <div className="relative overflow-hidden rounded-3xl bg-secondary p-8 text-secondary-foreground md:p-12">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sun-gradient opacity-80 blur-2xl" />
        <h2 className="relative max-w-lg text-3xl font-bold md:text-4xl">{title}</h2>
        <p className="relative mt-3 max-w-lg opacity-80">{text}</p>
        <Link to={to} search={servico ? { servico } : {}} className="relative mt-6 inline-flex h-12 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:brightness-110">
          {label}
        </Link>
      </div>
    </section>
  );
}
