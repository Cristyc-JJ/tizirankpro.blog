# V3.0 内部链接与孤立页审计

> 核验日期：2026-12-20 | 工具：`bing-blog-seo/scripts/check.mjs` + `src/scripts/audit.mjs`

- **首次检查发现**：4 个新建 `/guides/*` 页面未从 `/guide/` 静态链出（`reachable: 67 / 71`）。
- **已执行修复**：在 `docs/guide/index.md` 补充 4 条专项指南静态链接。
- **复检结果**：
  - `html`: **71**
  - `reachable`: **71 / 71**（0 孤立页）
  - `mappedFiles`: **71 / 71**（`sitemap.xml` 完整覆盖）
  - `findings`: **0**
  - `audit.mjs`: **72 个 HTML 文件，145 个路由映射，0 错误 0 警告**
