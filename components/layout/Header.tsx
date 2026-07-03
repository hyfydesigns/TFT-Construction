import Link from 'next/link'
import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/layout/Logo'
import { MobileNav } from '@/components/layout/MobileNav'
import { formatPhone, telHref } from '@/lib/utils'
import type { SiteSettings } from '@/lib/sanity/types'

export const NAV_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

export function Header({ settings }: { settings: SiteSettings | null }) {
  const phone = settings?.phone
  return (
    <header className="sticky top-0 z-40 w-full border-b border-charcoal-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        <Logo />

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-charcoal-800 hover:text-brand-red transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {phone && (
            <Link
              href={telHref(phone)}
              className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-brand-red hover:text-brand-red-dark transition-colors"
              aria-label={`Call us at ${formatPhone(phone)}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {formatPhone(phone)}
            </Link>
          )}
          <Button asChild size="sm" className="hidden sm:inline-flex" variant="brand">
            <Link href="/contact?type=quote">Free Quote</Link>
          </Button>
          <MobileNav phone={phone} />
        </div>
      </div>
    </header>
  )
}
