import { defineField, defineType } from 'sanity';
import { warnIfIncompleteSectionIntro } from './validation';

export const sectionIntro = defineType({
  name: 'sectionIntro',
  title: 'Section Intro',
  type: 'object',
  validation: (rule) =>
    rule
      .custom((value) => warnIfIncompleteSectionIntro(value as Record<string, unknown> | undefined))
      .warning(),
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Small Label Above Heading',
      description: 'The tiny label shown above the section heading. e.g. "FEATURED" or "OUR WORK".',
      type: 'string',
    }),
    defineField({
      name: 'title',
      title: 'Section Heading',
      description: 'The main heading for this section.',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Short Paragraph Below Heading',
      description: 'Optional supporting text shown under the heading.',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'cta',
      title: 'Section Button (optional)',
      description: 'Optional button shown next to the heading, usually "View All" or similar.',
      type: 'linkItem',
    }),
  ],
});
