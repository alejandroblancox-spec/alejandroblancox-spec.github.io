import { m, useReducedMotion } from 'framer-motion'
import { ArrowUp, RotateCcw } from 'lucide-react'
import { funnel } from '@/content'

const list = { hidden: {}, show: { transition: { staggerChildren: 0.22 } } }
const line = { hidden: { scale: 0 }, show: { scale: 1, transition: { duration: 0.45, ease: 'easeInOut' as const } } }

export function Funnel() {
  const reduced = useReducedMotion()

  return (
    <article id="process" aria-labelledby="funnel" className="gutter bg-white py-16 lg:py-24">
      <h3 id="funnel" className="display max-w-[15ch] text-[clamp(3.2rem,7.5vw,7rem)]">{funnel.title}</h3>
      <p className="mt-6 max-w-[46ch] text-balance font-serif text-[1.35rem] leading-snug">{funnel.intro}</p>

      {/* Only the connecting line animates. The text is always visible. */}
      <m.ol
        variants={list}
        initial={reduced ? false : 'hidden'}
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="mt-12 grid lg:grid-cols-6 lg:gap-6"
      >
        {funnel.steps.map(({ title, text }, i) => (
          <li
            key={title}
            className="relative grid grid-cols-[2.5rem_1fr] gap-x-5 pb-9 last:pb-0 lg:block lg:pb-0"
          >
            {i < funnel.steps.length - 1 && (
              <m.span
                aria-hidden="true"
                variants={line}
                className="absolute top-10 bottom-0 left-[1.15rem] w-1 origin-top-left bg-mango lg:top-[1.15rem] lg:-right-6 lg:bottom-auto lg:left-10 lg:h-1 lg:w-auto"
              />
            )}
            <span
              aria-hidden="true"
              className="flex size-10 items-center justify-center bg-mango text-lg font-extrabold"
            >
              {i + 1}
            </span>
            <div className="lg:mt-5">
              <h4 className="text-xl leading-tight font-bold">{title}</h4>
              <p className="mt-2 max-w-[38ch] font-serif text-lg leading-snug">{text}</p>
            </div>
          </li>
        ))}
      </m.ol>

      {/* Desktop: a line from step 6 back to step 1 */}
      <div className="relative mt-8 ml-[1.15rem] hidden h-12 w-[calc((100%+1.5rem)*5/6+0.25rem)] border-x-4 border-b-4 border-mango lg:block">
        <ArrowUp aria-hidden="true" size={28} strokeWidth={3} className="absolute -top-3 -left-4 text-mango" />
        <p className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white px-5 text-lg font-bold whitespace-nowrap">
          {funnel.loop}
        </p>
      </div>
      <p className="mt-9 flex items-center gap-5 text-lg font-bold lg:hidden">
        <span className="flex size-10 shrink-0 items-center justify-center border-4 border-mango">
          <RotateCcw aria-hidden="true" size={18} />
        </span>
        {funnel.loop}
      </p>
    </article>
  )
}
