import { defineArrayMember, defineField, defineType } from 'sanity';

export const storyAnnotatedImage = defineType({
  name: 'storyAnnotatedImage',
  title: 'Annotated image',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      type: 'imageWithAlt',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'notes',
      type: 'array',
      validation: (rule) => rule.required().min(1),
      of: [
        defineArrayMember({
          name: 'note',
          type: 'object',
          fields: [
            defineField({
              name: 'text',
              type: 'text',
              rows: 2,
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
  ],
});
