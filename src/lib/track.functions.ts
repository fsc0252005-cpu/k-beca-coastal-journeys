import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";

const schema = z.object({
  visitor_id: z.string().max(64),
  event_type: z.enum(["page_view", "click"]),
  path: z.string().max(300),
  label: z.string().max(200).optional(),
  referrer: z.string().max(300).optional(),
  device: z.string().max(20).optional(),
});

const dec = (v: unknown) => {
  if (typeof v !== "string" || !v) return null;
  try { return decodeURIComponent(v); } catch { return v; }
};

export const trackEvent = createServerFn({ method: "POST" })
  .inputValidator((d) => schema.parse(d))
  .handler(async ({ data }) => {
    try {
      const req = getRequest();
      const cf = ((req as unknown as { cf?: Record<string, unknown> }).cf) ?? {};
      const h = req.headers;
      const first = (...vals: unknown[]) => {
        for (const v of vals) { const d = dec(v); if (d && d !== "XX") return d; }
        return null;
      };
      let city = first(cf["city"], h.get("cf-ipcity"), h.get("x-vercel-ip-city"), h.get("x-city"));
      let region = first(cf["region"], h.get("cf-region"), h.get("cf-ipregion"), h.get("x-vercel-ip-country-region"), h.get("x-region"));
      let country = first(cf["country"], h.get("cf-ipcountry"), h.get("x-vercel-ip-country"), h.get("x-country"));

      // Fallback: geolocalização aproximada pelo IP quando a rede não informa cidade
      if (!city) {
        const ip = first(h.get("cf-connecting-ip"), h.get("x-real-ip"), h.get("x-forwarded-for")?.split(",")[0]?.trim());
        if (ip) {
          try {
            const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}?fields=success,city,region,country_code`, {
              signal: AbortSignal.timeout(1500),
            });
            const j = (await res.json()) as { success?: boolean; city?: string; region?: string; country_code?: string };
            if (j.success) {
              city = j.city || city;
              region = region ?? (j.region || null);
              country = country ?? (j.country_code || null);
            }
          } catch { /* ignora */ }
        }
      }
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      await supabaseAdmin.from("site_events").insert({
        visitor_id: data.visitor_id,
        event_type: data.event_type,
        path: data.path,
        label: data.label ?? null,
        referrer: data.referrer ?? null,
        device: data.device ?? null,
        city,
        region,
        country,
      });
    } catch {
      // silencioso
    }
    return { ok: true };
  });
