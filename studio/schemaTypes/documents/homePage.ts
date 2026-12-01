import { defineArrayMember, defineField, defineType } from 'sanity';

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  fields: [
    defineField({
      name: 'headline',
      type: 'string',
      description: 'Put words between *asterisks* to set them in italics.',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'intro', type: 'text', rows: 3 }),
    defineField({
      name: 'services',
      type: 'array',
      of: [defineArrayMember({ type: 'service' })],
    }),
    defineField({
      name: 'faqs',
      title: 'Questions and answers',
      type: 'array',
      of: [defineArrayMember({ type: 'faq' })],
    }),
  ],
  preview: { prepare: () => ({ title: 'Home page' }) },
});
