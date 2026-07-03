import { defineType, defineField } from 'sanity'

export const processStep = defineType({
  name: 'processStep',
  title: 'Process Step',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
    defineField({
      name: 'icon',
      type: 'string',
      description: 'lucide-react icon name (e.g. "ClipboardCheck", "Hammer", "Sparkles")',
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'description' },
  },
})
