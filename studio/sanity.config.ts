import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {itITLocale} from '@sanity/locale-it-it'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'blog-alice',

  projectId: '9y8mirxg',
  dataset: 'production',

  plugins: [structureTool(), visionTool(), itITLocale()],

  schema: {
    types: schemaTypes,
  },
})
