import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin, Calendar } from 'lucide-react'
import { sanityFetch } from '@/lib/sanity/fetch'
import { projectBySlugQuery, projectSlugsQuery } from '@/lib/sanity/queries'
import { urlFor } from '@/lib/sanity/image'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { GalleryGrid } from '@/components/sections/GalleryGrid'
import { BeforeAfterSlider } from '@/components/portfolio/BeforeAfterSlider'
import type { ProjectDetail } from '@/lib/sanity/types'

export const revalidate = 300

export async function generateStaticParams() {
  const slugs = await sanityFetch<string[]>({
    query: projectSlugsQuery,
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
  const project = await sanityFetch<ProjectDetail | null>({
    query: projectBySlugQuery,
    params: { slug },
    tags: [`project:${slug}`],
  })
  if (!project) return {}
  const title = project.seo?.title || project.title
  const description = project.seo?.description || project.summary
  const ogImage = project.seo?.ogImage || project.coverImage
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: ogImage?.asset ? [urlFor(ogImage).width(1200).height(630).url()] : undefined,
    },
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = await sanityFetch<ProjectDetail | null>({
    query: projectBySlugQuery,
    params: { slug },
    tags: [`project:${slug}`],
  })
  if (!project) notFound()

  const completed = project.completedAt
    ? new Date(project.completedAt).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      })
    : null

  return (
    <>
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[380px] sm:h-[65vh]">
        {project.coverImage?.asset && (
          <Image
            src={urlFor(project.coverImage).width(1920).height(1080).url()}
            alt={project.coverImage.alt || project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/60 to-charcoal-950/20" />
        <Container className="relative z-10 h-full flex items-end pb-10 sm:pb-14">
          <div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1 text-xs sm:text-sm text-charcoal-200 hover:text-white mb-3"
            >
              ← All Projects
            </Link>
            {project.roomType && (
              <p className="text-brand-red font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm">
                {project.roomType}
              </p>
            )}
            <h1 className="mt-2 text-display-2 font-bold text-white">{project.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-charcoal-300">
              {project.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" /> {project.location}
                </span>
              )}
              {completed && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" /> {completed}
                </span>
              )}
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-16 lg:py-20">
        {project.summary && (
          <p className="max-w-3xl text-lg sm:text-xl text-charcoal-700 leading-relaxed">
            {project.summary}
          </p>
        )}

        {project.services && project.services.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {project.services.map((s) => (
              <Link
                key={s._id}
                href={`/services/${s.slug.current}`}
                className="rounded-full border border-charcoal-200 bg-white px-4 py-2 text-sm font-semibold text-charcoal-800 hover:border-brand-red hover:text-brand-red transition-colors"
              >
                {s.title}
              </Link>
            ))}
          </div>
        )}
      </Container>

      {project.beforeAfter && project.beforeAfter.length > 0 && (
        <section className="bg-charcoal-50 py-14 sm:py-16 lg:py-20">
          <Container>
            <h2 className="text-display-3 font-bold text-charcoal-950 mb-8 sm:mb-10">
              Before &amp; After
            </h2>
            <div className="grid gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12">
              {project.beforeAfter.map((pair, i) => (
                <BeforeAfterSlider key={pair._key || i} pair={pair} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {project.gallery && project.gallery.length > 0 && (
        <section className="py-14 sm:py-16 lg:py-20 bg-white">
          <Container>
            <h2 className="text-display-3 font-bold text-charcoal-950 mb-8 sm:mb-10">Gallery</h2>
            <GalleryGrid images={project.gallery} />
          </Container>
        </section>
      )}

      {project.testimonial && (
        <section className="py-14 sm:py-16 lg:py-20 bg-charcoal-950 text-white">
          <Container>
            <blockquote className="mx-auto max-w-3xl text-center">
              <p className="text-2xl sm:text-3xl font-bold leading-snug">
                &ldquo;{project.testimonial.quote}&rdquo;
              </p>
              <footer className="mt-6 text-charcoal-300 text-sm">
                — {project.testimonial.clientName}
                {project.testimonial.clientLocation && `, ${project.testimonial.clientLocation}`}
              </footer>
            </blockquote>
          </Container>
        </section>
      )}

      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <Container>
          <div className="text-center">
            <h3 className="text-display-3 font-bold text-charcoal-950">Like what you see?</h3>
            <p className="mt-3 text-base sm:text-lg text-charcoal-600">
              Let&apos;s talk about your project.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
              <Button asChild variant="brand" size="lg">
                <Link href="/contact?type=quote">
                  Get Free Quote <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/portfolio">See more projects</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
