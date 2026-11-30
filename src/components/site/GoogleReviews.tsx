import { Star } from "lucide-react";

// Real Google reviews (5 stars) from the K-BEÇA TURISMO public Google profile. Original text kept.
const REVIEWS = [
  {
    name: "Anna Edelweiss",
    lang: "Inglês",
    text: "Amazing boat ride, super smooth ride and gorgeous landscape all way to Atins. The customer service is super helpful and fast! They pick you up from you hotel too, and the driver was super kind. It's the best way to go to Atins. 🙂",
    uri: "https://www.google.com/maps/contrib/114700239068950531657/reviews",
  },
  {
    name: "Diana Vetter",
    lang: "Francês",
    text: "Nous avons pris le transfert entre Barreirinhas et Atins avec K-Beça Turismo. Le service était absolument parfait ! La communication était rapide et clair, l'organisation facile et ponctuel. Le prix était le moins cher que nous avons pu trouver. Je referai toujours avec eux !",
    uri: "https://www.google.com/maps/search/?api=1&query=K-BE%C3%87A%20TURISMO&query_place_id=ChIJgfzp_H_18QcR8qKmSglYYAE",
  },
  {
    name: "Antonio Bernal",
    lang: "Espanhol",
    text: "Fue mi primer viaje a Brasil y la verdad conocer barreirinhas fue algo mágico, principalmente por la recepción de turismo k-beça… quienes me hicieron sentir en casa desde el primer momento y hasta el final de mi estadía en Brasil.",
    uri: "https://www.google.com/maps/contrib/115124063284342177851/reviews",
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
