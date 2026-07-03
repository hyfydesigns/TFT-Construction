import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { formatPhone, telHref } from '@/lib/utils'

export function CTASection({ phone }: { phone?: string }) {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <Container>
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-charcoal-950 px-6 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          {/* Decorative red glow */}
          <div
            aria-hidden="true"
            className="absolute -top-32 -right-32 h-64 w-64 rounded-full bg-brand-red/40 blur-3xl"
          />
          <div className="relative max-w-2xl">
            <p className="text-brand-red font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">
              Ready to start?
            </p>
            <h2 className="text-display-3 font-bold text-white">
              Let&apos;s bring your project to life.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-charcoal-300">
              Free consultations. Detailed estimates. No pressure. Just honest craftsmanship
              from a team that&apos;s been serving Houston homeowners for years.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Button asChild variant="brand" size="lg" className="w-full sm:w-auto">
                <Link href="/contact?type=quote">
                  Get Free Quote <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              {phone && (
                <Button asChild variant="outlineLight" size="lg" className="w-full sm:w-auto">
                  <Link href={telHref(phone)}>
                    <Phone className="h-5 w-5" />
                    {formatPhone(phone)}
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
