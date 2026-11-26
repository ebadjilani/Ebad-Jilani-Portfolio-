import { defineArrayMember, defineField, defineType } from 'sanity';
import { mustBeTrue } from '../validation/rules.ts';

export const storyResults = defineType({
  name: 'storyResults',
  title: 'Results',
  type: 'object',
  fields: [
    defineField({ name: 'heading', type: 'string' }),
    defineField({
      name: 'entries',
      type: 'array',
      validation: (rule) => rule.required().min(1),
      of: [
        defineArrayMember({
          name: 'result',
          type: 'object',
          fields: [
            defineField({
              name: 'statement',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'basis',
              type: 'string',
              description: 'How you know. Public: no confidential detail.',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'confirmed',
              type: 'boolean',
              initialValue: false,
              validation: (rule) =>
                rule.custom(mustBeTrue('Confirm this result or remove it.')),
            }),
          ],
        }),
      ],
    }),
  ],
});
