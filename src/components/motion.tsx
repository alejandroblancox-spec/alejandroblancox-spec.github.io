import type { ReactNode } from 'react'
import { m, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

export function NameReveal({ lines }: { lines: string[] }) {
  const reduced = useReducedMotion()
  return (
    <>
      <span className="sr-only">{lines.join(' ')}</span>
      {lines.map((line, i) => (
        <span key={line} aria-hidden="true" className="block overflow-hidden pt-[0.04em]">
          <m.span
            className="block"
            initial={reduced ? false : { y: '105%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.1, ease }}
          >
            {line}
          </m.span>
        </span>
      ))}
    </>
  )
}

// Movement only, so the content can be read even if the animation is slow or never runs.
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion()
  return (
    <m.div
      className={className}
      initial={reduced ? false : { y: 24 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.6, ease }}
    >
      {children}
    </m.div>
  )
}
