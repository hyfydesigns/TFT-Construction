'use client'

import { useMemo, useState } from 'react'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { ServiceCard } from '@/components/sections/ServiceCard'
import { cn } from '@/lib/utils'
import type { ServiceCard as ServiceCardType, ServiceCategory } from '@/lib/sanity/types'

const CATEGORIES: ('All' | ServiceCategory)[] = [
  'All',
  'Interior',
  'Exterior',
  'Renovation',
  'Repair',
  'Specialty',
]

export function ServicesFilterableGrid({ services }: { services: ServiceCardType[] }) {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const initial = (searchParams.get('category') as ServiceCategory | null) ?? 'All'
  const [active, setActive] = useState<'All' | ServiceCategory>(
    (CATEGORIES.includes(initial as any) ? initial : 'All') as 'All' | ServiceCategory
  )

  const filtered = useMemo(
    () => (active === 'All' ? services : services.filter((s) => s.category === active)),
    [active, services]
  )

  const handleFilter = (cat: 'All' | ServiceCategory) => {
    setActive(cat)
    const url = cat === 'All' ? pathname : `${pathname}?category=${cat}`
    router.replace(url, { scroll: false })
  }

  return (
    <div>
      {/* Filter row — horizontal scroll on mobile, no wrap */}
      <div
        role="tablist"
        aria-label="Filter services by category"
        className="flex gap-2 overflow-x-auto pb-3 -mx-1 px-1 no-scrollbar sm:flex-wrap sm:overflow-visible"
      >
        {CATEGORIES.map((cat) => {
          const isActive = active === cat
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={isActive}
              onClick={() => handleFilter(cat)}
              className={cn(
                'shrink-0 rounded-full px-4 py-2 text-sm font-semibold border transition-colors min-h-[40px]',
                isActive
                  ? 'bg-brand-red text-white border-brand-red'
                  : 'bg-white text-charcoal-800 border-charcoal-200 hover:border-brand-red hover:text-brand-red'
              )}
            >
              {cat}
            </button>
          )
        })}
      </div>

      <div className="mt-6 sm:mt-8 grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((service) => (
          <ServiceCard key={service._id} service={service} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-16 text-center text-charcoal-500">
          <p className="text-base">No services in that category yet.</p>
        </div>
      )}
    </div>
  )
}
