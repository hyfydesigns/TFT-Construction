import { cn } from '@/lib/utils'

export function Container({
  className,
  children,
  as: As = 'div',
}: {
  className?: string
  children: React.ReactNode
  as?: React.ElementType
}) {
  return <As className={cn('mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8', className)}>{children}</As>
}
