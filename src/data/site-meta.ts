export const SITE_META = {
  domain: 'https://tizirankpro.blog/',
  brandZh: '梯子榜 PRO',
  brandEn: 'TiziRank Pro',
  slogan: '每一份排名，都有选择依据。',
  editionLabel: '2026–2027 年度榜单 · 浅色编辑部版',
  phaseLabel: '第二阶段 · 12 家品牌已收录（主推边缘节点）',
  updatedAt: '2026-12-20',
  version: 'V3.0',
  reservedBrandCount: 12,
  verifiedBrandCount: 12,
  liveLabTestCount: 0,
  disclosureSummary:
    '本站仅重点主推「边缘节点」（商业推广合作已披露），其余 11 家品牌用于横向比较。所有外链均标注「推广链接」并使用 rel="sponsored nofollow noopener"；价格严格区分「普通月付」与「年付用券折算价」，未完成统一测速前不虚构延迟或测速第一。'
} as const

export interface NavItem {
  text: string
  link: string
  hot?: boolean
  group?: 'primary' | 'secondary'
}

export const PRIMARY_NAV: NavItem[] = [
  { text: '首页', link: '/', group: 'primary' },
  { text: '梯子排行榜', link: '/ranking/', hot: true, group: 'primary' },
  { text: '2026 总结', link: '/ranking/2026/', group: 'primary' },
  { text: '2027 前瞻', link: '/ranking/2027/', group: 'primary' },
  { text: '品牌评测', link: '/brands/', group: 'primary' },
  { text: '客户端', link: '/clients/', group: 'primary' },
  { text: 'AI 工具', link: '/ai/', group: 'primary' },
  { text: '知识科普', link: '/knowledge/', group: 'primary' },
  { text: '问题库', link: '/faq/', group: 'primary' },
  { text: '线路技术', link: '/tech/', group: 'secondary' },
  { text: '品牌对比', link: '/compare/', group: 'secondary' },
  { text: '套餐价格', link: '/plans/', group: 'secondary' },
  { text: '购买指南', link: '/guide/', group: 'secondary' },
  { text: '问题排查', link: '/troubleshooting/', group: 'secondary' },
  { text: '评选方法', link: '/methodology/', group: 'secondary' },
  { text: '更新记录', link: '/changelog/', group: 'secondary' }
]

export const HOT_TAGS = [
  { label: '边缘节点（主推）', link: '/brands/edge-node/' },
  { label: '2026 年度榜', link: '/ranking/2026/' },
  { label: '2027 前瞻', link: '/ranking/2027/' },
  { label: '性价比榜', link: '/ranking/value/' },
  { label: '便宜套餐', link: '/ranking/budget/' },
  { label: 'AI 专题', link: '/ranking/ai/' },
  { label: '新手选购', link: '/ranking/beginners/' },
  { label: '评选标准', link: '/methodology/' }
] as const
