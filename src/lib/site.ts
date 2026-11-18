// Single source of truth for contact and institutional data.
// CONFIRM WITH THE AGENCY BEFORE PUBLISHING.
export const SITE = {
  name: "K-BEÇA Turismo",
  slogan: "Ação, Aventura e Recordação.",
  whatsappNumber: "5598988277715", // (98) 98827-7715
  whatsappDisplay: "(98) 98827-7715",
  email: "reservas@kbecaturismo.com.br",
  cnpj: "04.222.294/0001-57",
  address: "Av. Brasília, nº 119, Centro, Barreirinhas–MA, CEP 65.590-000",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Av. Brasília, 119, Centro, Barreirinhas - MA, 65590-000"),
} as const;

export type ServiceId = "regular" | "privativo" | "fretamento" | "outros";

export const SERVICE_LABELS: Record<ServiceId, string> = {
  regular: "Transfer regular de lancha — Barreirinhas ⇄ Atins",
  privativo: "Transfer privativo",
  fretamento: "Fretamento de lancha",
  outros: "Consulta sobre outros serviços",
};

// Values confirmed by the agency.
export const REGULAR = {
  price: "R$ 90",
  priceNote: "por pessoa, por trecho",
  directions: {
    "atins-bhs": {
      label: "Atins → Barreirinhas",
      time: "07h",
      boarding: "Porto de Fora, Atins",
      landing: "Beira Rio, Barreirinhas",
    },
    "bhs-atins": {
      label: "Barreirinhas → Atins",
      time: "12h30",
      boarding: "Beira Rio, Barreirinhas (em frente ao restaurante O Bambu)",
      landing: "Porto de Fora, Atins",
    },
  },
} as const;

export type Direction = keyof typeof REGULAR.directions;

// Confirmed by the agency (Nov 2026).
export const RESERVA_TEXT =
  "Reserva garantida com sinal de 50% (Pix ou cartão). Os 50% restantes são pagos no embarque.";
export const TRASLADO_4X4 =
  "Em Atins, o traslado 4x4 da lancha até a porta da sua pousada (e da pousada até o porto, na volta) já está incluso na passagem.";
