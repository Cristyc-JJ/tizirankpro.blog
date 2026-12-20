# 梯子榜 PRO｜UI 设计系统规范（Phase 1）

> 状态：第一阶段完成 | 核验日期：2026-12-20

## 1. 设计原则

- **领奖台优先**：首页第一屏至第三屏以石墨黑领奖台舞台（Top 3）与高密度编号榜为核心视觉锚点。
- **编辑部质感**：暖白纸面底色、克制的细线边框（`1px solid`）、清晰的字重与等宽数字 `tabular-nums`。
- **零虚假交互**：筛选、排序、关键词搜索、榜单切换、品牌横向对比与移动端抽屉导航均由 Vue 3 响应式状态驱动。

## 2. CSS 模块化结构

```
docs/.vitepress/theme/styles/
├── tokens.css       # Rankboard Editorial 色板、字阶、圆角、阴影、间距变量
├── base.css         # 全局排版、重置、焦点态、tabular-nums
├── layout.css       # VitePress 外壳适配、顶部胶囊导航、页脚、容器网格
├── podium.css       # 领奖台舞台、奖章、分类切换胶囊、副栏搜索
├── components.css   # 排行榜表格、筛选栏、对比面板、徽章、卡片、FAQ
├── templates.css    # 6 套独立文章布局模板样式
└── responsive.css   # 320px–1920px 全断点响应与移动端抽屉
```

## 3. 组件与 Composable 清单

- `BrandLogo.vue`：独立几何排行榜 Logo（梯级条柱 + 琥珀金冠点）
- `TopNav.vue`：桌面胶囊导航 + 移动端独立导航抽屉
- `RankMedal.vue`：金/银/铜及编辑部编号奖章组件
- `PodiumStage.vue`：三列领奖台视觉（对齐参考图构图，使用石墨黑/深灰/琥珀金）
- `RankingBoard.vue`：数据驱动排行榜组件（支持筛选、排序、搜索、切换周期、加入对比）
- `CompareDrawer.vue`：底部悬浮品牌横向对比工具栏与弹窗表格
- `PlanPriceTable.vue`：套餐价格与每 GB 成本对比表
- `StatusBadge.vue`：核验状态 / 榜单类型 / 推广披露徽章
- `EditorialFooter.vue`：统一页脚（评价标准、推广披露、资料来源、站点地图）
- `HomePage.vue`：14 屏编辑部排行榜首页
- `useRankingFilter.ts`：筛选/排序/搜索逻辑
- `useCompare.ts`：跨页面品牌对比队列
- `useSearch.ts`：Algolia DocSearch 降级本地检索封装

## 4. 六套独立文章布局

1. `RankingArticleLayout.vue`：排行榜型（榜单元信息 + 领奖台/榜单表 + 正文解析）
2. `BrandReviewLayout.vue`：品牌评测型（品牌档案卡 + 核验状态 + 优缺点 + 套餐表）
3. `ComparisonLayout.vue`：对比型（核心结论栏 + 横向比较表 + 预算建议）
4. `AnnualReportLayout.vue`：年度报告型（年份时间线 + 事实/预测分离标识 + 核心发现）
5. `BuyingGuideLayout.vue`：选购指南型（场景决策路径 + 风险提示 + 操作清单）
6. `TechnicalArticleLayout.vue`：技术科普型（结构化原理卡 + 公式/示意图解 + 常见问题）
