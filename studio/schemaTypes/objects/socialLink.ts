import { defineField, defineType } from 'sanity';
import { httpsUrl } from '../validation/rules.ts';

export const socialLink = defineType({
  name: 'socialLink',
  title: 'Social link',
  type: 'object',
  fields: [
    defineField({
      name: 'platform',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Address',
      type: 'string',
      validation: (rule) => rule.required().custom(httpsUrl),
    }),
  ],
});
