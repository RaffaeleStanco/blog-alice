import type {StructureResolver} from 'sanity/structure'
import {singletons} from './singletons'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenuti')
    .items([
      ...singletons.map((singleton) => S.listItem().singleton(singleton.documentId)),
      S.divider(),
      S.documentTypeListItem('article').title('Articoli'),
    ])
