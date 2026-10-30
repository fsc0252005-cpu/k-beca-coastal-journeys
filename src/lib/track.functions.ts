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
  city: z.string().max(100).optional(),
  region: z.string().max(100).optional(),
  country: z.string().max(10).optional(),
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
      // Cidade vem do navegador do visitante; cabeçalhos da rede são reserva.
      const city = first(data.city, cf["city"], h.get("cf-ipcity"));
      const region = first(data.region, cf["region"], h.get("cf-region"));
      const country = first(cf["country"], h.get("cf-ipcountry"), data.country);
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
