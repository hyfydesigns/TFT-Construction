import Image from 'next/image'
import { Award, ShieldCheck, Star, Clock } from 'lucide-react'
import { urlFor } from '@/lib/sanity/image'
import type { TrustBadge as TrustBadgeType } from '@/lib/sanity/types'

const DEFAULTS: TrustBadgeType[] = [
  { label: 'Licensed & Insured', sublabel: 'Full coverage' },
  { label: '5-Star Rated', sublabel: 'Google reviews' },
  { label: '15+ Years', sublabel: 'Local experience' },
  { label: 'Free Estimates', sublabel: 'No obligation' },
]

const FALLBACK_ICONS = [ShieldCheck, Star, Award, Clock]

export function TrustBadges({ badges }: { badges?: TrustBadgeType[] }) {
  const items = badges && badges.length > 0 ? badges : DEFAULTS

  return (
    <section className="border-y border-charcoal-100 bg-charcoal-50">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <ul
          className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6"
          role="list"
          aria-label="Company credentials"
        >
          {items.map((badge, i) => {
            const FallbackIcon = FALLBACK_ICONS[i % FALLBACK_ICONS.length]
            return (
              <li
                key={`${badge.label}-${i}`}
                className="flex items-center gap-3 text-left sm:justify-center"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-red/10 text-brand-red">
                  {badge.icon?.asset ? (
                    <Image
                      src={urlFor(badge.icon).width(48).height(48).url()}
                      alt=""
                      width={24}
                      height={24}
                      className="h-6 w-6"
                    />
                  ) : (
                    <FallbackIcon className="h-5 w-5" aria-hidden="true" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-charcoal-950 leading-tight">
                    {badge.label}
                  </p>
                  {badge.sublabel && (
                    <p className="text-xs text-charcoal-500 leading-tight">{badge.sublabel}</p>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
