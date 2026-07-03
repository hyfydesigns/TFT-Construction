import * as React from 'react'
import { cn } from '@/lib/utils'

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          'flex min-h-[120px] w-full rounded-md border border-charcoal-200 bg-white px-4 py-3 text-base ' +
            'text-charcoal-950 placeholder:text-charcoal-400 ' +
            'focus-visible:outline-none focus-visible:border-brand-red focus-visible:ring-2 focus-visible:ring-brand-red/20 ' +
            'disabled:cursor-not-allowed disabled:opacity-50 resize-y',
          className
        )}
        {...props}
      />
    )
  }
)
Textarea.displayName = 'Textarea'
