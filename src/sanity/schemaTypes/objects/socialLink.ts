import { defineField, defineType } from 'sanity';
import { warnIfPartiallyCompleted } from './validation';

export const socialLink = defineType({
  name: 'socialLink',
  title: 'Social Link',
  type: 'object',
  validation: (rule) =>
    rule
      .custom((value) =>
        warnIfPartiallyCompleted(
          value as Record<string, unknown> | undefined,
          ['platform', 'url'],
          'Add both a platform and URL, or remove this social link.'
        )
      )
      .warning(),
  fields: [
    defineField({
      name: 'platform',
      title: 'Social Platform',
      description: 'Pick the social network. The right icon will be shown automatically.',
      type: 'string',
      options: {
        list: [
          { title: 'Facebook', value: 'facebook' },
          { title: 'Twitter / X', value: 'twitter' },
          { title: 'LinkedIn', value: 'linkedin' },
          { title: 'Instagram', value: 'instagram' },
        ],
      },
    }),
    defineField({
      name: 'url',
      title: 'Profile URL',
      description: 'The full link to your profile on this platform.',
      type: 'url',
    }),
  ],
});
