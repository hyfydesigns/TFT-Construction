import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({
  invert = false,
  className,
}: {
  invert?: boolean
  className?: string
}) {
  return (
    <Link
      href="/"
      aria-label="The Finishing Touch Contracting — Home"
      className={cn('inline-flex items-center gap-2 group', className)}
    >
      <span
        className={cn(
          'flex h-9 w-9 items-center justify-center rounded-md bg-brand-red text-white font-bold text-lg shadow-brand',
          'transition-transform group-hover:scale-105'
        )}
        aria-hidden="true"
      >
        TF
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-bold text-base sm:text-lg tracking-tight',
            invert ? 'text-white' : 'text-charcoal-950'
          )}
        >
          The Finishing Touch
        </span>
        <span
          className={cn(
            'text-[10px] sm:text-xs uppercase tracking-[0.15em]',
            invert ? 'text-charcoal-400' : 'text-charcoal-500'
          )}
        >
          Contracting Services
        </span>
      </span>
    </Link>
  )
}
