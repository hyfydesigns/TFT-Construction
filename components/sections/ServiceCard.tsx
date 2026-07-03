import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { urlFor } from '@/lib/sanity/image'
import type { ServiceCard as ServiceCardType } from '@/lib/sanity/types'

export function ServiceCard({ service }: { service: ServiceCardType }) {
  return (
    <Link
      href={`/services/${service.slug.current}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-charcoal-200 shadow-sm transition-all hover:ring-brand-red hover:shadow-card hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-100">
        {service.heroImage?.asset && (
          <Image
            src={urlFor(service.heroImage).width(800).height(600).url()}
            alt={service.heroImage.alt || service.title}
            fill
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <span className="absolute top-3 left-3 bg-brand-red text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded">
          {service.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
        <h3 className="text-lg sm:text-xl font-bold text-charcoal-950 group-hover:text-brand-red transition-colors">
          {service.title}
        </h3>
        <p className="text-sm text-charcoal-600 leading-relaxed line-clamp-3">
          {service.shortDescription}
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 text-brand-red font-semibold text-sm pt-3">
          View Details
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}
