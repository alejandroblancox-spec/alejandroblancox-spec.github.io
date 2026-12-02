import { m, useReducedMotion } from 'framer-motion'
import { ArrowUp, RotateCcw } from 'lucide-react'
import { funnel } from '@/content'
import { Handoff, Path } from '@/components/path'

const list = { hidden: {}, show: { transition: { staggerChildren: 0.22 } } }
const line = { hidden: { scale: 0 }, show: { scale: 1, transition: { duration: 0.45, ease: 'easeInOut' as const } } }

export function Funnel() {
  const reduced = useReducedMotion()

  return (
    <article id="process" aria-labelledby="funnel" className="gutter panel snap-start bg-white max-md:py-5">
      <Path current={2} />
      <p className="mt-4 font-semibold text-muted-foreground">{funnel.label}</p>
      <h3 id="funnel" className="display mt-2 text-[clamp(2.35rem,min(6.4vw,12svh),6.5rem)] lg:max-w-[22ch]">{funnel.title}</h3>
      <p className="mt-3 max-w-[76ch] font-serif text-[1.1rem] leading-snug lg:mt-4 lg:text-[1.25rem]">{funnel.intro}</p>

      {/* Only the connecting line animates. The text is always visible. */}
      <m.ol
        variants={list}
        initial={reduced ? false : 'hidden'}
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="mt-4 grid lg:mt-[6svh] lg:grid-cols-6 lg:gap-6"
      >
        {funnel.steps.map(({ title, text }, i) => (
          <li
            key={title}
            className="relative grid grid-cols-[2.5rem_1fr] gap-x-4 pb-2 last:pb-0 md:pb-3 lg:block lg:pb-0"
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
              <h4 className="text-lg leading-tight font-bold md:text-xl">{title}</h4>
              <p className="mt-0.5 max-w-[42ch] font-serif text-[1.05rem] leading-snug lg:mt-2 lg:text-lg">{text}</p>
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
      <p className="mt-3 flex items-center gap-4 leading-tight font-bold md:text-lg lg:hidden">
        <span className="flex size-10 shrink-0 items-center justify-center border-4 border-mango">
          <RotateCcw aria-hidden="true" size={18} />
        </span>
        {funnel.loop}
      </p>
      <Handoff className="mt-7 border-foreground lg:mt-[4svh]">{funnel.next}</Handoff>
    </article>
  )
}
