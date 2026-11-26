import { defineField, defineType } from 'sanity';
import { mustBeTrue } from '../validation/rules.ts';

export const testimonial = defineType({
  name: 'testimonial',
  type: 'document',
  description: 'Everything here is public. Store no private contact details.',
  fields: [
    defineField({
      name: 'clientName',
      title: 'Client name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'position', type: 'string' }),
    defineField({ name: 'company', type: 'string' }),
    defineField({
      name: 'quote',
      title: 'Testimonial',
      type: 'text',
      rows: 5,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Profile image',
      type: 'imageWithAlt',
    }),
    defineField({
      name: 'project',
      title: 'Related project',
      type: 'reference',
      to: [{ type: 'project' }],
    }),
    defineField({ name: 'order', title: 'Display order', type: 'number' }),
    defineField({ name: 'receivedOn', title: 'Received on', type: 'date' }),
    defineField({
      name: 'permissionGranted',
      title: 'I have permission to publish this',
      type: 'boolean',
      initialValue: false,
      validation: (rule) =>
        rule.custom(mustBeTrue('Permission is needed before publishing.')),
    }),
  ],
  preview: { select: { title: 'clientName', subtitle: 'company' } },
});
