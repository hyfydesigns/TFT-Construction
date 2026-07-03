import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import type { ProcessStep } from '@/lib/sanity/types'

export function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  if (!steps?.length) return null

  return (
    <section className="bg-charcoal-50 py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Our Process"
          title="How we work"
          description="Clear communication and quality at every step."
        />

        <ol className="mt-10 sm:mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li
              key={step._key || i}
              className="relative rounded-2xl bg-white p-6 sm:p-7 shadow-card ring-1 ring-charcoal-100"
            >
              <span
                aria-hidden="true"
                className="absolute -top-4 left-6 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-red text-white text-sm font-bold shadow-brand"
              >
                {i + 1}
              </span>
              <h3 className="mt-3 text-lg font-bold text-charcoal-950">{step.title}</h3>
              {step.description && (
                <p className="mt-2 text-sm text-charcoal-600 leading-relaxed">{step.description}</p>
              )}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
