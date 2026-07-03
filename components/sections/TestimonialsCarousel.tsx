'use client'

import { Star, Quote } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { cn } from '@/lib/utils'
import type { TestimonialCard } from '@/lib/sanity/types'

/**
 * Horizontal snap scroll carousel — no JS carousel library needed.
 * Native scroll = butter-smooth on mobile, keyboard-accessible.
 */
export function TestimonialsCarousel({ testimonials }: { testimonials: TestimonialCard[] }) {
  if (!testimonials?.length) return null

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-charcoal-50">
      <Container>
        <SectionHeading
          eyebrow="Client Reviews"
          title="Homeowners trust us — here's why"
          description="Real feedback from Houston-area homeowners."
        />
      </Container>

      <div className="mt-10 sm:mt-12 relative">
        <div
          role="region"
          aria-label="Client testimonials"
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 sm:gap-6 sm:scroll-px-8 sm:px-8 no-scrollbar [justify-content:safe_center]"
        >
          {testimonials.map((t) => (
            <TestimonialItem key={t._id} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialItem({ testimonial }: { testimonial: TestimonialCard }) {
  const rating = Math.max(0, Math.min(5, testimonial.rating ?? 5))
  return (
    <article className="snap-start shrink-0 w-[85vw] max-w-md sm:w-[420px] flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-8 shadow-card ring-1 ring-charcoal-100">
      <div>
        <Quote className="h-8 w-8 text-brand-red/30" aria-hidden="true" />
        <div className="mt-3 flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={cn(
                'h-4 w-4',
                i < rating ? 'fill-brand-red text-brand-red' : 'text-charcoal-200'
              )}
              aria-hidden="true"
            />
          ))}
        </div>
        <blockquote className="mt-4 text-base sm:text-lg text-charcoal-800 leading-relaxed">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>
      </div>
      <footer className="mt-6 pt-4 border-t border-charcoal-100">
        <p className="font-bold text-charcoal-950">{testimonial.clientName}</p>
        {testimonial.clientLocation && (
          <p className="text-sm text-charcoal-500">{testimonial.clientLocation}</p>
        )}
      </footer>
    </article>
  )
}
