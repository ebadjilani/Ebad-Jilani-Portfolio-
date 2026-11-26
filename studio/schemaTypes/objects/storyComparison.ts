import { defineField, defineType } from 'sanity';

export const storyComparison = defineType({
  name: 'storyComparison',
  title: 'Before and after',
  type: 'object',
  description: 'Use only with a genuine earlier capture.',
  fields: [
    defineField({
      name: 'before',
      type: 'imageWithAlt',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'after',
      type: 'imageWithAlt',
      validation: (rule) => rule.required(),
    }),
  ],
});
