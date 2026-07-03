import { groq } from 'next-sanity'

const seoFields = groq`
  seo { title, description, ogImage, noIndex }
`

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]{
  businessName,
  tagline,
  logo,
  phone,
  email,
  address,
  serviceAreas,
  hoursOfOperation,
  social,
  heroHeadline,
  heroSubhead,
  heroImage,
  trustBadges[]{
    label,
    sublabel,
    icon
  },
  defaultSeo { title, description, ogImage, noIndex }
}`

export const homepageQuery = groq`{
  "settings": ${siteSettingsQuery},
  "featuredServices": *[_type == "service" && featured == true] | order(order asc)[0...6]{
    _id, title, slug, shortDescription, heroImage, category
  },
  "featuredProjects": *[_type == "project"] | order(coalesce(completedAt, _createdAt) desc)[0...6]{
    _id, title, slug, coverImage, roomType,
    "serviceTitle": services[0]->title
  },
  "testimonials": *[_type == "testimonial" && featured == true][0...8]{
    _id, clientName, clientLocation, quote, rating
  }
}`

export const allServicesQuery = groq`*[_type == "service"] | order(category asc, order asc){
  _id, title, slug, shortDescription, heroImage, category, pricingNote
}`

export const serviceSlugsQuery = groq`*[_type == "service" && defined(slug.current)][].slug.current`

export const serviceBySlugQuery = groq`*[_type == "service" && slug.current == $slug][0]{
  _id,
  title,
  slug,
  category,
  shortDescription,
  heroImage,
  gallery[]{ ..., asset-> },
  body,
  processSteps,
  pricingNote,
  relatedServices[]->{ _id, title, slug, heroImage, shortDescription, category },
  "projects": *[_type == "project" && references(^._id)] | order(coalesce(completedAt, _createdAt) desc)[0...3]{
    _id, title, slug, coverImage, roomType
  },
  "testimonials": *[_type == "testimonial" && references(^._id)][0...4]{
    _id, clientName, clientLocation, quote, rating
  },
  ${seoFields}
}`

export const allProjectsQuery = groq`*[_type == "project"] | order(coalesce(completedAt, _createdAt) desc){
  _id, title, slug, summary, coverImage, roomType, completedAt, featured,
  "services": services[]->{ _id, title, slug }
}`

export const projectSlugsQuery = groq`*[_type == "project" && defined(slug.current)][].slug.current`

export const projectBySlugQuery = groq`*[_type == "project" && slug.current == $slug][0]{
  _id,
  title,
  slug,
  summary,
  coverImage,
  roomType,
  location,
  completedAt,
  beforeAfter,
  gallery[]{ ..., asset-> },
  "services": services[]->{ _id, title, slug },
  "testimonial": testimonial->{ clientName, clientLocation, quote, rating },
  ${seoFields}
}`

export const postSlugsQuery = groq`*[_type == "post" && defined(slug.current)][].slug.current`

export const allPostsQuery = groq`*[_type == "post"] | order(publishedAt desc){
  _id, title, slug, excerpt, coverImage, publishedAt, author
}`

export const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0]{
  _id, title, slug, coverImage, publishedAt, author, body, excerpt,
  ${seoFields}
}`

export const sitemapQuery = groq`{
  "services": *[_type == "service" && defined(slug.current)]{ "slug": slug.current, _updatedAt },
  "projects": *[_type == "project" && defined(slug.current)]{ "slug": slug.current, _updatedAt },
  "posts": *[_type == "post" && defined(slug.current)]{ "slug": slug.current, _updatedAt }
}`
