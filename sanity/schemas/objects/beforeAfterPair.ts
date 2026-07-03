import { defineType, defineField } from 'sanity'

export const beforeAfterPair = defineType({
  name: 'beforeAfterPair',
  title: 'Before / After Pair',
  type: 'object',
  fields: [
    defineField({
      name: 'before',
      type: 'image',
      options: { hotspot: true },
      validation: (r) => r.required(),
      fields: [{ name: 'alt', type: 'string', title: 'Alt text' }],
    }),
    defineField({
      name: 'after',
      type: 'image',
      options: { hotspot: true },
      validation: (r) => r.required(),
      fields: [{ name: 'alt', type: 'string', title: 'Alt text' }],
    }),
    defineField({ name: 'caption', type: 'string' }),
  ],
  preview: {
    select: { title: 'caption', media: 'after' },
    prepare: ({ title, media }) => ({ title: title || 'Before / After', media }),
  },
})
