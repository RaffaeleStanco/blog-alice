@AGENTS.md

# La Alice Sbagliata

## Progetto

- Blog/portfolio giornalistico di Francesca Stanco, nota come "La Alice Sbagliata".
- Sito statico in Astro. Il CMS è Sanity, nella cartella `studio/`, creata con il template `clean` (`projectId` e `dataset` sono in `studio/sanity.config.ts`). Il sito legge i contenuti da Sanity **al momento della build**: dopo una pubblicazione va ricompilato.
- Chi scrive gli articoli non è tecnica: ogni contenuto deve essere gestibile dal pannello Sanity.
- Chi sviluppa sta anche imparando: a ogni modifica spiega in poche righe cosa hai cambiato e perché.

## Comandi

- `npm run dev`: sito in locale su http://localhost:4321 (se lo avvii tu, in background: vedi `AGENTS.md`).
- `npm run build`: da lanciare sempre prima di dire che un lavoro è finito.
- `cd studio`, poi `npm run dev`: pannello Sanity su http://localhost:3333.

## Struttura

- `src/pages/`: `index`, `chi-sono`, `portfolio`, `contatti`, `articoli/index` (elenco articoli).
- `src/pages/articoli/[slug].astro`: pagina dinamica, ne genera una per ogni articolo con `getStaticPaths()`.
- `src/components/`: `Header`, `Footer`, `ArticleCard`.
- `src/components/blocks/`: come si disegnano i blocchi del testo (`BodyImage`, `Gallery`, `Quote`, `Video`).
- `src/lib/`: `articles.js` (query GROQ, data e tempo di lettura), `content.js` (le tre schede uniche, con i testi di riserva), `video.js` (link YouTube e Vimeo).
- `src/layouts/Layout.astro`: struttura comune a tutte le pagine; importa i font e `global.css`.
- `studio/schemaTypes/`: modello dei contenuti di Sanity, registrato in `index.ts`.
  - `article.ts`: il documento `article` (Articolo).
  - `blocks.ts`: blocchi `gallery`, `video`, `quote` e campi comuni delle foto.
  - `text.ts`: grassetto, corsivo e link, comuni ai testi ricchi.
  - `siteSettings.ts`, `aboutPage.ts`, `portfolioPage.ts`: le schede uniche "Impostazioni del sito", "Chi sono" e "Portfolio".
- `studio/singletons.ts`: registra le schede uniche (una sola per tipo, `_id` uguale al nome del tipo).
- `studio/structure.ts`: ordine del menu del pannello. Un nuovo tipo di documento va aggiunto anche qui, altrimenti non compare.
- `src/styles/global.css`: variabili CSS, stili di base e classi condivise (`.wrap`, `.page`, `.btn`, `.label`, `.actions`, `.tape`).
- Gli stili dei componenti e delle pagine stanno nel blocco `<style>` di ogni file `.astro`.

## Collegamento a Sanity

- Configurazione in `astro.config.mjs` (integrazione `@sanity/astro`): `projectId`, `dataset`, `apiVersion`, `perspective: 'published'`, `useCdn: false`.
- Il dataset è pubblico in lettura: niente token né file `.env`. Se sembra servire un token, chiedere prima.
- Immagini: `<SanityImage>` da `@sanity/astro/image`, sempre con `alt`, `widths` e `sizes`.

### Aggiungere un nuovo tipo di blocco al testo

1. Definire il tipo in `studio/schemaTypes/blocks.ts`, registrarlo in `index.ts` e aggiungerlo a `body` in `article.ts` (avvisare prima: vedi Regole).
2. Creare il componente in `src/components/blocks/`: riceve i dati nella proprietà `node`.
3. Aggiungerlo a `components.type` in `src/pages/articoli/[slug].astro`, con il nome del tipo come chiave.
4. Se contiene testo da contare nel tempo di lettura, aggiungerlo a `plainText` nella query di `src/lib/articles.js`. Se contiene riferimenti ad altri documenti, espanderli nella stessa query.

### Testi modificabili dal pannello

- Se un campo è vuoto, il sito usa il testo di riserva scritto in `src/lib/content.js`.
- Per un nuovo campo: aggiungerlo allo schema, poi a `content.js` con il suo testo di riserva, poi alla pagina.
- Restano fissi nel codice: voci del menu, titoli delle sezioni e le altre frasi di raccordo delle pagine.

## Pubblicazione

- Cloudflare Workers con soli file statici (nessun codice Worker), costruito da Workers Builds a partire da GitHub.
- Configurazione: `wrangler.jsonc` (nome `blog-alice`, da non cambiare: deve coincidere con il pannello di Cloudflare; file in `dist/`) e `.node-version` (Node usato dalla build).
- Nel pannello: build `npm run build`, deploy `npx wrangler deploy`, cartella radice del repository.
- La build online parte solo dalla radice (le dipendenze di `studio/` non vengono installate) e **legge gli articoli e le schede da Sanity**: dopo una pubblicazione serve una nuova build perché il sito cambi.

## Design (da non cambiare senza chiedere)

- Colori, usa sempre le variabili:
  - `--accent` #9C5A0B (ocra), `--paper` #FBF6EA (carta, sfondo), `--parchment` #F4E8CC (pergamena, card)
  - `--ink` #4A2E10 (caffè, testo), `--rose` #E8A9A4 (rosa, etichette), `--link` #2F5F96 (link)
- Font (pacchetti `@fontsource-variable`): Fraunces per i titoli (`--font-title`), Source Serif 4 per il testo (`--font-body`).
- Stile "carta antica": card color pergamena e nastro washi (`.tape`, dentro un elemento con `position: relative`). Nel portfolio resta sobrio, senza card né nastro.
- Mobile-first, layout fluido (griglie `auto-fit`, `flex-wrap`, `clamp()`), contrasto alto.
- Elementi cliccabili di almeno 44px.
- Testi del sito in italiano. I segnaposto tra parentesi quadre non vanno mai sostituiti con dati inventati.

## Regole

- Niente immagini di personaggi Disney (copyright): solo illustrazioni originali o di pubblico dominio.
- Non committare file `.env` né chiavi.
- Commit piccoli e chiari.
- Chiedi conferma prima di `git push` o di eliminare file.
- Non modificare `studio/` o il modello dei contenuti senza avvisare.
