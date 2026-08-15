import sharp from 'sharp'
import { mkdirSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outDir = join(__dirname, '..', 'public')
mkdirSync(outDir, { recursive: true })

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0d0f18"/>
      <stop offset="1" stop-color="#07080d"/>
    </linearGradient>
    <linearGradient id="brand" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#7c5cff"/>
      <stop offset="1" stop-color="#22d3ee"/>
    </linearGradient>
    <radialGradient id="glow1" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#7c5cff" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#7c5cff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#22d3ee" stop-opacity="0.4"/>
      <stop offset="1" stop-color="#22d3ee" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="180" cy="120" r="320" fill="url(#glow1)"/>
  <circle cx="1080" cy="560" r="340" fill="url(#glow2)"/>

  <rect x="80" y="90" width="96" height="96" rx="24" fill="url(#brand)"/>
  <text x="128" y="152" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="52" fill="white" text-anchor="middle">A</text>

  <text x="80" y="320" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="76" fill="#f4f4f6">Adnan Naeem</text>
  <text x="80" y="390" font-family="'Courier New', monospace" font-weight="700" font-size="34" fill="#7c5cff">Full-Stack Developer</text>
  <text x="80" y="450" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#9aa0ae">Scalable web apps &amp; SaaS products for clients worldwide</text>

  <rect x="80" y="500" width="2" height="2" fill="none"/>
  <text x="80" y="560" font-family="'Courier New', monospace" font-size="24" fill="#5b6270">adnan-naeem-portfolio.vercel.app</text>
</svg>
`

await sharp(Buffer.from(svg))
  .png()
  .toFile(join(outDir, 'og-image.png'))

console.log('Generated public/og-image.png')
