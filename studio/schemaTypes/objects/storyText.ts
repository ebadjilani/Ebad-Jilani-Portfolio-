import { defineField, defineType } from 'sanity';

export const storySections = [
  { title: 'Overview', value: 'overview' },
  { title: 'Problem', value: 'problem' },
  { title: 'Context', value: 'context' },
  { title: 'What the product offers', value: 'features' },
  { title: 'Visual identity', value: 'identity' },
  { title: 'My contribution', value: 'contribution' },
  { title: 'Approach', value: 'approach' },
  { title: 'Technical implementation', value: 'implementation' },
  { title: 'Challenge', value: 'challenge' },
  { title: 'Solution', value: 'solution' },
  { title: 'What I learned', value: 'lesson' },
];

export const storyText = defineType({
  name: 'storyText',
  title: 'Text section',
  type: 'object',
  fields: [
    defineField({
      name: 'section',
      title: 'Section type',
      type: 'string',
      options: { list: storySections },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heading',
      type: 'string',
      description: 'Optional. Replaces the default heading.',
    }),
    defineField({
      name: 'body',
      type: 'richText',
      validation: (rule) => rule.required().min(1),
    }),
  ],
});
