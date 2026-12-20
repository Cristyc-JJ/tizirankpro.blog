import fs from 'node:fs'
import path from 'node:path'

const DOCS_DIR = path.resolve('docs')
const REPORTS_DIR = path.resolve('reports')
fs.mkdirSync(REPORTS_DIR, { recursive: true })

function walkMd(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.vitepress' || entry.name === 'public') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkMd(full, files)
    else if (entry.name.endsWith('.md')) files.push(full)
  }
  return files
}

function parseFm(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!m) return { fm: {}, body: text }
  const fm = {}
  for (const line of m[1].split(/\r?\n/)) {
    const idx = line.indexOf(':')
    if (idx === -1) continue
    fm[line.slice(0, idx).trim()] = line.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '')
  }
  return { fm, body: text.slice(m[0].length) }
}

function countEffectiveCjk(body) {
  const stripped = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*_`|~-]+/g, ' ')
  const cjk = stripped.match(/[\u4e00-\u9fff]/g) || []
  return cjk.length
}

const files = walkMd(DOCS_DIR)
const rows = []
for (const f of files) {
  const rel = path.relative(DOCS_DIR, f).replace(/\\/g, '/')
  const url = '/' + rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
  const { fm, body } = parseFm(fs.readFileSync(f, 'utf8'))
  const cjkCount = countEffectiveCjk(body)
  const links = (body.match(/\]\(\/[^)]+\)/g) || []).length
  rows.push({
    url,
    title: fm.title || '',
    desc: fm.description || '',
    layout: fm.layout || 'technical-article',
    cjkCount,
    links
  })
}

rows.sort((a, b) => a.url.localeCompare(b.url))

const inv = [
  '# V3.0 全站页面与字符数清单',
  '',
  `> 扫描时间：2026-12-20 | 页面总数：${rows.length} | 统计口径：剔除 Frontmatter、代码块、URL 与 Markdown 符号后的有效中文字符数。`,
  '',
  '| URL | 页面类型 | Title | 有效中文字符 | 站内正文内链数 |',
  '| --- | --- | --- | --- | --- |',
  ...rows.map((r) => `| \`${r.url}\` | \`${r.layout}\` | ${r.title} | ${r.cjkCount} | ${r.links} |`)
].join('\n')

fs.writeFileSync(path.join(REPORTS_DIR, 'v3-site-inventory.md'), inv + '\n', 'utf8')
console.log(`[inventory] Wrote reports/v3-site-inventory.md (${rows.length} pages)`)
