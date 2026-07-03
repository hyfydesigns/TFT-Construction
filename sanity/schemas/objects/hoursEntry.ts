import { defineType, defineField } from 'sanity'

export const hoursEntry = defineType({
  name: 'hoursEntry',
  title: 'Hours Entry',
  type: 'object',
  fields: [
    defineField({
      name: 'day',
      type: 'string',
      options: {
        list: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'hours', type: 'string', description: 'e.g. "8:00 AM – 6:00 PM" or "Closed"' }),
  ],
  preview: { select: { title: 'day', subtitle: 'hours' } },
})
