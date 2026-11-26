import { defineField, defineType } from 'sanity';

export const storyImage = defineType({
  name: 'storyImage',
  title: 'Single image',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      type: 'imageWithAlt',
      validation: (rule) => rule.required(),
    }),
  ],
});
