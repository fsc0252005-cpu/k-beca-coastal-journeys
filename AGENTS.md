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
- Quote form keeps data in React state; on WhatsApp send, a silent insert-only copy goes to the quote_requests table (no public read) so the owner can ask the agent about leads.
- Real fleet photos, logo and video are bundled originals in src/assets for portable hosting; keep the existing CDN pointers as provenance and never replace real operation photos with illustrations.
- Badge decoration is pure CSS (`body:has(> #lovable-badge)::after` in src/styles.css), pointer-events none, below the badge z-index, hidden on `.closing`/display:none — no JS hooks into the platform badge.
