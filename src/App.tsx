import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { LazyMotion, domAnimation } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { LinkButton } from '@/components/link-button'
import { NameReveal, Reveal } from '@/components/motion'
import { VideoCarousel } from '@/components/video-carousel'
import { VideoCover } from '@/components/video-player'
import { site } from '@/content'
import { about, background, contact, expertise, hero, perspective, projects, technology, work, writing } from '@/copy'
import type { Project } from '@/copy'
import { videos } from '@/videos'

const photoSizes = '(min-width: 768px) 42vw, 100vw'
const srcSet = (ext: string) => [480, 800, 1120].map((w) => `${site.photo(w, ext)} ${w}w`).join(', ')
const videoById = (id: string) => videos.find((v) => v.id === id)

const nav = [
  ['Work', '#work'],
  ['Expertise', '#expertise'],
  ['Writing', '#writing'],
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

function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-sm font-bold tracking-[0.08em] uppercase ${className}`}>{children}</p>
}

function SectionHead({ eyebrow, title, id, tone = 'text-muted-foreground' }: { eyebrow: string; title: string; id: string; tone?: string }) {
  return (
    <Reveal>
      <Eyebrow className={tone}>{eyebrow}</Eyebrow>
      <h2 id={id} className="display mt-3 max-w-[18ch] text-[clamp(2.4rem,min(5.4vw,10svh),5rem)]">{title}</h2>
    </Reveal>
  )
}

function Prose({ paragraphs, className = '' }: { paragraphs: string[]; className?: string }) {
  return (
    <div className={`max-w-[62ch] space-y-4 font-serif text-[1.18rem] leading-[1.5] ${className}`}>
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
    <header className="gutter absolute inset-x-0 top-0 z-10 flex h-16 items-center justify-between gap-4 md:right-[42%]">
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
      <div className="gutter flex min-w-0 flex-col justify-end pt-20 pb-8 md:justify-center md:pb-[4svh]">
        <Eyebrow className="text-muted-foreground">{hero.eyebrow}</Eyebrow>
        <h1 id="name" className="display mt-3 text-[min(8rem,calc((100vw-2*var(--gutter))/4.3))] uppercase md:text-[min(9rem,20svh,calc((58vw-2*var(--gutter))/4.3))]">
          <NameReveal lines={['Alejandro', 'Blanco']} />
        </h1>
        <p className="mt-5 max-w-[24ch] font-serif text-[clamp(1.5rem,min(2.6vw,4.4svh),2.4rem)] leading-[1.15] md:mt-[2.2svh]">{hero.headline}</p>
        <p className="mt-4 max-w-[60ch] font-serif text-[1.08rem] leading-snug md:mt-[1.8svh]">
          {hero.intro} {hero.approach}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3 md:mt-[2.6svh]">
          <LinkButton href="#work">View my work</LinkButton>
          <a href="#contact" className="inline-flex min-h-12 items-center border-2 border-foreground px-5 font-semibold transition-colors hover:bg-mango">
            Get in touch
          </a>
        </div>
        <p className="mt-4 text-sm font-semibold text-muted-foreground md:mt-[2.2svh]">{hero.location}</p>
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

function TwoColumn({ id, head, children, className = '' }: { id?: string; head: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`gutter panel snap-start ${className}`}>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        {head}
        <Reveal className="lg:pt-10">{children}</Reveal>
      </div>
    </section>
  )
}

function Perspective() {
  return (
    <TwoColumn className="border-t border-border bg-white" head={<SectionHead eyebrow={perspective.eyebrow} title={perspective.title} id="perspective-title" />}>
      <Prose paragraphs={perspective.paragraphs} />
    </TwoColumn>
  )
}

function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="gutter panel snap-start bg-foreground text-background">
      <SectionHead eyebrow={expertise.eyebrow} title={expertise.title} id="expertise-title" tone="text-mango" />
      <p className="mt-4 max-w-[62ch] font-serif text-[1.15rem] leading-snug text-background/85">{expertise.intro}</p>
      <ol className="mt-8 grid gap-8 lg:mt-[4svh] lg:grid-cols-3 lg:gap-10">
        {expertise.stages.map((stage, i) => (
          <li key={stage.name} className="border-t-4 border-mango pt-4">
            <p className="font-bold text-mango">0{i + 1} {stage.name}</p>
            <h3 className="display mt-2 text-[clamp(1.7rem,2.4vw,2.3rem)]">{stage.title}</h3>
            <p className="mt-3 font-serif text-[1.05rem] leading-[1.45] text-background/85">{stage.text}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {stage.items.map((item) => (
                <li key={item} className="border border-background/30 px-2.5 py-1 text-sm">{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const video = project.videos?.[0] ? videoById(project.videos[0]) : undefined
  const result = project.results?.[0]
  return (
    <Reveal className="h-full">
      <article aria-labelledby={`card-${project.slug}`} className="grid h-full gap-5 border-t-4 border-foreground pt-5 sm:grid-cols-[1fr_auto]">
        <div className="flex flex-col">
          <p className="font-bold">0{index + 1} {project.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">{project.tags}</p>
          <h3 id={`card-${project.slug}`} className="display mt-3 text-[clamp(1.9rem,2.8vw,2.8rem)]">{project.headline}</h3>
          <p className="mt-3 max-w-[48ch] font-serif text-[1.08rem] leading-snug">{project.summary}</p>
          {result && (
            <p className="mt-4 flex items-baseline gap-3">
              <span className="display text-[2.6rem]">{result.value}</span>
              <span className="max-w-[28ch] text-sm leading-snug font-semibold">{result.label}</span>
            </p>
          )}
          <div className="mt-auto pt-4">
            <TextLink href={`#/work/${project.slug}`}>{project.cta}</TextLink>
          </div>
        </div>
        {video && (
          <div className="w-36 max-sm:hidden lg:w-40">
            <VideoCover video={video} />
          </div>
        )}
      </article>
    </Reveal>
  )
}

function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="gutter panel snap-start">
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
        <SectionHead eyebrow={work.eyebrow} title={work.title} id="work-title" />
        <p className="max-w-[52ch] font-serif text-[1.15rem] leading-snug">{work.intro}</p>
      </div>
      <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-x-12 lg:mt-[4svh]">
        {projects.map((project, i) => <ProjectCard key={project.slug} project={project} index={i} />)}
      </div>
    </section>
  )
}

function Videos() {
  return (
    <section id="videos" aria-labelledby="videos-title" className="panel snap-start overflow-clip bg-foreground text-background">
      <VideoCarousel videos={videos}>
        <h2 id="videos-title" className="display text-[clamp(3.5rem,min(9vw,15svh),8rem)]">Videos</h2>
        <p className="mt-3 font-serif text-[1.05rem] leading-snug md:text-[1.25rem]">Food stories, brand films and AI video.</p>
      </VideoCarousel>
    </section>
  )
}

function Writing() {
  return (
    <section id="writing" aria-labelledby="writing-title" className="gutter panel snap-start bg-mango">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <SectionHead eyebrow={writing.eyebrow} title={writing.title} id="writing-title" tone="text-foreground/70" />
        <Reveal className="lg:pt-10">
          <Prose paragraphs={writing.paragraphs} />
        </Reveal>
      </div>
      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:mt-[4svh]">
        {writing.categories.map((c) => (
          <div key={c.name} className="border-t-2 border-foreground pt-4">
            <h3 className="text-xl font-bold">{c.name}</h3>
            <p className="mt-2 max-w-[46ch] font-serif text-[1.08rem] leading-snug">{c.text}</p>
            <div className="mt-2"><TextLink href={c.link.href}>{c.link.label}</TextLink></div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Technology() {
  return (
    <section aria-labelledby="technology-title" className="gutter panel snap-start bg-white">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <SectionHead eyebrow={technology.eyebrow} title={technology.title} id="technology-title" />
          <Prose paragraphs={technology.paragraphs} className="mt-5 text-[1.1rem]" />
        </div>
        <dl className="border-t-4 border-foreground lg:mt-10">
          {technology.groups.map(({ name, items }) => (
            <div key={name} className="grid gap-x-6 gap-y-0.5 border-b border-border py-3 sm:grid-cols-[11rem_1fr]">
              <dt className="font-bold">{name}</dt>
              <dd className="font-serif text-[1.08rem] leading-snug">{items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function About() {
  return (
    <TwoColumn id="about" head={<SectionHead eyebrow={about.eyebrow} title={about.title} id="about-title" />}>
      <Prose paragraphs={about.paragraphs} />
    </TwoColumn>
  )
}

function Background() {
  const row = 'grid gap-x-10 gap-y-1 border-t border-border py-4 md:grid-cols-[9rem_1fr_1.4fr] lg:py-[min(1rem,1.6svh)]'
  return (
    <section aria-labelledby="background-title" className="gutter panel snap-start border-t border-border bg-white">
      <SectionHead eyebrow={background.eyebrow} title={background.title} id="background-title" />
      <ol className="mt-6 lg:mt-[3svh]">
        {background.jobs.map((job) => (
          <li key={job.company} className={row}>
            <p className="text-muted-foreground">{job.dates}</p>
            <div>
              <h3 className="text-xl leading-tight font-bold">{job.title}</h3>
              <p className="mt-1">{job.company}</p>
            </div>
            <p className="max-w-[60ch] font-serif text-[1.08rem] leading-[1.4]">{job.text}</p>
          </li>
        ))}
        <li className={row}>
          <p className="text-muted-foreground">Education</p>
          <div>
            <h3 className="text-xl leading-tight font-bold">{background.education.title}</h3>
            <p className="mt-1">{background.education.school}</p>
          </div>
          <p className="max-w-[60ch] font-serif text-[1.08rem] leading-[1.4]">{background.education.text}</p>
        </li>
        <li className={`${row} border-b`}>
          <p className="text-muted-foreground">Certificates, 2026</p>
          {background.certificates.map((c) => (
            <div key={c.title}>
              <h3 className="text-xl leading-tight font-bold">{c.title}</h3>
              <p className="mt-1">{c.issuer}</p>
            </div>
          ))}
        </li>
      </ol>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="gutter panel snap-start bg-mango">
      <Eyebrow className="text-foreground/70">{contact.eyebrow}</Eyebrow>
      <h2 id="contact-title" className="display mt-3 max-w-[16ch] text-[clamp(2.8rem,7vw,6.5rem)]">{contact.title}</h2>
      <Prose paragraphs={contact.paragraphs} className="mt-6" />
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
      <p className="mt-6 font-semibold">Miami, Florida · English &amp; Spanish</p>
    </section>
  )
}

function Footer() {
  return (
    <footer className="gutter bg-foreground py-8 text-background">
      <p className="font-bold">Alejandro Blanco</p>
      <p className="mt-1 text-sm text-background/80">Marketing · Creative strategy · Brand communication. Based in Miami, Florida.</p>
      <p className="mt-3 text-sm text-background/60">© 2026 Alejandro Blanco</p>
    </footer>
  )
}

function ProjectPage({ project }: { project: Project }) {
  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]
  const media = (project.videos ?? []).map(videoById).filter((v) => v !== undefined)
  return (
    <article aria-labelledby="project-title" className="gutter pt-24 pb-16">
      <a href="#work" className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline underline-offset-4">
        <ArrowLeft aria-hidden="true" size={18} /> All work
      </a>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div>
          <p className="font-bold">{project.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">{project.tags}</p>
          <h1 id="project-title" className="display mt-4 max-w-[18ch] text-[clamp(2.6rem,6vw,5.5rem)]">{project.headline}</h1>
          <Prose paragraphs={project.body} className="mt-8" />
        </div>
        <aside className="grid content-start gap-8">
          {media.map((video) => (
            <div key={video.id} className="w-[min(100%,18rem)]">
              <VideoCover video={video} />
            </div>
          ))}
          {project.results && (
            <div className="bg-mango p-6">
              <h2 className="text-sm font-bold tracking-[0.08em] uppercase">Results</h2>
              <dl className="mt-3 grid gap-5">
                {project.results.map((r) => (
                  <div key={r.value} className="flex flex-col border-t-2 border-foreground pt-3">
                    <dt className="order-2 mt-1 leading-snug font-semibold">{r.label}</dt>
                    <dd className="display order-1 text-[3.5rem]">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          <div>
            <h2 className="text-sm font-bold tracking-[0.08em] uppercase">Selected contribution</h2>
            <ul className="mt-3 border-t-2 border-foreground">
              {project.contribution.map((item) => (
                <li key={item} className="border-b border-border py-2 font-serif text-[1.08rem]">{item}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      <div className="mt-16 border-t-4 border-foreground pt-6">
        <p className="text-sm font-bold tracking-[0.08em] text-muted-foreground uppercase">Next project</p>
        <a href={`#/work/${next.slug}`} className="display mt-2 inline-flex items-center gap-3 text-[clamp(1.8rem,4vw,3.2rem)] hover:underline">
          {next.headline} <ArrowRight aria-hidden="true" size={36} className="shrink-0" />
        </a>
      </div>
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
            <Perspective />
            <Expertise />
            <Work />
            <Videos />
            <Writing />
            <Technology />
            <About />
            <Background />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </LazyMotion>
  )
}
