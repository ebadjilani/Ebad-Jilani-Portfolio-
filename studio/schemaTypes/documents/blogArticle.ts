import { defineArrayMember, defineField, defineType } from 'sanity';
import { projectSlug } from '../validation/rules.ts';

export const blogArticle = defineType({
  name: 'blogArticle',
  title: 'Blog article',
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
      name: 'excerpt',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().max(200),
    }),
    defineField({ name: 'coverImage', type: 'imageWithAlt' }),
    defineField({
      name: 'body',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Paragraph', value: 'normal' },
            { title: 'Heading', value: 'h2' },
            { title: 'Subheading', value: 'h3' },
          ],
        }),
        defineArrayMember({ type: 'codeBlock' }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'author',
      type: 'string',
      description: 'Leave empty if you are the author.',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publication date',
      type: 'datetime',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'updatedAt', title: 'Updated', type: 'datetime' }),
    defineField({
      name: 'categories',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'tags',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'relatedProjects',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'project' }] })],
    }),
    defineField({ name: 'seo', type: 'seo' }),
  ],
  preview: { select: { title: 'title', subtitle: 'publishedAt' } },
});
