import fs from 'node:fs'
import path from 'node:path'

const DIST_DIR = path.resolve('docs/.vitepress/dist')
const SITE_URL = 'https://tizirankpro.blog'

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      walk(full, files)
    } else if (entry.name === 'index.html') {
      files.push(full)
    }
  }
  return files
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

const htmlFiles = walk(DIST_DIR)
const items = []

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8')
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/')
  const urlPath = rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, '')
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i)
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)
  const title = titleMatch ? titleMatch[1] : '梯子榜 PRO'
  const description = descMatch ? descMatch[1] : ''
  items.push({
    title,
    description,
    link: `${SITE_URL}${urlPath}`,
    pubDate: new Date('2026-12-20T08:00:00Z').toUTCString()
  })
}

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>梯子榜 PRO｜TiziRank Pro</title>
    <link>${SITE_URL}/</link>
    <description>每一份排名，都有选择依据。中文梯子排行榜、年度品牌评选与选购指南平台。</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date('2026-12-20T08:00:00Z').toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
${items
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid>${escapeXml(item.link)}</guid>
      <description>${escapeXml(item.description)}</description>
      <pubDate>${item.pubDate}</pubDate>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`

fs.writeFileSync(path.join(DIST_DIR, 'feed.xml'), rss, 'utf8')
console.log(`[feed] Generated feed.xml with ${items.length} items`)
