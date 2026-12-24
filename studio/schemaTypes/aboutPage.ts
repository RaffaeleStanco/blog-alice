import {defineArrayMember, defineField, defineType} from 'sanity'
import {linkAnnotation, textDecorators} from './text'

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'Chi sono',
  type: 'document',
  fields: [
    defineField({
      name: 'photo',
      title: 'Foto',
      type: 'image',
      description:
        'Dopo il caricamento puoi scegliere il punto della foto da tenere sempre visibile.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Descrizione della foto',
          type: 'string',
          description: 'Per chi non la vede: racconta in una frase cosa si vede.',
          validation: (rule) =>
            rule
              .custom((alt, context) =>
                (context.parent as {asset?: unknown})?.asset && !alt
                  ? 'Aggiungi una descrizione: aiuta chi non riesce a vedere la foto'
                  : true,
              )
              .warning(),
        }),
      ],
    }),
    defineField({
      name: 'highlight',
      title: 'Frase in evidenza',
      type: 'string',
      description: 'Una frase breve, scritta più grande sotto il nome.',
    }),
    defineField({
      name: 'bio',
      title: 'Presentazione',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{title: 'Testo normale', value: 'normal'}],
          lists: [],
          marks: {decorators: textDecorators, annotations: [linkAnnotation]},
        }),
      ],
    }),
    defineField({
      name: 'topics',
      title: 'Di cosa scrivo',
      type: 'array',
      description: 'Aggiungi una voce per argomento. Trascinale per cambiare l’ordine.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'topic',
          title: 'Argomento',
          fields: [
            defineField({name: 'title', title: 'Titolo', type: 'string'}),
            defineField({name: 'text', title: 'Testo', type: 'text', rows: 2}),
          ],
          preview: {select: {title: 'title', subtitle: 'text'}},
        }),
      ],
    }),
    defineField({
      name: 'experiences',
      title: 'Formazione ed esperienze',
      type: 'array',
      description: 'Aggiungi una voce per tappa. Trascinale per cambiare l’ordine.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'experience',
          title: 'Esperienza',
          fields: [
            defineField({
              name: 'year',
              title: 'Anno',
              type: 'string',
              description: 'Per esempio 2024, oppure 2022–2024.',
            }),
            defineField({name: 'text', title: 'Descrizione', type: 'text', rows: 2}),
          ],
          preview: {select: {title: 'year', subtitle: 'text'}},
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({title: 'Chi sono'}),
  },
})
