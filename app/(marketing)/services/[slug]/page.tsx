import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { sanityFetch } from '@/lib/sanity/fetch'
import {
  serviceBySlugQuery,
  serviceSlugsQuery,
} from '@/lib/sanity/queries'
import { urlFor } from '@/lib/sanity/image'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { ProcessSteps } from '@/components/sections/ProcessSteps'
import { GalleryGrid } from '@/components/sections/GalleryGrid'
import { RelatedServices } from '@/components/sections/RelatedServices'
import { TestimonialsCarousel } from '@/components/sections/TestimonialsCarousel'
import { PortableTextRenderer } from '@/components/seo/PortableTextRenderer'
import { ServiceJsonLd } from '@/components/seo/JsonLd'
import type { ServiceDetail } from '@/lib/sanity/types'

export const revalidate = 300

export async function generateStaticParams() {
  const slugs = await sanityFetch<string[]>({
    query: serviceSlugsQuery,
    revalidate: false,
  })
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = await sanityFetch<ServiceDetail | null>({
    query: serviceBySlugQuery,
    params: { slug },
    tags: [`service:${slug}`],
  })
  if (!service) return {}
  const title = service.seo?.title || service.title
  const description = service.seo?.description || service.shortDescription
  const ogImage = service.seo?.ogImage || service.heroImage
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: ogImage?.asset ? [urlFor(ogImage).width(1200).height(630).url()] : undefined,
    },
    robots: service.seo?.noIndex ? { index: false, follow: false } : undefined,
  }
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = await sanityFetch<ServiceDetail | null>({
    query: serviceBySlugQuery,
    params: { slug },
    tags: [`service:${slug}`],
  })
  if (!service) notFound()

  return (
    <>
      <ServiceJsonLd service={service} />

      {/* Hero */}
      <section className="relative h-[55vh] min-h-[400px] sm:h-[65vh]">
        {service.heroImage?.asset && (
          <Image
            src={urlFor(service.heroImage).width(1920).height(1080).url()}
            alt={service.heroImage.alt || service.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/70 to-charcoal-950/20" />
        <Container className="relative z-10 h-full flex items-end pb-10 sm:pb-14">
          <div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-xs sm:text-sm text-charcoal-200 hover:text-white mb-3"
            >
              ← All Services
            </Link>
            <p className="text-brand-red font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm">
              {service.category}
            </p>
            <h1 className="mt-2 text-display-2 font-bold text-white">{service.title}</h1>
          </div>
        </Container>
      </section>

      {/* Body + sticky CTA card */}
      <Container className="py-14 sm:py-16 lg:py-20 grid gap-10 lg:grid-cols-3 lg:gap-16">
        <article className="lg:col-span-2">
          <p className="text-lg sm:text-xl text-charcoal-700 leading-relaxed">
            {service.shortDescription}
          </p>
          <div className="mt-8">
            <PortableTextRenderer value={service.body} />
          </div>
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start rounded-2xl bg-charcoal-950 p-6 sm:p-8 text-white shadow-xl">
          <h3 className="text-xl sm:text-2xl font-bold">Ready to get started?</h3>
          {service.pricingNote && (
            <p className="mt-2 text-sm sm:text-base text-charcoal-300">{service.pricingNote}</p>
          )}
          <ul className="mt-5 space-y-2.5 text-sm text-charcoal-200">
            {[
              'Free, no-obligation estimate',
              'Licensed & insured',
              'Transparent pricing',
              'Quality guaranteed',
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-red" />
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3">
            <Button asChild variant="brand" size="lg" full>
              <Link href={`/contact?type=quote&service=${service.slug.current}`}>
                Get a Free Quote <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outlineLight" size="lg" full>
              <Link href="/contact?type=consultation">Book Consultation</Link>
            </Button>
          </div>
        </aside>
      </Container>

      {service.processSteps && service.processSteps.length > 0 && (
        <ProcessSteps steps={service.processSteps} />
      )}

      {service.gallery && service.gallery.length > 0 && (
        <section className="py-14 sm:py-16 lg:py-20 bg-white">
          <Container>
            <h2 className="text-display-3 font-bold text-charcoal-950 mb-8 sm:mb-10">
              Recent work
            </h2>
            <GalleryGrid images={service.gallery} />
          </Container>
        </section>
      )}

      {service.testimonials && service.testimonials.length > 0 && (
        <TestimonialsCarousel testimonials={service.testimonials} />
      )}

      {service.relatedServices && service.relatedServices.length > 0 && (
        <RelatedServices services={service.relatedServices} />
      )}
    </>
  )
}
