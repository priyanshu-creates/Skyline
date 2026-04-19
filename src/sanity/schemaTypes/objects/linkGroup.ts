import { defineField, defineType } from 'sanity';
import { warnIfIncompleteLinkGroup } from './validation';

export const linkGroup = defineType({
  name: 'linkGroup',
  title: 'Link Group',
  type: 'object',
  validation: (rule) =>
    rule
      .custom((value) => warnIfIncompleteLinkGroup(value as Record<string, unknown> | undefined))
      .warning(),
  fields: [
    defineField({
      name: 'title',
      title: 'Column Title',
      description: 'The heading at the top of this footer column. e.g. "Company" or "Services".',
      type: 'string',
    }),
    defineField({
      name: 'links',
      title: 'Links in This Column',
      description: 'The list of links shown under the column title.',
      type: 'array',
      of: [{ type: 'linkItem' }],
    }),
  ],
});
