// Shrinks a vertical video for the web and makes its cover image. Needs ffmpeg.
//
//   npm run video -- "/path/to/clip.mov" clip-name 3.5            -> draft-media/ (not in the site or repo)
//   npm run video -- "/path/to/clip.mov" clip-name 3.5 --publish  -> public/videos/ (goes on the live site)
//
// 3.5 is the second to use for the cover. Then add the clip to src/videos.ts.
import { spawnSync } from 'node:child_process'
import { mkdirSync, statSync } from 'node:fs'
import sharp from 'sharp'

const args = process.argv.slice(2)
const publish = args.includes('--publish')
const [src, name, at = '1'] = args.filter((a) => a !== '--publish')
if (!src || !/^[a-z0-9-]+$/.test(name ?? '')) {
  console.error('Usage: npm run video -- <file> <lowercase-name> [cover-second] [--publish]')
  process.exit(1)
}

const dir = publish ? 'public/videos' : 'draft-media'
mkdirSync(dir, { recursive: true })

function ffmpeg(params, options = {}) {
  const run = spawnSync('ffmpeg', ['-v', 'error', '-y', ...params], { maxBuffer: 1 << 28, ...options })
  if (run.status !== 0) {
    console.error(run.error?.message ?? run.stderr.toString())
    process.exit(1)
  }
  return run.stdout
}

const out = `${dir}/${name}.mp4`
ffmpeg([
  '-i', src, '-map', '0:v:0', '-map', '0:a:0?', '-map_metadata', '-1',
  '-vf', 'scale=720:-2,fps=30', '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-maxrate', '2200k', '-bufsize', '4400k', '-pix_fmt', 'yuv420p',
  '-c:a', 'aac', '-b:a', '112k', '-ac', '2', '-movflags', '+faststart', out,
])
const frame = ffmpeg(['-ss', at, '-i', src, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'])
await sharp(frame).resize({ width: 720 }).webp({ quality: 76 }).toFile(`${dir}/${name}.webp`)
console.log(`${out}: ${(statSync(out).size / 1e6).toFixed(1)} MB`)
