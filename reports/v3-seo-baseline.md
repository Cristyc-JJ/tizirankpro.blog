# V3.0 SEO 基线报告

> 扫描时间：2026-12-20 | 站点：`https://tizirankpro.blog/`

## 1. 升级前基线数据

- **现有页面数**：36 篇 Markdown / 36 个静态可抓取 HTML 页面（另含 404.html）
- **地图覆盖**：`sitemap.xml` 覆盖 36 / 36 页面，无孤立页
- **技术错误**：0（`bing-blog-seo/scripts/check.mjs` 返回 `findings: 0`）
- **重复检测**：`duplicateTitles: []`，`repeatedParagraphs: []`
- **RSS 订阅**：`feed.xml` 已包含 36 条记录

## 2. 主要升级缺口（V3.0 重点补齐）

1. **缺少独立客户端百科与内核区分**：此前仅有单页 `/clients/`，缺少 Clash Verge Rev、Shadowrocket、Stash、V2RayN、V2RayNG、Hiddify、FlClash、NekoBox、Mihomo、sing-box 专属档案。
2. **缺少独立 AI 工具百科**：此前仅有单页 `/ai/`，缺少 ChatGPT、Gemini、Claude、DeepSeek、Perplexity、Grok、Copilot、Google AI Studio 专属档案。
3. **缺少线路技术与问题排查独立专栏**：缺少 `/tech/`、`/troubleshooting/`、`/changelog/` 独立入口与高频排障专题。
4. **正文厚度不足**：现有单页多为结构化摘要（约 300–600 有效中文字符），尚未达到支柱长文厚度；报告将严格以实测字符数披露。
5. **IndexNow Key 文件**：尚未生成本地静态校验文件。
