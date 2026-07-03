import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { ServiceCard } from '@/components/sections/ServiceCard'
import { Button } from '@/components/ui/button'
import type { ServiceCard as ServiceCardType } from '@/lib/sanity/types'

export function ServicesGrid({
  services,
  eyebrow = 'What we do',
  title = 'Full-service general contracting',
  description = 'From detailed finishing work to full-scale renovations — one team, start to finish.',
  showAllLink = true,
}: {
  services: ServiceCardType[]
  eyebrow?: string
  title?: string
  description?: string
  showAllLink?: boolean
}) {
  if (!services?.length) return null

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />

        <div className="mt-10 sm:mt-12 grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service._id} service={service} />
          ))}
        </div>

        {showAllLink && (
          <div className="mt-10 flex justify-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/services">
                View all services <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        )}
      </Container>
    </section>
  )
}
