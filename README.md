# Laguna Verde Craiova — site

Site one-page pentru complexul de evenimente **Laguna Verde Craiova**, construit cu
**Next.js (App Router) + Tailwind CSS + Framer Motion**.

## Rulare locală

```bash
npm install
npm run dev
```

Apoi deschide <http://localhost:3000>.

## Build de producție

```bash
npm run build
npm run start
```

## Structura

```
app/                layout (fonturi, SEO, date structurate), pagina, stiluri globale
components/         secțiunile site-ului (Hero, About, EventTypes, ...)
components/ui/      piese reutilizabile (Reveal, Logo, Icons, SectionHeading)
lib/content.ts      TOATE textele și pozele într-un singur loc — editează aici
public/images/      fotografiile (nume descriptive)
```

## Ce trebuie completat (marcat cu `TODO` în cod)

1. **Formular de contact** — `components/Contact.tsx`, funcția `handleSubmit`.
   Acum doar simulează trimiterea. Conectează una din variante:
   - **Web3Forms** (fără server): cont gratuit pe <https://web3forms.com>, pui `access_key`.
   - **Next.js API route**: creează `app/api/contact/route.ts` și trimite email (ex. Resend).
2. **Harta Google** — `lib/content.ts` → `location.mapSrc`. Înlocuiește cu embed-ul
   adresei exacte (Google Maps → locație → *Share* → *Embed a map* → copiezi link-ul din `src`).
3. **Facebook** — `lib/content.ts` → `site.facebook`. Pune URL-ul exact al paginii.
4. **Logo** — acum e un wordmark text + frunză SVG (`components/ui/Logo.tsx`).
   Dacă ai un logo, îl putem înlocui.
5. **Testimoniale** — `lib/content.ts` → `testimonials`. Înlocuiește sloturile
   `[ Adaugă aici o recenzie reală... ]` cu recenzii reale.
6. **Cifre / contoare facilități** — opțional. Dacă vrei contoare animate
   (capacitate, suprafață, locuri parcare), spune valorile reale și le adăugăm.

## Fotografii

Pozele originale (`IMG_*.jpeg`) au fost copiate și redenumite în `public/images/`.
Originalele din rădăcina folderului pot fi șterse — nu mai sunt folosite.

## Publicare

Cel mai simplu: import în [Vercel](https://vercel.com/new) (gratuit) → deploy automat.
Alternativ, orice host care rulează Node: `npm run build` apoi `npm run start`.
