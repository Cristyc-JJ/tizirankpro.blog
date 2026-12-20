import fs from 'node:fs'
import path from 'node:path'

const out = path.resolve('docs/public/assets/brands')
fs.mkdirSync(out, { recursive: true })

const brands = [
  { slug: 'edge-node', text: 'EN', bg: '#252A35', fg: '#D5A75D', ring: '#D5A75D', featured: true },
  { slug: 'jilianyun', text: 'JL', bg: '#343B49', fg: '#F7F6F2', ring: '#D5A75D' },
  { slug: 'guangnianti', text: 'GN', bg: '#3C3933', fg: '#F7F6F2', ring: '#D5A75D' },
  { slug: 'sujie', text: 'SJ', bg: '#2D3340', fg: '#F7F6F2', ring: '#C8C4BA' },
  { slug: 'kuaili', text: 'KL', bg: '#4A433B', fg: '#F7F6F2', ring: '#C8C4BA' },
  { slug: 'kexinyun', text: 'KX', bg: '#343943', fg: '#F7F6F2', ring: '#C8C4BA' },
  { slug: 'yunjiexian', text: 'YJ', bg: '#3F4248', fg: '#F7F6F2', ring: '#C8C4BA' },
  { slug: 'dalaoyun', text: 'DL', bg: '#423D36', fg: '#F7F6F2', ring: '#C8C4BA' },
  { slug: 'huanqiuti', text: 'HQ', bg: '#353A44', fg: '#F7F6F2', ring: '#C8C4BA' },
  { slug: 'shandianshu', text: 'SD', bg: '#494135', fg: '#F7F6F2', ring: '#C8C4BA' },
  { slug: 'liulianyun', text: 'LL', bg: '#463F39', fg: '#F7F6F2', ring: '#C8C4BA' },
  { slug: 'shenxing', text: 'SX', bg: '#2F3440', fg: '#F7F6F2', ring: '#C8C4BA' }
]

for (const b of brands) {
  const crown = b.featured
    ? '<path d="M22 18l5-4 5 4 5-4 5 4v2H22v-2z" fill="#D5A75D"/>'
    : '<circle cx="32" cy="14" r="2.6" fill="' + b.ring + '"/>'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect x="2" y="2" width="60" height="60" rx="15" fill="${b.bg}" stroke="${b.ring}" stroke-width="${b.featured ? 3 : 2}"/>
  ${crown}
  <text x="32" y="44" text-anchor="middle" fill="${b.fg}" font-family="system-ui, -apple-system, sans-serif" font-size="21" font-weight="800" letter-spacing="0.04em">${b.text}</text>
</svg>
`
  fs.writeFileSync(path.join(out, `${b.slug}.svg`), svg, 'utf8')
}

console.log(`[logos] Generated ${brands.length} brand logos in docs/public/assets/brands/`)
