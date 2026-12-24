import { sanityClient } from 'sanity:client';
import { formatDate } from './articles.js';

// Contenuti delle tre schede uniche di Sanity.
// Se un campo (o tutta la scheda) non è compilato, si usa il testo di riserva qui sotto.

const or = (value, fallback) => (typeof value === 'string' ? value.trim() : value) || fallback;
const orList = (list, fallback) => (list?.length ? list : fallback);

export async function getSiteSettings() {
  const data = (await sanityClient.fetch('*[_id == "siteSettings"][0]')) ?? {};
  const artName = or(data.artName, 'La Alice Sbagliata');
  const instagramUrl = or(data.instagramUrl, 'https://www.instagram.com/la.alice.sbagliata');
  // Il nome del profilo è l'ultima parte del link
  const handle = new URL(instagramUrl).pathname.split('/').filter(Boolean)[0];
  return {
    fullName: or(data.fullName, 'Francesca Stanco'),
    artName,
    heroPhrase: or(data.heroPhrase, 'Cerco emozioni nei classici, nella musica, nell’arte.'),
    heroIntro: or(data.heroIntro, 'Articoli, riflessioni e appunti di lettura: gli approfondimenti che non trovano spazio nella didascalia di un post.'),
    quoteText: or(data.quoteText, 'Ho paura di sbagliare, ma fino ad ora ho sbagliato solo quando non ho seguito il mio istinto, quindi è ora di smettere di seguire la paura.'),
    quoteAuthor: or(data.quoteAuthor, artName),
    email: or(data.email, 'francystanco3@gmail.com'),
    instagramUrl,
    instagramLabel: handle ? `Instagram @${handle}` : 'Instagram',
  };
}

export async function getAboutPage() {
  const data = (await sanityClient.fetch('*[_id == "aboutPage"][0]')) ?? {};
  const topic = '[Una riga su cosa scrive in questa categoria.]';
  const experience = { year: '[Anno]', text: '[Percorso di studi o esperienza]' };
  return {
    photo: data.photo?.asset ? data.photo : null,
    highlight: or(data.highlight, 'Cerco emozioni nei classici, nella musica, nell’arte.'),
    bio: orList(data.bio, null),
    bioPlaceholder: '[Qui la presentazione: chi è, di cosa scrive e perché, in poche righe.]',
    topics: orList(data.topics, [{ title: 'Classici' }, { title: 'Musica' }, { title: 'Arte' }]).map((t) => ({
      title: or(t.title, '[Argomento]'),
      text: or(t.text, topic),
    })),
    experiences: orList(data.experiences, [experience, experience, experience]).map((e) => ({
      year: or(e.year, experience.year),
      text: or(e.text, experience.text),
    })),
  };
}

export async function getPortfolioPage() {
  const data = (await sanityClient.fetch('*[_id == "portfolioPage"][0]{intro, works, "cvUrl": cv.asset->url}')) ?? {};
  const placeholders = ['Articolo', 'Intervista', 'Approfondimento', 'Articolo'].map((type) => ({ type, url: '#' }));
  return {
    intro: or(data.intro, 'Una selezione dei lavori più rappresentativi: testi, interviste e approfondimenti, ciascuno con testata, data e link alla versione completa.'),
    // "?dl=" chiede a Sanity di far scaricare il file invece di aprirlo
    cvUrl: data.cvUrl ? `${data.cvUrl}?dl=CV.pdf` : null,
    works: orList(data.works, placeholders).map((w) => ({
      type: or(w.type, '[Tipo]'),
      title: or(w.title, '[Titolo del pezzo]'),
      outlet: or(w.outlet, '[Testata]'),
      date: w.date ? formatDate(w.date) : '[data]',
      url: w.url,
    })),
  };
}
