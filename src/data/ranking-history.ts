import type { HistoryEntry } from './types'

export const RANKING_HISTORY: HistoryEntry[] = [
  {
    date: '2026-12-20',
    version: 'V2.0-P2',
    scope: '全站浅色系视觉统一',
    summary: '将顶部导航、领奖台舞台、前排预览表与页脚统一为暖白浅色编辑部主题（#F7F6F2 / #ECEAE4 / #D5A75D），消除深浅断层。',
    status: 'completed'
  },
  {
    date: '2026-12-20',
    version: 'V2.0-P2',
    scope: '第二阶段品牌数据导入',
    summary: '导入全部 12 家机场品牌与独立 SVG Logo，生成 /brands/<slug>/ 详情页；明确仅主推「边缘节点」（¥15/月限时体验月付、用券年付折算最低 ¥5.9/月 45GB）。',
    status: 'completed'
  },
  {
    date: '2026-12-20',
    version: 'V1.0-P1',
    scope: '独立架构与 SEO 基础',
    summary: '完成 VitePress + Vue 3 + TypeScript 模块化架构、11 个排行榜路由、6 套文章模板、Sitemap/RSS 与 Apache 部署配置。',
    status: 'completed'
  },
  {
    date: '待排期',
    version: 'V2.1',
    scope: '实测数据与复核',
    summary: '在统一测试条件具备后补充可复核实测记录，并持续复核 11 家对比品牌的实时价格与优惠券变化。',
    status: 'scheduled'
  }
]
