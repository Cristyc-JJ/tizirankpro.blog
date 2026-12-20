import fs from 'node:fs'
import path from 'node:path'

const DOCS_DIR = path.resolve('docs')
const CSS_DIR = path.resolve('docs/.vitepress/theme/styles')
const errors = []
const warnings = []

function walkMd(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.vitepress' || entry.name === 'public') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkMd(full, files)
    else if (entry.name.endsWith('.md')) files.push(full)
  }
  return files
}

function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!m) return {}
  const data = {}
  for (const line of m[1].split(/\r?\n/)) {
    const idx = line.indexOf(':')
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    const val = line.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '')
    data[key] = val
  }
  return data
}

const mdFiles = walkMd(DOCS_DIR)
const titles = new Map()
const descs = new Map()

for (const file of mdFiles) {
  const rel = path.relative(process.cwd(), file).replace(/\\/g, '/')
  const content = fs.readFileSync(file, 'utf8')
  const fm = parseFrontmatter(content)
  if (!fm.title) errors.push(`Missing frontmatter title: ${rel}`)
  if (!fm.description) errors.push(`Missing frontmatter description: ${rel}`)
  if (!fm.layout) warnings.push(`Missing explicit layout: ${rel}`)

  if (fm.title) {
    if (titles.has(fm.title)) errors.push(`Duplicate title "${fm.title}": ${rel} & ${titles.get(fm.title)}`)
    titles.set(fm.title, rel)
  }
  if (fm.description) {
    if (descs.has(fm.description)) errors.push(`Duplicate description: ${rel} & ${descs.get(fm.description)}`)
    descs.set(fm.description, rel)
  }
}

// Check forbidden colors in CSS tokens
const forbiddenPatterns = [/backdrop-filter\s*:\s*blur/i, /#2F6F4E/i, /#6366F1/i, /#8B5CF6/i]
for (const name of fs.readdirSync(CSS_DIR)) {
  if (!name.endsWith('.css')) continue
  const css = fs.readFileSync(path.join(CSS_DIR, name), 'utf8')
  for (const pat of forbiddenPatterns) {
    if (pat.test(css)) errors.push(`Forbidden CSS style pattern ${pat} found in ${name}`)
  }
}

const requiredFiles = [
  'src/data/brands.ts',
  'src/data/ranking.ts',
  'src/data/plans.ts',
  'src/data/ranking-history.ts',
  'docs/public/.htaccess',
  'docs/public/robots.txt',
  'docs/public/favicon.svg'
]

for (const f of requiredFiles) {
  if (!fs.existsSync(path.resolve(f))) errors.push(`Missing required file: ${f}`)
}

console.log(`[check] Scanned ${mdFiles.length} markdown pages, ${errors.length} error(s), ${warnings.length} warning(s).`)
for (const w of warnings) console.warn(`  WARN: ${w}`)
for (const e of errors) console.error(`  ERR: ${e}`)

if (errors.length > 0) process.exit(1)
