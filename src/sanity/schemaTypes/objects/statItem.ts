import { defineField, defineType } from 'sanity';
import { warnIfPartiallyCompleted } from './validation';

export const statItem = defineType({
  name: 'statItem',
  title: 'Stat Item',
  type: 'object',
  validation: (rule) =>
    rule
      .custom((value) =>
        warnIfPartiallyCompleted(
          value as Record<string, unknown> | undefined,
          ['value', 'label'],
          'Add both a stat value and label, or remove this stat.'
        )
      )
      .warning(),
  fields: [
    defineField({
      name: 'value',
      title: 'Big Number / Value',
      description: 'The big number or value shown. e.g. "500+" or "15 years".',
      type: 'string',
    }),
    defineField({
      name: 'label',
      title: 'Label Below Number',
      description: 'The text shown under the value. e.g. "Happy Clients" or "Experience".',
      type: 'string',
    }),
  ],
});
