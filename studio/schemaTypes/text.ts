import {defineArrayMember, defineField} from 'sanity'

// Formattazioni comuni ai testi: articolo e presentazione di "Chi sono"
export const textDecorators = [
  {title: 'Grassetto', value: 'strong'},
  {title: 'Corsivo', value: 'em'},
]

export const linkAnnotation = defineArrayMember({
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
})
