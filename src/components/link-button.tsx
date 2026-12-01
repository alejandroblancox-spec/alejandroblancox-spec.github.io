import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function LinkButton({ className, ...props }: ComponentProps<'a'>) {
  return (
    <a
      className={cn(
        'inline-flex min-h-12 items-center justify-center gap-2 border-2 border-primary bg-primary px-5 text-base font-semibold text-primary-foreground transition-colors duration-200 hover:bg-mango hover:text-foreground',
        className,
      )}
      {...props}
    />
  )
}
