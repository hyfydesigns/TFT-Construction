import { Suspense } from 'react'
import type { Metadata } from 'next'
import { sanityFetch } from '@/lib/sanity/fetch'
import { allServicesQuery } from '@/lib/sanity/queries'
import { Container } from '@/components/ui/container'
import { ServicesFilterableGrid } from '@/components/sections/ServicesFilterableGrid'
import type { ServiceCard } from '@/lib/sanity/types'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore our full range of general contracting services in Houston — interior finishing, exterior work, renovations, and repairs.',
}

export default async function ServicesPage() {
  const services = await sanityFetch<ServiceCard[]>({
    query: allServicesQuery,
    tags: ['service'],
  })

  return (
    <Container className="py-14 sm:py-20 lg:py-24">
      <header className="mb-10 sm:mb-12 max-w-3xl">
        <p className="text-brand-red font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">
          Our Services
        </p>
        <h1 className="text-display-2 font-bold text-charcoal-950">
          Everything your project needs — under one roof
        </h1>
        <p className="mt-4 text-base sm:text-lg text-charcoal-600 leading-relaxed">
          From full-scale renovations to detailed finishing work, our team delivers
          craftsmanship you can rely on. Filter by category to find the service you need.
        </p>
      </header>

      <Suspense fallback={<div className="mt-8 h-96 animate-pulse rounded-xl bg-charcoal-50" />}>
        <ServicesFilterableGrid services={services} />
      </Suspense>
    </Container>
  )
}
