import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { urlFor } from '@/lib/sanity/image'
import { formatPhone, telHref } from '@/lib/utils'
import type { SanityImage } from '@/lib/sanity/types'

interface HeroProps {
  headline?: string
  subhead?: string
  image?: SanityImage
  phone?: string
}

export function Hero({ headline, subhead, image, phone }: HeroProps) {
  const displayHeadline = headline || 'Turn imperfections into perfections'
  const displaySubhead =
    subhead ||
    "Houston's trusted general contractor for renovations, remodels, and detailed finishing work."

  return (
    <section className="relative isolate flex min-h-[85vh] items-center overflow-hidden bg-charcoal-950 sm:min-h-[90vh]">
      {image?.asset && (
        <Image
          src={urlFor(image).width(1920).height(1200).url()}
          alt={image.alt || ''}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
      )}
      {/* Layered gradient — darker on mobile (portrait) for text contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-charcoal-950/95 via-charcoal-950/70 to-charcoal-950/40 sm:bg-gradient-to-r sm:from-charcoal-950/95 sm:via-charcoal-950/70 sm:to-charcoal-950/20"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <p className="text-brand-red font-semibold tracking-[0.2em] uppercase text-xs sm:text-sm mb-4 animate-fade-up">
          Houston&apos;s Trusted General Contractor
        </p>
        <h1 className="max-w-4xl text-display-1 font-bold text-white animate-fade-up">
          {displayHeadline}
        </h1>
        <p className="mt-5 max-w-xl text-base sm:text-lg lg:text-xl text-charcoal-200 leading-relaxed animate-fade-up">
          {displaySubhead}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4 animate-fade-up">
          <Button asChild variant="brand" size="lg" full={false} className="w-full sm:w-auto">
            <Link href="/contact?type=consultation">
              Book Consultation <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="outlineLight" size="lg" className="w-full sm:w-auto">
            <Link href="/contact?type=quote">Get Free Quote</Link>
          </Button>
        </div>

        {phone && (
          <Link
            href={telHref(phone)}
            className="mt-6 inline-flex items-center gap-2 text-sm text-charcoal-300 hover:text-white transition-colors"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Or call us direct: <span className="font-semibold text-white">{formatPhone(phone)}</span>
          </Link>
        )}
      </div>
    </section>
  )
}
