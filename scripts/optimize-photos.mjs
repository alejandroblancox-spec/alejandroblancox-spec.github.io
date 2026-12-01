// Reads photos-source/, writes responsive AVIF, WebP and JPG files to public/photos/.
// Run with: npm run photos
import sharp from 'sharp'

const jobs = [{ src: 'photos-source/ale.png', name: 'ale', widths: [480, 800, 1120] }]

for (const { src, name, widths } of jobs) {
  for (const w of widths) {
    const img = sharp(src).resize({ width: w, withoutEnlargement: true })
    await img.clone().avif({ quality: 55 }).toFile(`public/photos/${name}-${w}.avif`)
    await img.clone().webp({ quality: 78 }).toFile(`public/photos/${name}-${w}.webp`)
    await img.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(`public/photos/${name}-${w}.jpg`)
  }
}
