import type { RankingMeta } from './types'

export const THREE_BOARDS = [
  {
    code: 'A',
    name: '编辑推荐榜',
    en: 'Editorial Picks',
    status: '框架就绪 · 数据待第二阶段核验',
    basis: '公开品牌资料完整度、套餐透明度、线路信息说明、适用场景匹配与资料可信度。'
  },
  {
    code: 'B',
    name: '价格性价比榜',
    en: 'Value & Price Rank',
    status: '计算模型就绪 · 价格待核验',
    basis: '真实套餐总价、实际流量、付款周期、优惠券条件与每 GB 成本（严格区分月付与年付折算价）。'
  },
  {
    code: 'C',
    name: '真实实测榜',
    en: 'Lab Tested Rank',
    status: '未上线（需统一测试记录）',
    basis: '仅在取得统一测试环境、固定时段样本与可复核日志后上线；严禁把编辑推荐写成测速第一。'
  }
] as const

export const RANKING_CATALOG: RankingMeta[] = [
  {
    slug: 'overview',
    path: '/ranking/',
    title: '梯子推荐排行榜总览',
    shortTitle: '综合总榜',
    version: 'V1.0-P1',
    publishedAt: '2026-12-20',
    verifiedAt: '2026-12-20',
    boardType: 'editorial',
    description: '基于公开资料核验的梯子推荐综合榜单框架，覆盖 2026 总结、2027 前瞻与八大需求分榜。',
    basis: '资料完整度、价格透明度、套餐清晰度、线路说明与适用场景',
    methodology: '采用三榜分离机制：编辑推荐、价格性价比、真实实测各自独立。',
    dataSource: '梯子榜 PRO 第一阶段数据结构（12 家预留品牌待第二阶段核验）',
    filterTag: 'all',
    updateLog: [{ date: '2026-12-20', note: '上线 V1.0-P1 榜单框架与筛选/对比交互' }]
  },
  {
    slug: '2026',
    path: '/ranking/2026/',
    title: '2026 年度梯子排行榜',
    shortTitle: '2026 年度榜',
    version: 'V1.0-P1',
    publishedAt: '2026-12-20',
    verifiedAt: '2026-12-20',
    boardType: 'editorial',
    description: '2026 年度梯子品牌评选、套餐结构复盘与选购观察总结榜单。',
    basis: '2026 年度公开套餐与品牌资料完整度',
    methodology: '复盘年度套餐周期、流量倍率与价格透明度变化。',
    dataSource: '年度资料核验框架（第二阶段导入 12 家核验结果）',
    filterTag: '2026',
    updateLog: [{ date: '2026-12-20', note: '建立 2026 年度榜单页面与复盘维度' }]
  },
  {
    slug: '2027',
    path: '/ranking/2027/',
    title: '2027 梯子选购前瞻榜',
    shortTitle: '2027 前瞻',
    version: 'V1.0-P1',
    publishedAt: '2026-12-20',
    verifiedAt: '2026-12-20',
    boardType: 'editorial',
    description: '2027 梯子选购趋势前瞻，明确区分已确认事实与未来判断预测。',
    basis: '历史演进、定价结构趋势与客户端生态变化',
    methodology: '所有预测条目均标注「前瞻判断」，不写成既定事实。',
    dataSource: '编辑部公开趋势观察与方法论档案',
    filterTag: '2027',
    isPrediction: true,
    updateLog: [{ date: '2026-12-20', note: '建立 2027 前瞻框架并标注预测/事实边界' }]
  },
  {
    slug: 'value',
    path: '/ranking/value/',
    title: '性价比梯子推荐榜',
    shortTitle: '性价比',
    version: 'V1.0-P1',
    publishedAt: '2026-12-20',
    verifiedAt: '2026-12-20',
    boardType: 'value',
    description: '结合真实套餐价格、流量额度与付款周期计算的性价比排行榜框架。',
    basis: '每 GB 成本、流量倍率说明与周期灵活性',
    methodology: '月付原价与年付折算价独立列示，不混淆宣传口径。',
    dataSource: '套餐价格榜 Schema（第二阶段填入核验价格）',
    filterTag: 'value',
    updateLog: [{ date: '2026-12-20', note: '上线性价比筛选与每 GB 成本口径说明' }]
  },
  {
    slug: 'budget',
    path: '/ranking/budget/',
    title: '便宜梯子推荐榜',
    shortTitle: '低价套餐',
    version: 'V1.0-P1',
    publishedAt: '2026-12-20',
    verifiedAt: '2026-12-20',
    boardType: 'value',
    description: '面向轻度与预算敏感用户的低价套餐筛选榜。',
    basis: '实际入门付款金额、流量限制与续费条件',
    methodology: '标注“限时体验”与“券后年付折算”等前置条件。',
    dataSource: '套餐价格榜 Schema（待核验）',
    filterTag: 'budget',
    updateLog: [{ date: '2026-12-20', note: '建立低价套餐筛选框架' }]
  },
  {
    slug: 'stability',
    path: '/ranking/stability/',
    title: '稳定梯子推荐榜',
    shortTitle: '稳定性',
    version: 'V1.0-P1',
    publishedAt: '2026-12-20',
    verifiedAt: '2026-12-20',
    boardType: 'editorial',
    description: '聚焦线路架构说明清晰度、运维公告透明度与多地区冗余的榜单。',
    basis: '公开线路信息、备选节点与服务说明完整度',
    methodology: '在未取得统一实测记录前，仅按公开资料透明度展示。',
    dataSource: '编辑部资料核验框架',
    filterTag: 'stability',
    updateLog: [{ date: '2026-12-20', note: '建立稳定性维度评价标准' }]
  },
  {
    slug: 'speed',
    path: '/ranking/speed/',
    title: '高速梯子推荐榜',
    shortTitle: '高速需求',
    version: 'V1.0-P1',
    publishedAt: '2026-12-20',
    verifiedAt: '2026-12-20',
    boardType: 'lab',
    description: '高速需求专题榜：严禁虚构带宽与延迟，统一实测数据上线前仅展示线路架构说明。',
    basis: '统一测试条件下的可复核样本（待启动）',
    methodology: '未获得真实统一测速日志前不公布“第一名速度”。',
    dataSource: '真实实测榜（待上线）',
    filterTag: 'speed',
    updateLog: [{ date: '2026-12-20', note: '建立实测榜准入条件与风险声明' }]
  },
  {
    slug: 'monthly',
    path: '/ranking/monthly/',
    title: '月付梯子推荐榜',
    shortTitle: '月付试用',
    version: 'V1.0-P1',
    publishedAt: '2026-12-20',
    verifiedAt: '2026-12-20',
    boardType: 'value',
    description: '适合短期试用与低试错成本需求的月付套餐榜单框架。',
    basis: '普通月付实付金额、是否自动续费与流量额度',
    methodology: '严格剔除仅限年付的折算月价干扰。',
    dataSource: '套餐价格榜 Schema（待核验）',
    filterTag: 'monthly',
    updateLog: [{ date: '2026-12-20', note: '建立月付筛选维度' }]
  },
  {
    slug: 'annual',
    path: '/ranking/annual/',
    title: '年付梯子推荐榜',
    shortTitle: '年付预算',
    version: 'V1.0-P1',
    publishedAt: '2026-12-20',
    verifiedAt: '2026-12-20',
    boardType: 'value',
    description: '面向长期用户的年付方案筛选榜，重点提示长期订阅风险与核验要点。',
    basis: '年付实付总额、折算月均价、退款/变更说明',
    methodology: '同时列出“年付总额”与“折算月价”。',
    dataSource: '套餐价格榜 Schema（待核验）',
    filterTag: 'annual',
    updateLog: [{ date: '2026-12-20', note: '建立年付风险与折算展示规则' }]
  },
  {
    slug: 'ai',
    path: '/ranking/ai/',
    title: 'AI 专题梯子推荐榜',
    shortTitle: 'AI 专题',
    version: 'V1.0-P1',
    publishedAt: '2026-12-20',
    verifiedAt: '2026-12-20',
    boardType: 'editorial',
    description: '面向 AI 对话、代码助手与多地区办公场景的专题筛选框架。',
    basis: '节点地区说明、协议兼容性与客户端配置便利度',
    methodology: '不承诺具体第三方平台的风控结果，以地区与协议说明为主。',
    dataSource: '编辑部场景专题框架',
    filterTag: 'ai',
    updateLog: [{ date: '2026-12-20', note: '建立 AI 专题筛选框架' }]
  },
  {
    slug: 'beginners',
    path: '/ranking/beginners/',
    title: '新手梯子选购推荐榜',
    shortTitle: '新手入门',
    version: 'V1.0-P1',
    publishedAt: '2026-12-20',
    verifiedAt: '2026-12-20',
    boardType: 'editorial',
    description: '面向首次选购用户的入门清单：先看月付试错、客户端教程与透明规则。',
    basis: '客户端易用性、说明文档完整度与入门周期灵活性',
    methodology: '优先建议低试错周期与明确套餐条款。',
    dataSource: '编辑部入门选购框架',
    filterTag: 'beginners',
    updateLog: [{ date: '2026-12-20', note: '建立新手入门选购标准' }]
  }
]

export function getRankingBySlug(slug: string): RankingMeta {
  return RANKING_CATALOG.find((r) => r.slug === slug) ?? RANKING_CATALOG[0]
}
