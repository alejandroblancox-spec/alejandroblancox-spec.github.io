import type { ReactNode } from 'react'
import { ArrowDown } from 'lucide-react'

// The three pieces the work section walks through, in order
const pieces = ['Story', 'Growth', 'System'] as const

// Shows which piece a section is, and that it sits between the one before and the one after
export function Path({ current }: { current: number }) {
  return (
    <ol aria-label={`Piece ${current + 1} of ${pieces.length}`} className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-bold tracking-wide uppercase">
      {pieces.map((piece, i) => (
        <li key={piece} className="flex items-center gap-2" aria-current={i === current ? 'step' : undefined}>
          {i > 0 && <span aria-hidden="true" className="h-0.5 w-5 bg-current opacity-40" />}
          <span className={i === current ? 'bg-mango px-2 py-1 text-foreground' : 'opacity-50'}>
            {i + 1} {piece}
          </span>
        </li>
      ))}
    </ol>
  )
}

// The closing line of a piece, which hands off to the next one
export function Handoff({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-start gap-3 border-t-2 pt-4 text-lg leading-snug font-bold md:text-xl ${className}`}>
      <ArrowDown aria-hidden="true" size={24} strokeWidth={3} className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </p>
  )
}
