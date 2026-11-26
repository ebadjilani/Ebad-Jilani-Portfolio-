import { defineField, defineType } from 'sanity';
import { altWhenImageChosen } from '../validation/rules.ts';

export const imageWithAlt = defineType({
  name: 'imageWithAlt',
  title: 'Image',
  type: 'image',
  description:
    'Uploaded files are public, even in drafts. Remove private data first.',
  options: { hotspot: true },
  validation: (rule) => rule.custom(altWhenImageChosen),
  fields: [
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description: 'What the image shows. Required once an image is chosen.',
    }),
    defineField({ name: 'caption', type: 'string' }),
    defineField({ name: 'capturedOn', title: 'Captured on', type: 'date' }),
  ],
});
