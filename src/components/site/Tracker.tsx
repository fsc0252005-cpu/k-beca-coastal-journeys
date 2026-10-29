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

function send(event_type: "page_view" | "click", label?: string) {
  const device = window.innerWidth < 768 ? "mobile" : "desktop";
  trackEvent({
    data: {
      visitor_id: visitorId(),
      event_type,
      path: window.location.pathname.slice(0, 300),
      label: label?.slice(0, 200),
      referrer: document.referrer.slice(0, 300) || undefined,
      device,
    },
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
