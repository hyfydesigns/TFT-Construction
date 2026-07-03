import type { PortableTextBlock } from '@portabletext/react'

export interface SanityImageAsset {
  _ref?: string
  _id?: string
  url?: string
  metadata?: { dimensions?: { width: number; height: number } }
}

export interface SanityImage {
  asset?: SanityImageAsset
  alt?: string
  hotspot?: { x: number; y: number }
  crop?: unknown
  _key?: string
}

export interface Slug {
  current: string
}

export interface Seo {
  title?: string
  description?: string
  ogImage?: SanityImage
  noIndex?: boolean
}

export interface TrustBadge {
  label: string
  sublabel?: string
  icon?: SanityImage
}

export interface HoursEntry {
  day: string
  hours: string
}

export interface SiteSettings {
  businessName: string
  tagline?: string
  logo?: SanityImage
  phone?: string
  email?: string
  address?: {
    street?: string
    city?: string
    state?: string
    zip?: string
  }
  serviceAreas?: string[]
  hoursOfOperation?: HoursEntry[]
  social?: {
    facebook?: string
    instagram?: string
    google?: string
  }
  heroHeadline?: string
  heroSubhead?: string
  heroImage?: SanityImage
  trustBadges?: TrustBadge[]
  defaultSeo?: Seo
}

export type ServiceCategory = 'Interior' | 'Exterior' | 'Renovation' | 'Repair' | 'Specialty'

export interface ServiceCard {
  _id: string
  title: string
  slug: Slug
  shortDescription: string
  heroImage: SanityImage
  category: ServiceCategory
  pricingNote?: string
}

export interface ProcessStep {
  title: string
  description?: string
  icon?: string
  _key?: string
}

export interface ProjectCard {
  _id: string
  title: string
  slug: Slug
  summary?: string
  coverImage: SanityImage
  roomType?: string
  completedAt?: string
  featured?: boolean
  services?: Array<{ _id: string; title: string; slug: Slug }>
  serviceTitle?: string
}

export interface TestimonialCard {
  _id: string
  clientName: string
  clientLocation?: string
  quote: string
  rating?: number
}

export interface ServiceDetail extends ServiceCard {
  gallery?: SanityImage[]
  body?: PortableTextBlock[]
  processSteps?: ProcessStep[]
  relatedServices?: ServiceCard[]
  projects?: ProjectCard[]
  testimonials?: TestimonialCard[]
  seo?: Seo
}

export interface BeforeAfterPair {
  before: SanityImage
  after: SanityImage
  caption?: string
  _key?: string
}

export interface ProjectDetail extends ProjectCard {
  location?: string
  beforeAfter?: BeforeAfterPair[]
  gallery?: SanityImage[]
  testimonial?: TestimonialCard
  seo?: Seo
}

export interface Post {
  _id: string
  title: string
  slug: Slug
  excerpt?: string
  coverImage?: SanityImage
  publishedAt?: string
  author?: string
  body?: PortableTextBlock[]
  seo?: Seo
}

export interface HomepageData {
  settings: SiteSettings
  featuredServices: ServiceCard[]
  featuredProjects: ProjectCard[]
  testimonials: TestimonialCard[]
}
