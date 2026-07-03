import { defineType, defineField } from 'sanity'
import { Cog } from 'lucide-react'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: Cog,
  groups: [
    { name: 'brand', title: 'Brand', default: true },
    { name: 'contact', title: 'Contact & Location' },
    { name: 'hero', title: 'Hero Section' },
    { name: 'seo', title: 'SEO Defaults' },
  ],
  fields: [
    defineField({
      name: 'businessName',
      type: 'string',
      group: 'brand',
      initialValue: 'The Finishing Touch Contracting Services',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'tagline',
      type: 'string',
      group: 'brand',
      initialValue: 'Turn imperfections into perfections',
    }),
    defineField({ name: 'logo', type: 'image', group: 'brand' }),
    defineField({ name: 'phone', type: 'string', group: 'contact' }),
    defineField({ name: 'email', type: 'string', group: 'contact' }),
    defineField({
      name: 'address',
      type: 'object',
      group: 'contact',
      fields: [
        { name: 'street', type: 'string' },
        { name: 'city', type: 'string', initialValue: 'Houston' },
        { name: 'state', type: 'string', initialValue: 'TX' },
        { name: 'zip', type: 'string' },
      ],
    }),
    defineField({
      name: 'serviceAreas',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'contact',
      description: 'Cities / neighborhoods served.',
    }),
    defineField({
      name: 'hoursOfOperation',
      type: 'array',
      group: 'contact',
      of: [{ type: 'hoursEntry' }],
    }),
    defineField({
      name: 'social',
      type: 'object',
      group: 'contact',
      fields: [
        { name: 'facebook', type: 'url' },
        { name: 'instagram', type: 'url' },
        { name: 'google', type: 'url', title: 'Google Business Profile' },
      ],
    }),
    defineField({ name: 'heroHeadline', type: 'string', group: 'hero' }),
    defineField({ name: 'heroSubhead', type: 'text', rows: 2, group: 'hero' }),
    defineField({
      name: 'heroImage',
      type: 'image',
      group: 'hero',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string' }],
    }),
    defineField({
      name: 'trustBadges',
      type: 'array',
      group: 'hero',
      of: [{ type: 'trustBadge' }],
      validation: (r) => r.max(6),
    }),
    defineField({ name: 'defaultSeo', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Site Settings' }) },
})
