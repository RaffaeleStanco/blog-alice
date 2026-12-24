import { sanityClient } from './sanity.js';

// Unica query del sito: tutti gli articoli pubblicati, dal più recente.
// "plainText" serve solo a calcolare il tempo di lettura.
const ARTICLES_QUERY = `*[_type == "article" && defined(slug.current)] | order(publishedAt desc) {
  "slug": slug.current,
  title,
  category,
  excerpt,
  publishedAt,
  instagramUrl,
  coverImage,
  body,
  "plainText": [pt::text(body), pt::text(body[_type == "quote"].text)]
}`;

const WORDS_PER_MINUTE = 200;

function readingMinutes(texts) {
  const words = texts.filter(Boolean).join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

export function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString('it-IT', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    // La build può girare su un server con un altro fuso orario
    timeZone: 'Europe/Rome',
  });
}

export async function getArticles() {
  const articles = await sanityClient.fetch(ARTICLES_QUERY);
  return articles
    // Un articolo senza titolo non si mostra
    .filter((article) => article.title?.trim())
    .map(({ plainText, ...article }) => ({
      ...article,
      category: article.category?.trim() || null,
      excerpt: article.excerpt?.trim() || undefined,
      href: `/articoli/${article.slug}`,
      meta: [article.publishedAt && formatDate(article.publishedAt), `${readingMinutes(plainText)} min di lettura`]
        .filter(Boolean)
        .join(' · '),
    }));
}
