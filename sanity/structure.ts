import type { StructureResolver } from 'sanity/structure'
import { Cog, Wrench, ImageIcon, MessageSquareQuote, FileText, Inbox } from 'lucide-react'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Site Settings')
        .icon(Cog)
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
        ),
      S.divider(),
      S.documentTypeListItem('service').title('Services').icon(Wrench),
      S.documentTypeListItem('project').title('Portfolio Projects').icon(ImageIcon),
      S.documentTypeListItem('testimonial').title('Testimonials').icon(MessageSquareQuote),
      S.documentTypeListItem('post').title('Blog Posts').icon(FileText),
      S.divider(),
      S.documentTypeListItem('lead').title('Leads').icon(Inbox),
    ])
