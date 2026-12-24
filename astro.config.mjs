// @ts-check
import sanity, { sanityImageService } from '@sanity/astro';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Le foto di Sanity vengono ridimensionate e convertite dalla CDN di Sanity
  image: { service: sanityImageService() },
  integrations: [
    sanity({
      // Stessi valori di studio/sanity.config.ts (non sono segreti)
      projectId: '9y8mirxg',
      dataset: 'production',
      apiVersion: '2026-03-01',
      // Sito statico: alla build servono i dati aggiornati, non quelli in cache
      useCdn: false,
      // Mai le bozze
      perspective: 'published',
    }),
  ],
});
