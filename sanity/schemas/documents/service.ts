import { defineType, defineField } from 'sanity'
import { Wrench } from 'lucide-react'

export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  icon: Wrench,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'media', title: 'Media' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'title', type: 'string', group: 'content', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'content',
      options: { source: 'title', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'category',
      type: 'string',
      group: 'content',
      options: {
        list: [
          { title: 'Interior', value: 'Interior' },
          { title: 'Exterior', value: 'Exterior' },
          { title: 'Renovation', value: 'Renovation' },
          { title: 'Repair', value: 'Repair' },
          { title: 'Specialty', value: 'Specialty' },
        ],
        layout: 'radio',
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      rows: 2,
      group: 'content',
      validation: (r) => r.required().max(200),
      description: 'Shown on service cards and search results.',
    }),
    defineField({
      name: 'heroImage',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Alt text' }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'gallery',
      type: 'array',
      group: 'media',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', type: 'string', title: 'Alt text' }],
        },
      ],
      options: { layout: 'grid' },
    }),
    defineField({
      name: 'body',
      title: 'Full Description',
      type: 'array',
      group: 'content',
      of: [
        { type: 'block' },
        { type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string' }] },
      ],
    }),
    defineField({
      name: 'processSteps',
      title: 'Our Process',
      type: 'array',
      group: 'content',
      of: [{ type: 'processStep' }],
    }),
    defineField({
      name: 'pricingNote',
      type: 'string',
      group: 'content',
      description: 'e.g. "Starting at $X" or "Free estimates"',
    }),
    defineField({
      name: 'featured',
      type: 'boolean',
      group: 'content',
      initialValue: false,
      description: 'Show on homepage services grid.',
    }),
    defineField({
      name: 'order',
      type: 'number',
      group: 'content',
      description: 'Sort order (lower shows first).',
      initialValue: 100,
    }),
    defineField({
      name: 'relatedServices',
      type: 'array',
      group: 'content',
      of: [{ type: 'reference', to: [{ type: 'service' }] }],
      validation: (r) => r.max(4),
    }),
    defineField({ name: 'seo', type: 'seo', group: 'seo' }),
  ],
  orderings: [
    { title: 'Manual order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
    { title: 'Title A→Z', name: 'titleAsc', by: [{ field: 'title', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'category', media: 'heroImage' },
  },
})
