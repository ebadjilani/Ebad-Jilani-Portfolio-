import { defineArrayMember, defineField, defineType } from 'sanity';

export const storyGallery = defineType({
  name: 'storyGallery',
  title: 'Gallery',
  type: 'object',
  fields: [
    defineField({ name: 'heading', type: 'string' }),
    defineField({
      name: 'images',
      type: 'array',
      of: [defineArrayMember({ type: 'imageWithAlt' })],
      validation: (rule) => rule.required().min(2),
    }),
  ],
});
