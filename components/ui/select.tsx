import * as React from 'react'
import { cn } from '@/lib/utils'
import { ChevronDown } from 'lucide-react'

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}

/**
 * Native select — best mobile UX (uses OS picker). Wrap once with chevron.
 */
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div className="relative">
        <select
          ref={ref}
          className={cn(
            'flex h-12 w-full appearance-none rounded-md border border-charcoal-200 bg-white pl-4 pr-10 text-base ' +
              'text-charcoal-950 ' +
              'focus-visible:outline-none focus-visible:border-brand-red focus-visible:ring-2 focus-visible:ring-brand-red/20 ' +
              'disabled:cursor-not-allowed disabled:opacity-50',
            className
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-charcoal-500"
          aria-hidden="true"
        />
      </div>
    )
  }
)
Select.displayName = 'Select'
