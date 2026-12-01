// Reads photos-source/, writes responsive AVIF and WebP files (plus JPG for the headshot) to public/photos/.
// Run with: npm run photos
import sharp from 'sharp'

const jobs = [
  { src: 'photos-source/ale.png', name: 'ale', widths: [480, 800, 1120] },
  // A still from the orange hats video, 22 seconds in. The crop leaves out a bystander on the right.
  {
    src: 'photos-source/orange-hats.png',
    name: 'orange-hats',
    widths: [480, 800, 920],
    crop: { left: 0, top: 190, width: 920, height: 1636 },
    jpeg: false,
  },
]

for (const { src, name, widths, crop, jpeg = true } of jobs) {
  for (const w of widths) {
    const source = crop ? sharp(src).extract(crop) : sharp(src)
    const img = source.resize({ width: w, withoutEnlargement: true })
    await img.clone().avif({ quality: 55 }).toFile(`public/photos/${name}-${w}.avif`)
    await img.clone().webp({ quality: 78 }).toFile(`public/photos/${name}-${w}.webp`)
    if (jpeg) await img.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(`public/photos/${name}-${w}.jpg`)
  }
}
