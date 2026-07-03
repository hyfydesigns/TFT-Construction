import Image from 'next/image'
import { PortableText, type PortableTextComponents } from '@portabletext/react'
import type { PortableTextBlock } from '@portabletext/react'
import { urlFor } from '@/lib/sanity/image'
import type { SanityImage } from '@/lib/sanity/types'

const components: PortableTextComponents = {
  types: {
    image: ({ value }: { value: SanityImage }) => {
      if (!value?.asset) return null
      return (
        <figure className="my-8">
          <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden">
            <Image
              src={urlFor(value).width(1400).height(875).url()}
              alt={value.alt || ''}
              fill
              sizes="(min-width:1024px) 800px, 100vw"
              className="object-cover"
            />
          </div>
          {value.alt && (
            <figcaption className="mt-2 text-sm text-charcoal-500 italic text-center">
              {value.alt}
            </figcaption>
          )}
        </figure>
      )
    },
  },
  marks: {
    link: ({ children, value }) => {
      const href = value?.href || '#'
      const external = /^https?:\/\//.test(href)
      return (
        <a
          href={href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="text-brand-red font-semibold underline-offset-4 hover:underline"
        >
          {children}
        </a>
      )
    },
  },
}

export function PortableTextRenderer({ value }: { value?: PortableTextBlock[] }) {
  if (!value?.length) return null
  return (
    <div className="prose-brand">
      <PortableText value={value} components={components} />
    </div>
  )
}
