import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  invert?: boolean
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  invert = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] mb-3',
            'text-brand-red'
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'text-display-3 font-bold tracking-tight',
          invert ? 'text-white' : 'text-charcoal-950'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-base sm:text-lg leading-relaxed',
            invert ? 'text-charcoal-300' : 'text-charcoal-600'
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
