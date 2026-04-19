import { defineField, defineType } from 'sanity';
import { warnIfPartiallyCompleted } from './validation';

export const featureCard = defineType({
  name: 'featureCard',
  title: 'Feature Card',
  type: 'object',
  validation: (rule) =>
    rule
      .custom((value) =>
        warnIfPartiallyCompleted(
          value as Record<string, unknown> | undefined,
          ['title', 'description'],
          'Add both a feature title and description, or remove this feature.'
        )
      )
      .warning(),
  fields: [
    defineField({
      name: 'iconName',
      title: 'Icon',
      description: 'Icon name for this card. Examples: ShieldCheck, Award, Users, Headphones.',
      type: 'string',
      initialValue: 'ShieldCheck',
    }),
    defineField({
      name: 'title',
      title: 'Feature Title',
      description: 'Short title shown on the card. e.g. "Trusted Expertise".',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Feature Description',
      description: '1–2 sentences explaining this feature.',
      type: 'text',
      rows: 3,
    }),
  ],
});
