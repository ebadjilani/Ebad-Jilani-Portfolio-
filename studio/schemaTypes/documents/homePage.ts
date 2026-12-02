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
      name: 'headlineWords',
      title: 'Headline words',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      description:
        'Words typed in turn in place of the *starred* word. The first is shown without animation.',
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
