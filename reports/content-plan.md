# 梯子榜 PRO｜内容规划与去重索引（Phase 1）

> 状态：第一阶段完成 | 核验日期：2026-12-20

## 1. 四大内容类型

1. **榜单型内容**：`/ranking/` 及 10 个细分专题榜
2. **品牌评测型内容**：`/brands/`（第一阶段搭建数据结构与模板，第二阶段导入 12 家核验品牌）
3. **选购决策型内容**：`/compare/`、`/plans/`、`/guide/`、`/ai/`
4. **技术科普型内容**：`/clients/`、`/methodology/`、`/faq/`、`/articles/iepl-vs-iplc/`、`/articles/traffic-multiplier/`

## 2. 第一阶段已落地内容与索引

| 标题 | URL | 核心关键词 | 搜索意图 | 模板 |
| --- | --- | --- | --- | --- |
| 首页（14 屏排行榜） | `/` | 梯子排行榜 | 综合导航 | HomePage |
| 梯子推荐榜总览 | `/ranking/` | 梯子推荐 | 综合选购 | RankingArticleLayout |
| 2026 年度梯子排行榜 | `/ranking/2026/` | 2026 梯子推荐 | 年度榜单 | RankingArticleLayout |
| 2027 梯子选购前瞻榜 | `/ranking/2027/` | 2027 梯子推荐 | 趋势前瞻 | RankingArticleLayout |
| 性价比梯子推荐榜 | `/ranking/value/` | 性价比梯子推荐 | 性价比筛选 | RankingArticleLayout |
| 便宜梯子推荐榜 | `/ranking/budget/` | 便宜梯子推荐 | 低价筛选 | RankingArticleLayout |
| 稳定梯子推荐榜 | `/ranking/stability/` | 稳定梯子推荐 | 稳定性需求 | RankingArticleLayout |
| 高速梯子推荐榜 | `/ranking/speed/` | 高速梯子推荐 | 高速需求 | RankingArticleLayout |
| 月付梯子推荐榜 | `/ranking/monthly/` | 月付梯子推荐 | 短周期试用 | RankingArticleLayout |
| 年付梯子推荐榜 | `/ranking/annual/` | 年付梯子推荐 | 长周期预算 | RankingArticleLayout |
| AI 专题梯子榜 | `/ranking/ai/` | AI 梯子推荐 | AI 工具场景 | RankingArticleLayout |
| 新手梯子推荐榜 | `/ranking/beginners/` | 新手梯子选购指南 | 入门决策 | RankingArticleLayout |
| 2026 年度梯子总结 | `/annual/2026-review/` | 2026 年度梯子总结 | 年度复盘 | AnnualReportLayout |
| 2027 梯子选购前瞻报告 | `/annual/2027-outlook/` | 2027 梯子选购前瞻 | 趋势预测 | AnnualReportLayout |
| 品牌资料库 | `/brands/` | 梯子品牌资料库 | 品牌索引 | ComparisonLayout |
| 品牌横向对比 | `/compare/` | 梯子品牌对比 | 横向比较 | ComparisonLayout |
| 套餐价格榜 | `/plans/` | 梯子套餐价格对比 | 价格计算 | ComparisonLayout |
| 购买指南 | `/guide/` | 梯子购买指南 | 决策指导 | BuyingGuideLayout |
| 客户端使用专题 | `/clients/` | 梯子客户端 | 工具使用 | TechnicalArticleLayout |
| AI 场景选购专题 | `/ai/` | AI 梯子专题 | 场景指导 | BuyingGuideLayout |
| 评价标准与方法论 | `/methodology/` | 梯子排行榜评价标准 | 信任方法 | TechnicalArticleLayout |
| 常见问题 FAQ | `/faq/` | 梯子常见问题 | 排障答疑 | TechnicalArticleLayout |
| IEPL 与 IPLC 线路区别 | `/articles/iepl-vs-iplc/` | IEPL 与 IPLC 区别 | 技术科普 | TechnicalArticleLayout |
| 流量倍率与每 GB 成本计算 | `/articles/traffic-multiplier/` | 每 GB 成本计算 | 计算科普 | TechnicalArticleLayout |

## 3. 第二阶段待补全（不提前伪造）

- 导入 12 家预留品牌的核验后资料、Logo、完整套餐与推广链接（`/brands/edge-node/` 等 12 个独立详情页）
- 扩充第一批核心深度长文（每篇 4000–8000 有效中文字符，先查重再撰写）
- 仅在取得真实统一测试记录后，开启「真实实测榜」
