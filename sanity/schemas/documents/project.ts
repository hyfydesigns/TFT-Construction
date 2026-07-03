import { defineType, defineField } from 'sanity'
import { ImageIcon } from 'lucide-react'

export const project = defineType({
  name: 'project',
  title: 'Portfolio Project',
  type: 'document',
  icon: ImageIcon,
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
      options: { source: 'title' },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'summary', type: 'text', rows: 3, group: 'content' }),
    defineField({
      name: 'services',
      type: 'array',
      group: 'content',
      of: [{ type: 'reference', to: [{ type: 'service' }] }],
    }),
    defineField({
      name: 'roomType',
      type: 'string',
      group: 'content',
      options: {
        list: [
          'Kitchen',
          'Bathroom',
          'Living Room',
          'Bedroom',
          'Exterior',
          'Whole Home',
          'Commercial',
          'Other',
        ],
      },
    }),
    defineField({ name: 'location', type: 'string', description: 'City / neighborhood', group: 'content' }),
    defineField({ name: 'completedAt', title: 'Completed', type: 'date', group: 'content' }),
    defineField({
      name: 'coverImage',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Alt text' }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'beforeAfter',
      title: 'Before / After Pairs',
      type: 'array',
      group: 'media',
      of: [{ type: 'beforeAfterPair' }],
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
      name: 'testimonial',
      type: 'reference',
      to: [{ type: 'testimonial' }],
      group: 'content',
    }),
    defineField({ name: 'featured', type: 'boolean', initialValue: false, group: 'content' }),
    defineField({ name: 'seo', type: 'seo', group: 'seo' }),
  ],
  orderings: [
    { title: 'Newest first', name: 'completedDesc', by: [{ field: 'completedAt', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'roomType', media: 'coverImage' },
  },
})
