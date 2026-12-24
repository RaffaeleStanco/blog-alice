import {defineSingleton} from 'sanity'

// Schede uniche: una sola per tipo, con un identificativo fisso.
// L'ordine di questo elenco è anche l'ordine nel menu.
export const singletons = ['siteSettings', 'aboutPage', 'portfolioPage'].map((name) =>
  defineSingleton({documentId: name, schemaType: name}),
)
