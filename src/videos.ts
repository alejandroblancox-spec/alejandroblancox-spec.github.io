// The gallery shows these in order. Add clips with: npm run video (see scripts/add-video.mjs)
export type Video = {
  id: string
  title: string
  kind: string
  length: string
  poster: string
  src: string // always a video file on this site
  wide?: boolean // 16:9 instead of 9:16
  focus?: string // which part of a wide cover to keep, as a CSS object-position
}

const media = (file: string) => `${import.meta.env.BASE_URL}videos/${file}`

const live = (name: string) => ({ src: media(`${name}.mp4`), poster: media(`${name}.webp`) })

// Videos waiting on client approval live in src/drafts.ts, which is kept out of the repo (.gitignore).
// They show only in "npm run dev". To publish one, move its files to public/videos/ and its entry into the lists below.
type Drafts = { film: Video[]; ai: Video[] }
const draftModule = Object.values(import.meta.glob<{ drafts: Drafts }>('./drafts.ts', { eager: true }))[0]
const drafts: Drafts = import.meta.env.DEV && draftModule ? draftModule.drafts : { film: [], ai: [] }

export const yauca: Video = {
  id: 'yauca',
  title: 'Yauca food truck',
  kind: 'Food story, Spanish captions',
  length: '1:11',
  ...live('yauca'),
}

// Cinematic and organic content shot and edited for brands
export const filmVideos: Video[] = [
  yauca,
  { id: 'scotch-brite', title: 'Scotch-Brite', kind: 'Organic content, TikTok LATAM with Alkimiads', length: '0:48', ...live('scotch-brite') },
  { id: 'guava-and-cheese', title: 'Guava and cheese croissant', kind: 'Lady Baker, written and directed', length: '0:41', ...live('guava-and-cheese') },
  { id: 'orange-hats', title: 'Be disruptive', kind: 'TruFace Studios', length: '0:40', ...live('orange-hats') },
  { id: 'rain', title: 'A shower turned into cinema', kind: 'E&A Creative Studios', length: '0:33', ...live('rain') },
  { id: 'miami-beach-dance', title: 'Miami Beach dance', kind: 'E&A Creative Studios', length: '0:38', ...live('miami-beach-dance') },
  { id: 'nebula-decor', title: 'Nebula Decor', kind: 'Decor video, written and directed', length: '0:18', ...live('nebula-decor') },
  { id: 'tres-barrios', title: '3 barrios de Madrid', kind: 'Integra Logis Corp, written and directed in Spanish', length: '0:37', ...live('tres-barrios') },
  { id: 'first-offer', title: 'The first offer', kind: 'Written and directed in Spanish', length: '1:10', ...live('first-offer') },
  ...drafts.film,
]

// AI animation and AI product video
export const aiVideos: Video[] = [
  { id: 'billion-dollar-flop', title: 'Billion Dollar Flop', kind: 'AI animation, written and directed', length: '0:45', ...live('billion-dollar-flop') },
  { id: 'biggie-ugc', title: 'Biggie', kind: 'AI UGC ad, written and directed', length: '0:20', ...live('biggie-ugc') },
  ...drafts.ai,
  { id: 'castle-film', title: 'Castle film', kind: 'AI-generated video', length: '0:15', wide: true, focus: '30% 50%', ...live('castle-film') },
]

export const videos: Video[] = [...filmVideos, ...aiVideos]
