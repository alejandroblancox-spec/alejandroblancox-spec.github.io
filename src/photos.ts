// Photo work shown in the gallery. Files live in public/photos.
const photo = (file: string) => `${import.meta.env.BASE_URL}photos/${file}`

export type Photo = { src: string; full: string; alt: string; ratio: number } // ratio = width / height

// AI realism scenes
export const realismPhotos: Photo[] = [
  { src: photo('realism-rooftop-600.webp'), full: photo('realism-rooftop-1086.webp'), alt: 'AI realism: a rooftop party at night with a helicopter, a man in a fur coat holding a silver tray', ratio: 0.7469 },
  { src: photo('realism-pool-600.webp'), full: photo('realism-pool-1086.webp'), alt: 'AI realism: a poolside party with a giant gold champagne bottle spraying', ratio: 0.7469 },
  { src: photo('realism-tiger-600.webp'), full: photo('realism-tiger-1086.webp'), alt: 'AI realism: a tiger drinking champagne at a crowded nightclub table', ratio: 0.7500 },
  { src: photo('realism-giraffe-600.webp'), full: photo('realism-giraffe-1086.webp'), alt: 'AI realism: a giraffe licking a stack of pancakes at breakfast in bed', ratio: 0.7500 },
]

// AI photography built around real elements (floral arrangements and interiors)
export const builtPhotos: Photo[] = [
  { src: photo('mosu-tropical-600.webp'), full: photo('mosu-tropical-1100.webp'), alt: 'Tropical floral arrangement in a white sculpted vase beside a green wall', ratio: 0.6707 },
  { src: photo('mosu-protea-600.webp'), full: photo('mosu-protea-1100.webp'), alt: 'Close-up of a king protea surrounded by peach roses and palm leaves', ratio: 0.6707 },
  { src: photo('mosu-hall-600.webp'), full: photo('mosu-hall-1100.webp'), alt: 'Three floral arrangements on a stone console at the end of a warm hallway', ratio: 0.6707 },
  { src: photo('mosu-orchid-600.webp'), full: photo('mosu-orchid-1100.webp'), alt: 'White orchids in a silver bowl on a dark stone pedestal', ratio: 0.8000 },
  { src: photo('mosu-trio-600.webp'), full: photo('mosu-trio-1100.webp'), alt: 'Three white vases with orange roses and palm leaves on a stone table', ratio: 0.8000 },
]

// Product photography for Sabrina Jewelry Shop. Creative direction by Alejandro.
const sjs = (name: string, alt: string): Photo => ({ src: photo(`sjs-${name}.webp`), full: photo(`sjs-${name}.webp`), alt, ratio: 1 })
export const productPhotos: Photo[] = [
  sjs('satin', 'Amethyst, blue topaz and pearl earrings on brown satin'),
  sjs('palm', 'Mismatched gemstone earrings on a white palm leaf'),
  sjs('opal', 'Opal and iolite earrings on dried stems over green fabric'),
  sjs('rocks', 'Amethyst earrings on black rocks by the water'),
  sjs('stones', 'Citrine earrings on crushed white stone'),
  sjs('ear', 'Earrings on a model’s ear seen through torn green paper'),
  sjs('profile', 'Model in profile wearing a long drop earring'),
  sjs('flower', 'Model in profile with a dried flower and a long drop earring'),
  sjs('portrait', 'Model wearing gemstone earrings and a hair pin'),
  sjs('gift', 'Gloved hands holding a white Sabrina Jewelry gift box'),
  sjs('citrine', 'Citrine card resting in an open blue jewelry box'),
  sjs('box', 'Gloved hands presenting citrine earrings in a blue box'),
]
