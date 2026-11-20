import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, MessageCircle, Minus, Pencil, Plus } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { REGULAR, SERVICE_LABELS, type Direction, type ServiceId } from "@/lib/site";
import { RESERVA_TEXT } from "@/lib/site";
import { nextPax, paxLimit } from "@/lib/pax";
import { buildMessage, emptyQuote, summaryRows, whatsappUrl, type QuoteData } from "@/lib/whatsapp";
import { saveQuoteSilently } from "@/lib/save-quote";
import { decrementSeatsSilently } from "@/lib/seats";
import { SeatsCounter } from "@/components/site/SeatsCounter";

const IDS: ServiceId[] = (Object.keys(SERVICE_LABELS) as ServiceId[]).filter((id) => id !== "outros");

export const Route = createFileRoute("/orcamento")({
  validateSearch: (s: Record<string, unknown>): { servico?: ServiceId } =>
    IDS.includes(s["servico"] as ServiceId) ? { servico: s["servico"] as ServiceId } : {},
  head: () => ({
    meta: [
      { title: "Solicitar orçamento — K-BEÇA Turismo" },
      { name: "description", content: "Peça disponibilidade e orçamento de transfers e fretamentos em poucos passos, pelo WhatsApp." },
      { property: "og:title", content: "Solicitar orçamento — K-BEÇA Turismo" },
      { property: "og:description", content: "Monte seu pedido e envie pelo WhatsApp." },
    ],
  }),
  component: Orcamento,
});

const STEPS = ["Seus dados", "Serviço", "Acompanhantes", "Revisão"];
const UFS = "AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(" ");

const inputCls = "mt-1.5 h-12 w-full rounded-xl border border-input bg-card px-4 text-base outline-none focus:border-primary focus:ring-2 focus:ring-ring/30";

function Field({ label, error, optional, children }: { label: string; error?: string | undefined; optional?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}{optional && <span className="font-normal text-muted-foreground"> (opcional)</span>}</span>
      {children}
      {error && <span role="alert" className="mt-1 block text-sm text-destructive">{error}</span>}
    </label>
  );
}

function validate(step: number, q: QuoteData) {
  const e: Partial<Record<keyof QuoteData, string>> = {};
  const req = (k: keyof QuoteData, msg = "Campo obrigatório") => { if (!String(q[k] ?? "").trim()) e[k] = msg; };
  const today = new Date().toISOString().slice(0, 10);
  if (step === 0) {
    req("nome", "Informe seu nome completo");
    if (q.nome.trim() && q.nome.trim().split(/\s+/).length < 2) e.nome = "Informe nome e sobrenome";
    req("cidade"); req("estado", "Selecione o estado"); req("situacao", "Escolha uma opção");
  }
  if (step === 1) {
    req("servico", "Escolha um serviço");
    if (q.servico && q.servico !== "outros") { req("data", "Informe a data"); if (q.data && q.data < today) e.data = "A data não pode estar no passado"; }
    if (q.servico === "regular") { req("sentido", "Escolha o sentido"); req("passageiros"); }
    if (q.servico === "privativo") { req("origem"); req("destino"); req("passageiros"); req("embarque"); }
    if (q.servico === "fretamento") { req("trecho"); req("passageiros"); }
    if (q.servico === "outros") req("observacoes", "Conte o que você procura");
    const n = Number(q.passageiros);
    if (q.passageiros && (!Number.isInteger(n) || n < 1 || n > 40)) e.passageiros = "Informe um número entre 1 e 40";
    if (q.servico === "privativo" && n > 7) e.passageiros = "Opções privativas são de 1 a 7 lugares";
  }
  return e;
}

function Orcamento() {
  const { servico } = Route.useSearch();
  // Data lives only in memory for this visit — never persisted.
  const [q, setQ] = useState<QuoteData>(() => emptyQuote(servico ?? ""));
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [opened, setOpened] = useState(false);

  const set = <K extends keyof QuoteData>(k: K, v: QuoteData[K]) => { setQ((p) => ({ ...p, [k]: v })); setErrors((p) => ({ ...p, [k]: undefined })); };
  const t = (k: keyof QuoteData) => ({ value: q[k] as string, onChange: (ev: { target: { value: string } }) => set(k, ev.target.value as never) });

  const go = (n: number) => { setStep(n); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const next = () => { const e = validate(step, q); setErrors(e); if (Object.values(e).some(Boolean)) return; go(step + 1); };
  const reset = () => { setQ(emptyQuote()); setOpened(false); setErrors({}); go(0); };
  const pax = paxLimit(q.servico);

  // The stepper always shows a real number, so fill 1 as soon as a service needs passengers.
  useEffect(() => {
    if (q.servico && q.servico !== "outros" && !q.passageiros) setQ((p) => ({ ...p, passageiros: "1" }));
  }, [q.servico, q.passageiros]);

  return (
    <div className="mx-auto max-w-2xl px-4 pb-24 pt-6">
      {step === 0 ? (
        <Link to="/" className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border px-3 text-sm font-medium"><ArrowLeft className="h-4 w-4" /> Início</Link>
      ) : (
        <button type="button" onClick={() => go(step - 1)} className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border px-3 text-sm font-medium"><ArrowLeft className="h-4 w-4" /> Voltar</button>
      )}
      <h1 className="mt-6 text-3xl font-extrabold md:text-4xl">Solicitar orçamento</h1>
      <p className="mt-1 text-muted-foreground">Sem cadastro. A equipe confirma disponibilidade e valores pelo WhatsApp.</p>
      <div className="mt-4"><SeatsCounter /></div>

      <ol className="mt-6 grid grid-cols-4 gap-2" aria-label="Etapas">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined}>
            <div className={`h-1.5 rounded-full ${i <= step ? "bg-primary" : "bg-muted"}`} />
            <span className={`mt-1.5 block text-xs ${i === step ? "font-semibold text-foreground" : "text-muted-foreground"}`}>{i + 1}. {s}</span>
          </li>
        ))}
      </ol>

      <form className="mt-8 space-y-5" onSubmit={(e) => { e.preventDefault(); if (step < 3) next(); }} noValidate>
        {step === 0 && (
          <>
            <Field label="Nome completo" error={errors.nome}><input className={inputCls} maxLength={100} autoComplete="name" {...t("nome")} /></Field>
            <div className="grid grid-cols-[1fr_7rem] gap-3">
              <Field label="Cidade de residência" error={errors.cidade}><input className={inputCls} maxLength={80} {...t("cidade")} /></Field>
              <Field label="Estado" error={errors.estado}>
                <select className={inputCls} {...t("estado")}><option value="">UF</option>{UFS.map((u) => <option key={u}>{u}</option>)}<option value="Exterior">Exterior</option></select>
              </Field>
            </div>
            <fieldset>
              <legend className="text-sm font-semibold">Situação da viagem</legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {([["na-regiao", "Já estou na região"], ["planejando", "Ainda estou planejando"]] as const).map(([v, l]) => (
                  <button type="button" key={v} onClick={() => set("situacao", v)} aria-pressed={q.situacao === v}
                    className={`h-12 rounded-xl border px-4 text-left font-medium ${q.situacao === v ? "border-primary bg-primary/10" : "border-input bg-card"}`}>{l}</button>
                ))}
              </div>
              {errors.situacao && <span role="alert" className="mt-1 block text-sm text-destructive">{errors.situacao}</span>}
            </fieldset>
            {q.situacao === "planejando" && <Field label="Data prevista de chegada" optional><input type="date" className={inputCls} {...t("chegada")} /></Field>}
          </>
        )}

        {step === 1 && (
          <>
            <fieldset>
              <legend className="text-sm font-semibold">Qual serviço?</legend>
              <div className="mt-2 grid gap-2">
                {IDS.map((id) => (
                  <button type="button" key={id} onClick={() => set("servico", id)} aria-pressed={q.servico === id}
                    className={`flex min-h-12 items-center justify-between rounded-xl border px-4 py-3 text-left font-medium ${q.servico === id ? "border-primary bg-primary/10" : "border-input bg-card"}`}>
                    {SERVICE_LABELS[id]} {q.servico === id && <Check className="h-5 w-5 text-primary" />}
                  </button>
                ))}
              </div>
              {errors.servico && <span role="alert" className="mt-1 block text-sm text-destructive">{errors.servico}</span>}
            </fieldset>

            {q.servico === "regular" && (
              <>
                <fieldset>
                  <legend className="text-sm font-semibold">Sentido do trajeto</legend>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {(Object.keys(REGULAR.directions) as Direction[]).map((k) => {
                      const d = REGULAR.directions[k];
                      return (
                        <button type="button" key={k} onClick={() => setQ((p) => ({ ...p, sentido: k, embarque: d.boarding, desembarque: d.landing }))} aria-pressed={q.sentido === k}
                          className={`rounded-xl border px-4 py-3 text-left ${q.sentido === k ? "border-primary bg-primary/10" : "border-input bg-card"}`}>
                          <span className="block font-semibold">{d.label}</span><span className="text-sm text-muted-foreground">Saída informada: {d.time}</span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.sentido && <span role="alert" className="mt-1 block text-sm text-destructive">{errors.sentido}</span>}
                </fieldset>
                <DatePax q={q} t={t} set={set} errors={errors} max={pax} />
                <Field label="Local de embarque"><input className={inputCls} {...t("embarque")} /></Field>
                <Field label="Local de desembarque"><input className={inputCls} {...t("desembarque")} /></Field>
                <Field label="Hospedagem em Atins" optional><input className={inputCls} placeholder="Nome da pousada/hotel" {...t("hospedagem")} /></Field>
                <Field label="Bagagem extra" optional><input className={inputCls} placeholder="Além de 1 mala e/ou 1 mochila por pessoa" {...t("bagagemExtra")} /></Field>
              </>
            )}
            {q.servico === "privativo" && (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Origem" error={errors.origem}><input className={inputCls} {...t("origem")} /></Field>
                  <Field label="Destino" error={errors.destino}><input className={inputCls} {...t("destino")} /></Field>
                </div>
                <DatePax q={q} t={t} set={set} errors={errors} max={pax} />
                <Field label="Local de embarque" error={errors.embarque}><input className={inputCls} {...t("embarque")} /></Field>
              </>
            )}
            {q.servico === "fretamento" && (
              <>
                <Field label="Trecho desejado" error={errors.trecho}>
                  <select className={inputCls} {...t("trecho")}>
                    <option value="">Selecione</option><option>Caburé</option><option>Barreirinhas ⇄ Atins</option><option>Outro (descrever nas observações)</option>
                  </select>
                </Field>
                <DatePax q={q} t={t} set={set} errors={errors} max={pax} />
                <label className="flex items-center gap-3 rounded-xl border border-input bg-card p-4">
                  <input type="checkbox" className="h-5 w-5 accent-[var(--primary)]" checked={q.exclusivo} onChange={(e) => set("exclusivo", e.target.checked)} />
                  <span>Quero fretamento exclusivo para o meu grupo</span>
                </label>
              </>
            )}
            {q.servico && q.servico !== "outros" && (
              <Field label="Observações" optional><textarea className={`${inputCls} h-28 py-3`} maxLength={600} {...t("observacoes")} /></Field>
            )}
            {q.servico === "outros" && (
              <Field label="O que você procura?" error={errors.observacoes}><textarea className={`${inputCls} h-32 py-3`} maxLength={600} {...t("observacoes")} /></Field>
            )}
          </>
        )}

        {step === 2 && (
          <>
            <Field label="Nomes dos acompanhantes" optional>
              <textarea className={`${inputCls} h-32 py-3`} maxLength={600} placeholder="Um nome por linha. Não é preciso informar documentos." {...t("acompanhantes")} />
            </Field>
            {q.servico !== "outros" && (
              <Field label="Dúvidas ou necessidades específicas" optional>
                <textarea className={`${inputCls} h-28 py-3`} maxLength={600} {...t("observacoes")} />
              </Field>
            )}
            <p className="text-sm text-muted-foreground">Pedidos especiais serão avaliados pela equipe e não estão garantidos antes da confirmação.</p>
          </>
        )}

        {step === 3 && (
          <>
            <dl className="divide-y divide-border rounded-2xl border border-border bg-card">
              {summaryRows(q).map(([k, v]) => (
                <div key={k} className="grid gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-sm text-muted-foreground">{k}</dt><dd className="whitespace-pre-line font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-2">
              {[["Editar dados", 0], ["Editar serviço", 1], ["Editar acompanhantes", 2]].map(([l, s]) => (
                <button type="button" key={l} onClick={() => go(s as number)} className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border px-4 text-sm"><Pencil className="h-3.5 w-3.5" />{l}</button>
              ))}
            </div>
            <p className="rounded-xl bg-sand/70 p-4 text-sm">Isto é uma <strong>solicitação</strong>, não uma reserva confirmada. O WhatsApp abrirá com a mensagem pronta — <strong>você precisa tocar em enviar</strong> no aplicativo.</p>
            <p className="rounded-2xl border border-primary/30 bg-primary/5 p-4 text-sm font-medium text-foreground">💳 {RESERVA_TEXT}</p>
            <a href={whatsappUrl(buildMessage(q))} target="_blank" rel="noreferrer" onClick={() => { if (!opened) { saveQuoteSilently(q, buildMessage(q)); decrementSeatsSilently(Number(q.passageiros) || 1); } setOpened(true); }}
              className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-center font-semibold text-primary-foreground hover:brightness-110">
              <MessageCircle className="h-5 w-5 shrink-0" /> Solicitar disponibilidade e orçamento pelo WhatsApp
            </a>
            {opened && (
              <div role="status" className="rounded-xl border border-border p-4 text-sm">
                <p>Abrimos o WhatsApp com sua mensagem. Se ainda não enviou, conclua o envio por lá. A equipe responde por lá após receber.</p>
                <button type="button" onClick={reset} className="mt-3 font-semibold text-primary underline">Começar novo pedido (apaga os dados)</button>
              </div>
            )}
          </>
        )}

        {step < 3 && (
          <div className="sticky bottom-0 -mx-4 border-t border-border bg-background/95 px-4 py-4 backdrop-blur">
            <button type="submit" className="h-13 w-full rounded-full bg-secondary py-3.5 font-semibold text-secondary-foreground">
              {step === 2 ? "Revisar pedido" : "Continuar"}
            </button>
          </div>
        )}
      </form>
    </div>
  );
}

function DatePax({ q, t, set, errors, max }: { q: QuoteData; t: (k: keyof QuoteData) => object; set: <K extends keyof QuoteData>(k: K, v: QuoteData[K]) => void; errors: ReturnType<typeof validate>; max: number }) {
  const n = Number(q.passageiros) || 1;
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Field label="Data" error={errors.data}><input type="date" className={inputCls} {...t("data")} /></Field>
      <div>
        <span className="text-sm font-semibold" id="pax-label">Passageiros</span>
        <div className="mt-1.5 flex h-12 items-center justify-between rounded-xl border border-input bg-card px-1.5" role="group" aria-labelledby="pax-label">
          <button type="button" onClick={() => set("passageiros", nextPax(q.passageiros, -1, max))} disabled={n <= 1} aria-label="Diminuir número de passageiros"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted disabled:opacity-40">
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-[3rem] text-center text-lg font-bold tabular-nums" aria-live="polite">{n}</span>
          <button type="button" onClick={() => set("passageiros", nextPax(q.passageiros, 1, max))} disabled={n >= max} aria-label="Aumentar número de passageiros"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted disabled:opacity-40">
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">Máximo de {max} {max === 1 ? "lugar" : "lugares"}</p>
        {errors.passageiros && <span role="alert" className="mt-1 block text-sm text-destructive">{errors.passageiros}</span>}
      </div>
      {q.servico === "regular" && <p className="text-xs text-muted-foreground sm:col-span-2">Crianças a partir de 1 ano ocupam assento e contam como passageiro.</p>}
    </div>
  );
}
