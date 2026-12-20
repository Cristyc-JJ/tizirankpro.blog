# V3.0 技术 SEO 与部署审计

> 核验日期：2026-12-20

- **VitePress SSG 构建**：通过（`build complete in 5.21s`），核心正文均在静态 HTML 中可直接抓取。
- **XML Sitemap**：自动生成 `sitemap.xml`，覆盖全部 71 个静态页面。
- **RSS 订阅**：自动生成 `feed.xml`，包含 71 条项目。
- **IndexNow Key 文件**：已创建真实静态校验文件 `docs/public/7e9b4a2f8c1d6e50a3b7c9d2e4f6a8b1.txt`（未部署前不主动提交 URL）。
- **搜索**：支持 Algolia DocSearch 环境变量切换；未授权时默认启用 VitePress 本地搜索降级方案。
- **Apache 部署**：保留 `docs/public/.htaccess`（MIME、Gzip、缓存策略、404 与基础安全头）。
- **Schema**：全站自动生成 `BreadcrumbList`，文章页生成 `Article`（不虚构评分/星级 Schema）。
