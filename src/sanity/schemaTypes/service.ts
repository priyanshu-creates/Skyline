import { defineField, defineType } from 'sanity';

export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  groups: [
    { name: 'basics', title: 'Basic Info', default: true },
    { name: 'content', title: 'Full Content & Steps' },
    { name: 'images', title: 'Image' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Service Name',
      description: 'e.g. "Buy a Property" or "Home Loan Assistance".',
      type: 'string',
      group: 'basics',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      description: 'Auto-generated from the service name.',
      type: 'slug',
      options: { source: 'title' },
      group: 'basics',
    }),
    defineField({
      name: 'iconName',
      title: 'Icon',
      description: 'Name of the icon to display. Pick from: Search, Key, Building2, Banknote, Home, Users, ShieldCheck.',
      type: 'string',
      group: 'basics',
    }),
    defineField({
      name: 'shortDescription',
      title: 'Summary',
      description: 'A short 2–3 line description shown on the services page card.',
      type: 'text',
      rows: 3,
      group: 'basics',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      description: 'Controls the order services appear in. Lower numbers show first.',
      type: 'number',
      initialValue: 0,
      group: 'basics',
    }),
    defineField({
      name: 'body',
      title: 'Full Description',
      description: 'Longer content describing the service in detail.',
      type: 'array',
      of: [{ type: 'block' }, { type: 'image' }],
      group: 'content',
    }),
    defineField({
      name: 'steps',
      title: 'How It Works (Steps)',
      description: 'The step-by-step process shown on the service detail. Add one step at a time.',
      type: 'array',
      of: [
        {
          type: 'object',
          title: 'Step',
          fields: [
            { name: 'num', title: 'Step Number', type: 'string', description: 'e.g. "01" or "1".' },
            { name: 'title', title: 'Step Title', type: 'string' },
            { name: 'desc', title: 'Step Description', type: 'text' },
          ],
        },
      ],
      group: 'content',
    }),
    defineField({
      name: 'image',
      title: 'Service Image',
      description: 'Image shown alongside the service description.',
      type: 'image',
      options: { hotspot: true },
      group: 'images',
    }),
    defineField({
      name: 'externalImageUrl',
      title: 'Fallback Image URL',
      description: 'Only used if you have not uploaded a Service Image.',
      type: 'url',
      group: 'images',
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'shortDescription' },
  },
});
