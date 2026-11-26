import { defineField, defineType } from 'sanity';
import { safeHref } from '../validation/rules.ts';

export const link = defineType({
  name: 'link',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'href',
      title: 'Address',
      type: 'string',
      description: 'https, mailto, tel, or a path such as /work',
      validation: (rule) => rule.required().custom(safeHref),
    }),
  ],
});
