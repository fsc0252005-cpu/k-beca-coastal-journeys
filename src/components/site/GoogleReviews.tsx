import { Star } from "lucide-react";

// Real Google reviews (5 stars) from the K-BEÇA TURISMO public Google profile. Original text kept.
const REVIEWS = [
  {
    name: "Eduardo Vasconcelos",
    lang: "Português",
    text: "Estou muito feliz com o atendimento da agência e toda a equipe. Resultado foi melhor do que eu esperava. Recomendo!!!",
    uri: "https://www.google.com/maps/search/?api=1&query=K-BE%C3%87A%20TURISMO&query_place_id=ChIJgfzp_H_18QcR8qKmSglYYAE",
  },
  {
    name: "Daniel Genro",
    lang: "Português",
    text: "Pode confiar! Pontualidade e bom atendimento.",
    uri: "https://www.google.com/maps/search/?api=1&query=K-BE%C3%87A%20TURISMO&query_place_id=ChIJgfzp_H_18QcR8qKmSglYYAE",
  },
  {
    name: "Felipe Vieira Resende",
    lang: "Português",
    text: "Muito bom o transfer, barco bem estruturado, com salva vidas, desembarque e embarque no horário correto, contando também com o 4x4 para deixar em atins.",
    uri: "https://www.google.com/maps/search/?api=1&query=K-BE%C3%87A%20TURISMO&query_place_id=ChIJgfzp_H_18QcR8qKmSglYYAE",
  },
];

const WRITE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJgfzp_H_18QcR8qKmSglYYAE";

export function GoogleReviews() {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {REVIEWS.map((r) => (
        <figure key={r.name} className="flex flex-col rounded-3xl border border-border bg-card p-6 shadow-card">
          <div className="flex gap-0.5 text-primary" aria-label="5 de 5 estrelas">
            {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
          </div>
          <blockquote className="mt-4 flex-1 text-muted-foreground">“{r.text}”</blockquote>
          <figcaption className="mt-5">
            <a href={r.uri} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">{r.name}</a>
            <p className="text-xs text-muted-foreground">Avaliação no Google · original em {r.lang}</p>
          </figcaption>
        </figure>
      ))}
      <div className="md:col-span-3 flex justify-center">
        <a
          href={WRITE_REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold hover:bg-muted"
        >
          <Star className="h-4 w-4 fill-current text-primary" /> Viajou com a gente? Avalie no Google
        </a>
      </div>
    </div>
  );
}
