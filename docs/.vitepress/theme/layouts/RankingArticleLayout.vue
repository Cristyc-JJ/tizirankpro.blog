<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { getRankingBySlug } from '../../../../src/data/ranking'
import { BRAND_SLOTS } from '../../../../src/data/brands'
import RankingBoard from '../components/RankingBoard.vue'
import StatusBadge from '../components/StatusBadge.vue'
import type { NeedTag } from '../../../../src/data/types'

const { frontmatter } = useData()
const rankingMeta = getRankingBySlug(frontmatter.value.rankingSlug || 'overview')
const filterNeed = (frontmatter.value.filterNeed || 'all') as NeedTag | 'all'
const variant = computed<string>(() => frontmatter.value.variant || 'hub')

const edgeNode = BRAND_SLOTS[0]

const heroClass = computed(() => {
  if (variant.value === 'annual-2026') return 'tr-page-hero tr-page-hero--annual'
  if (variant.value === 'outlook-2027') return 'tr-page-hero tr-page-hero--outlook'
  if (variant.value === 'value' || variant.value === 'budget') return 'tr-page-hero tr-page-hero--price'
  if (variant.value === 'ai' || variant.value === 'speed') return 'tr-page-hero tr-page-hero--tech'
  if (variant.value === 'beginners' || variant.value === 'monthly') return 'tr-page-hero tr-page-hero--guide'
  return 'tr-page-hero'
})

const modeTagMap: Record<string, { label: string; eyebrow: string }> = {
  hub: { label: '综合总榜 · 主入口', eyebrow: 'MASTER LEADERBOARD' },
  'annual-2026': { label: '2026 年度复盘专刊', eyebrow: 'ANNUAL REVIEW · 2026' },
  'outlook-2027': { label: '含趋势预测与事实边界', eyebrow: 'STRATEGIC OUTLOOK · 2027' },
  value: { label: '每 GB 成本核算榜', eyebrow: 'VALUE & COST RANK' },
  budget: { label: '低价避坑筛选榜', eyebrow: 'BUDGET WATCHLIST' },
  stability: { label: '架构透明度评估', eyebrow: 'STABILITY & REDUNDANCY' },
  speed: { label: '带宽与协议说明榜', eyebrow: 'SPEED ARCHITECTURE' },
  monthly: { label: '短周期低试错榜', eyebrow: 'MONTHLY TRIAL PICKS' },
  annual: { label: '年付总额风控榜', eyebrow: 'ANNUAL COMMITMENT' },
  ai: { label: 'AI 办公场景专题', eyebrow: 'AI TOOL COMPATIBILITY' },
  beginners: { label: '新手三步决策路径', eyebrow: 'BEGINNER ONBOARDING' }
}

const currentMode = computed(() => modeTagMap[variant.value] || modeTagMap.hub)

const highlights = computed<Array<{ label: string; value: string; note: string }>>(() => {
  switch (variant.value) {
    case 'annual-2026':
      return [
        { label: '年度收录品牌', value: '12 家', note: '含完整公开套餐与简介' },
        { label: '年度主推 #1', value: '边缘节点', note: '¥15/月体验 · ¥5.9/月年付折算' },
        { label: '主流专线占比', value: 'IPLC / IEPL', note: '11 家均标称专线或中转+专线' },
        { label: '核心趋势', value: '1x 倍率透明化', note: '多品牌强调无虚高倍率' }
      ]
    case 'outlook-2027':
      return [
        { label: '内容结构', value: '事实 / 预测分离', note: '不将判断写成既定事实' },
        { label: '首选风险策略', value: '先月付后年付', note: '控制单次投入风险' },
        { label: '关注变量 1', value: '年付折算口径', note: '区分券后均价与续费原价' },
        { label: '关注变量 2', value: 'AI 地区连续性', note: '减少频繁换节点引发验证' }
      ]
    case 'value':
      return [
        { label: '最优入门试错', value: '¥15 / 月', note: '边缘节点 · 限时体验月付' },
        { label: '最低折算月均', value: '约 ¥5.9 / 月', note: '边缘节点 · 45GB 年付用券' },
        { label: '每 GB 参考下限', value: '约 ¥0.13 / GB', note: '年付活动包常见区间' },
        { label: '中度月付参考', value: '¥0.17–0.30/GB', note: '速界/榴莲云/环球梯/快狸' }
      ]
    case 'budget':
      return [
        { label: '低价月付门槛', value: '¥15 / 月档', note: '边缘节点 / 快狸 / 可信云 / 大佬云' },
        { label: '常见年付小包', value: '¥96 / 年', note: '60GB/月 · 折合 ¥8/月' },
        { label: '用券折算最低', value: '¥5.6–¥5.9/月', note: '仅限年付叠加优惠券' },
        { label: '防坑提示', value: '先核实付总额', note: '勿把折算价当成月付原价' }
      ]
    case 'monthly':
      return [
        { label: '¥15 体验档', value: '4 家可选', note: '边缘节点 / 快狸 / 可信云 / 大佬云' },
        { label: '¥18 专线档', value: '极连云 / 光年梯', note: '全线 IPLC 专线定位' },
        { label: '¥22–¥25 档', value: '120–150GB', note: '环球梯 / 闪电鼠 / 速界 / 榴莲云' },
        { label: '试错优势', value: '随时可停', note: '实测本地宽带后再续费' }
      ]
    case 'ai':
      return [
        { label: '常用关注地区', value: '港 / 日 / 新 / 美', note: '以稳定常用地区为先' },
        { label: '协议主流趋势', value: 'VLESS / Trojan', note: '多品牌标称现代加密协议' },
        { label: '风险提示', value: '不保第三方风控', note: '保持连接地区稳定更关键' },
        { label: '首选体验位', value: '边缘节点 #1', note: '先用 ¥15/月档测试兼容性' }
      ]
    case 'beginners':
      return [
        { label: '第 1 步', value: '选短周期', note: '优先 ¥15/月档低门槛验证' },
        { label: '第 2 步', value: '看客户端', note: '确认系统支持一键导入' },
        { label: '第 3 步', value: '算真实成本', note: '留意倍率与年付折算条件' },
        { label: '避坑底线', value: '拒盲目长付', note: '勿一开始买多年大额包' }
      ]
    default:
      return [
        { label: '榜单覆盖', value: '12 家品牌', note: '均已接入完整公开资料与 Logo' },
        { label: '全榜第一', value: '边缘节点', note: '¥15/月体验 · ¥5.9/月年付用券' },
        { label: '更新周期', value: rankingMeta.verifiedAt, note: `版本 ${rankingMeta.version}` },
        { label: '核心原则', value: '三榜分离', note: '编辑 / 性价比 / 实测独立' }
      ]
  }
})
</script>

<template>
  <div>
    <section :class="heroClass">
      <div class="tr-container">
        <nav class="tr-breadcrumb" aria-label="面包屑导航">
          <a :href="withBase('/')">首页</a>
          <span>/</span>
          <a :href="withBase('/ranking/')">梯子排行榜</a>
          <span v-if="rankingMeta.slug !== 'overview'">/</span>
          <span v-if="rankingMeta.slug !== 'overview'">{{ rankingMeta.shortTitle }}</span>
        </nav>

        <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 10px">
          <span class="tr-eyebrow" style="margin-bottom: 0; color: #9A6E29">{{ currentMode.eyebrow }}</span>
          <StatusBadge
            :tone="variant === 'outlook-2027' ? 'prediction' : 'featured'"
            :text="currentMode.label"
          />
        </div>

        <h1>{{ frontmatter.title || rankingMeta.title }}</h1>
        <p class="tr-page-lead">{{ frontmatter.description || rankingMeta.description }}</p>

        <!-- Mode-specific 4 KPI cards -->
        <div class="tr-kpi-grid" style="margin-top: 22px">
          <div v-for="card in highlights" :key="card.label" class="tr-kpi-card" style="padding: 14px 16px">
            <div class="tr-kpi-label" style="margin-bottom: 4px">{{ card.label }}</div>
            <div class="tr-kpi-value tabular-nums" style="font-size: 18px">{{ card.value }}</div>
            <div class="tr-kpi-note" style="margin-top: 4px; font-size: 11.5px">{{ card.note }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mode-specific callout bar -->
    <section v-if="variant === 'outlook-2027'" class="tr-section tr-section--paper" style="padding: 20px 0 0">
      <div class="tr-container">
        <div class="tr-mode-callout tr-mode-callout--split">
          <div>
            <strong>已确认事实（Facts）</strong>
            <p>当前 12 家收录品牌均已披露基础月付或年付参考价，价格口径必须严格区分「普通月付」与「叠加优惠券的年付折算价」。</p>
          </div>
          <div>
            <strong>前瞻判断（Predictions）</strong>
            <p>2027 年趋势观察属于编辑部分析推演，供选购规划参考，不等同于已发生事件或官方价格承诺。</p>
          </div>
        </div>
      </div>
    </section>

    <section v-else-if="variant === 'beginners'" class="tr-section tr-section--paper" style="padding: 24px 0 0">
      <div class="tr-container">
        <div class="tr-card-grid-3">
          <div class="tr-card" style="padding: 16px">
            <span class="tr-eyebrow" style="margin-bottom: 2px; color: #9A6E29">STEP 01</span>
            <h3 style="font-size: 16px">优先月付试错</h3>
            <p>建议从边缘节点 ¥15/月「限时体验月付」或其他 ¥15 月付档起步，先确认本地宽带兼容性。</p>
          </div>
          <div class="tr-card" style="padding: 16px">
            <span class="tr-eyebrow" style="margin-bottom: 2px; color: #9A6E29">STEP 02</span>
            <h3 style="font-size: 16px">核对客户端方式</h3>
            <p>购买前确认是否支持 Clash、Shadowrocket、sing-box 订阅，或是否使用官方专属客户端。</p>
          </div>
          <div class="tr-card" style="padding: 16px">
            <span class="tr-eyebrow" style="margin-bottom: 2px; color: #9A6E29">STEP 03</span>
            <h3 style="font-size: 16px">核算真实单价</h3>
            <p>用「实付总额 ÷ 有效流量」对比，避免被年付折算价与高倍率节点误导。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Ranking Board FIRST on hub / 2026 / 2027 / monthly / annual / stability -->
    <section
      v-if="['hub', 'annual-2026', 'outlook-2027', 'monthly', 'annual', 'stability'].includes(variant)"
      class="tr-section tr-section--stone"
      style="padding: 28px 0"
    >
      <div class="tr-container">
        <RankingBoard :initial-need="filterNeed" />
      </div>
    </section>

    <section class="tr-prose-wrap">
      <div class="tr-container tr-prose-grid">
        <article class="tr-prose">
          <Content />
        </article>
        <aside class="tr-aside-card">
          <h3>本榜主推 #1</h3>
          <div style="display: flex; align-items: center; gap: 10px">
            <img
              :src="withBase(edgeNode.logo)"
              alt="边缘节点 Logo"
              style="width: 40px; height: 40px; border-radius: 10px; border: 1.5px solid var(--tr-amber); object-fit: cover"
            />
            <div>
              <div style="font-weight: 800; color: var(--tr-ink); font-size: 14px">{{ edgeNode.name }}</div>
              <div style="font-size: 11.5px; color: #9A6E29; font-weight: 600">¥15体验 · ¥5.9年付折算</div>
            </div>
          </div>
          <a
            :href="edgeNode.officialLink || '/brands/edge-node/'"
            target="_blank"
            rel="sponsored nofollow noopener"
            class="tr-btn tr-btn--amber"
            style="width: 100%; font-size: 12px; padding: 8px 12px"
          >
            前往边缘节点（推广）
          </a>

          <h3 style="margin-top: 6px">切换其他专题榜</h3>
          <ul class="tr-aside-links">
            <li><a :href="withBase('/ranking/')">综合总榜</a></li>
            <li><a :href="withBase('/ranking/2026/')">2026 年度榜</a></li>
            <li><a :href="withBase('/ranking/2027/')">2027 选购前瞻</a></li>
            <li><a :href="withBase('/ranking/value/')">性价比核算榜</a></li>
            <li><a :href="withBase('/ranking/budget/')">低价避坑榜</a></li>
            <li><a :href="withBase('/ranking/stability/')">稳定性架构榜</a></li>
            <li><a :href="withBase('/ranking/speed/')">高速需求说明</a></li>
            <li><a :href="withBase('/ranking/monthly/')">月付试用榜</a></li>
            <li><a :href="withBase('/ranking/annual/')">年付风控榜</a></li>
            <li><a :href="withBase('/ranking/ai/')">AI 专题榜</a></li>
            <li><a :href="withBase('/ranking/beginners/')">新手入门榜</a></li>
          </ul>
        </aside>
      </div>
    </section>

    <section
      v-if="!['hub', 'annual-2026', 'outlook-2027', 'monthly', 'annual', 'stability'].includes(variant)"
      class="tr-section tr-section--stone"
      style="padding: 28px 0"
    >
      <div class="tr-container">
        <div class="tr-section-head" style="margin-bottom: 14px">
          <div>
            <h2 class="tr-section-title" style="font-size: 20px">相关品牌横向筛查</h2>
          </div>
        </div>
        <RankingBoard :initial-need="filterNeed" />
      </div>
    </section>
  </div>
</template>
