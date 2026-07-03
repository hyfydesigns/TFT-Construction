import { defineType, defineField } from 'sanity'

export const trustBadge = defineType({
  name: 'trustBadge',
  title: 'Trust Badge',
  type: 'object',
  fields: [
    defineField({ name: 'label', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'icon', type: 'image', options: { hotspot: false } }),
    defineField({ name: 'sublabel', type: 'string', description: 'Optional small text under label' }),
  ],
})
