import { urlFor } from '@/lib/sanity/image'
import { absoluteUrl } from '@/lib/utils'
import type { SiteSettings, ServiceDetail } from '@/lib/sanity/types'

interface LdProps {
  data: Record<string, unknown>
}

function JsonLdScript({ data }: LdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export function LocalBusinessJsonLd({ settings }: { settings?: SiteSettings | null }) {
  if (!settings) return null
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    name: settings.businessName,
    description: settings.tagline,
    url: absoluteUrl('/'),
    telephone: settings.phone,
    email: settings.email,
    priceRange: '$$',
    areaServed: settings.serviceAreas?.map((area) => ({ '@type': 'City', name: area })),
    address:
      settings.address && (settings.address.city || settings.address.street)
        ? {
            '@type': 'PostalAddress',
            streetAddress: settings.address.street,
            addressLocality: settings.address.city,
            addressRegion: settings.address.state,
            postalCode: settings.address.zip,
            addressCountry: 'US',
          }
        : undefined,
    image: settings.heroImage?.asset
      ? urlFor(settings.heroImage).width(1200).height(630).url()
      : undefined,
    sameAs: [
      settings.social?.facebook,
      settings.social?.instagram,
      settings.social?.google,
    ].filter(Boolean),
    openingHoursSpecification: settings.hoursOfOperation?.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.day,
      // Free-text hours; consumers usually accept this.
      opens: h.hours,
    })),
  }
  return <JsonLdScript data={data} />
}

export function ServiceJsonLd({ service }: { service: ServiceDetail }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.shortDescription,
    serviceType: service.category,
    provider: {
      '@type': 'GeneralContractor',
      name: 'The Finishing Touch Contracting Services',
      url: absoluteUrl('/'),
    },
    areaServed: { '@type': 'City', name: 'Houston' },
    url: absoluteUrl(`/services/${service.slug.current}`),
    image: service.heroImage?.asset
      ? urlFor(service.heroImage).width(1200).height(630).url()
      : undefined,
  }
  return <JsonLdScript data={data} />
}
