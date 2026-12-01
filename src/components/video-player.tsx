import { useEffect, useRef, useState } from 'react'
import { Play, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Video } from '@/videos'

function PlayerDialog({ video, onClose }: { video: Video; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  // Pause and remove the player right away so the sound stops.
  function close() {
    videoRef.current?.pause()
    ref.current?.close()
    onClose()
  }

  return (
    <dialog
      ref={ref}
      aria-label={video.title}
      onCancel={() => videoRef.current?.pause()}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
      className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 text-white backdrop:bg-black/90"
    >
      <div
        className={cn(
          'flex flex-col',
          video.wide
            ? 'w-[min(92vw,calc((100dvh-6.5rem)*16/9))]'
            : 'w-[min(92vw,calc((100dvh-6.5rem)*9/16))]',
        )}
      >
        <div className="flex items-center justify-between gap-4 pb-2">
          <p className="truncate text-lg font-bold">{video.title}</p>
          <button
            type="button"
            onClick={close}
            className="-mr-2 flex size-12 shrink-0 cursor-pointer items-center justify-center"
          >
            <X aria-hidden="true" />
            <span className="sr-only">Close video</span>
          </button>
        </div>
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          controls
          controlsList="nodownload"
          disablePictureInPicture
          onContextMenu={(event) => event.preventDefault()}
          autoPlay
          playsInline
          className={cn('no-save w-full bg-black object-contain', video.wide ? 'aspect-video' : 'aspect-[9/16]')}
        />
      </div>
    </dialog>
  )
}

/** A cover image that opens the video. The video file only loads after a click. */
export function VideoCover({ video, className, eager = false }: { video: Video; className?: string; eager?: boolean }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className={cn('group relative block aspect-[9/16] w-full cursor-pointer overflow-hidden bg-foreground', className)}
      >
        <img
          src={video.poster}
          width={720}
          height={1280}
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          onContextMenu={(event) => event.preventDefault()}
          style={{ objectPosition: video.focus }}
          className="no-save h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-80"
        />
        <span className="absolute bottom-3 left-3 flex size-12 items-center justify-center bg-mango text-foreground">
          <Play aria-hidden="true" size={20} fill="currentColor" />
        </span>
        <span aria-hidden="true" className="absolute right-3 bottom-3 bg-foreground px-2 py-1 text-sm font-semibold text-background">
          {video.length}
        </span>
        <span className="sr-only">Play video: {video.title}, {video.kind}, {video.length}</span>
      </button>
      {open && <PlayerDialog video={video} onClose={() => setOpen(false)} />}
    </>
  )
}
