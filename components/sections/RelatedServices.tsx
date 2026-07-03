import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { ServiceCard } from '@/components/sections/ServiceCard'
import type { ServiceCard as ServiceCardType } from '@/lib/sanity/types'

export function RelatedServices({ services }: { services: ServiceCardType[] }) {
  if (!services?.length) return null

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <Container>
        <SectionHeading
          eyebrow="You may also need"
          title="Related services"
          description="Other services often paired with this one."
        />
        <div className="mt-10 grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s._id} service={s} />
          ))}
        </div>
      </Container>
    </section>
  )
}
