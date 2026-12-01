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

export const yauca: Video = {
  id: 'yauca',
  title: 'Yauca food truck',
  kind: 'Food story, Spanish captions',
  length: '1:11',
  ...live('yauca'),
}

export const videos: Video[] = [
  yauca,
  { id: 'truface-comeback', title: 'TruFace comeback', kind: 'Marketing commercial for TruFace Studios', length: '2:10', ...live('truface-comeback') },
  { id: 'orange-hats', title: 'Be disruptive', kind: 'TruFace Studios', length: '0:40', ...live('orange-hats') },
  { id: 'rain', title: 'A shower turned into cinema', kind: 'E&A Creative Studios', length: '0:33', ...live('rain') },
  { id: 'miami-beach-dance', title: 'Miami Beach dance', kind: 'E&A Creative Studios', length: '0:38', ...live('miami-beach-dance') },
  { id: 'floating-mattress', title: 'Floating mattress', kind: 'E&A Creative Studios', length: '0:25', ...live('floating-mattress') },
  { id: 'ea-brand-film', title: 'E&A brand film', kind: 'E&A Creative Studios', length: '0:59', ...live('ea-brand-film') },
  { id: 'castle-film', title: 'Castle film', kind: 'AI-generated video', length: '0:15', wide: true, focus: '30% 50%', ...live('castle-film') },
]
