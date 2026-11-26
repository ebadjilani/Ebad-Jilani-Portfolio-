import { defineArrayMember, defineField, defineType } from 'sanity';
import {
  consistentDates,
  mustBeTrue,
  type DateRange,
} from '../validation/rules.ts';

export const experience = defineType({
  name: 'experience',
  type: 'document',
  validation: (rule) =>
    rule.custom((value) => consistentDates(value as DateRange | undefined)),
  fields: [
    defineField({
      name: 'company',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'position',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'employmentType',
      title: 'Employment type',
      type: 'string',
      options: {
        list: [
          { title: 'Full time', value: 'full-time' },
          { title: 'Part time', value: 'part-time' },
          { title: 'Contract', value: 'contract' },
          { title: 'Freelance', value: 'freelance' },
          { title: 'Internship', value: 'internship' },
        ],
      },
    }),
    defineField({ name: 'startDate', title: 'Start date', type: 'date' }),
    defineField({ name: 'endDate', title: 'End date', type: 'date' }),
    defineField({ name: 'current', title: 'Current role', type: 'boolean' }),
    defineField({ name: 'description', type: 'text', rows: 4 }),
    defineField({
      name: 'responsibilities',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'technologies',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'skill' }] })],
      validation: (rule) => rule.unique(),
    }),
    defineField({ name: 'location', type: 'string' }),
    defineField({
      name: 'projects',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'project' }] })],
      validation: (rule) => rule.unique(),
    }),
    defineField({ name: 'order', title: 'Display order', type: 'number' }),
    defineField({
      name: 'confirmed',
      title: 'These facts are confirmed',
      type: 'boolean',
      initialValue: false,
      validation: (rule) =>
        rule.custom(mustBeTrue('Confirm these facts before publishing.')),
    }),
  ],
  preview: { select: { title: 'position', subtitle: 'company' } },
});
