import { createFileRoute } from "@tanstack/react-router";
import { Building2, Mail, MapPin, MessageCircle } from "lucide-react";
import estrada from "@/assets/estrada-atins.jpg";
import { PageHero, Section } from "@/components/site/Layout";
import { SITE } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — K-BEÇA Turismo" },
      { name: "description", content: "WhatsApp (98) 98827-7715, reservas@kbecaturismo.com.br. Av. Brasília, 119, Centro, Barreirinhas–MA." },
      { property: "og:title", content: "Contato — K-BEÇA Turismo" },
      { property: "og:description", content: "Fale com a K-BEÇA Turismo pelo WhatsApp ou e-mail." },
    ],
  }),
  component: Contato,
});

function Contato() {
  const items = [
    { icon: MessageCircle, label: "WhatsApp", value: SITE.whatsappDisplay, href: whatsappUrl("Olá, K-BEÇA Turismo! Gostaria de informações."), ext: true },
    { icon: Mail, label: "E-mail", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: MapPin, label: "Endereço", value: SITE.address, href: SITE.mapsUrl, ext: true },
  ];
  return (
    <>
      <PageHero eyebrow="Contato" title="Fale com a K-BEÇA." text="Atendimento pelo WhatsApp e e-mail, a partir de Barreirinhas–MA." image={estrada} />
      <Section className="grid gap-4 md:grid-cols-3">
        {items.map((i) => (
          <a key={i.label} href={i.href} {...(i.ext ? { target: "_blank", rel: "noreferrer" } : {})} className="rounded-3xl border border-border bg-card p-6 transition hover:border-primary">
            <i.icon className="h-7 w-7 text-ember" />
            <p className="mt-4 text-sm text-muted-foreground">{i.label}</p>
            <p className="mt-1 break-words text-lg font-semibold">{i.value}</p>
          </a>
        ))}
        <div className="rounded-3xl bg-secondary p-6 text-secondary-foreground md:col-span-3">
          <Building2 className="h-7 w-7 text-sun" />
          <p className="mt-3 font-semibold">{SITE.name}</p>
          <p className="text-sm opacity-75">CNPJ {SITE.cnpj}</p>
          <p className="mt-2 font-display italic text-sun">{SITE.slogan}</p>
        </div>
      </Section>
    </>
  );
}
