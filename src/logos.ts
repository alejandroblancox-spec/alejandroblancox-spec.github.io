// Brands Alejandro has created content for. Files live in public/logos (made from the brands' own logo files).
// ratio = width / height of the trimmed logo, used to give every logo the same visual weight.
// wall: false keeps a logo off the "Brands I've worked with" row (it is used on a project page instead).
export type Logo = { name: string; brand: string; ratio: number; wall?: false }

export const logos: Logo[] = [
  { name: 'tiktok', brand: 'TikTok', ratio: 1.033 },
  { name: 'scotch-brite', brand: 'Scotch-Brite', ratio: 1.208 },
  { name: 'air-wick', brand: 'Air Wick', ratio: 1 },
  { name: 'bauducco', brand: 'Bauducco', ratio: 1.75 },
  { name: 'royal-prestige', brand: 'Royal Prestige', ratio: 1 },
  { name: 'king-goose', brand: 'King Goose Hospitality', ratio: 0.996, wall: false },
  { name: 'lady-baker', brand: 'Lady Baker', ratio: 4.103 },
  { name: 'sabrina-jewelry', brand: 'Sabrina Jewelry Shop', ratio: 1.425 },
  { name: 'smartbeemo', brand: 'SmartBeemo', ratio: 4.604 },
  { name: 'nebula-decor', brand: 'Nebula Decor', ratio: 3.636 },
  { name: 'michelle-peiret', brand: 'Michelle Peiret, Nutrigenomic Specialist', ratio: 4.444 },
  { name: 'ribeskin', brand: 'Ribeskin', ratio: 4.156 },
  { name: 'ivey', brand: 'Ivey Design+Build', ratio: 1.858 },
  { name: 'hatchway', brand: 'Hatchway', ratio: 4.885 },
]

export const logoSrc = (name: string) => `${import.meta.env.BASE_URL}logos/${name}.webp`
