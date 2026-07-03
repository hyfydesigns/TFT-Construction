import { sanityFetch } from '@/lib/sanity/fetch'
import { homepageQuery } from '@/lib/sanity/queries'
import { Hero } from '@/components/sections/Hero'
import { TrustBadges } from '@/components/sections/TrustBadges'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { PortfolioHighlights } from '@/components/sections/PortfolioHighlights'
import { TestimonialsCarousel } from '@/components/sections/TestimonialsCarousel'
import { CTASection } from '@/components/sections/CTASection'
import { LocalBusinessJsonLd } from '@/components/seo/JsonLd'
import type { HomepageData } from '@/lib/sanity/types'

export const revalidate = 300

export default async function HomePage() {
  const data = await sanityFetch<HomepageData>({
    query: homepageQuery,
    tags: ['homepage', 'service', 'project', 'testimonial', 'siteSettings'],
  })

  return (
    <>
      <LocalBusinessJsonLd settings={data?.settings} />
      <Hero
        headline={data?.settings?.heroHeadline}
        subhead={data?.settings?.heroSubhead}
        image={data?.settings?.heroImage}
        phone={data?.settings?.phone}
      />
      <TrustBadges badges={data?.settings?.trustBadges} />
      <ServicesGrid services={data?.featuredServices ?? []} />
      <PortfolioHighlights projects={data?.featuredProjects ?? []} />
      <TestimonialsCarousel testimonials={data?.testimonials ?? []} />
      <CTASection phone={data?.settings?.phone} />
    </>
  )
}
