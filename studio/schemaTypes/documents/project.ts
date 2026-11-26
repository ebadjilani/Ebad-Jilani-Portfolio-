import { defineArrayMember, defineField, defineType } from 'sanity';
import {
  clientApproval,
  httpsUrl,
  mustBeTrue,
  notSelfRelated,
  projectSlug,
} from '../validation/rules.ts';

export const projectCategories = [
  { title: 'SaaS', value: 'saas' },
  { title: 'Business website', value: 'business-website' },
  { title: 'Corporate', value: 'corporate' },
  { title: 'Hospitality', value: 'hospitality' },
  { title: 'Other', value: 'other' },
];

export const project = defineType({
  name: 'project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (rule) => rule.required().custom(projectSlug),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short description',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().max(160),
    }),
    defineField({
      name: 'fullDescription',
      title: 'Full description',
      type: 'richText',
    }),
    defineField({
      name: 'category',
      type: 'string',
      options: { list: projectCategories },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover image',
      type: 'imageWithAlt',
      validation: (rule) => rule.required().assetRequired(),
    }),
    defineField({
      name: 'client',
      type: 'string',
      description: 'Enter only a name you may publish.',
    }),
    defineField({
      name: 'clientApproved',
      title: 'Client name approved for publication',
      type: 'boolean',
      initialValue: false,
      validation: (rule) =>
        rule.custom((value, context) =>
          clientApproval(context.document?.['client'], value),
        ),
    }),
    defineField({ name: 'industry', type: 'string' }),
    defineField({
      name: 'myRole',
      title: 'My role',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'technologies',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'skill' }] })],
      validation: (rule) => rule.unique(),
    }),
    defineField({ name: 'duration', type: 'duration' }),
    defineField({
      name: 'story',
      title: 'Case study',
      type: 'array',
      of: [
        defineArrayMember({ type: 'storyText' }),
        defineArrayMember({ type: 'storyResults' }),
        defineArrayMember({ type: 'storyImage' }),
        defineArrayMember({ type: 'storyGallery' }),
        defineArrayMember({ type: 'storyAnnotatedImage' }),
        defineArrayMember({ type: 'storyComparison' }),
      ],
    }),
    defineField({
      name: 'relatedProjects',
      title: 'Related projects',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'project' }] })],
      validation: (rule) =>
        rule
          .unique()
          .max(3)
          .custom((value, context) =>
            notSelfRelated(
              value as { _ref?: string }[] | undefined,
              context.document?._id,
            ),
          ),
    }),
    defineField({
      name: 'liveUrl',
      title: 'Live website',
      type: 'string',
      validation: (rule) => rule.custom(httpsUrl),
    }),
    defineField({
      name: 'urlCheckedOn',
      title: 'Address last checked',
      type: 'date',
    }),
    defineField({
      name: 'agencyCredit',
      title: 'Agency credit',
      type: 'string',
    }),
    defineField({ name: 'featured', type: 'boolean', initialValue: false }),
    defineField({ name: 'order', title: 'Display order', type: 'number' }),
    defineField({
      name: 'visibility',
      type: 'string',
      description: 'Hidden projects are still publicly readable.',
      initialValue: 'listed',
      options: {
        list: [
          { title: 'Listed', value: 'listed' },
          { title: 'Hidden', value: 'hidden' },
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'roleConfirmed',
      title: 'My role is confirmed',
      type: 'boolean',
      initialValue: false,
      validation: (rule) =>
        rule.custom(mustBeTrue('Confirm your role before publishing.')),
    }),
    defineField({
      name: 'permissionGranted',
      title: 'I have permission to show this project',
      type: 'boolean',
      initialValue: false,
      validation: (rule) =>
        rule.custom(mustBeTrue('Permission is needed before publishing.')),
    }),
    defineField({ name: 'seo', type: 'seo' }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'myRole', media: 'coverImage' },
  },
});
