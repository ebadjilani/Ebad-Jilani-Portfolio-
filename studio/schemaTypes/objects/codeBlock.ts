import { defineField, defineType } from 'sanity';

export const codeBlock = defineType({
  name: 'codeBlock',
  title: 'Code',
  type: 'object',
  fields: [
    defineField({ name: 'language', type: 'string' }),
    defineField({
      name: 'code',
      type: 'text',
      rows: 10,
      validation: (rule) => rule.required(),
    }),
  ],
});
