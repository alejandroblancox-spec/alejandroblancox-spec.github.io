import type { ReactNode } from 'react'
import { LazyMotion, domAnimation } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Funnel } from '@/components/funnel'
import { LinkButton } from '@/components/link-button'
import { NameReveal, Reveal } from '@/components/motion'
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
          Bilingual marketer in Miami with a hospitality degree. I write, shoot and edit brand stories, and run campaigns that turn attention into leads.
        </p>
        <div className="mt-5 flex flex-wrap gap-3 md:mt-[2.6svh]">
          <LinkButton href={site.resume} download="Alejandro-Blanco-Resume.pdf">
            Download resume <ArrowDown aria-hidden="true" size={18} />
          </LinkButton>
          <LinkButton href="#contact" variant="outline">Contact</LinkButton>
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
          Across Peace of Mind’s TikTok and Instagram, where I lead content strategy and video production.
        </Figure>
        <Figure value="~60" label="Qualified leads a month">
          From campaigns I manage at Peace of Mind Wellness, on $80/day in Meta ad spend.
        </Figure>
        <Figure value="67.8K" label="Views on one reel">
          For Yauca, across Instagram and TikTok. I scripted, shot and edited it.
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
            <Step name="What I did">
              <p>
                People connect with people, so I built the reel around Renzo and Alfredo, two Peruvian cousins who brought
                their traditional recipes to Miami.
              </p>
              <p>
                I made it for two audiences: people in Miami and people looking for Peruvian food. I opened with a Miami hook
                and used Spanish captions, plus hashtags for Peruvian food, Wynwood and Miami food trucks. I scripted, shot
                and edited it.
              </p>
              <p className="text-base text-background/80">Yauca reached out and covered my meal.</p>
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

function Healthcare() {
  return (
    <article aria-labelledby="healthcare" className="gutter panel snap-start">
      <Reveal>
        <p className="font-semibold text-muted-foreground">Healthcare and wellness</p>
        <h3 id="healthcare" className="display mt-2 max-w-[18ch] text-[clamp(3rem,min(6.4vw,11svh),6.5rem)] lg:max-w-[28ch] lg:text-[clamp(2.6rem,min(6vw,calc(18svh-3.7rem)),6rem)]">
          About 60 leads a month for a wellness clinic
        </h3>
        <p className="mt-4 font-serif text-[1.25rem] leading-snug">
          I lead content and campaigns at a wellness clinic. Through INVEXA, I also help other clinics bring in patients.
        </p>
      </Reveal>
      <div className="mt-8 grid gap-10 lg:mt-[4svh] lg:grid-cols-2 lg:gap-0">
        <Reveal className="grid content-start gap-4 lg:pr-14">
          <div className="border-t-4 border-foreground pt-4">
            <p className="text-2xl font-bold">Peace of Mind Wellness</p>
            <p className="text-muted-foreground">Clinic Operations &amp; Marketing Manager, 2024 to present</p>
          </div>
          <Step name="Problem">
            <p>Peace of Mind was a physical therapy clinic with very little online presence.</p>
          </Step>
          <Step name="What I did">
            <p>
              I helped the clinic expand into a wellness center, with services including IV therapy, peptide therapy and
              hyperbaric oxygen sessions.
            </p>
            <p>
              I lead its content strategy and video production. I also manage its digital campaigns and use the results to
              improve performance.
            </p>
          </Step>
          <Step name="Result">
            <p>About 60 qualified leads a month on $80/day in Meta ad spend, and 6.9M+ video views across the clinic’s TikTok and Instagram.</p>
          </Step>
        </Reveal>
        <Reveal className="grid content-start gap-4 max-lg:min-h-[80svh] max-lg:snap-start max-lg:content-center max-lg:py-6 lg:border-l lg:border-border lg:pl-14">
          <div className="border-t-4 border-mango pt-4">
            <p className="text-2xl font-bold">INVEXA Growth</p>
            <p className="text-muted-foreground">Digital Communications &amp; Campaign Lead, 2025 to present</p>
          </div>
          <Step name="What it is">
            <p>
              INVEXA Growth helps clinics, spas and other medical businesses bring in patients with an automated system. It
              covers the full funnel, from content to booked appointments.
            </p>
          </Step>
          <Step name="What I do">
            <p>I built the six-step system above and deployed it for clinics and other businesses.</p>
            <p>We used AI agents on WhatsApp and Instagram to qualify leads, and Calendly to book appointments.</p>
          </Step>
        </Reveal>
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
      <Healthcare />
    </section>
  )
}

function Videos() {
  return (
    <section id="videos" aria-labelledby="videos-title" className="panel snap-start overflow-hidden bg-foreground text-background">
      <h2 id="videos-title" className="gutter display text-[clamp(3.5rem,min(9vw,15svh),8rem)]">Videos</h2>
      <p className="gutter mt-3 font-serif text-[1.25rem] leading-snug">Food stories, brand films and AI video.</p>
      {/* Swipe sideways on smaller screens. One row of eight on desktop. */}
      <ul className="gutter no-scrollbar mt-6 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto py-1 xl:mt-[4svh] xl:grid xl:grid-cols-8 xl:gap-3 xl:overflow-visible">
        {videos.map((video) => (
          <li key={video.id} className="w-[min(68vw,calc(54svh*9/16))] shrink-0 snap-start xl:w-auto">
            <VideoCover video={video} />
            <h3 className="mt-3 text-lg leading-tight font-bold xl:text-base">{video.title}</h3>
            <p className="mt-1 font-serif text-[1.05rem] leading-snug text-background/80 xl:text-base">{video.kind}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="gutter panel snap-start border-t border-border bg-white">
      <h2 id="experience-title" className="display text-[clamp(3rem,min(6vw,9svh),5rem)]">Experience</h2>
      <ol className="mt-5 lg:mt-[3svh]">
        {experience.map((job) => (
          <li key={job.company} className="grid gap-x-10 gap-y-1 border-t border-border py-3.5 md:grid-cols-[9rem_1fr_1.4fr]">
            <p className="text-muted-foreground">{job.dates}</p>
            <div>
              <h3 className="text-xl leading-tight font-bold">{job.title}</h3>
              <p className="mt-1">{job.company}</p>
            </div>
            <p className="max-w-[66ch] font-serif text-[1.08rem] leading-[1.38]">{job.text}</p>
          </li>
        ))}
        <li className="grid gap-x-10 gap-y-1 border-y border-border py-3.5 md:grid-cols-[9rem_1fr_1.4fr]">
          <p className="text-muted-foreground">Education</p>
          <div>
            <h3 className="text-xl leading-tight font-bold">B.A. in Hospitality Management</h3>
            <p className="mt-1">Florida International University</p>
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
      <p className="mt-6 max-w-[42ch] font-serif text-[1.35rem] leading-snug">
        I’m looking for a marketing, social media or content role, ideally in hospitality, food or lifestyle.
      </p>
      <p className="mt-8">
        <a
          href={`mailto:${site.email}`}
          className="inline-block py-2 text-[clamp(1.1rem,3.6vw,3rem)] font-semibold tracking-tight underline decoration-2 underline-offset-[0.2em] hover:decoration-4"
        >
          {site.email}
        </a>
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <LinkButton href={site.resume} download="Alejandro-Blanco-Resume.pdf" className="hover:bg-background">
          Download resume <ArrowDown aria-hidden="true" size={18} />
        </LinkButton>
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
