import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type Props = ComponentProps<'a'> & { variant?: 'solid' | 'outline' }

export function LinkButton({ variant = 'solid', className, ...props }: Props) {
  return (
    <a
      className={cn(
        'inline-flex min-h-12 items-center justify-center gap-2 border-2 border-current px-5 text-base font-semibold transition-colors duration-200',
        variant === 'solid'
          ? 'border-primary bg-primary text-primary-foreground hover:bg-mango hover:text-foreground'
          : 'hover:bg-foreground hover:text-background',
        className,
      )}
      {...props}
    />
  )
}
