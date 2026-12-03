import { Fragment, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { LazyMotion, domAnimation } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from 'lucide-react'
import { LinkButton } from '@/components/link-button'
import { NameReveal, Reveal } from '@/components/motion'
import { VideoCarousel } from '@/components/video-carousel'
import { VideoCover } from '@/components/video-player'
import { site } from '@/content'
import { about, background, contact, expertise, hero, projects, proof, tools, work } from '@/copy'
import type { Project } from '@/copy'
import { aiVideos, filmVideos, videos } from '@/videos'
import type { Video } from '@/videos'
import { builtPhotos, productPhotos, realismPhotos } from '@/photos'
import type { Photo } from '@/photos'
import { logoSrc, logos } from '@/logos'

const photoSizes = '(min-width: 768px) 42vw, 100vw'
const srcSet = (ext: string) => [480, 800, 1120].map((w) => `${site.photo(w, ext)} ${w}w`).join(', ')
const videoById = (id: string) => videos.find((v) => v.id === id)

const nav = [
  ['Work', '#work'],
  ['Expertise', '#expertise'],
  ['Gallery', '#gallery'],
  ['About', '#about'],
]

// Project pages live at #/work/<slug>. Any other hash is a section on the homepage.
function useRoute() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  return hash
}

// Atmosphere images made with Higgsfield (Soul Cinematic), stored in public/photos
function AiPhoto({ name, className = '', position = '50% 50%', sizes = '100vw' }: { name: string; className?: string; position?: string; sizes?: string }) {
  const set = (ext: string) => [960, 1600].map((w) => `${import.meta.env.BASE_URL}photos/${name}-${w}.${ext} ${w}w`).join(', ')
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <img
        src={`${import.meta.env.BASE_URL}photos/${name}-960.webp`}
        srcSet={set('webp')}
        sizes={sizes}
        width={2048}
        height={1152}
        loading="lazy"
        decoding="async"
        alt=""
        className="h-full w-full object-cover"
        style={{ objectPosition: position }}
      />
    </picture>
  )
}

function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-base font-bold tracking-[0.08em] uppercase ${className}`}>{children}</p>
}

function SectionHead({ eyebrow, title, id, tone = 'text-muted-foreground' }: { eyebrow: string; title: string; id: string; tone?: string }) {
  return (
    <Reveal>
      <Eyebrow className={tone}>{eyebrow}</Eyebrow>
      <h2 id={id} className="display mt-3 max-w-[16ch] text-[clamp(2.6rem,min(5vw,10svh),5rem)]">{title}</h2>
    </Reveal>
  )
}

function Prose({ paragraphs, className = '' }: { paragraphs: string[]; className?: string }) {
  return (
    <div className={`max-w-[46ch] space-y-4 font-serif text-[clamp(1.2rem,1.4vw,1.4rem)] leading-[1.5] ${className}`}>
      {paragraphs.map((p) => <p key={p}>{p}</p>)}
    </div>
  )
}

function TextLink({ href, children, external = false }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-2 underline-offset-4 hover:decoration-mango"
    >
      {children}
      {external ? <ArrowUpRight aria-hidden="true" size={18} /> : <ArrowRight aria-hidden="true" size={18} />}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  )
}

function Header() {
  return (
    <header className="gutter absolute inset-x-0 top-0 z-10 flex h-16 items-center justify-between gap-4 md:right-[42%] md:pl-[max(var(--gutter),calc((100vw-80rem)/2))]">
      <a href="#top" className="font-bold whitespace-nowrap max-sm:hidden">Alejandro Blanco</a>
      <nav aria-label="Main" className="flex items-center gap-4 text-[0.95rem] font-semibold sm:gap-5">
        {nav.map(([label, href]) => (
          <a key={href} className="py-3 underline-offset-4 hover:underline" href={href}>{label}</a>
        ))}
        <a href="#contact" className="border-2 border-foreground px-3 py-1.5 transition-colors hover:bg-mango max-lg:hidden">Get in touch</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" aria-labelledby="name" className="relative flex min-h-svh snap-start flex-col md:grid md:grid-cols-[58fr_42fr]">
      <div className="gutter flex min-w-0 flex-col justify-end pt-20 pb-8 md:justify-center md:pb-[4svh] md:pl-[max(var(--gutter),calc((100vw-80rem)/2))]">
        <h1 id="name" className="display text-[min(8rem,calc((100vw-2*var(--gutter))/4.3))] uppercase md:text-[min(9rem,20svh,calc((58vw-2*var(--gutter))/4.3))]">
          <NameReveal lines={['Alejandro', 'Blanco']} />
        </h1>
        <p className="mt-5 max-w-[22ch] font-serif text-[clamp(1.7rem,min(3.2vw,5.4svh),3rem)] leading-[1.1] md:mt-[2.2svh]">{hero.headline}</p>
        <p className="mt-4 max-w-[46ch] font-serif text-[clamp(1.15rem,1.5vw,1.45rem)] leading-snug md:mt-[2svh]">{hero.intro}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-[4svh]">
          <LinkButton href="#work">View my work</LinkButton>
          <a href="#contact" className="inline-flex min-h-12 items-center border-2 border-foreground px-5 font-semibold transition-colors hover:bg-mango">
            Get in touch
          </a>
        </div>
        <p className="mt-4 text-base font-semibold text-muted-foreground md:mt-[2.2svh]">{hero.location}</p>
      </div>
      <picture className="relative block min-h-72 flex-1 md:absolute md:inset-y-0 md:right-0 md:min-h-0 md:w-[42%]">
        <source type="image/avif" srcSet={srcSet('avif')} sizes={photoSizes} />
        <source type="image/webp" srcSet={srcSet('webp')} sizes={photoSizes} />
        <img
          src={site.photo(800, 'jpg')}
          srcSet={srcSet('jpg')}
          sizes={photoSizes}
          width={1120}
          height={1400}
          fetchPriority="high"
          alt="Alejandro Blanco smiling, wearing a dark blazer and white shirt"
          className="absolute inset-0 h-full w-full object-cover object-[50%_18%]"
        />
      </picture>
    </section>
  )
}

function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="gutter panel relative isolate snap-start overflow-hidden bg-foreground text-background">
      <AiPhoto name="night-shoot" className="absolute inset-0 -z-10" position="60% 50%" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-foreground/95 via-foreground/70 to-foreground/15" />
      <Reveal>
        <Eyebrow className="text-mango">{expertise.eyebrow}</Eyebrow>
        <h2 id="expertise-title" className="display mt-4 max-w-[12ch] text-[clamp(3rem,min(6.5vw,13svh),7rem)]">
          {expertise.stages.map((stage) => stage.name).join('. ')}.
        </h2>
      </Reveal>
      <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 lg:mt-[9svh] lg:grid-cols-4 lg:gap-x-12">
        {proof.map((item) => (
          <div key={item.label} className="flex flex-col border-t-4 border-mango pt-4">
            <dt className="order-2 mt-3 max-w-[22ch] text-lg leading-snug text-background/85 lg:text-xl">{item.label}</dt>
            <dd className="display order-1 text-[clamp(3.5rem,min(5.5vw,11svh),6rem)] text-mango">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

// A project as a picture first: the video still or a big number, with only the brand name on top
function ProjectTile({ project }: { project: Project }) {
  const video = project.videos?.[0] ? videoById(project.videos[0]) : undefined
  const dark = !video && !project.stat
  return (
    <Reveal className="h-full">
      <a
        href={`#/work/${project.slug}`}
        aria-labelledby={`card-${project.slug}`}
        className={`group relative flex aspect-[9/13] h-full flex-col justify-end overflow-hidden p-4 sm:p-5 lg:aspect-auto lg:h-[min(50svh,30rem)] ${video ? 'bg-foreground text-background' : dark ? 'bg-foreground text-background' : 'bg-mango text-foreground'}`}
      >
        {video && (
          <>
            <img src={video.poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/40 to-transparent" />
            <span aria-hidden="true" className="absolute top-3 right-3 flex size-10 sm:top-5 sm:right-5 sm:size-12 items-center justify-center bg-mango text-foreground">
              <Play size={20} fill="currentColor" />
            </span>
          </>
        )}
        {!video && project.stat && (
          <span className="mb-auto">
            {project.stat.logo ? (
              <img src={logoSrc(project.stat.logo)} alt="" loading="lazy" decoding="async" className="size-[5.5rem] sm:size-[clamp(6.5rem,9vw,9rem)]" />
            ) : (
              <span className="display block text-[3.2rem] sm:text-[clamp(4rem,6vw,6.5rem)]">{project.stat.value}</span>
            )}
            {project.stat.label && <span className="mt-1 block text-lg font-semibold">{project.stat.label}</span>}
          </span>
        )}
        <span id={`card-${project.slug}`} className="display relative flex items-end justify-between gap-2 text-[1.4rem] sm:gap-3 sm:text-[clamp(1.7rem,2.2vw,2.3rem)]">
          <span>{project.brand}</span>
          <ArrowRight aria-hidden="true" size={26} className="mb-1 shrink-0 transition-transform group-hover:translate-x-1" />
        </span>
      </a>
    </Reveal>
  )
}

function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="gutter panel snap-start">
      <Reveal className="lg:mx-auto lg:text-center">
        <Eyebrow className="text-muted-foreground">{work.title.replace(/\.$/, '')}</Eyebrow>
        <h2 id="work-title" className="mt-4 max-w-[44ch] font-serif text-[clamp(1.6rem,min(2.5vw,5.2svh),2.6rem)] leading-[1.25] text-balance lg:mx-auto">
          {work.statement}
        </h2>
      </Reveal>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-[5svh] lg:grid-cols-4">
        {projects.map((project) => <ProjectTile key={project.slug} project={project} />)}
      </div>
    </section>
  )
}

// One even wall of logos. Each logo gets the same visual area (wide wordmarks wider, round badges taller),
// shown in grayscale so the row reads as one piece, with the brand colors on hover.
function Brands() {
  return (
    <section aria-labelledby="brands-title" className="gutter pt-4 pb-[clamp(3rem,9svh,6rem)]">
      <h2 id="brands-title" className="text-center text-sm font-semibold tracking-[0.18em] text-muted-foreground uppercase">
        Brands I’ve worked with
      </h2>
      {/* Rows wrap and center, so a short last row sits in the middle. */}
      <ul className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-3">
        {logos.filter((logo) => logo.wall !== false).map((logo) => {
          const root = Math.sqrt(logo.ratio)
          return (
            <li
              key={logo.name}
              className="group flex aspect-[2/1] w-[calc((100%-1rem)/3)] items-center justify-center bg-white sm:w-[calc((100%-3rem)/5)] lg:w-[calc((100%-4.5rem)/7)]"
            >
              <img
                src={logoSrc(logo.name)}
                alt={logo.brand}
                loading="lazy"
                decoding="async"
                style={{ width: `min(82%, ${(root * 34).toFixed(1)}%)`, maxHeight: `${Math.min(64, 66 / root).toFixed(1)}%` }}
                className="h-auto object-contain"
              />
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const tabs = ['Video', 'AI video', 'AI photography', 'Product photography'] as const
type Tab = (typeof tabs)[number]

const tabNotes: Record<Tab, string> = {
  Video: 'Cinematic and organic content: brand films, food stories and campaigns.',
  'AI video': 'AI animation, AI UGC and AI product video, written and directed.',
  'AI photography': 'AI realism and AI photography built around real elements.',
  'Product photography': 'Sabrina Jewelry Shop. Creative direction by Alejandro.',
}

// A row whose items share one height and fill the width exactly (from tablet up). Phones get a two-column grid.
function JustifiedRow<T>({ items, ratio, render, phoneColumns = 2 }: { items: T[]; ratio: (item: T) => number; render: (item: T, wide: boolean) => ReactNode; phoneColumns?: 1 | 2 }) {
  return (
    <ul className={`grid gap-3 md:flex ${phoneColumns === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
      {items.map((item, i) => {
        const lastOdd = phoneColumns === 2 && items.length % 2 === 1 && i === items.length - 1
        return (
          <li key={i} className={`min-w-0 ${lastOdd ? 'col-span-2' : ''}`} style={{ flex: `${ratio(item)} 1 0` }}>
            {render(item, lastOdd)}
          </li>
        )
      })}
    </ul>
  )
}

function PhotoButton({ photo, onOpen, wide = false, square = false }: { photo: Photo; onOpen: (p: Photo) => void; wide?: boolean; square?: boolean }) {
  return (
    <button type="button" onClick={() => onOpen(photo)} className="group block w-full cursor-zoom-in overflow-hidden focus-visible:outline-mango">
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        style={{ ['--r' as string]: String(photo.ratio) }}
        className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${square ? 'aspect-square' : wide ? 'aspect-[4/3] md:aspect-(--r)' : 'aspect-[3/4] md:aspect-(--r)'}`}
      />
    </button>
  )
}

function Lightbox({ photo, onClose }: { photo: Photo | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (photo) dialog.current?.showModal()
  }, [photo])
  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => { if (e.target === dialog.current) dialog.current?.close() }}
      className="m-auto max-h-[92svh] max-w-[92vw] bg-transparent p-0 backdrop:bg-foreground/90"
    >
      {photo && (
        <div className="relative">
          <img src={photo.full} alt={photo.alt} className="max-h-[88svh] w-auto" />
          <button type="button" onClick={() => dialog.current?.close()} className="absolute top-3 right-3 flex size-12 items-center justify-center bg-mango text-foreground" aria-label="Close">
            <X size={22} />
          </button>
        </div>
      )}
    </dialog>
  )
}

function AiPhotography() {
  const [open, setOpen] = useState<Photo | null>(null)
  const row = (photos: Photo[]) => (
    <JustifiedRow items={photos} ratio={(p) => p.ratio} render={(p, wide) => <PhotoButton photo={p} onOpen={setOpen} wide={wide} />} />
  )
  return (
    <div className="gutter grid gap-3 lg:mx-auto lg:max-w-[min(80rem,calc(100%-2*var(--gutter)),calc((100svh-22rem)*1.58))] lg:px-0">
      {row(realismPhotos)}
      {row(builtPhotos)}
      <Lightbox photo={open} onClose={() => setOpen(null)} />
    </div>
  )
}

function ProductPhotography() {
  const [open, setOpen] = useState<Photo | null>(null)
  return (
    <div className="gutter">
      {/* Nine photos: three rows of three on phones and tablets, five over four (centered) on computers. */}
      <ul className="flex flex-wrap justify-center gap-3 lg:mx-auto lg:max-w-[min(80rem,calc((100svh-22rem)*2.5))]">
        {productPhotos.map((p) => (
          <li key={p.src} className="w-[calc((100%-1.5rem)/3)] lg:w-[calc((100%-3rem)/5)]"><PhotoButton photo={p} onOpen={setOpen} square /></li>
        ))}
      </ul>
      <Lightbox photo={open} onClose={() => setOpen(null)} />
    </div>
  )
}

function Gallery() {
  const [tab, setTab] = useState<Tab>('Video')
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="panel snap-start overflow-clip bg-foreground text-background max-lg:min-h-0 max-lg:py-14">
      {/* The title big in the middle, with two kinds of work on each side of it (stacked under it on smaller screens) */}
      <div className="gutter text-center">
        <Eyebrow className="text-mango">Gallery</Eyebrow>
        <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-[1fr_auto_auto_auto_auto_auto_1fr] lg:items-center">
          <h2 id="gallery-title" className="display col-span-2 mb-3 text-[clamp(3rem,min(7vw,10svh),7rem)] lg:col-span-1 lg:col-start-4 lg:row-start-1 lg:mx-[2.5vw] lg:mb-0">See the work</h2>
          <div role="tablist" aria-label="Type of work" className="contents">
            {tabs.map((t, i) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`min-h-11 border-2 px-4 text-base font-semibold transition-colors lg:row-start-1 ${['lg:col-start-2', 'lg:col-start-3', 'lg:col-start-5', 'lg:col-start-6'][i]} ${tab === t ? 'border-mango bg-mango text-foreground' : 'border-background/40 hover:border-mango'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-4 font-serif text-[1.1rem] text-background/85 lg:mt-3 lg:text-[1.3rem]">{tabNotes[tab]}</p>
      </div>
      <div role="tabpanel" aria-label={tab} className="mt-6 lg:mt-[4svh]">
        {tab === 'Video' && (
          <VideoCarousel videos={filmVideos} />
        )}
        {tab === 'AI video' && (
          <div className="gutter">
            <JustifiedRow
              items={aiVideos}
              phoneColumns={1}
              ratio={(v) => (v.wide ? 16 / 9 : 9 / 16)}
              render={(v) => <VideoCover video={v} className={v.wide ? 'aspect-video' : undefined} />}
            />
          </div>
        )}
        {tab === 'AI photography' && <AiPhotography />}
        {tab === 'Product photography' && <ProductPhotography />}
      </div>
    </section>
  )
}

function About() {
  const row = 'grid gap-x-6 gap-y-0.5 border-t border-border py-2.5 text-[1.1rem] sm:grid-cols-[1fr_auto] lg:text-[1.15rem]'
  return (
    <section id="about" aria-labelledby="about-title" className="gutter panel snap-start border-t border-border bg-white">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-20">
        <div>
          <SectionHead eyebrow={about.eyebrow} title={about.title} id="about-title" />
          <Prose paragraphs={about.paragraphs.slice(2, 3)} className="mt-6" />
          <picture className="mt-6 hidden aspect-[2/1] overflow-hidden xl:block">
            <source type="image/avif" srcSet={`${site.hats(800, 'avif')} 800w, ${site.hats(920, 'avif')} 920w`} sizes="40vw" />
            <img src={site.hats(800, 'webp')} width={920} height={1635} loading="lazy" decoding="async" alt="Alejandro in a large orange hat and white overalls walking down a city sidewalk, from a TruFace Studios shoot" className="h-full w-full object-cover object-[50%_57%]" />
          </picture>
        </div>
        <Reveal className="lg:pt-2">
          <h3 className="text-base font-bold tracking-[0.08em] text-muted-foreground uppercase">Experience</h3>
          <ol className="mt-3 border-b border-border">
            {background.jobs.map((job) => (
              <li key={job.company} className={row}>
                <p><span className="font-bold">{job.title}</span>, {job.company}</p>
                <p className="text-muted-foreground sm:text-right">{job.dates}</p>
              </li>
            ))}
          </ol>
          <h3 className="mt-5 text-base font-bold tracking-[0.08em] text-muted-foreground uppercase">Education &amp; certificates</h3>
          <p className="mt-2 text-[1.1rem] lg:text-[1.15rem]"><span className="font-bold">{background.education.title}</span>, {background.education.school}</p>
          <p className="mt-1 text-[1.1rem] lg:text-[1.15rem]">
            {background.certificates.map((c, i) => (
              <Fragment key={c.title}>
                {i > 0 && ' · '}
                <a href={c.href} target="_blank" rel="noreferrer" className="underline decoration-1 underline-offset-4 hover:decoration-2">
                  {c.title}, {c.issuer}
                  <span className="sr-only"> (certificate, opens in a new tab)</span>
                </a>
              </Fragment>
            ))}
          </p>
          <h3 className="mt-5 text-base font-bold tracking-[0.08em] text-muted-foreground uppercase">Tools</h3>
          <p className="mt-2 text-[1.1rem] leading-snug lg:text-[1.15rem]">{tools.join(' · ')}</p>
        </Reveal>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="gutter panel relative snap-start bg-mango lg:pr-[48%]">
      <AiPhoto name="golden-hour" className="mb-8 block aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:mb-0 lg:aspect-auto lg:w-[44%]" position="40% 60%" sizes="(min-width: 1024px) 44vw, 100vw" />
      <Eyebrow className="text-foreground/70">{contact.eyebrow}</Eyebrow>
      <h2 id="contact-title" className="display mt-3 max-w-[14ch] text-[clamp(3rem,min(6vw,12svh),6rem)]">{contact.title}</h2>
      <Prose paragraphs={contact.paragraphs.slice(1)} className="mt-6" />
      <p className="mt-8">
        <a
          href={`mailto:${site.email}`}
          className="inline-block py-2 text-[clamp(1.1rem,3.4vw,2.6rem)] font-semibold tracking-tight underline decoration-2 underline-offset-[0.2em] hover:decoration-4"
        >
          {site.email}
        </a>
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
        <LinkButton href={`mailto:${site.email}`}>Get in touch</LinkButton>
        <TextLink href={site.linkedin} external>LinkedIn</TextLink>
      </div>
      <p className="mt-6 text-lg font-semibold">Miami, Florida · English &amp; Spanish</p>
    </section>
  )
}

function Footer() {
  return (
    <footer className="gutter bg-foreground py-8 text-background">
      <p className="font-bold">Alejandro Blanco</p>
      <p className="mt-1 text-sm text-background/80">Marketing · Creative strategy · Brand communication. Based in Miami, Florida.</p>
      <p className="mt-3 text-sm text-background/60">© 2026 Alejandro Blanco · Atmosphere images created with Higgsfield AI</p>
    </footer>
  )
}

// The picture side of a project page: its videos, or a big yellow panel with the result when there is no video.
function ProjectVisual({ project, media }: { project: Project; media: Video[] }) {
  if (media.length > 0) {
    return (
      <div className="flex justify-center gap-3 lg:justify-end lg:gap-4">
        {media.slice(0, 2).map((video) => (
          <div key={video.id} className="min-w-0 flex-1 lg:w-[calc(min(68svh,42rem)*9/16)] lg:flex-none">
            <VideoCover video={video} eager />
          </div>
        ))}
        {media.length === 1 && project.results && (
          <dl className="flex min-w-0 flex-1 flex-col justify-end gap-6 bg-mango p-5 lg:w-[calc(min(68svh,42rem)*9/16)] lg:flex-none lg:p-7">
            {project.results.map((r) => (
              <div key={r.value} className="flex flex-col border-t-4 border-foreground pt-3">
                <dt className="order-2 mt-2 text-base leading-snug font-semibold lg:text-lg">{r.label}</dt>
                <dd className="display order-1 text-[clamp(3rem,min(6vw,11svh),6rem)]">{r.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    )
  }
  return (
    <div className="flex min-h-[22rem] flex-col justify-between gap-8 bg-mango p-8 lg:h-[min(68svh,42rem)] lg:w-[min(34vw,30rem)] lg:p-10">
      {project.results ? (
        <dl className="grid h-full content-between gap-8">
          {project.results.map((r) => (
            <div key={r.value} className="flex flex-col border-t-4 border-foreground pt-4">
              <dt className="order-2 mt-2 max-w-[24ch] text-lg leading-snug font-semibold">{r.label}</dt>
              <dd className="display order-1 text-[clamp(4rem,min(7vw,13svh),7.5rem)]">{r.value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <>
          {project.stat?.logo ? (
            <img
              src={logoSrc(project.stat.logo)}
              alt={logos.find((l) => l.name === project.stat?.logo)?.brand ?? ''}
              decoding="async"
              className="size-[clamp(9rem,min(16vw,30svh),15rem)]"
            />
          ) : (
            <span className="display text-[clamp(6rem,min(12vw,24svh),13rem)]">{project.stat?.value}</span>
          )}
          {project.note && <p className="max-w-[20ch] text-xl leading-snug font-semibold lg:text-2xl">{project.note}</p>}
        </>
      )}
    </div>
  )
}

function ProjectPage({ project }: { project: Project }) {
  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]
  const media = (project.videos ?? []).map(videoById).filter((v) => v !== undefined)
  return (
    <article aria-labelledby="project-title">
      {/* One screen: the idea on the left, the work itself on the right */}
      <div className="gutter grid min-h-svh content-center gap-10 pt-24 pb-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16 lg:pb-[6svh]">
        <div>
          <a href="#work" className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline underline-offset-4">
            <ArrowLeft aria-hidden="true" size={18} /> All work
          </a>
          <Eyebrow className="mt-6 text-muted-foreground lg:mt-[3svh]">{project.name}</Eyebrow>
          <h1 id="project-title" className="display mt-4 max-w-[17ch] text-[clamp(2.8rem,min(5.6vw,10svh),5.5rem)]">{project.headline}</h1>
          <p className="mt-5 max-w-[40ch] font-serif text-[clamp(1.3rem,min(1.9vw,3.6svh),1.9rem)] leading-[1.35]">{project.summary}</p>
          {media.length > 1 && project.results && (
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              {project.results.map((r) => (
                <div key={r.value} className="flex flex-col">
                  <dt className="order-2 font-semibold">{r.label}</dt>
                  <dd className="display order-1 text-[clamp(3rem,min(5vw,9svh),4.5rem)]">{r.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className="mt-8 text-sm font-bold tracking-[0.08em] text-muted-foreground uppercase lg:mt-[4svh]">What I did</p>
          <p className="mt-2 text-lg font-semibold">{project.did.join('  ·  ')}</p>
          {project.logos && (
            <>
              <p className="mt-6 text-sm font-bold tracking-[0.08em] text-muted-foreground uppercase lg:mt-[3svh]">Campaigns with TikTok LATAM and Alkimiads</p>
              <ul className="mt-3 flex flex-wrap items-center gap-3">
                {project.logos.map((name) => {
                  const logo = logos.find((l) => l.name === name)
                  return (
                    <li key={name} className="flex h-14 w-24 items-center justify-center bg-white lg:h-[min(4rem,8svh)] lg:w-[min(7rem,14svh)]">
                      <img src={logoSrc(name)} alt={logo?.brand ?? name} loading="lazy" className="max-h-[70%] max-w-[70%] object-contain" />
                    </li>
                  )
                })}
              </ul>
            </>
          )}
        </div>
        <ProjectVisual project={project} media={media} />
      </div>
      <a href={`#/work/${next.slug}`} className="group gutter flex items-center justify-between gap-6 bg-foreground py-8 text-background">
        <span>
          <span className="block text-sm font-bold tracking-[0.08em] text-background/70 uppercase">Next project</span>
          <span className="display mt-2 block text-[clamp(2rem,4vw,3.4rem)]">{next.brand}</span>
        </span>
        <ArrowRight aria-hidden="true" size={40} className="shrink-0 text-mango transition-transform group-hover:translate-x-1" />
      </a>
    </article>
  )
}

export default function App() {
  const route = useRoute()
  const project = route.startsWith('#/work/') ? projects.find((p) => `#/work/${p.slug}` === route) : undefined

  // Project pages open at the top. Section links from a project page land on that section of the homepage.
  useEffect(() => {
    if (project) window.scrollTo({ top: 0, behavior: 'instant' })
    else if (route.length > 1 && !route.startsWith('#/')) document.getElementById(route.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [project, route])

  return (
    <LazyMotion features={domAnimation} strict>
      <a href="#main" className="sr-only z-20 bg-foreground p-3 text-background focus:not-sr-only focus:absolute">Skip to content</a>
      <Header />
      <main id="main">
        {project ? (
          <ProjectPage project={project} />
        ) : (
          <>
            <Hero />
            <Work />
            <Brands />
            <Expertise />
            <Gallery />
            <About />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </LazyMotion>
  )
}
