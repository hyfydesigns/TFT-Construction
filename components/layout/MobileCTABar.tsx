import Link from 'next/link'
import { Phone, MessageSquare } from 'lucide-react'
import { telHref } from '@/lib/utils'

/**
 * Sticky bottom action bar for mobile only.
 * Two 50/50 tap-friendly buttons: Call + Get Quote.
 */
export function MobileCTABar({ phone }: { phone?: string }) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-charcoal-800 bg-charcoal-950 md:hidden safe-bottom"
      role="region"
      aria-label="Contact actions"
    >
      <div className="grid grid-cols-2 gap-px bg-charcoal-800">
        {phone ? (
          <Link
            href={telHref(phone)}
            className="flex min-h-[56px] items-center justify-center gap-2 bg-charcoal-950 text-white text-sm font-semibold active:bg-charcoal-800"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call Now
          </Link>
        ) : (
          <Link
            href="/contact"
            className="flex min-h-[56px] items-center justify-center gap-2 bg-charcoal-950 text-white text-sm font-semibold active:bg-charcoal-800"
          >
            <MessageSquare className="h-5 w-5" aria-hidden="true" />
            Contact
          </Link>
        )}
        <Link
          href="/contact?type=quote"
          className="flex min-h-[56px] items-center justify-center gap-2 bg-brand-red text-white text-sm font-semibold active:bg-brand-red-dark"
        >
          Get Free Quote
        </Link>
      </div>
    </div>
  )
}
