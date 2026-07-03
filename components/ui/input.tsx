import * as React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          // 16px font-size prevents iOS zoom-on-focus
          'flex h-12 w-full rounded-md border border-charcoal-200 bg-white px-4 text-base ' +
            'text-charcoal-950 placeholder:text-charcoal-400 ' +
            'transition-colors ' +
            'focus-visible:outline-none focus-visible:border-brand-red focus-visible:ring-2 focus-visible:ring-brand-red/20 ' +
            'disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      />
    )
  }
)
Input.displayName = 'Input'
