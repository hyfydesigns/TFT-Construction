import type { Metadata } from 'next'
import { sanityFetch } from '@/lib/sanity/fetch'
import { allProjectsQuery } from '@/lib/sanity/queries'
import { Container } from '@/components/ui/container'
import { PortfolioFilterableGrid } from '@/components/sections/PortfolioFilterableGrid'
import type { ProjectCard } from '@/lib/sanity/types'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'Recent renovation, remodel, and finishing projects completed across the Houston area.',
}

export default async function PortfolioPage() {
  const projects = await sanityFetch<ProjectCard[]>({
    query: allProjectsQuery,
    tags: ['project'],
  })

  return (
    <Container className="py-14 sm:py-20 lg:py-24">
      <header className="mb-10 sm:mb-12 max-w-3xl">
        <p className="text-brand-red font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">
          Portfolio
        </p>
        <h1 className="text-display-2 font-bold text-charcoal-950">
          Recent work across Houston
        </h1>
        <p className="mt-4 text-base sm:text-lg text-charcoal-600 leading-relaxed">
          Real projects for real homeowners. Filter by room type to see the kind of work we do.
        </p>
      </header>

      <PortfolioFilterableGrid projects={projects} />
    </Container>
  )
}
