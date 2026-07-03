import type { MetadataRoute } from 'next'
import { sanityFetch } from '@/lib/sanity/fetch'
import { sitemapQuery } from '@/lib/sanity/queries'
import { absoluteUrl } from '@/lib/utils'

interface SitemapPayload {
  services: Array<{ slug: string; _updatedAt: string }>
  projects: Array<{ slug: string; _updatedAt: string }>
  posts: Array<{ slug: string; _updatedAt: string }>
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await sanityFetch<SitemapPayload>({
    query: sitemapQuery,
    tags: ['sitemap'],
    revalidate: 3600,
  })

  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: absoluteUrl('/services'), lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: absoluteUrl('/portfolio'), lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: absoluteUrl('/about'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: absoluteUrl('/contact'), lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/blog'), lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
  ]

  const serviceRoutes: MetadataRoute.Sitemap =
    data?.services?.map((s) => ({
      url: absoluteUrl(`/services/${s.slug}`),
      lastModified: new Date(s._updatedAt),
      changeFrequency: 'monthly',
      priority: 0.8,
    })) || []

  const projectRoutes: MetadataRoute.Sitemap =
    data?.projects?.map((p) => ({
      url: absoluteUrl(`/portfolio/${p.slug}`),
      lastModified: new Date(p._updatedAt),
      changeFrequency: 'monthly',
      priority: 0.7,
    })) || []

  const postRoutes: MetadataRoute.Sitemap =
    data?.posts?.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: new Date(p._updatedAt),
      changeFrequency: 'monthly',
      priority: 0.6,
    })) || []

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...postRoutes]
}
