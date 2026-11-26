import type { StructureResolver } from 'sanity/structure';
import { singletonTypes } from './schemaTypes/index.ts';

const titles: Record<string, string> = {
  siteSettings: 'Site settings',
  homePage: 'Home page',
  aboutPage: 'About page',
};

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      ...singletonTypes.map((type) =>
        S.listItem()
          .id(type)
          .title(titles[type] ?? type)
          .child(S.document().schemaType(type).documentId(type)),
      ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => !singletonTypes.includes(item.getId() ?? ''),
      ),
    ]);
