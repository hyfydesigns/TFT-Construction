'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { urlFor } from '@/lib/sanity/image'
import { cn } from '@/lib/utils'
import type { ProjectCard } from '@/lib/sanity/types'

export function PortfolioFilterableGrid({ projects }: { projects: ProjectCard[] }) {
  const roomTypes = useMemo(() => {
    const set = new Set<string>()
    projects.forEach((p) => p.roomType && set.add(p.roomType))
    return ['All', ...Array.from(set).sort()]
  }, [projects])

  const [active, setActive] = useState<string>('All')

  const filtered = useMemo(
    () => (active === 'All' ? projects : projects.filter((p) => p.roomType === active)),
    [active, projects]
  )

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter portfolio by room"
        className="flex gap-2 overflow-x-auto pb-3 no-scrollbar sm:flex-wrap sm:overflow-visible"
      >
        {roomTypes.map((room) => {
          const isActive = active === room
          return (
            <button
              key={room}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(room)}
              className={cn(
                'shrink-0 rounded-full px-4 py-2 text-sm font-semibold border transition-colors min-h-[40px]',
                isActive
                  ? 'bg-brand-red text-white border-brand-red'
                  : 'bg-white text-charcoal-800 border-charcoal-200 hover:border-brand-red hover:text-brand-red'
              )}
            >
              {room}
            </button>
          )
        })}
      </div>

      <div className="mt-6 sm:mt-8 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <Link
            key={project._id}
            href={`/portfolio/${project.slug.current}`}
            className="group relative overflow-hidden rounded-2xl bg-charcoal-900"
          >
            <div className="relative aspect-[4/5] sm:aspect-[4/3]">
              {project.coverImage?.asset && (
                <Image
                  src={urlFor(project.coverImage).width(800).height(600).url()}
                  alt={project.coverImage.alt || project.title}
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/30 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5">
              {project.roomType && (
                <span className="inline-block text-[10px] uppercase tracking-widest text-brand-red font-bold mb-1">
                  {project.roomType}
                </span>
              )}
              <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-brand-red transition-colors">
                {project.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-charcoal-500">No projects in this category yet.</p>
      )}
    </div>
  )
}
