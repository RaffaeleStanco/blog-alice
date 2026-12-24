import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

// Stessi valori di studio/sanity.config.ts (non sono segreti)
const config = { projectId: '9y8mirxg', dataset: 'production' };

export const sanityClient = createClient({
  ...config,
  apiVersion: '2026-03-01',
  // Sito statico: alla build servono i dati aggiornati, non quelli in cache
  useCdn: false,
  // Mai le bozze
  perspective: 'published',
});

const builder = createImageUrlBuilder(config);

// Indirizzo di una foto sulla CDN di Sanity, con il ritaglio fatto nello Studio
export const imageBuilder = (image) => builder.image(image);
