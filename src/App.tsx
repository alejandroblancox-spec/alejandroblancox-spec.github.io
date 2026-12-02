import type { ReactNode } from 'react'
import { LazyMotion, domAnimation } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Funnel } from '@/components/funnel'
import { LinkButton } from '@/components/link-button'
import { NameReveal, Reveal } from '@/components/motion'
import { VideoCarousel } from '@/components/video-carousel'
import { VideoCover } from '@/components/video-player'
import { aiSkills, experience, site, skills, software } from '@/content'
import { videos, yauca } from '@/videos'

const photoSizes = '(min-width: 768px) 42vw, 100vw'
const srcSet = (ext: string) => [480, 800, 1120].map((w) => `${site.photo(w, ext)} ${w}w`).join(', ')

function Header() {
  return (
    <header className="gutter absolute inset-x-0 top-0 z-10 flex h-16 items-center md:right-[42%]">
      <nav aria-label="Main" className="flex gap-4 text-[0.95rem] font-semibold sm:gap-6">
        <a className="py-3 underline-offset-4 hover:underline" href="#work">Work</a>
        <a className="py-3 underline-offset-4 hover:underline" href="#videos">Videos</a>
        <a className="py-3 underline-offset-4 hover:underline" href="#experience">Experience</a>
        <a className="py-3 underline-offset-4 hover:underline" href="#contact">Contact</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section aria-labelledby="name" className="relative flex min-h-svh flex-col max-md:snap-start md:min-h-0 md:grid md:grid-cols-[58fr_42fr]">
      <div className="gutter flex min-w-0 flex-col justify-end md:max-lg:justify-center pt-18 pb-7 md:pt-16 md:pb-[3.5svh]">
        <h1 id="name" className="display text-[min(10rem,calc((100vw-2*var(--gutter))/4.3))] uppercase md:text-[min(13rem,calc(32svh-5.75rem),calc((58vw-2*var(--gutter))/4.3))]">
          <NameReveal lines={['Alejandro', 'Blanco']} />
        </h1>
        <p className="mt-5 max-w-[36ch] text-balance font-serif text-[1.35rem] leading-[1.25] md:mt-[2.4svh] md:text-[clamp(1.2rem,min(2.1vw,3.4svh),1.9rem)]">
          Bilingual marketer in Miami with a hospitality degree, specializing in brand stories, video and campaigns that turn attention into leads.
        </p>
        <div className="mt-5 md:mt-[2.6svh]">
          <LinkButton href="#contact">Contact</LinkButton>
        </div>
      </div>
      <picture className="relative block min-h-44 flex-1 md:absolute md:inset-y-0 md:right-0 md:min-h-0 md:w-[42%]">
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

function Figure({ value, label, children }: { value: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="border-t-2 border-foreground py-[2.2svh] md:border-t-0 md:border-l-2 md:py-1 md:pl-5">
      <dt className="text-lg font-semibold lg:text-base">{label}</dt>
      <dd>
        <span className="display block py-2 text-[clamp(4rem,11svh,5.5rem)] tabular-nums lg:text-[clamp(3.5rem,10svh,7rem)]">{value}</span>
        <span className="block max-w-[44ch] font-serif text-lg leading-snug lg:text-base lg:leading-snug">{children}</span>
      </dd>
    </div>
  )
}

function Numbers() {
  return (
    <section aria-labelledby="results" className="gutter bg-mango max-md:panel max-md:snap-start md:py-[2.6svh]">
      <h2 id="results" className="sr-only">Results</h2>
      <dl className="grid md:grid-cols-3 md:gap-8">
        <Figure value="6.9M+" label="Video views">
          On Peace of Mind’s TikTok and Instagram. Role: leading content strategy and video production.
        </Figure>
        <Figure value="~60" label="Qualified leads a month">
          From campaigns managed for Peace of Mind Wellness, on $80/day in Meta ad spend.
        </Figure>
        <Figure value="67.8K" label="Views on one reel">
          For Yauca, on Instagram and TikTok. Role: scripting, filming and editing.
        </Figure>
      </dl>
    </section>
  )
}

function Step({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="text-base font-bold">{name}</h4>
      <div className="mt-1 max-w-[58ch] space-y-2.5 font-serif text-[1.15rem] leading-[1.42] lg:text-[1.1rem]">{children}</div>
    </div>
  )
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-11 items-center gap-1 font-semibold underline decoration-2 underline-offset-4 hover:decoration-mango"
    >
      {children} <ArrowUpRight aria-hidden="true" size={18} />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}

function Yauca() {
  const stats = [['1,548', 'likes'], ['702', 'saves'], ['752', 'shares']]
  return (
    <article aria-labelledby="yauca" className="panel snap-start bg-foreground text-background max-md:py-0">
      <div className="gutter grid gap-x-14 gap-y-6 md:grid-cols-[auto_minmax(0,1fr)] md:grid-rows-[auto_1fr] xl:gap-x-20">
        <div className="flex flex-col justify-center gap-5 max-md:min-h-svh md:contents">
        <Reveal className="md:self-end">
          <p className="font-semibold text-mango">Yauca, organic content</p>
          <h3 id="yauca" className="display mt-2 text-[clamp(3rem,min(6.4vw,12svh),6.5rem)]">67.8K views for a Wynwood food truck</h3>
        </Reveal>
        <Reveal className="w-[min(100%,calc(64svh*9/16))] md:col-start-1 md:row-span-2 md:row-start-1 md:w-[16rem] md:self-center lg:w-[calc(min(78svh,46rem)*9/16)]">
          <VideoCover video={yauca} eager />
        </Reveal>
        </div>
        <Reveal className="max-md:flex max-md:min-h-svh max-md:snap-start max-md:flex-col max-md:justify-center max-md:py-6">
          <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-x-12">
            <div className="grid content-start gap-5">
            <Step name="Problem">
              <p>Yauca needed to bring more people to its food truck.</p>
            </Step>
            <Step name="Approach">
              <p>
                People connect with people, so the reel centers on Renzo and Alfredo, two Peruvian cousins who brought
                their traditional recipes to Miami.
              </p>
              <p>
                It speaks to two audiences: people in Miami and people looking for Peruvian food. It opens with a Miami hook
                and uses Spanish captions, plus hashtags for Peruvian food, Wynwood and Miami food trucks.
                Role: scripting, filming and editing.
              </p>
              <p className="text-base text-background/80">Yauca reached out and provided the meal.</p>
            </Step>
            </div>
            <Step name="Result">
              <p>
                <span className="display block text-[clamp(4.5rem,min(7vw,13svh),7rem)] text-mango">67.8K</span>
                <span className="mt-2 block font-sans text-xl font-bold">views across Instagram and TikTok</span>
                <span className="block">41.5K on Instagram and 26.3K on TikTok</span>
              </p>
              <dl className="flex flex-wrap gap-x-8 gap-y-3 pt-1">
                {stats.map(([value, label]) => (
                  <div key={label} className="flex flex-col-reverse">
                    <dt className="text-lg">{label}</dt>
                    <dd className="display text-[2.6rem]">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-base text-background/80">Likes, saves and shares are from TikTok. TikTok numbers checked November 30, 2026.</p>
            </Step>
          </div>
        </Reveal>
      </div>
    </article>
  )
}

function PeaceOfMind() {
  const results = [
    ['~60', 'qualified leads a month', 'On $80/day in Meta ad spend.'],
    ['6.9M+', 'video views', 'Across the clinic’s TikTok and Instagram.'],
  ]
  return (
    <article aria-labelledby="peace-of-mind" className="snap-start md:grid md:min-h-svh md:grid-cols-[64fr_36fr]">
      <div className="gutter panel">
        <Reveal>
          <p className="font-semibold text-muted-foreground">Peace of Mind Wellness</p>
          <h3 id="peace-of-mind" className="display mt-2 text-[clamp(2.8rem,min(5vw,10svh),5.5rem)]">
            From physical therapy clinic to wellness center
          </h3>
          <p className="mt-3 text-muted-foreground">Clinic Operations &amp; Marketing Manager, 2024 to present</p>
        </Reveal>
        <Reveal className="mt-6 grid gap-5 lg:mt-[3.5svh]">
          <Step name="Problem">
            <p>Peace of Mind was a physical therapy clinic with very little online presence.</p>
          </Step>
          <Step name="Role">
            <p>
              Supported the clinic’s expansion into a wellness center, with services including IV therapy, peptide therapy
              and hyperbaric oxygen sessions.
            </p>
            <p>
              Lead content strategy and video production. Manage digital campaigns and use the results to improve
              performance.
            </p>
          </Step>
        </Reveal>
      </div>
      <div className="gutter panel bg-mango max-md:snap-start md:px-[clamp(1.5rem,3vw,3.5rem)]">
        <h4 className="text-base font-bold">Result</h4>
        <dl className="mt-3 grid gap-[4svh]">
          {results.map(([value, label, text]) => (
            <div key={label} className="flex flex-col border-t-2 border-foreground pt-4">
              <dt className="order-2 mt-2 text-xl font-bold">{label}</dt>
              <dd className="display order-1 text-[clamp(4.5rem,min(8.5vw,17svh),9rem)]">{value}</dd>
              <dd className="order-3 mt-1 font-serif text-[1.15rem] leading-snug">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  )
}

function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title" className="sr-only">Work</h2>
      <Yauca />
      <Funnel />
      <PeaceOfMind />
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

const hatsSizes = '(min-width: 1280px) 29vw, 100vw'
const hatsSrcSet = (ext: string) => [480, 800, 920].map((w) => `${site.hats(w, ext)} ${w}w`).join(', ')

function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative snap-start border-t border-border bg-white md:gutter md:panel xl:[--hats:min(29vw,50svh)] xl:pr-[calc(var(--hats)+var(--gutter))]"
    >
      {/* Phones: the photo fills one screen behind the heading. Wide screens: a full-height column. Hidden in between. */}
      <div className="relative max-md:h-svh md:contents">
        <picture className="absolute inset-0 md:max-xl:hidden xl:left-auto xl:w-(--hats)">
          <source type="image/avif" srcSet={hatsSrcSet('avif')} sizes={hatsSizes} />
          <img
            src={site.hats(800, 'webp')}
            srcSet={hatsSrcSet('webp')}
            sizes={hatsSizes}
            width={920}
            height={1636}
            loading="lazy"
            decoding="async"
            alt="Two people in large orange hats and white overalls walking toward the camera on a city sidewalk"
            className="h-full w-full object-cover object-[45%_62%]"
          />
        </picture>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-foreground via-foreground/75 to-transparent md:hidden" />
        <h2
          id="experience-title"
          className="display text-[clamp(3rem,min(6vw,9svh),5rem)] max-md:gutter max-md:absolute max-md:bottom-8 max-md:text-[4rem] max-md:text-background"
        >
          Experience
        </h2>
      </div>
      <ol className="max-md:gutter max-md:snap-start max-md:py-8 md:mt-5 lg:mt-[3svh]">
        {experience.map((job) => (
          <li key={job.company} className="grid gap-x-10 gap-y-1 border-t border-border py-3.5 md:grid-cols-[9rem_1fr_1.4fr] xl:grid-cols-[7.5rem_1fr_1.4fr] xl:gap-x-6 xl:py-[min(0.75rem,1.2svh)]">
            <p className="text-muted-foreground">{job.dates}</p>
            <div>
              <h3 className="text-xl leading-tight font-bold">{job.title}</h3>
              <p className="mt-1">{job.company}</p>
            </div>
            <p className="max-w-[66ch] font-serif text-[1.08rem] leading-[1.38]">{job.text}</p>
          </li>
        ))}
        <li className="grid gap-x-10 gap-y-1 border-t border-border py-3.5 md:grid-cols-[9rem_1fr_1.4fr] xl:grid-cols-[7.5rem_1fr_1.4fr] xl:gap-x-6 xl:py-[min(0.75rem,1.2svh)]">
          <p className="text-muted-foreground">Education</p>
          <div>
            <h3 className="text-xl leading-tight font-bold">B.A. in Hospitality Management</h3>
            <p className="mt-1">Florida International University</p>
          </div>
        </li>
        <li className="grid gap-x-10 gap-y-1 border-y border-border py-3.5 md:grid-cols-[9rem_1fr_1.4fr] xl:grid-cols-[7.5rem_1fr_1.4fr] xl:gap-x-6 xl:py-[min(0.75rem,1.2svh)]">
          <p className="text-muted-foreground">Certificates, 2026</p>
          <div>
            <h3 className="text-xl leading-tight font-bold">Claude 101</h3>
            <p className="mt-1">Anthropic</p>
          </div>
          <div>
            <h3 className="text-xl leading-tight font-bold">AI Creation: First Steps</h3>
            <p className="mt-1">Higgsfield Academy</p>
          </div>
        </li>
      </ol>
    </section>
  )
}

function Skills() {
  return (
    <section aria-labelledby="skills-title" className="gutter panel snap-start border-t border-border bg-white">
      <h2 id="skills-title" className="display text-[clamp(3rem,min(6vw,9svh),5rem)]">Skills</h2>
      <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 lg:mt-[2.5svh] lg:grid-cols-5">
        {skills.map(({ group, items }) => (
          <div key={group}>
            <h3 className="text-lg font-bold">{group}</h3>
            <ul className="mt-1 font-serif text-[1.08rem] leading-[1.45]">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-7 max-lg:snap-start max-lg:pt-6 lg:mt-[3.5svh] lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h2 className="display text-[clamp(2.4rem,min(4vw,6.5svh),3.4rem)]">AI skills</h2>
          <ul className="mt-3 border-t-4 border-mango">
            {aiSkills.map((item) => (
              <li key={item} className="border-b border-border py-2 font-serif text-[1.08rem] leading-snug">{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="display text-[clamp(2.4rem,min(4vw,6.5svh),3.4rem)]">Software</h2>
          <dl className="mt-3 border-t-4 border-foreground">
            {software.map(({ group, items }) => (
              <div key={group} className="grid gap-x-6 gap-y-0.5 border-b border-border py-2 sm:grid-cols-[11rem_1fr]">
                <dt className="font-bold">{group}</dt>
                <dd className="font-serif text-[1.08rem] leading-snug">{items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <p className="mt-5 font-serif text-[1.08rem]"><strong className="font-sans">Languages:</strong> English and Spanish</p>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="gutter panel snap-start bg-mango">
      <h2 id="contact-title" className="display text-[clamp(4rem,11vw,10rem)]">Let’s talk</h2>
      <p className="mt-8">
        <a
          href={`mailto:${site.email}`}
          className="inline-block py-2 text-[clamp(1.1rem,3.6vw,3rem)] font-semibold tracking-tight underline decoration-2 underline-offset-[0.2em] hover:decoration-4"
        >
          {site.email}
        </a>
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <TextLink href={site.linkedin}>LinkedIn</TextLink>
        <TextLink href={site.instagram}>Instagram</TextLink>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <a href="#main" className="sr-only z-20 bg-foreground p-3 text-background focus:not-sr-only focus:absolute">Skip to content</a>
      <Header />
      <main id="main">
        <div className="md:grid md:min-h-svh md:snap-start md:grid-rows-[1fr_auto]">
          <Hero />
          <Numbers />
        </div>
        <Work />
        <Videos />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </LazyMotion>
  )
}
