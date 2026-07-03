import Link from 'next/link'
import { Facebook, Instagram, MapPin, Phone, Mail } from 'lucide-react'
import { Logo } from '@/components/layout/Logo'
import { formatPhone, telHref } from '@/lib/utils'
import type { SiteSettings } from '@/lib/sanity/types'

const FOOTER_SERVICES = [
  { href: '/services?category=Interior', label: 'Interior Finishing' },
  { href: '/services?category=Exterior', label: 'Exterior Work' },
  { href: '/services?category=Renovation', label: 'Renovations' },
  { href: '/services?category=Repair', label: 'Repairs' },
]

const FOOTER_COMPANY = [
  { href: '/about', label: 'About Us' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

export function Footer({ settings }: { settings: SiteSettings | null }) {
  const year = new Date().getFullYear()
  const phone = settings?.phone
  const email = settings?.email
  const address = settings?.address

  return (
    <footer className="mt-16 bg-charcoal-950 text-charcoal-300">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo invert />
            <p className="text-sm leading-relaxed max-w-xs">
              {settings?.tagline || 'Turn imperfections into perfections.'} Houston&apos;s trusted
              general contractor for finishing work, renovations, and repairs.
            </p>
            <div className="flex gap-3">
              {settings?.social?.facebook && (
                <Link
                  href={settings.social.facebook}
                  aria-label="Facebook"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-charcoal-900 text-white hover:bg-brand-red transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                </Link>
              )}
              {settings?.social?.instagram && (
                <Link
                  href={settings.social.instagram}
                  aria-label="Instagram"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-charcoal-900 text-white hover:bg-brand-red transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </Link>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-brand-red transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2 text-sm">
              {FOOTER_COMPANY.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-brand-red transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              {phone && (
                <li>
                  <Link
                    href={telHref(phone)}
                    className="inline-flex items-start gap-2 hover:text-brand-red transition-colors"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                    {formatPhone(phone)}
                  </Link>
                </li>
              )}
              {email && (
                <li>
                  <Link
                    href={`mailto:${email}`}
                    className="inline-flex items-start gap-2 hover:text-brand-red transition-colors break-all"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                    {email}
                  </Link>
                </li>
              )}
              {address && (address.city || address.street) && (
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    {address.street && <>{address.street}<br /></>}
                    {[address.city, address.state, address.zip].filter(Boolean).join(', ')}
                  </span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-charcoal-800 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-charcoal-500">
          <p>© {year} The Finishing Touch Contracting Services. All rights reserved.</p>
          <p>Licensed &amp; Insured General Contractor · Houston, TX</p>
        </div>
      </div>
    </footer>
  )
}
