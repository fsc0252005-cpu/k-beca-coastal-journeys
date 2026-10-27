import { describe, expect, it } from "vitest";
import { buildMessage, emptyQuote, whatsappUrl } from "./whatsapp";

describe("whatsapp", () => {
  it("targets the agency number (98) 98827-7715", () => {
    expect(whatsappUrl()).toBe("https://wa.me/5598988277715");
  });

  it("includes name, service, date, passengers and the 12h30 departure for Barreirinhas → Atins", () => {
    const msg = buildMessage({
      ...emptyQuote("regular"),
      nome: "Ana Souza",
      sentido: "bhs-atins",
      data: "2026-12-20",
      passageiros: "3",
    });
    expect(msg).toContain("Ana Souza");
    expect(msg).toContain("Barreirinhas ⇄ Atins");
    expect(msg).toContain("20/12/2026");
    expect(msg).toContain("*Passageiros:* 3");
    expect(msg).toContain("12h30");
  });

  it("omits regular-transfer fields from a parcel request", () => {
    const msg = buildMessage({ ...emptyQuote("encomendas"), nome: "Rui", passageiros: "4", tipoVolume: "Caixa" });
    expect(msg).not.toContain("Passageiros");
    expect(msg).toContain("Caixa");
  });
});
