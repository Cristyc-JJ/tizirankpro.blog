# V3.0 页面质量诊断（升级前）

> 扫描时间：2026-12-20

| 维度 | 现状 | V3.0 改进方向 |
| --- | --- | --- |
| 视觉设计系统 | Rankboard Editorial 浅色系已统一，边缘节点全榜第一 + 12 枚真实 WebP Logo 已就位 | 完整保留，不得回退 |
| 榜单页区分度 | 11 个 `/ranking/*` 已实现多模式 `variant` 差异化 | 保留并补强内链互通 |
| 客户端百科 | 单页 `/clients/` | 升级为 `ClientGuideLayout` + 10 个独立客户端/内核页面 + `src/data/clients.ts` |
| AI 工具百科 | 单页 `/ai/` | 升级为 `AIToolLayout` + 8 个独立 AI 工具页面 + `src/data/ai-tools.ts` |
| 技术与排障 | 仅有 2 篇 `/articles/*` | 升级为 `TroubleshootingLayout` + `/tech/`、`/troubleshooting/`、`/changelog/` 及 10+ 独立专题页 |
| 字符数真实性 | 多为精简决策页（< 4000 字） | 扩写核心文章并实测输出每篇有效中文字符数，绝不虚报 |
