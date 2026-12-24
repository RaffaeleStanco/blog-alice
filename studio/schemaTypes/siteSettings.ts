import {defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Impostazioni del sito',
  type: 'document',
  fields: [
    defineField({
      name: 'fullName',
      title: 'Nome e cognome',
      type: 'string',
      description: 'Compare in alto in ogni pagina e nella pagina "Chi sono".',
    }),
    defineField({name: 'artName', title: 'Nome d’arte', type: 'string'}),
    defineField({
      name: 'heroPhrase',
      title: 'Frase principale della home',
      type: 'text',
      rows: 2,
      description: 'La frase grande in cima alla home.',
    }),
    defineField({
      name: 'heroIntro',
      title: 'Introduzione della home',
      type: 'text',
      rows: 3,
      description: 'Due o tre righe sotto la frase principale.',
    }),
    defineField({
      name: 'quoteText',
      title: 'Citazione della home',
      type: 'text',
      rows: 3,
      description: 'Scrivila senza virgolette: le aggiunge il sito.',
    }),
    defineField({name: 'quoteAuthor', title: 'Autore della citazione', type: 'string'}),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      description: 'L’indirizzo a cui ti scrivono. Sarà visibile a tutti sul sito.',
      validation: (rule) => rule.email().error('Controlla l’indirizzo email.'),
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Link al profilo Instagram',
      type: 'url',
      description: 'Per esempio https://www.instagram.com/nomeprofilo',
      validation: (rule) =>
        rule.uri({scheme: ['https']}).error('Il link deve iniziare con https://'),
    }),
  ],
  preview: {
    prepare: () => ({title: 'Impostazioni del sito'}),
  },
})
