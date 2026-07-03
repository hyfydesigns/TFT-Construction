import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-semibold ' +
    'transition-all duration-200 select-none ' +
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-red ' +
    'disabled:pointer-events-none disabled:opacity-50 ' +
    'active:scale-[0.98]',
  {
    variants: {
      variant: {
        brand:
          'bg-brand-red text-white shadow-brand hover:bg-brand-red-dark hover:-translate-y-0.5',
        dark: 'bg-charcoal-950 text-white hover:bg-charcoal-800',
        outline:
          'border-2 border-charcoal-900 text-charcoal-900 hover:bg-charcoal-950 hover:text-white',
        outlineLight:
          'border-2 border-white text-white hover:bg-white hover:text-charcoal-950',
        ghost: 'text-charcoal-800 hover:bg-charcoal-100',
        link: 'text-brand-red underline-offset-4 hover:underline',
      },
      size: {
        // Mobile-first tap targets — 44px+ minimum
        sm: 'h-11 px-5 text-sm',
        md: 'h-12 px-6 text-base',
        lg: 'h-14 px-8 text-base sm:text-lg',
        icon: 'h-11 w-11',
      },
      full: {
        true: 'w-full',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'brand',
      size: 'md',
      full: false,
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, full, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp ref={ref} className={cn(buttonVariants({ variant, size, full, className }))} {...props} />
    )
  }
)
Button.displayName = 'Button'

export { buttonVariants }
