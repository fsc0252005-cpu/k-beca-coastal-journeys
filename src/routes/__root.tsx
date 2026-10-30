import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Footer, Header } from "../components/site/Layout";
import { Tracker } from "../components/site/Tracker";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A página que você procura não existe ou foi movida.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Voltar ao início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "K-BEÇA Turismo — Barreirinhas e Atins" },
      { name: "description", content: "Transfers de lancha, transfers privativos e fretamentos entre Barreirinhas, Atins e região dos Lençóis Maranhenses." },
      { name: "author", content: "K-BEÇA Turismo" },
      { property: "og:title", content: "K-BEÇA Turismo — Barreirinhas e Atins" },
      { property: "og:description", content: "Transfers de lancha, transfers privativos e fretamentos nos Lençóis Maranhenses." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "K-BEÇA Turismo" },
      { property: "og:locale", content: "pt_BR" },
      { name: "application-name", content: "K-BEÇA Turismo" },
      { name: "apple-mobile-web-app-title", content: "K-BEÇA" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "K-BEÇA Turismo — Barreirinhas e Atins" },
      { name: "twitter:description", content: "Transfers de lancha, transfers privativos e fretamentos nos Lençóis Maranhenses." },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Figtree:wght@400;500;600;700&display=swap" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify([
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "K-BEÇA Turismo",
            alternateName: "K-BEÇA",
            url: "https://k-beca-coastal-journeys.lovable.app/",
            inLanguage: "pt-BR",
          },
          {
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            name: "K-BEÇA Turismo",
            alternateName: "K-BEÇA",
            slogan: "Ação, Aventura e Recordação.",
            url: "https://k-beca-coastal-journeys.lovable.app/",
            logo: "https://k-beca-coastal-journeys.lovable.app/favicon.png",
            telephone: "+55 98 98827-7715",
            email: "reservas@kbecaturismo.com.br",
            taxID: "04.222.294/0001-57",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Av. Brasília, 119, Centro",
              addressLocality: "Barreirinhas",
              addressRegion: "MA",
              postalCode: "65590-000",
              addressCountry: "BR",
            },
            areaServed: ["Barreirinhas", "Atins", "Lençóis Maranhenses"],
          },
        ]),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Header />
      <main className="min-h-[60vh]">
        <Outlet />
      </main>
      <Footer />
      <Tracker />
    </QueryClientProvider>
  );
}
