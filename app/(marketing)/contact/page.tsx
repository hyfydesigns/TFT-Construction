import type { Metadata } from 'next'
import Link from 'next/link'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { Suspense } from 'react'
import { sanityFetch } from '@/lib/sanity/fetch'
import { siteSettingsQuery, allServicesQuery } from '@/lib/sanity/queries'
import { Container } from '@/components/ui/container'
import { ContactTabs } from '@/components/forms/ContactTabs'
import { formatPhone, telHref } from '@/lib/utils'
import type { SiteSettings, ServiceCard } from '@/lib/sanity/types'

export const revalidate = 600

export const metadata: Metadata = {
  title: 'Contact & Free Quote',
  description:
    'Get a free quote or book a consultation with The Finishing Touch Contracting Services in Houston, TX.',
}

export default async function ContactPage() {
  const [settings, services] = await Promise.all([
    sanityFetch<SiteSettings>({ query: siteSettingsQuery, tags: ['siteSettings'] }),
    sanityFetch<ServiceCard[]>({ query: allServicesQuery, tags: ['service'] }),
  ])

  return (
    <>
      <section className="bg-charcoal-950 text-white py-14 sm:py-20">
        <Container>
          <p className="text-brand-red font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">
            Get in touch
          </p>
          <h1 className="text-display-2 font-bold max-w-3xl">
            Let&apos;s talk about your project
          </h1>
          <p className="mt-4 max-w-xl text-base sm:text-lg text-charcoal-300">
            Free quotes and consultations. We usually respond within one business day.
          </p>
        </Container>
      </section>

      <Container className="py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Info column */}
          <aside className="lg:col-span-2 space-y-6">
            <ContactMethod
              icon={Phone}
              title="Call or Text"
              content={
                settings?.phone ? (
                  <Link href={telHref(settings.phone)} className="hover:text-brand-red">
                    {formatPhone(settings.phone)}
                  </Link>
                ) : (
                  'Coming soon'
                )
              }
            />
            <ContactMethod
              icon={Mail}
              title="Email"
              content={
                settings?.email ? (
                  <Link
                    href={`mailto:${settings.email}`}
                    className="hover:text-brand-red break-all"
                  >
                    {settings.email}
                  </Link>
                ) : (
                  'Coming soon'
                )
              }
            />
            {settings?.address && (settings.address.city || settings.address.street) && (
              <ContactMethod
                icon={MapPin}
                title="Service Area"
                content={
                  <>
                    {settings.address.street && <>{settings.address.street}<br /></>}
                    {[settings.address.city, settings.address.state, settings.address.zip]
                      .filter(Boolean)
                      .join(', ')}
                    {settings.serviceAreas && settings.serviceAreas.length > 0 && (
                      <span className="block mt-1 text-sm text-charcoal-500">
                        Serving: {settings.serviceAreas.join(', ')}
                      </span>
                    )}
                  </>
                }
              />
            )}
            {settings?.hoursOfOperation && settings.hoursOfOperation.length > 0 && (
              <ContactMethod
                icon={Clock}
                title="Hours"
                content={
                  <ul className="space-y-1 text-sm">
                    {settings.hoursOfOperation.map((h) => (
                      <li key={h.day} className="flex justify-between gap-4">
                        <span className="font-semibold text-charcoal-900">{h.day}</span>
                        <span className="text-charcoal-600">{h.hours}</span>
                      </li>
                    ))}
                  </ul>
                }
              />
            )}
          </aside>

          {/* Form column */}
          <div className="lg:col-span-3">
            <Suspense fallback={<div className="h-96 animate-pulse bg-charcoal-50 rounded-2xl" />}>
              <ContactTabs
                services={services?.map((s) => ({ title: s.title, slug: s.slug }))}
              />
            </Suspense>
          </div>
        </div>
      </Container>
    </>
  )
}

function ContactMethod({
  icon: Icon,
  title,
  content,
}: {
  icon: React.ElementType
  title: string
  content: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-red/10 text-brand-red">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-charcoal-500">
          {title}
        </h3>
        <div className="mt-1 text-base text-charcoal-900">{content}</div>
      </div>
    </div>
  )
}
