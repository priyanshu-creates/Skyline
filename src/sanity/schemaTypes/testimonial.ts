import { defineField, defineType } from 'sanity';

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({
      name: 'quote',
      title: 'Review Text',
      description: "The customer's review, in their own words.",
      type: 'text',
      rows: 4,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'author',
      title: 'Customer Name',
      description: 'Who wrote this review.',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'detail',
      title: 'Customer Background / Location',
      description: 'A short line giving context. e.g. "Bought 3BHK in New Town".',
      type: 'string',
    }),
    defineField({
      name: 'type',
      title: 'Category',
      description: 'Was this a Buy, Sell or Rent transaction?',
      type: 'string',
      options: { list: ['Buy', 'Sell', 'Rent'] },
    }),
    defineField({
      name: 'rating',
      title: 'Star Rating (1–5)',
      description: 'How many stars the customer gave.',
      type: 'number',
      validation: (r) => r.min(1).max(5),
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      description: 'Controls the order testimonials appear in. Lower numbers show first.',
      type: 'number',
      initialValue: 0,
    }),
  ],
  preview: {
    select: { title: 'author', subtitle: 'detail' },
  },
});
