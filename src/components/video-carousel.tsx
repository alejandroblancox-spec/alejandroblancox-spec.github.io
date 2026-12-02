import { useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent, PointerEvent, ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { CoverArt, PlayerDialog } from '@/components/video-player'
import { cn } from '@/lib/utils'
import type { Video } from '@/videos'

const BEHIND = 3 // covers showing behind the front one (phones show 2)
const SHADE = [0, 0.25, 0.45, 0.6] // how dark each cover is, front to back
const SWIPE = 40 // pixels

const arrow =
  'flex size-14 cursor-pointer items-center justify-center border-2 transition-colors focus-visible:outline-background'

/** A stack of covers. The front one plays, and the ones behind it come forward. */
export function VideoCarousel({ videos, children }: { videos: Video[]; children: ReactNode }) {
  const count = videos.length
  const [index, setIndex] = useState(0)
  const [lastStep, setLastStep] = useState(0) // 0 until the first move
  const [playing, setPlaying] = useState(false)
  const stack = useRef<HTMLUListElement>(null)
  const covers = useRef<(HTMLButtonElement | null)[]>([])
  const moveFocus = useRef(false)
  const start = useRef<{ x: number; y: number } | null>(null)
  const swiped = useRef(false)

  function move(step: number) {
    // If a cover has focus, keep focus on whichever cover is in front.
    moveFocus.current = stack.current?.contains(document.activeElement) ?? false
    setLastStep(step)
    setIndex((index + step + count) % count)
  }

  useLayoutEffect(() => {
    if (moveFocus.current) covers.current[index]?.focus({ preventScroll: true })
    moveFocus.current = false
  }, [index])

  function onKeyDown(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    move(event.key === 'ArrowRight' ? 1 : -1)
  }

  // Sideways swipes change the video. touch-pan-y leaves up and down scrolling to the browser,
  // which then cancels the pointer, so scrolling never counts as a swipe.
  function onPointerDown(event: PointerEvent) {
    swiped.current = false
    start.current = event.pointerType !== 'mouse' && event.isPrimary ? { x: event.clientX, y: event.clientY } : null
  }

  function onPointerUp(event: PointerEvent) {
    if (!start.current || !event.isPrimary) return
    const x = event.clientX - start.current.x
    const y = event.clientY - start.current.y
    start.current = null
    if (Math.abs(x) < SWIPE || Math.abs(x) < Math.abs(y)) return
    swiped.current = true
    move(x < 0 ? 1 : -1)
  }

  // Ignore the click that can follow a swipe. Keyboard clicks have a detail of 0.
  function onClickCapture(event: MouseEvent) {
    if (swiped.current && event.detail > 0) event.stopPropagation()
    swiped.current = false
  }

  const current = videos[index]

  return (
    <>
      <div
        role="group"
        aria-roledescription="carousel"
        aria-labelledby="videos-title"
        onKeyDown={onKeyDown}
        className="gutter grid gap-y-5 [--behind:2] [--cover:min(66vw,max(9rem,calc((100svh-20rem)*9/16)))] [--peek:0.17] md:[--behind:3] md:[--cover:min(48vw,calc(62svh*9/16))] md:[--peek:0.3] lg:grid-cols-[auto_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-[clamp(3rem,6vw,7rem)] lg:gap-y-0 lg:[--cover:min(27vw,calc(52svh*9/16))]"
      >
        <div className="lg:col-start-2">{children}</div>

        <ul
          ref={stack}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (start.current = null)}
          onClickCapture={onClickCapture}
          className="relative h-[calc(var(--cover)*16/9)] w-[calc(var(--cover)*(1_+_var(--behind)*var(--peek)))] touch-pan-y lg:col-start-1 lg:row-span-2 lg:row-start-1"
        >
          {videos.map((video, i) => {
            // 0 is the front, 1 to 3 show behind it, and the rest are hidden: 4 waits at the back and
            // the others wait on the left. The last one is always on the left, so it can slide back in. Needs 5 or more videos.
            const slot = (i - index + count) % count
            const left = slot > BEHIND + 1 || slot === count - 1
            const hidden = slot > BEHIND
            const front = slot === 0
            const near = slot <= BEHIND + 1 || slot === count - 1
            return (
              <li
                key={video.id}
                inert={hidden}
                style={{
                  // Going forward, the old front cover slides off on top. Going back, hidden covers stay underneath.
                  zIndex: left ? (lastStep < 0 ? 0 : 50) : 40 - slot,
                  transform: left
                    ? 'translateX(-18%)'
                    : `translateX(calc(var(--cover) * var(--peek) * ${slot})) scale(${1 - slot * 0.1})`,
                }}
                className={cn(
                  'absolute top-0 left-0 w-(--cover) origin-right motion-safe:transition-[transform,opacity,visibility] motion-safe:duration-500 motion-safe:ease-out',
                  hidden && 'opacity-0',
                  slot === BEHIND && 'max-md:invisible max-md:opacity-0',
                )}
              >
                <button
                  ref={(button) => {
                    covers.current[i] = button
                  }}
                  type="button"
                  aria-haspopup={front ? 'dialog' : undefined}
                  onClick={() => (front ? setPlaying(true) : move(slot))}
                  className="group relative block aspect-[9/16] w-full cursor-pointer overflow-hidden bg-foreground"
                >
                  <CoverArt video={video} eager={near} badges={front} />
                  <span
                    aria-hidden="true"
                    style={{ opacity: SHADE[Math.min(slot, BEHIND)] }}
                    className={cn(
                      'absolute inset-0 bg-foreground motion-safe:transition-opacity motion-safe:duration-500',
                      left && 'invisible',
                    )}
                  />
                  <span className="sr-only">
                    {front ? `Play video: ${video.title}, ${video.kind}, ${video.length}` : `Show video: ${video.title}`}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        <div className="relative flex items-start justify-between gap-4 lg:col-start-2 lg:row-start-2 lg:flex-col lg:justify-end lg:gap-[4svh]">
          {/* Every title shares one space, so nothing moves when the video changes. */}
          <div className="grid min-w-0 flex-1 lg:flex-none lg:items-end">
            {videos.map((video, i) => (
              <div key={video.id} className={cn('col-start-1 row-start-1', i !== index && 'invisible')}>
                <p className="font-semibold text-mango tabular-nums max-md:flex max-md:h-14 max-md:items-center">
                  {i + 1} / {count}
                </p>
                <h3 className="mt-1 text-xl leading-tight font-bold text-balance md:text-3xl lg:display lg:mt-3 lg:text-[clamp(2.5rem,min(4.4vw,9svh),5rem)]">
                  {video.title}
                </h3>
                <p className="mt-1 font-serif text-[1.05rem] leading-snug text-background/80 lg:mt-3 lg:text-[1.25rem]">
                  {video.kind}, {video.length}
                </p>
              </div>
            ))}
          </div>
          <div className="flex shrink-0 gap-2 max-md:absolute max-md:top-0 max-md:right-0 lg:gap-3">
            <button
              type="button"
              onClick={() => move(-1)}
              className={cn(arrow, 'border-background hover:bg-background hover:text-foreground')}
            >
              <ArrowLeft aria-hidden="true" />
              <span className="sr-only">Previous video</span>
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              className={cn(arrow, 'border-mango bg-mango text-foreground hover:border-background hover:bg-background')}
            >
              <ArrowRight aria-hidden="true" />
              <span className="sr-only">Next video</span>
            </button>
          </div>
        </div>

        <p aria-live="polite" className="sr-only">
          {lastStep !== 0 && `${current.title}, video ${index + 1} of ${count}`}
        </p>
      </div>

      {/* Outside the group, so the arrow keys control the player while it is open. */}
      {playing && (
        <PlayerDialog
          video={current}
          onClose={() => {
            setPlaying(false)
            covers.current[index]?.focus({ preventScroll: true })
          }}
        />
      )}
    </>
  )
}
