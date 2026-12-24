import {defineArrayMember, defineField, defineType} from 'sanity'
import {photoFields, photoMember} from './blocks'

export const article = defineType({
  name: 'article',
  title: 'Articolo',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Titolo',
      type: 'string',
      validation: (rule) => rule.required().error('Scrivi il titolo.'),
    }),
    defineField({
      name: 'slug',
      title: 'Indirizzo web',
      type: 'slug',
      description: 'Dopo aver scritto il titolo, clicca "Genera".',
      options: {source: 'title'},
      validation: (rule) => rule.required().error('Clicca "Genera" per creare l’indirizzo.'),
    }),
    defineField({
      name: 'category',
      title: 'Categoria',
      type: 'string',
      options: {
        list: [
          {title: 'Classici', value: 'Classici'},
          {title: 'Musica', value: 'Musica'},
          {title: 'Arte', value: 'Arte'},
          {title: 'Letture', value: 'Letture'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required().error('Scegli una categoria.'),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Data di pubblicazione',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required().error('Indica la data di pubblicazione.'),
    }),
    defineField({
      name: 'excerpt',
      title: 'Anteprima',
      type: 'text',
      rows: 3,
      description: 'Il testo che compare nelle card dell’elenco. Massimo 3 righe e 220 caratteri.',
      validation: (rule) => [
        rule.required().error('Scrivi l’anteprima.'),
        rule.max(220).error('L’anteprima può avere al massimo 220 caratteri.'),
        rule.custom((value) =>
          value && value.split('\n').length > 3
            ? 'L’anteprima può avere al massimo 3 righe.'
            : true,
        ),
      ],
    }),
    defineField({
      name: 'coverImage',
      title: 'Foto di copertina',
      type: 'image',
      description:
        'Dopo il caricamento puoi scegliere il punto della foto da tenere sempre visibile.',
      options: {hotspot: true},
      fields: photoFields,
      validation: (rule) => rule.required().assetRequired().error('Carica la foto di copertina.'),
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Link al post Instagram',
      type: 'url',
      description:
        'Facoltativo. Se lo compili, nell’articolo compare il box "Vedi il post su Instagram". Deve iniziare con https://',
      validation: (rule) =>
        rule.uri({scheme: ['https']}).error('Il link deve iniziare con https://'),
    }),
    defineField({
      name: 'body',
      title: 'Testo dell’articolo',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Testo normale', value: 'normal'},
            {title: 'Titoletto', value: 'h2'},
          ],
          lists: [{title: 'Elenco puntato', value: 'bullet'}],
          marks: {
            decorators: [
              {title: 'Grassetto', value: 'strong'},
              {title: 'Corsivo', value: 'em'},
            ],
            annotations: [
              defineArrayMember({
                name: 'link',
                title: 'Link',
                type: 'object',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'Indirizzo del link',
                    type: 'url',
                    description: 'Per esempio https://www.esempio.it',
                    validation: (rule) => rule.required().error('Incolla l’indirizzo del link.'),
                  }),
                ],
              }),
            ],
          },
        }),
        photoMember,
        defineArrayMember({type: 'gallery'}),
        defineArrayMember({type: 'video'}),
        defineArrayMember({type: 'quote'}),
      ],
    }),
  ],
  orderings: [
    {
      name: 'publishedAtDesc',
      title: 'Più recenti',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
  ],
  preview: {
    select: {title: 'title', subtitle: 'category', media: 'coverImage'},
  },
})
