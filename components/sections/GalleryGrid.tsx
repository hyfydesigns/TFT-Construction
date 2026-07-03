'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { urlFor } from '@/lib/sanity/image'
import type { SanityImage } from '@/lib/sanity/types'

export function GalleryGrid({ images }: { images: SanityImage[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  if (!images?.length) return null

  const close = () => setOpenIndex(null)
  const next = () => setOpenIndex((i) => (i === null ? null : (i + 1) % images.length))
  const prev = () =>
    setOpenIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length))

  return (
    <>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:gap-4">
        {images.map((img, i) => (
          <button
            key={img._key || i}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="group relative aspect-square overflow-hidden rounded-lg bg-charcoal-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
            aria-label={`Open image ${i + 1} in gallery`}
          >
            {img.asset && (
              <Image
                src={urlFor(img).width(600).height(600).url()}
                alt={img.alt || ''}
                fill
                sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-950/95 p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close viewer"
            className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-charcoal-900 text-white hover:bg-brand-red safe-bottom"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
            aria-label="Previous image"
            className="absolute left-2 sm:left-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-charcoal-900/80 text-white hover:bg-brand-red"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            aria-label="Next image"
            className="absolute right-2 sm:right-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-charcoal-900/80 text-white hover:bg-brand-red"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <div
            className="relative w-full max-w-5xl aspect-[4/3]"
            onClick={(e) => e.stopPropagation()}
          >
            {images[openIndex].asset && (
              <Image
                src={urlFor(images[openIndex]).width(1600).height(1200).url()}
                alt={images[openIndex].alt || ''}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            )}
          </div>
        </div>
      )}
    </>
  )
}
