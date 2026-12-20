import fs from 'node:fs'
import path from 'node:path'

const HOST = 'tizirankpro.blog'
const KEY = '1783af2d6af143cab09d1c2566253b5c'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`
const SITEMAP_PATH = path.resolve('docs/.vitepress/dist/sitemap.xml')

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('[indexnow] sitemap.xml not found. Run npm run build first.')
  process.exit(1)
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf8')
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())

if (urlList.length === 0) {
  console.error('[indexnow] No URLs found in sitemap.xml.')
  process.exit(1)
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList
}

console.log(`[indexnow] Checking live key file: ${KEY_LOCATION}`)
try {
  const keyRes = await fetch(KEY_LOCATION)
  const keyBody = (await keyRes.text()).trim()
  if (!keyRes.ok || keyBody !== KEY) {
    console.warn(`[indexnow] Key file check returned HTTP ${keyRes.status} (body length=${keyBody.length}). Proceeding to submit anyway may return 403/422 until Cloudflare finishes deploying.`)
    process.exit(2)
  }
  console.log('[indexnow] Live key file verified OK.')
} catch (err) {
  console.error(`[indexnow] Could not reach ${KEY_LOCATION}: ${err.message}`)
  process.exit(2)
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
})

const text = await res.text()
console.log(`[indexnow] Submitted ${urlList.length} URLs -> HTTP ${res.status} ${res.statusText}`)
if (text) console.log(`[indexnow] Response: ${text}`)
if (res.status !== 200 && res.status !== 202) process.exit(1)
