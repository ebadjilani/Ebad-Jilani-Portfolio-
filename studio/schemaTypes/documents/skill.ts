import { defineField, defineType } from 'sanity';
import { confirmedWhenShown } from '../validation/rules.ts';

export const skillCategories = [
  { title: 'Front end', value: 'front-end' },
  { title: 'Back end', value: 'back-end' },
  { title: 'CMS', value: 'cms' },
  { title: 'Tools', value: 'tools' },
  { title: 'Design', value: 'design' },
];

export const skill = defineType({
  name: 'skill',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      type: 'string',
      options: { list: skillCategories },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
    defineField({ name: 'order', title: 'Display order', type: 'number' }),
    defineField({
      name: 'showInExpertise',
      title: 'Show as my expertise',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'confirmed',
      title: 'I can discuss this skill confidently',
      type: 'boolean',
      initialValue: false,
      validation: (rule) =>
        rule.custom((value, context) =>
          confirmedWhenShown(value, context.document?.['showInExpertise']),
        ),
    }),
  ],
  preview: { select: { title: 'name', subtitle: 'category' } },
});
