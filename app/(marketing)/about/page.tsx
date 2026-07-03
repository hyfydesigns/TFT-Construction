import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Award, Users, Sparkles, Shield } from 'lucide-react'
import { sanityFetch } from '@/lib/sanity/fetch'
import { siteSettingsQuery } from '@/lib/sanity/queries'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/ui/section-heading'
import type { SiteSettings } from '@/lib/sanity/types'

export const revalidate = 600

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Meet The Finishing Touch — a Houston general contractor built on craftsmanship, honesty, and detail.',
}

const VALUES = [
  {
    icon: Award,
    title: 'Craftsmanship',
    body: 'We measure twice, cut once, and finish with the same care we&apos;d want in our own home.',
  },
  {
    icon: Shield,
    title: 'Trust',
    body: 'Fully licensed and insured. Transparent quotes with no hidden fees or surprises.',
  },
  {
    icon: Users,
    title: 'Communication',
    body: "You'll always know what's happening. We answer the phone and show up when we say we will.",
  },
  {
    icon: Sparkles,
    title: 'Finishing Touch',
    body: 'The details others skip. That&apos;s where our name — and reputation — comes from.',
  },
]

export default async function AboutPage() {
  const settings = await sanityFetch<SiteSettings>({
    query: siteSettingsQuery,
    tags: ['siteSettings'],
  })

  return (
    <>
      <section className="bg-charcoal-950 text-white py-16 sm:py-20 lg:py-28">
        <Container>
          <p className="text-brand-red font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">
            About Us
          </p>
          <h1 className="text-display-1 font-bold max-w-4xl">
            Built on craft, honesty, and detail.
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-charcoal-300 leading-relaxed">
            {settings?.tagline || 'Turn imperfections into perfections.'} That&apos;s not just a
            tagline — it&apos;s how we approach every project we take on in the Houston area.
          </p>
        </Container>
      </section>

      <Container className="py-14 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Our Story" title="Local. Family-minded. Detail-driven." />
            <div className="mt-6 space-y-4 text-base sm:text-lg text-charcoal-700 leading-relaxed">
              <p>
                The Finishing Touch Contracting Services was founded on a simple belief:
                homeowners deserve a general contractor they can actually trust. One who shows up,
                does the work right, and sweats the details that make a house feel finished.
              </p>
              <p>
                From full-scale renovations to careful repair work, we bring the same standard to
                every job — because in this trade, your reputation is built one project at a time.
              </p>
              <p>
                We&apos;re proud to serve Houston and the surrounding communities, one home at a
                time.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 self-start">
            {[
              { number: '15+', label: 'Years Experience' },
              { number: '500+', label: 'Projects Completed' },
              { number: '100%', label: 'Licensed & Insured' },
              { number: '5.0★', label: 'Google Rating' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-charcoal-50 p-6 sm:p-8 text-center ring-1 ring-charcoal-100"
              >
                <div className="text-3xl sm:text-4xl font-bold text-brand-red">{stat.number}</div>
                <p className="mt-2 text-sm text-charcoal-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <section className="bg-charcoal-50 py-14 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="What we stand for"
            title="Values that show up on every jobsite"
            align="center"
          />
          <ul className="mt-10 sm:mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <li
                key={v.title}
                className="rounded-2xl bg-white p-6 sm:p-7 shadow-card ring-1 ring-charcoal-100"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-red/10 text-brand-red">
                  <v.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-charcoal-950">{v.title}</h3>
                <p
                  className="mt-2 text-sm text-charcoal-600 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: v.body }}
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="py-14 sm:py-20">
        <div className="rounded-2xl bg-charcoal-950 p-8 sm:p-12 text-center">
          <h2 className="text-display-3 font-bold text-white">
            Ready to talk about your project?
          </h2>
          <p className="mt-3 text-charcoal-300">Free consultations. No pressure.</p>
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
            <Button asChild variant="brand" size="lg">
              <Link href="/contact?type=quote">
                Get Free Quote <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outlineLight" size="lg">
              <Link href="/portfolio">See our work</Link>
            </Button>
          </div>
        </div>
      </Container>
    </>
  )
}
