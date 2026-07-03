import { defineType, defineField } from 'sanity'
import { MessageSquareQuote } from 'lucide-react'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  icon: MessageSquareQuote,
  fields: [
    defineField({ name: 'clientName', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'clientLocation', type: 'string' }),
    defineField({ name: 'quote', type: 'text', rows: 4, validation: (r) => r.required().max(600) }),
    defineField({
      name: 'rating',
      type: 'number',
      validation: (r) => r.min(1).max(5).integer(),
      initialValue: 5,
    }),
    defineField({ name: 'serviceRef', type: 'reference', to: [{ type: 'service' }] }),
    defineField({ name: 'projectRef', type: 'reference', to: [{ type: 'project' }] }),
    defineField({
      name: 'featured',
      type: 'boolean',
      initialValue: false,
      description: 'Show on homepage testimonials carousel.',
    }),
    defineField({ name: 'submittedAt', type: 'date' }),
  ],
  preview: {
    select: { title: 'clientName', subtitle: 'quote' },
    prepare: ({ title, subtitle }) => ({
      title,
      subtitle: subtitle ? `"${subtitle.slice(0, 80)}${subtitle.length > 80 ? '…' : ''}"` : '',
    }),
  },
})
