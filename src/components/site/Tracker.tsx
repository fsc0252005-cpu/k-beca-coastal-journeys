import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { trackEvent } from "@/lib/track.functions";

function visitorId() {
  try {
    let id = localStorage.getItem("kb_vid");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("kb_vid", id);
    }
    return id;
  } catch {
    return "anon";
  }
}

type Geo = { city?: string; region?: string; country?: string };
let geoPromise: Promise<Geo> | null = null;

// Localização aproximada pelo IP, silenciosa (sem GPS, sem aviso). Uma vez por sessão.
function getGeo(): Promise<Geo> {
  if (geoPromise) return geoPromise;
  geoPromise = (async () => {
    try {
      const cached = sessionStorage.getItem("kb_geo");
      if (cached) return JSON.parse(cached) as Geo;
    } catch { /* ignora */ }
    try {
      const res = await fetch("https://get.geojs.io/v1/ip/geo.json", { signal: AbortSignal.timeout(2500) });
      const j = (await res.json()) as { city?: string; region?: string; country_code?: string };
      const geo: Geo = {};
      if (j.city) geo.city = j.city.slice(0, 100);
      if (j.region) geo.region = j.region.slice(0, 100);
      if (j.country_code) geo.country = j.country_code.slice(0, 10);
      try { sessionStorage.setItem("kb_geo", JSON.stringify(geo)); } catch { /* ignora */ }
      return geo;
    } catch {
      return {};
    }
  })();
  return geoPromise;
}

async function send(event_type: "page_view" | "click", label?: string) {
  const device = window.innerWidth < 768 ? "mobile" : "desktop";
  const path = window.location.pathname.slice(0, 300);
  const referrer = document.referrer.slice(0, 300) || undefined;
  const geo = await getGeo();
  trackEvent({
    data: { visitor_id: visitorId(), event_type, path, label: label?.slice(0, 200), referrer, device, ...geo },
  }).catch(() => {});
}

export function Tracker() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    send("page_view");
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement)?.closest("a,button");
      if (!el) return;
      const text = (el.textContent || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ");
      const href = el.getAttribute("href");
      const dest = href ? (href.includes("wa.me") || href.includes("whatsapp") ? " → WhatsApp" : ` → ${href.split("?")[0]}`) : "";
      send("click", `${text.slice(0, 120)}${dest}`);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
