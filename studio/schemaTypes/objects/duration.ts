import { defineField, defineType } from 'sanity';
import { consistentDates, type DateRange } from '../validation/rules.ts';

export const duration = defineType({
  name: 'duration',
  type: 'object',
  validation: (rule) =>
    rule.custom((value) => consistentDates(value as DateRange | undefined)),
  fields: [
    defineField({ name: 'startDate', title: 'Start date', type: 'date' }),
    defineField({ name: 'endDate', title: 'End date', type: 'date' }),
    defineField({ name: 'ongoing', type: 'boolean' }),
    defineField({
      name: 'note',
      type: 'string',
      description: 'For when exact dates are unknown',
    }),
  ],
});
