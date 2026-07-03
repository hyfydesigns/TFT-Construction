import type { SchemaTypeDefinition } from 'sanity'

import { service } from './documents/service'
import { project } from './documents/project'
import { testimonial } from './documents/testimonial'
import { post } from './documents/post'
import { siteSettings } from './documents/siteSettings'
import { lead } from './documents/lead'
import { seo } from './objects/seo'
import { processStep } from './objects/processStep'
import { beforeAfterPair } from './objects/beforeAfterPair'
import { trustBadge } from './objects/trustBadge'
import { hoursEntry } from './objects/hoursEntry'

export const schemaTypes: SchemaTypeDefinition[] = [
  service,
  project,
  testimonial,
  post,
  siteSettings,
  lead,
  seo,
  processStep,
  beforeAfterPair,
  trustBadge,
  hoursEntry,
]
