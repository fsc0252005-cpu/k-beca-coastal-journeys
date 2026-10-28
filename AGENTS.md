<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Contact, institutional data and transfer facts live only in `src/lib/site.ts`; WhatsApp message building lives in `src/lib/whatsapp.ts` (tested) — keeps data editable in one place.
- Quote form keeps data in React state only; never persist to storage or a backend — client required no data retention in v1.
- Real fleet photos (Cristal, Belíssima drone) are Lovable asset pointers in src/assets; never swap them for illustrative images — client requires only real operation photos.
