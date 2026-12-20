import fs from 'node:fs'
import path from 'node:path'

const DIST_DIR = path.resolve('docs/.vitepress/dist')
const errors = []
const warnings = []

if (!fs.existsSync(DIST_DIR)) {
  console.error('[audit] dist directory does not exist. Run npm run build first.')
  process.exit(1)
}

function walkHtml(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkHtml(full, files)
    else if (entry.name.endsWith('.html')) files.push(full)
  }
  return files
}

const htmlFiles = walkHtml(DIST_DIR)
const validRoutes = new Set()

for (const f of htmlFiles) {
  const rel = path.relative(DIST_DIR, f).replace(/\\/g, '/')
  if (rel === '404.html') continue
  if (rel === 'index.html') validRoutes.add('/')
  else if (rel.endsWith('/index.html')) {
    const clean = '/' + rel.replace(/\/index\.html$/, '')
    validRoutes.add(clean)
    validRoutes.add(clean + '/')
  } else {
    validRoutes.add('/' + rel.replace(/\.html$/, ''))
  }
}

validRoutes.add('/sitemap.xml')
validRoutes.add('/feed.xml')
validRoutes.add('/robots.txt')
validRoutes.add('/favicon.svg')

const brokenLinks = []
const seenTitles = new Map()

for (const f of htmlFiles) {
  const rel = path.relative(DIST_DIR, f).replace(/\\/g, '/')
  if (rel === '404.html') continue
  const html = fs.readFileSync(f, 'utf8')

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i)
  if (!titleMatch) errors.push(`Missing <title>: ${rel}`)
  else {
    const t = titleMatch[1].trim()
    if (seenTitles.has(t)) errors.push(`Duplicate rendered <title> "${t}": ${rel} & ${seenTitles.get(t)}`)
    seenTitles.set(t, rel)
  }

  if (!/<meta\s+name="description"/i.test(html)) errors.push(`Missing meta description: ${rel}`)
  if (!/<link\s+rel="canonical"/i.test(html)) errors.push(`Missing canonical: ${rel}`)
  if (!/<h1[\s>]/i.test(html)) warnings.push(`Missing <h1> in rendered HTML: ${rel}`)
  if (!/application\/ld\+json/i.test(html)) warnings.push(`Missing JSON-LD: ${rel}`)

  // Basic internal link check
  const hrefRegex = /href="(\/[^"#?]*)"/g
  let m
  while ((m = hrefRegex.exec(html)) !== null) {
    const target = m[1]
    if (target.startsWith('/assets/') || target.startsWith('/vp-icons')) continue
    if (!validRoutes.has(target)) {
      brokenLinks.push({ from: rel, target })
    }
  }
}

for (const asset of ['sitemap.xml', 'feed.xml', 'robots.txt', '.htaccess', '404.html']) {
  if (!fs.existsSync(path.join(DIST_DIR, asset))) {
    errors.push(`Missing built artifact: ${asset}`)
  }
}

if (brokenLinks.length > 0) {
  for (const b of brokenLinks.slice(0, 20)) {
    errors.push(`Broken internal link in ${b.from} -> ${b.target}`)
  }
}

console.log(
  `[audit] Checked ${htmlFiles.length} HTML files, ${validRoutes.size} routes, ${errors.length} error(s), ${warnings.length} warning(s).`
)
for (const w of warnings) console.warn(`  WARN: ${w}`)
for (const e of errors) console.error(`  ERR: ${e}`)

if (errors.length > 0) process.exit(1)
