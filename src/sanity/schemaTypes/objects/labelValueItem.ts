import { defineField, defineType } from 'sanity';
import { warnIfPartiallyCompleted } from './validation';

export const labelValueItem = defineType({
  name: 'labelValueItem',
  title: 'Label / Value',
  type: 'object',
  validation: (rule) =>
    rule
      .custom((value) =>
        warnIfPartiallyCompleted(
          value as Record<string, unknown> | undefined,
          ['label', 'value'],
          'Add both a label and value, or remove this item.'
        )
      )
      .warning(),
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      description: 'The small text on top. e.g. "LOCATION".',
      type: 'string',
    }),
    defineField({
      name: 'value',
      title: 'Value',
      description: 'The main text shown bigger. e.g. "Kolkata".',
      type: 'string',
    }),
  ],
});
