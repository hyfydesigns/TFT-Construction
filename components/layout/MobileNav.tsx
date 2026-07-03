'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, Phone } from 'lucide-react'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { NAV_LINKS } from '@/components/layout/Header'
import { formatPhone, telHref } from '@/lib/utils'

export function MobileNav({ phone }: { phone?: string }) {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-charcoal-950 hover:bg-charcoal-100 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-[85vw] max-w-sm flex-col p-0">
        <div className="border-b border-charcoal-100 px-6 py-5">
          <SheetTitle>Menu</SheetTitle>
        </div>
        <nav aria-label="Mobile primary" className="flex-1 overflow-y-auto px-2 py-2">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[52px] items-center rounded-md px-4 text-base font-semibold text-charcoal-900 hover:bg-charcoal-50 hover:text-brand-red transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t border-charcoal-100 p-4 space-y-3 safe-bottom">
          {phone && (
            <Button asChild variant="outline" size="lg" full>
              <Link href={telHref(phone)} onClick={() => setOpen(false)}>
                <Phone className="h-5 w-5" />
                {formatPhone(phone)}
              </Link>
            </Button>
          )}
          <Button asChild variant="brand" size="lg" full>
            <Link href="/contact?type=quote" onClick={() => setOpen(false)}>
              Get Free Quote
            </Link>
          </Button>
          <Button asChild variant="dark" size="lg" full>
            <Link href="/contact?type=consultation" onClick={() => setOpen(false)}>
              Book Consultation
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
