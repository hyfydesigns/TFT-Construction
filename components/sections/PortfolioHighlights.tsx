import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { Button } from '@/components/ui/button'
import { urlFor } from '@/lib/sanity/image'
import type { ProjectCard } from '@/lib/sanity/types'

export function PortfolioHighlights({ projects }: { projects: ProjectCard[] }) {
  if (!projects?.length) return null

  return (
    <section className="bg-charcoal-950 py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Recent Work"
          title="Craftsmanship that speaks for itself"
          description="A selection of projects we've delivered across the Houston area."
          invert
        />

        <div className="mt-10 sm:mt-12 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 6).map((project, i) => (
            <Link
              key={project._id}
              href={`/portfolio/${project.slug.current}`}
              className={
                'group relative overflow-hidden rounded-2xl bg-charcoal-900 ' +
                // First tile spans full width on mobile, wider on desktop
                (i === 0 ? 'sm:col-span-2 lg:col-span-2' : '')
              }
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/10]">
                {project.coverImage?.asset && (
                  <Image
                    src={urlFor(project.coverImage).width(1200).height(750).url()}
                    alt={project.coverImage.alt || project.title}
                    fill
                    sizes={
                      i === 0
                        ? '(min-width:1024px) 66vw, (min-width:640px) 100vw, 100vw'
                        : '(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw'
                    }
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/95 via-charcoal-950/30 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                {project.roomType && (
                  <span className="inline-block text-[10px] uppercase tracking-widest text-brand-red font-bold mb-1.5">
                    {project.roomType}
                  </span>
                )}
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white group-hover:text-brand-red transition-colors">
                  {project.title}
                </h3>
                {project.serviceTitle && (
                  <p className="text-sm text-charcoal-300 mt-1">{project.serviceTitle}</p>
                )}
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button asChild variant="outlineLight" size="lg">
            <Link href="/portfolio">
              See full portfolio <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  )
}
