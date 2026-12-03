import { useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent, PointerEvent } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { CoverArt, PlayerDialog } from '@/components/video-player'
import { cn } from '@/lib/utils'
import type { Video } from '@/videos'

const SIDE = 2 // covers showing on each side of the middle one (phones show 1)
const SHADE = [0, 0.4, 0.62, 0.75] // how dark each cover is, middle to edge
const SWIPE = 40 // pixels

const arrow =
  'flex size-14 shrink-0 cursor-pointer items-center justify-center border-2 transition-colors focus-visible:outline-background'

/** A row of covers with the current one big in the middle and the others on both sides. The middle one plays. */
export function VideoCarousel({ videos }: { videos: Video[] }) {
  const count = videos.length
  const [index, setIndex] = useState(0)
  const [moved, setMoved] = useState(false)
  const [playing, setPlaying] = useState(false)
  const row = useRef<HTMLUListElement>(null)
  const covers = useRef<(HTMLButtonElement | null)[]>([])
  const moveFocus = useRef(false)
  const start = useRef<{ x: number; y: number } | null>(null)
  const swiped = useRef(false)

  function move(step: number) {
    // If a cover has focus, keep focus on whichever cover is in the middle.
    moveFocus.current = row.current?.contains(document.activeElement) ?? false
    setMoved(true)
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
        aria-label="Films"
        onKeyDown={onKeyDown}
        className="grid justify-items-center gap-y-5 overflow-x-clip [--cover:min(58vw,max(9rem,calc((100svh-22rem)*9/16)))] [--step:0.74] md:[--cover:min(34vw,calc((100svh-24rem)*9/16))] md:[--step:0.8] lg:gap-y-[2.5svh] lg:[--cover:min(21vw,calc((100svh-max(23rem,42svh))*9/16))]"
      >
        <ul
          ref={row}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (start.current = null)}
          onClickCapture={onClickCapture}
          className="relative h-[calc(var(--cover)*16/9)] w-full touch-pan-y"
        >
          {videos.map((video, i) => {
            // Distance from the middle: negative on the left, positive on the right, wrapping around the list.
            let d = (i - index + count) % count
            if (d > count / 2) d -= count
            const far = Math.abs(d)
            const hidden = far > SIDE
            const phoneHidden = far > 1
            const middle = d === 0
            const shown = Math.sign(d) * Math.min(far, SIDE + 1)
            const offset = Math.sign(d) * [0, 1, 1.82, 2.5][Math.min(far, SIDE + 1)]
            return (
              <li
                key={video.id}
                inert={hidden}
                style={{
                  zIndex: 40 - far,
                  transform: `translateX(calc(-50% + var(--cover) * var(--step) * ${offset})) scale(${[1, 0.8, 0.64, 0.5][Math.abs(shown)]})`,
                }}
                className={cn(
                  'absolute top-0 left-1/2 w-(--cover) motion-safe:transition-[transform,opacity,visibility] motion-safe:duration-500 motion-safe:ease-out',
                  hidden && 'invisible opacity-0',
                  phoneHidden && 'max-md:invisible max-md:opacity-0',
                )}
              >
                <button
                  ref={(button) => {
                    covers.current[i] = button
                  }}
                  type="button"
                  aria-haspopup={middle ? 'dialog' : undefined}
                  onClick={() => (middle ? setPlaying(true) : move(d))}
                  className="group relative block aspect-[9/16] w-full cursor-pointer overflow-hidden bg-foreground"
                >
                  <CoverArt video={video} eager={far <= SIDE + 1} badges={middle} />
                  <span
                    aria-hidden="true"
                    style={{ opacity: SHADE[Math.min(far, SIDE + 1)] }}
                    className="absolute inset-0 bg-foreground motion-safe:transition-opacity motion-safe:duration-500"
                  />
                  <span className="sr-only">
                    {middle ? `Play video: ${video.title}, ${video.kind}, ${video.length}` : `Show video: ${video.title}`}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        <div className="gutter flex w-full items-center justify-center gap-4 md:gap-10">
          <button
            type="button"
            onClick={() => move(-1)}
            className={cn(arrow, 'border-background hover:bg-background hover:text-foreground')}
          >
            <ArrowLeft aria-hidden="true" />
            <span className="sr-only">Previous video</span>
          </button>
          {/* Every title shares one space, so nothing moves when the video changes. */}
          <div className="grid min-w-0 flex-1 text-center md:w-[40rem] md:flex-none">
            {videos.map((video, i) => (
              <div key={video.id} className={cn('col-start-1 row-start-1', i !== index && 'invisible')}>
                <p className="text-sm font-semibold text-mango tabular-nums">
                  {i + 1} / {count}
                </p>
                <h3 className="mt-1 text-xl leading-tight font-bold text-balance md:display md:text-[clamp(2rem,min(2.6vw,5.5svh),2.8rem)]">
                  {video.title}
                </h3>
                <p className="mt-1 font-serif text-[1rem] leading-snug text-background/80 md:text-[1.15rem]">
                  {video.kind}, {video.length}
                </p>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => move(1)}
            className={cn(arrow, 'border-mango bg-mango text-foreground hover:border-background hover:bg-background')}
          >
            <ArrowRight aria-hidden="true" />
            <span className="sr-only">Next video</span>
          </button>
        </div>

        <p aria-live="polite" className="sr-only">
          {moved && `${current.title}, video ${index + 1} of ${count}`}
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
