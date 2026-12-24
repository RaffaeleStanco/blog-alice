import {defineArrayMember, defineField, defineType} from 'sanity'

const workTypes = ['Articolo', 'Intervista', 'Approfondimento', 'Altro']

export const portfolioPage = defineType({
  name: 'portfolioPage',
  title: 'Portfolio',
  type: 'document',
  fields: [
    defineField({name: 'intro', title: 'Testo introduttivo', type: 'text', rows: 3}),
    defineField({
      name: 'cv',
      title: 'CV in PDF',
      type: 'file',
      description: 'Facoltativo. Se lo carichi, compare il pulsante "Scarica il CV (PDF)".',
      options: {accept: 'application/pdf'},
      validation: (rule) =>
        rule.custom((file) =>
          file?.asset && !file.asset._ref.endsWith('-pdf') ? 'Carica un file PDF.' : true,
        ),
    }),
    defineField({
      name: 'works',
      title: 'Lavori',
      type: 'array',
      description: 'Compaiono nell’ordine in cui li metti: trascinali per spostarli.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'work',
          title: 'Lavoro',
          fields: [
            defineField({
              name: 'type',
              title: 'Tipo',
              type: 'string',
              options: {
                list: workTypes.map((value) => ({title: value, value})),
                layout: 'radio',
              },
            }),
            defineField({name: 'title', title: 'Titolo', type: 'string'}),
            defineField({
              name: 'outlet',
              title: 'Testata',
              type: 'string',
              description: 'Il giornale o il sito che l’ha pubblicato.',
            }),
            defineField({
              name: 'date',
              title: 'Data',
              type: 'date',
              options: {dateFormat: 'DD/MM/YYYY'},
            }),
            defineField({
              name: 'url',
              title: 'Link alla versione completa',
              type: 'url',
              description: 'Per esempio https://www.testata.it/articolo',
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'outlet'}},
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({title: 'Portfolio'}),
  },
})
