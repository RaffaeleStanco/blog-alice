// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Indirizzo del sito: è l'unico punto da cambiare con un nuovo dominio
  // (da qui derivano URL canonici, anteprime, sitemap e robots.txt)
  site: 'https://blog-alice.raffy04-rs.workers.dev',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') })],
});
