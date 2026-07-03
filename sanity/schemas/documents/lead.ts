import { defineType, defineField } from 'sanity'
import { Inbox } from 'lucide-react'

export const lead = defineType({
  name: 'lead',
  title: 'Lead',
  type: 'document',
  icon: Inbox,
  readOnly: false,
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'email', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'phone', type: 'string' }),
    defineField({
      name: 'type',
      type: 'string',
      options: {
        list: [
          { title: 'Quote request', value: 'quote' },
          { title: 'Consultation', value: 'consultation' },
          { title: 'General inquiry', value: 'general' },
        ],
      },
      initialValue: 'quote',
    }),
    defineField({ name: 'serviceInterest', type: 'string' }),
    defineField({ name: 'message', type: 'text', rows: 4 }),
    defineField({ name: 'source', type: 'string', description: 'Form or referrer key' }),
    defineField({ name: 'submittedAt', type: 'datetime' }),
    defineField({
      name: 'status',
      type: 'string',
      options: {
        list: ['New', 'Contacted', 'Quoted', 'Won', 'Lost'],
        layout: 'radio',
      },
      initialValue: 'New',
    }),
    defineField({ name: 'notes', type: 'text', rows: 3 }),
  ],
  orderings: [
    { title: 'Newest', name: 'newest', by: [{ field: 'submittedAt', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'name', subtitle: 'type', description: 'submittedAt' },
    prepare: ({ title, subtitle }) => ({ title, subtitle: subtitle ? `[${subtitle}]` : '' }),
  },
})
