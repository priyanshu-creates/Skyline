import { defineField, defineType } from 'sanity';
import { warnIfPartiallyCompleted } from './validation';

export const linkItem = defineType({
  name: 'linkItem',
  title: 'Link',
  type: 'object',
  validation: (rule) =>
    rule
      .custom((value) =>
        warnIfPartiallyCompleted(
          value as Record<string, unknown> | undefined,
          ['label', 'href'],
          'Add both a link label and URL, or remove this link.'
        )
      )
      .warning(),
  fields: [
    defineField({
      name: 'label',
      title: 'Button / Link Text',
      description: 'The text visitors will see and click.',
      type: 'string',
    }),
    defineField({
      name: 'href',
      title: 'Link URL / Page Path',
      description: 'Where the link goes. Use internal paths like /contact or full URLs like https://example.com.',
      type: 'string',
    }),
    defineField({
      name: 'openInNewTab',
      title: 'Open in New Tab?',
      description: 'Turn on to open this link in a new browser tab.',
      type: 'boolean',
      initialValue: false,
    }),
  ],
});
