import { defineField, defineType } from 'sanity';

export const faq = defineType({
  name: 'faq',
  title: 'Question and answer',
  type: 'object',
  fields: [
    defineField({
      name: 'question',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'answer',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
  ],
});
