import { sanityClient } from './sanity.js';
import { formatDate } from './articles.js';

// Contenuti delle tre schede uniche di Sanity.
// Quello che non è compilato resta vuoto e il sito non lo mostra.
// Fanno eccezione alcuni testi di riserva: frasi vere, mai segnaposto.

// Testo senza spazi ai bordi, oppure null se è vuoto
const text = (value) => value?.trim() || null;

export async function getSiteSettings() {
  const data = (await sanityClient.fetch('*[_id == "siteSettings"][0]')) ?? {};
  const instagramUrl = text(data.instagramUrl);
  // Il nome del profilo è l'ultima parte del link
  const handle = instagramUrl && new URL(instagramUrl).pathname.split('/').filter(Boolean)[0];
  return {
    fullName: text(data.fullName) ?? 'Francesca Stanco',
    artName: text(data.artName) ?? 'La Alice Sbagliata',
    heroPhrase: text(data.heroPhrase) ?? 'Cerco emozioni nei classici, nella musica, nell’arte.',
    heroIntro: text(data.heroIntro) ?? 'Articoli, riflessioni e appunti di lettura: gli approfondimenti che non trovano spazio nella didascalia di un post.',
    quoteText: text(data.quoteText),
    quoteAuthor: text(data.quoteAuthor),
    email: text(data.email),
    instagramUrl,
    instagramLabel: handle ? `Instagram @${handle}` : 'Instagram',
  };
}

export async function getAboutPage() {
  const data = (await sanityClient.fetch('*[_id == "aboutPage"][0]')) ?? {};
  // Un testo ricco con soli paragrafi vuoti conta come vuoto
  const hasBio = data.bio?.some((block) => block.children?.some((span) => span.text?.trim()));
  return {
    photo: data.photo?.asset ? data.photo : null,
    highlight: text(data.highlight) ?? 'Cerco emozioni nei classici, nella musica, nell’arte.',
    bio: hasBio ? data.bio : null,
    // Senza titolo l'argomento non si mostra; senza descrizione l'esperienza non si mostra
    topics: (data.topics ?? [])
      .map((t) => ({ title: text(t.title), text: text(t.text) }))
      .filter((t) => t.title),
    experiences: (data.experiences ?? [])
      .map((e) => ({ year: text(e.year), text: text(e.text) }))
      .filter((e) => e.text),
  };
}

export async function getPortfolioPage() {
  const data = (await sanityClient.fetch('*[_id == "portfolioPage"][0]{intro, works, "cvUrl": cv.asset->url}')) ?? {};
  return {
    intro: text(data.intro) ?? 'Una selezione dei lavori più rappresentativi: testi, interviste e approfondimenti, ciascuno con testata, data e link alla versione completa.',
    // "?dl=" chiede a Sanity di far scaricare il file invece di aprirlo
    cvUrl: data.cvUrl ? `${data.cvUrl}?dl=CV.pdf` : null,
    works: (data.works ?? [])
      .map((w) => ({
        type: text(w.type),
        title: text(w.title),
        // Testata e data su una riga: il "·" compare solo se ci sono entrambe
        details: [text(w.outlet), w.date && formatDate(w.date)].filter(Boolean).join(' · '),
        url: text(w.url),
      }))
      .filter((w) => w.title),
  };
}
