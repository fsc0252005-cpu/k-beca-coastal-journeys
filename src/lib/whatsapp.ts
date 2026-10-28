import { REGULAR, SERVICE_LABELS, SITE, type Direction, type ServiceId } from "./site";

export type QuoteData = {
  nome: string;
  cidade: string;
  estado: string;
  situacao: "na-regiao" | "planejando" | "";
  chegada: string;
  servico: ServiceId | "";
  sentido: Direction | "";
  data: string;
  passageiros: string;
  embarque: string;
  desembarque: string;
  hospedagem: string;
  bagagemExtra: string;
  origem: string;
  destino: string;
  trecho: string;
  exclusivo: boolean;
  tipoVolume: string;
  quantidade: string;
  acompanhantes: string;
  observacoes: string;
};

export const emptyQuote = (servico: ServiceId | "" = ""): QuoteData => ({
  nome: "", cidade: "", estado: "", situacao: "", chegada: "", servico,
  sentido: "", data: "", passageiros: "", embarque: "", desembarque: "",
  hospedagem: "", bagagemExtra: "", origem: "", destino: "", trecho: "",
  exclusivo: true, tipoVolume: "", quantidade: "", acompanhantes: "", observacoes: "",
});

export function formatDate(iso: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

/** Ordered label/value rows shown in the review step and sent in the message. */
export function summaryRows(q: QuoteData): [string, string][] {
  const rows: [string, string][] = [];
  const add = (k: string, v: string | undefined) => v && v.trim() && rows.push([k, v.trim()]);
  add("Responsável", q.nome);
  add("Cidade/UF", [q.cidade, q.estado].filter(Boolean).join(" - "));
  add("Situação", q.situacao === "na-regiao" ? "Já estou na região" : q.situacao === "planejando" ? "Ainda planejando" : "");
  add("Chegada prevista", formatDate(q.chegada));
  if (q.servico) add("Serviço", SERVICE_LABELS[q.servico]);
  if (q.servico === "regular" && q.sentido) {
    const d = REGULAR.directions[q.sentido];
    add("Sentido", `${d.label} (saída informada ${d.time})`);
  }
  add("Data", formatDate(q.data));
  if (q.servico === "regular" || q.servico === "privativo" || q.servico === "fretamento")
    add("Passageiros", q.passageiros);
  if (q.servico === "privativo") { add("Origem", q.origem); add("Destino", q.destino); }
  if (q.servico === "regular" || q.servico === "privativo") add("Local de embarque", q.embarque);
  if (q.servico === "regular") {
    add("Local de desembarque", q.desembarque);
    add("Hospedagem", q.hospedagem);
    add("Bagagem extra", q.bagagemExtra);
  }
  if (q.servico === "fretamento") {
    add("Trecho", q.trecho);
    add("Fretamento exclusivo", q.exclusivo ? "Sim" : "Não");
  }
  add("Acompanhantes", q.acompanhantes);
  add("Observações", q.observacoes);
  return rows;
}

export const SITE_ORIGIN_LINE = `🌐 *Origem:* Site Oficial ${SITE.name}`;
export const DIRECT_MESSAGE = `Olá, ${SITE.name}! Vim pelo site oficial e gostaria de tirar algumas dúvidas.`;

export function buildMessage(q: QuoteData) {
  const lines = summaryRows(q).map(([k, v]) => `*${k}:* ${v}`);
  return [
    `Olá, ${SITE.name}! Gostaria de solicitar disponibilidade e orçamento:`,
    "",
    SITE_ORIGIN_LINE,
    ...lines,
    "",
    "Aguardo a confirmação de disponibilidade, valores e condições. Obrigado!",
  ].join("\n");
}

/** Every link carries a message identifying the site as origin. */
export function whatsappUrl(text: string = DIRECT_MESSAGE) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
