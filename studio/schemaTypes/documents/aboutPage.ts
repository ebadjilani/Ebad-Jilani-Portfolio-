import { defineArrayMember, defineField, defineType } from 'sanity';

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About page',
  type: 'document',
  fields: [
    defineField({
      name: 'introduction',
      type: 'text',
      rows: 3,
      description: 'Put words between *asterisks* to set them in italics.',
    }),
    defineField({ name: 'portrait', type: 'imageWithAlt' }),
    defineField({ name: 'biography', type: 'richText' }),
    defineField({
      name: 'principles',
      type: 'array',
      of: [defineArrayMember({ type: 'principle' })],
    }),
  ],
  preview: { prepare: () => ({ title: 'About page' }) },
});
