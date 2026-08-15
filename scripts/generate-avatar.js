// Pre-crops and pre-resizes the profile photo into a clean square avatar.
// Why: the source photo is 995x1280 and was being downscaled live in the browser
// down to ~160-224px via CSS object-fit/object-position. Browsers don't always do
// a great job downscaling small high-contrast details (like an eye's catchlight)
// that far — it can look soft/artifacty at display size even though the source is fine.
// Baking the crop + a high-quality resize (Lanczos3) + light sharpening into the
// asset itself, once, at build time, fixes that permanently.
import sharp from 'sharp'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const srcPath = join(__dirname, '..', 'src', 'AdnanImage.jpeg')
const outPath = join(__dirname, '..', 'src', 'AdnanAvatar.jpg')

const TOP_POSITION_PERCENT = 18 // keep in sync with the crop chosen for the hero photo
const OUTPUT_SIZE = 448 // 2x the largest on-page display size (lg:w-56 = 224px) for retina

const meta = await sharp(srcPath).metadata()
const cropSize = Math.min(meta.width, meta.height)
const top = Math.round((TOP_POSITION_PERCENT / 100) * (meta.height - cropSize))
const left = Math.round((meta.width - cropSize) / 2)

await sharp(srcPath)
  .extract({ left, top, width: cropSize, height: cropSize })
  .resize(OUTPUT_SIZE, OUTPUT_SIZE, { kernel: 'lanczos3' })
  .sharpen({ sigma: 0.6 })
  .jpeg({ quality: 92 })
  .toFile(outPath)

console.log(`Generated ${outPath} (${OUTPUT_SIZE}x${OUTPUT_SIZE})`)
