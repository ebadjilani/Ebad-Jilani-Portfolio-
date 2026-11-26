import { defineArrayMember, defineField, defineType } from 'sanity';
import { httpsUrl } from '../validation/rules.ts';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Website title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Site description',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'wordmark',
      type: 'object',
      validation: (rule) => rule.required(),
      fields: [
        defineField({
          name: 'text',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({ name: 'logo', type: 'imageWithAlt' }),
      ],
    }),
    defineField({
      name: 'professionalTitle',
      title: 'Professional title',
      type: 'string',
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social links',
      type: 'array',
      of: [defineArrayMember({ type: 'socialLink' })],
    }),
    defineField({
      name: 'contact',
      type: 'object',
      description: 'Everything here is public.',
      fields: [
        defineField({
          name: 'email',
          type: 'string',
          validation: (rule) => rule.email(),
        }),
        defineField({
          name: 'bookingUrl',
          title: 'Booking address',
          type: 'string',
          validation: (rule) => rule.custom(httpsUrl),
        }),
        defineField({ name: 'location', type: 'string' }),
        defineField({ name: 'availability', type: 'string' }),
      ],
    }),
    defineField({
      name: 'defaultSeo',
      title: 'Default search and sharing',
      type: 'seo',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'cta',
      title: 'Calls to action',
      type: 'object',
      validation: (rule) => rule.required(),
      fields: [
        defineField({
          name: 'primary',
          type: 'link',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'contact',
          type: 'link',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({ name: 'cvFile', title: 'CV file', type: 'file' }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
});
