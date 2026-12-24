import {defineArrayMember, defineField, defineType} from 'sanity'

// Campi comuni a tutte le foto: copertina, foto singola e gallerie
export const photoFields = [
  defineField({
    name: 'alt',
    title: 'Descrizione della foto',
    type: 'string',
    description: 'Per chi non la vede: racconta in una frase cosa si vede.',
    validation: (rule) =>
      rule.required().warning('Aggiungi una descrizione: aiuta chi non riesce a vedere la foto'),
  }),
  defineField({
    name: 'caption',
    title: 'Didascalia',
    type: 'string',
    description:
      'Il testo che compare sotto la foto, per esempio con il nome di chi l’ha scattata.',
  }),
]

// Foto usata dentro il testo dell'articolo e nelle gallerie
export const photoMember = defineArrayMember({
  type: 'image',
  title: 'Foto',
  options: {hotspot: true},
  fields: photoFields,
  validation: (rule) =>
    rule.required().assetRequired().error('Carica una foto oppure togli il blocco.'),
})

export const gallery = defineType({
  name: 'gallery',
  title: 'Galleria di foto',
  type: 'object',
  fields: [
    defineField({
      name: 'photos',
      title: 'Foto',
      type: 'array',
      description: 'Aggiungi almeno 2 foto. Puoi trascinarle per cambiare l’ordine.',
      of: [photoMember],
      options: {layout: 'grid'},
      validation: (rule) =>
        rule.required().min(2).error('Una galleria ha bisogno di almeno 2 foto.'),
    }),
  ],
  preview: {
    select: {photos: 'photos', media: 'photos.0'},
    prepare({photos, media}) {
      const count = Object.keys(photos ?? {}).length
      return {title: `Galleria (${count} foto)`, media}
    },
  },
})

const videoHosts = [
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'vimeo.com',
  'www.vimeo.com',
  'player.vimeo.com',
]

export const video = defineType({
  name: 'video',
  title: 'Video',
  type: 'object',
  fields: [
    defineField({
      name: 'url',
      title: 'Link del video',
      type: 'url',
      description: 'Incolla il link di YouTube o Vimeo. Deve iniziare con https://',
      validation: (rule) => [
        rule.required().error('Incolla il link del video.'),
        rule.uri({scheme: ['https']}).error('Il link deve iniziare con https://'),
        rule.custom((value) => {
          if (!value || !URL.canParse(value)) return true
          return videoHosts.includes(new URL(value).hostname) || 'Usa un link di YouTube o Vimeo.'
        }),
      ],
    }),
    defineField({name: 'caption', title: 'Didascalia', type: 'string'}),
  ],
  preview: {
    select: {caption: 'caption', url: 'url'},
    prepare({caption, url}) {
      return {title: caption || 'Video', subtitle: url || 'Manca il link'}
    },
  },
})

export const quote = defineType({
  name: 'quote',
  title: 'Citazione in evidenza',
  type: 'object',
  fields: [
    defineField({
      name: 'text',
      title: 'Testo della citazione',
      type: 'text',
      rows: 3,
      description: 'Scrivila senza virgolette.',
      validation: (rule) => rule.required().error('Scrivi il testo della citazione.'),
    }),
    defineField({name: 'author', title: 'Autore', type: 'string'}),
  ],
  preview: {
    select: {text: 'text', author: 'author'},
    prepare({text, author}) {
      return {
        title: text || 'Citazione vuota',
        subtitle: author ? `Citazione di ${author}` : 'Citazione',
      }
    },
  },
})
