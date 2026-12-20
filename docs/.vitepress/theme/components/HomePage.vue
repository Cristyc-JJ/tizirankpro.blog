<script setup lang="ts">
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { SITE_META, HOT_TAGS } from '../../../../src/data/site-meta'
import { BRAND_SLOTS, PHASE2_RESERVED_INDEX } from '../../../../src/data/brands'
import { THREE_BOARDS } from '../../../../src/data/ranking'
import { RANKING_HISTORY } from '../../../../src/data/ranking-history'
import { FAQ_ITEMS, FAQ_CATEGORIES } from '../../../../src/data/faq'
import type { NeedTag } from '../../../../src/data/types'
import PodiumStage from './PodiumStage.vue'
import RankingBoard from './RankingBoard.vue'
import PlanPriceTable from './PlanPriceTable.vue'
import RankMedal from './RankMedal.vue'
import StatusBadge from './StatusBadge.vue'

type StageTab = 'all' | 'value' | 'stability' | 'ai'

const activeStageTab = ref<StageTab>('all')
const stageQuery = ref('')
const activeNeed = ref<NeedTag | 'all'>('all')

const stageTabs: Array<{ key: StageTab; label: string }> = [
  { key: 'all', label: '综合榜' },
  { key: 'value', label: '性价比榜' },
  { key: 'stability', label: '稳定性榜' },
  { key: 'ai', label: 'AI 专题' }
]

const stageFiltered = computed(() => {
  const q = stageQuery.value.trim().toLowerCase()
  const rows = BRAND_SLOTS.filter((item) => {
    // 无论切换哪个榜，边缘节点始终第一置顶
    if (item.featuredCommercial && !q) return true
    if (activeStageTab.value !== 'all' && !item.boardBadges.includes(activeStageTab.value)) {
      return false
    }
    if (!q) return true
    return (
      item.name.toLowerCase().includes(q) ||
      item.englishCode.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q)
    )
  })
  return [...rows].sort((a, b) => {
    if (a.featuredCommercial && !b.featuredCommercial) return -1
    if (!a.featuredCommercial && b.featuredCommercial) return 1
    return a.rankSlot - b.rankSlot
  })
})

const currentBoardLabel = computed(() => {
  return stageTabs.find((t) => t.key === activeStageTab.value)?.label ?? '综合榜'
})

const needCards: Array<{ key: NeedTag; title: string; desc: string; href: string }> = [
  { key: 'stability', title: '稳定性', desc: '看线路说明透明度与节点冗余', href: '/ranking/stability/' },
  { key: 'value', title: '性价比', desc: '看实付价格与每 GB 有效成本', href: '/ranking/value/' },
  { key: 'budget', title: '低价套餐', desc: '区分入门月付与券后年付折算', href: '/ranking/budget/' },
  { key: 'speed', title: '高速需求', desc: '统一实测上线前不虚构带宽排名', href: '/ranking/speed/' },
  { key: 'ai', title: 'AI 使用', desc: '关注可用地区说明与协议兼容性', href: '/ranking/ai/' },
  { key: 'multi-device', title: '多设备使用', desc: '重点核验并发设备数与流量规则', href: '/guide/' }
]
</script>

<template>
  <div class="tr-home">
    <!-- 1. 第一屏：领奖台主舞台（对齐参考图构图 + Rankboard Editorial 色系） -->
    <section class="tr-stage">
      <div class="tr-container tr-stage-inner">
        <!-- Sub-bar: Title + Category Switcher Pills + Search -->
        <div class="tr-subbar" role="region" aria-label="榜单切换与搜索栏">
          <div class="tr-subbar-lead">
            <span class="tr-subbar-icon" aria-hidden="true">↗</span>
            <div>
              <p class="tr-subbar-title">梯子排行榜 · Editorial Rankboard</p>
              <p class="tr-subbar-desc">{{ SITE_META.slogan }}</p>
            </div>
          </div>

          <div class="tr-switcher-pills" role="tablist" aria-label="切换榜单维度">
            <button
              v-for="tab in stageTabs"
              :key="tab.key"
              type="button"
              role="tab"
              :aria-selected="activeStageTab === tab.key"
              class="tr-switcher-pill"
              :class="{ 'is-active': activeStageTab === tab.key }"
              @click="activeStageTab = tab.key"
            >
              {{ tab.label }}
            </button>
          </div>

          <label class="tr-inline-search">
            <span aria-hidden="true" style="color: var(--tr-on-dark-muted); font-size: 13px">⌕</span>
            <input
              v-model="stageQuery"
              type="search"
              placeholder="搜索席位或关键词"
              aria-label="搜索排行榜席位"
            />
            <span class="tr-kbd">/</span>
          </label>
        </div>

        <!-- Hero split intro -->
        <div class="tr-hero-split">
          <div>
            <span class="tr-eyebrow" style="color: #9A6E29">TIZIRANK PRO · {{ SITE_META.version }}</span>
            <h1 class="tr-hero-h1">
              2026—2027 <span>梯子推荐排行榜</span>
            </h1>
            <p class="tr-hero-sub">
              年度榜单、品牌评测、套餐比较与选购前瞻。本期已收录 12 家机场品牌，<strong>仅重点主推「边缘节点」</strong>：提供 <strong>限时体验月付 ¥15/月</strong>，以及 <strong>年付用券折算最低 ¥5.9/月（45GB）</strong>。
            </p>
            <div class="tr-hero-actions">
              <a href="#full-ranking" class="tr-btn tr-btn--dark">查看完整排行榜</a>
              <a
                href="https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9"
                target="_blank"
                rel="sponsored nofollow noopener"
                class="tr-btn tr-btn--amber"
              >
                主推：边缘节点（推广链接）
              </a>
              <a :href="withBase('/methodology/')" class="tr-btn tr-btn--ghost-dark">公开评价标准</a>
            </div>
          </div>

          <div class="tr-hero-meta-grid">
            <div class="tr-hero-meta-card">
              <div class="tr-hero-meta-label">已收录品牌总数</div>
              <div class="tr-hero-meta-value tabular-nums is-amber">{{ SITE_META.verifiedBrandCount }} 家</div>
            </div>
            <div class="tr-hero-meta-card">
              <div class="tr-hero-meta-label">主推边缘节点 · 月付</div>
              <div class="tr-hero-meta-value tabular-nums">¥15 / 月</div>
            </div>
            <div class="tr-hero-meta-card">
              <div class="tr-hero-meta-label">年付用券最低折算</div>
              <div class="tr-hero-meta-value tabular-nums is-amber">¥5.9 / 月*</div>
            </div>
            <div class="tr-hero-meta-card">
              <div class="tr-hero-meta-label">榜单更新日期</div>
              <div class="tr-hero-meta-value tabular-nums" style="font-size: 16px">{{ SITE_META.updatedAt }}</div>
            </div>
          </div>
        </div>

        <!-- 3-Column Podium -->
        <PodiumStage :items="stageFiltered.slice(0, 3)" :board-label="currentBoardLabel" />

        <!-- Integrated Light Top Preview Table directly below Podium -->
        <div class="tr-stage-table-wrap">
          <div class="tr-stage-table-head">
            <h2>{{ currentBoardLabel }} · 前排品牌速览</h2>
            <a href="#full-ranking" class="tr-btn tr-btn--ghost-dark" style="padding: 6px 14px; font-size: 12px">
              查看全部 12 家
            </a>
          </div>
          <div class="tr-table-scroll">
            <table class="tr-rank-table tr-rank-table--stage">
              <thead>
                <tr>
                  <th>编号</th>
                  <th>品牌</th>
                  <th>定位</th>
                  <th>月付参考</th>
                  <th>年付 / 折算</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in stageFiltered.slice(0, 4)" :key="row.id">
                  <td class="tabular-nums" style="color: #9A6E29; font-weight: 800">
                    #{{ String(row.rankSlot).padStart(3, '0') }}
                  </td>
                  <td>
                    <a :href="withBase(`/brands/${row.slug}/`)" class="tr-brand-mini">
                      <img :src="withBase(row.logo)" :alt="`${row.name} Logo`" />
                      <span style="font-weight: 700; color: var(--tr-ink)">{{ row.name }}</span>
                    </a>
                  </td>
                  <td>
                    <StatusBadge
                      :tone="row.featuredCommercial ? 'featured' : 'compare'"
                      :text="row.featuredCommercial ? '重点主推' : '横向比较'"
                    />
                  </td>
                  <td class="tabular-nums">{{ row.monthlyPriceLabel }}</td>
                  <td class="tabular-nums">{{ row.annualPriceLabel }}</td>
                  <td>
                    <a
                      v-if="row.featuredCommercial && row.officialLink"
                      :href="row.officialLink"
                      target="_blank"
                      rel="sponsored nofollow noopener"
                      class="tr-btn tr-btn--amber"
                      style="padding: 5px 12px; font-size: 11.5px"
                    >
                      官网(推广)
                    </a>
                    <a
                      v-else
                      :href="withBase(`/brands/${row.slug}/`)"
                      class="tr-btn tr-btn--ghost-dark"
                      style="padding: 5px 12px; font-size: 11.5px"
                    >
                      查看详情
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. 第二屏：年度榜单数据概览 -->
    <section class="tr-section tr-section--paper">
      <div class="tr-container">
        <div class="tr-section-head">
          <div>
            <span class="tr-eyebrow">DATA OVERVIEW</span>
            <h2 class="tr-section-title">年度榜单数据概览</h2>
            <p class="tr-section-sub">所有数字均由真实数据结构生成，不虚构评测次数、用户量或测速均值。</p>
          </div>
          <a :href="withBase('/methodology/')" class="tr-btn tr-btn--ghost-dark">查看评价标准 →</a>
        </div>

        <div class="tr-kpi-grid">
          <div class="tr-kpi-card">
            <div class="tr-kpi-label">本期收录席位（预留）</div>
            <div class="tr-kpi-value tabular-nums">{{ SITE_META.reservedBrandCount }}</div>
            <div class="tr-kpi-note">第二阶段按清单逐项核验</div>
          </div>
          <div class="tr-kpi-card">
            <div class="tr-kpi-label">资料核验状态</div>
            <div class="tr-kpi-value tabular-nums">{{ SITE_META.verifiedBrandCount }} / {{ SITE_META.reservedBrandCount }}</div>
            <div class="tr-kpi-note">第一阶段不提前填入未核验价格</div>
          </div>
          <div class="tr-kpi-card">
            <div class="tr-kpi-label">独立实测记录</div>
            <div class="tr-kpi-value tabular-nums">{{ SITE_META.liveLabTestCount }}</div>
            <div class="tr-kpi-note">未取得统一测试前不上实测榜</div>
          </div>
          <div class="tr-kpi-card">
            <div class="tr-kpi-label">最近更新日期</div>
            <div class="tr-kpi-value tabular-nums" style="font-size: 22px">{{ SITE_META.updatedAt }}</div>
            <div class="tr-kpi-note">版本 {{ SITE_META.version }}</div>
          </div>
        </div>

        <div class="tr-tag-cloud" style="margin-top: 20px">
          <a v-for="tag in HOT_TAGS" :key="tag.link" :href="withBase(tag.link)" class="tr-tag">
            {{ tag.label }}
          </a>
        </div>
      </div>
    </section>

    <!-- 3. 第三屏：年度综合排行榜（完整交互筛选与对比） -->
    <section id="full-ranking" class="tr-section tr-section--stone">
      <div class="tr-container">
        <div class="tr-section-head">
          <div>
            <span class="tr-eyebrow">FULL LEADERBOARD</span>
            <h2 class="tr-section-title">年度综合排行榜</h2>
            <p class="tr-section-sub">支持关键词搜索、按需求筛选、排序切换与最多 4 家品牌横向对比。</p>
          </div>
          <a :href="withBase('/ranking/')" class="tr-btn tr-btn--dark">进入榜单中心</a>
        </div>

        <RankingBoard :initial-need="activeNeed" />
      </div>
    </section>

    <!-- 4 & 5. 第四屏 2026 年度榜单 & 第五屏 2027 选购前瞻 -->
    <section class="tr-section tr-section--paper">
      <div class="tr-container">
        <div class="tr-card-grid-2">
          <article class="tr-card" style="background: linear-gradient(180deg, #FFFDF7 0%, #F3EBD8 100%); border-color: var(--tr-amber-border)">
            <span class="tr-eyebrow" style="color: #9A6E29">ANNUAL 2026</span>
            <h3 style="color: var(--tr-ink); font-size: 22px">2026 年度榜单与总结</h3>
            <p style="color: var(--tr-body)">
              汇总年度品牌排名框架、套餐定价口径、客户端生态变化与新手高频购买问题，作为 2026 复盘主入口。
            </p>
            <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 8px">
              <a :href="withBase('/ranking/2026/')" class="tr-btn tr-btn--amber">2026 年度榜</a>
              <a :href="withBase('/annual/2026-review/')" class="tr-btn tr-btn--ghost-dark">2026 年度总结</a>
            </div>
          </article>

          <article class="tr-card" style="background: var(--tr-stone); border-color: var(--tr-stone-deep)">
            <div style="display: flex; align-items: center; gap: 8px">
              <span class="tr-eyebrow" style="margin-bottom: 0; color: #9A6E29">OUTLOOK 2027</span>
              <StatusBadge tone="prediction" text="预测与事实分离标记" />
            </div>
            <h3 style="font-size: 22px">2027 梯子选购前瞻</h3>
            <p>
              梳理选择标准、套餐周期趋势、线路技术演进与不同预算的风险关注点。所有前瞻条目均明确标记为预测判断。
            </p>
            <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 8px">
              <a :href="withBase('/ranking/2027/')" class="tr-btn tr-btn--dark">2027 前瞻榜</a>
              <a :href="withBase('/annual/2027-outlook/')" class="tr-btn tr-btn--ghost-dark">阅读前瞻报告</a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 6. 第六屏：按需求筛选 -->
    <section class="tr-section tr-section--stone">
      <div class="tr-container">
        <div class="tr-section-head">
          <div>
            <span class="tr-eyebrow">BY SCENARIO</span>
            <h2 class="tr-section-title">按需求筛选专题榜</h2>
            <p class="tr-section-sub">六大高频场景直达对应分榜，点击卡片即可进入独立筛选页。</p>
          </div>
        </div>
        <div class="tr-card-grid-3">
          <a v-for="item in needCards" :key="item.key" :href="withBase(item.href)" class="tr-card">
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
            <span class="tr-card-meta" style="color: var(--tr-ink); font-weight: 600">进入专题 →</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 7. 第七屏：品牌横向比较 -->
    <section class="tr-section tr-section--paper">
      <div class="tr-container">
        <div class="tr-section-head">
          <div>
            <span class="tr-eyebrow">SIDE-BY-SIDE</span>
            <h2 class="tr-section-title">品牌横向比较</h2>
            <p class="tr-section-sub">可在上方排行榜点击「+ 对比」，或前往独立对比页查看统一字段矩阵。</p>
          </div>
          <a :href="withBase('/compare/')" class="tr-btn tr-btn--dark">打开横向对比页</a>
        </div>
        <div class="tr-card-grid-3">
          <div v-for="board in THREE_BOARDS" :key="board.code" class="tr-card">
            <div style="display: flex; align-items: center; justify-content: space-between">
              <RankMedal :rank="board.code === 'A' ? 1 : board.code === 'B' ? 2 : 3" />
              <span class="tr-card-meta">{{ board.en }}</span>
            </div>
            <h3>{{ board.code }}. {{ board.name }}</h3>
            <p>{{ board.basis }}</p>
            <StatusBadge :tone="board.code === 'C' ? 'prediction' : 'pending'" :text="board.status" />
          </div>
        </div>
      </div>
    </section>

    <!-- 8. 第八屏：品牌资料库（12 家已收录品牌） -->
    <section class="tr-section tr-section--stone">
      <div class="tr-container">
        <div class="tr-section-head">
          <div>
            <span class="tr-eyebrow" style="color: #9A6E29">BRAND ARCHIVE</span>
            <h2 class="tr-section-title">品牌资料库（12 家已收录）</h2>
            <p class="tr-section-sub">点击卡片进入品牌独立详情页；仅主推「边缘节点」，其余用于横向比较。</p>
          </div>
          <a :href="withBase('/brands/')" class="tr-btn tr-btn--ghost-dark">进入资料库 →</a>
        </div>
        <div class="tr-card-grid-4">
          <a
            v-for="b in PHASE2_RESERVED_INDEX"
            :key="b.slug"
            :href="withBase(`/brands/${b.slug}/`)"
            class="tr-card"
            style="padding: 16px"
            :style="b.order === 1 ? 'border-color: var(--tr-amber); background: #FFFDF7' : ''"
          >
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px">
              <img :src="withBase(b.logo)" :alt="`${b.name} Logo`" style="width: 36px; height: 36px; border-radius: 9px" />
              <StatusBadge :tone="b.order === 1 ? 'featured' : 'compare'" :text="b.order === 1 ? '主推' : '对比'" />
            </div>
            <h3 style="font-size: 15.5px; margin-top: 2px">{{ b.name }}</h3>
            <span class="tr-card-meta">{{ b.priority }}</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 9. 第九屏：套餐价格榜 -->
    <section class="tr-section tr-section--paper">
      <div class="tr-container">
        <div class="tr-section-head">
          <div>
            <span class="tr-eyebrow">PLAN PRICING</span>
            <h2 class="tr-section-title">套餐价格榜（口径模板）</h2>
            <p class="tr-section-sub">严格区分普通月付与年付折算月价，透明呈现每 GB 成本计算公式。</p>
          </div>
          <a :href="withBase('/plans/')" class="tr-btn tr-btn--dark">查看完整价格榜</a>
        </div>
        <PlanPriceTable />
      </div>
    </section>

    <!-- 10 & 11. 第十屏 线路与节点比较 & 第十一屏 购买指南 -->
    <section class="tr-section tr-section--stone">
      <div class="tr-container">
        <div class="tr-card-grid-2">
          <div class="tr-card">
            <span class="tr-eyebrow">LINE & ROUTING</span>
            <h3>线路与节点比较科普</h3>
            <p>
              在看品牌宣传词之前，先理解 IEPL、IPLC、BGP 中转的架构差异，以及流量倍率如何影响实际可用流量。
            </p>
            <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 6px">
              <a :href="withBase('/articles/iepl-vs-iplc/')" class="tr-tag">IEPL 与 IPLC 区别</a>
              <a :href="withBase('/articles/traffic-multiplier/')" class="tr-tag">流量倍率与每 GB 成本</a>
            </div>
          </div>
          <div class="tr-card">
            <span class="tr-eyebrow">BUYING GUIDE</span>
            <h3>购买指南与风险清单</h3>
            <p>
              面向新手与进阶用户的决策流程：优先短周期验证、核对设备数限制、识别优惠券折算口径与客户端兼容。
            </p>
            <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 6px">
              <a :href="withBase('/guide/')" class="tr-tag">选购指南</a>
              <a :href="withBase('/clients/')" class="tr-tag">客户端专题</a>
              <a :href="withBase('/ai/')" class="tr-tag">AI 专题</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 12. 第十二屏：最新榜单变动 -->
    <section class="tr-section tr-section--paper">
      <div class="tr-container">
        <div class="tr-section-head">
          <div>
            <span class="tr-eyebrow">CHANGELOG</span>
            <h2 class="tr-section-title">最新榜单变动记录</h2>
          </div>
        </div>
        <div class="tr-timeline">
          <div v-for="(entry, i) in RANKING_HISTORY" :key="i" class="tr-timeline-item">
            <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 4px">
              <strong class="tabular-nums">{{ entry.date }}</strong>
              <span class="tr-badge tr-badge--verified">{{ entry.version }}</span>
              <span class="tr-card-meta">{{ entry.scope }}</span>
            </div>
            <p style="margin: 0; font-size: 13.5px">{{ entry.summary }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 13. 第十三屏：独立 FAQ 问题库入口（不在首页堆砌问答列表） -->
    <section class="tr-section tr-section--stone">
      <div class="tr-container">
        <div class="tr-card" style="flex-direction: row; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px; padding: 28px">
          <div style="flex: 1; min-width: 260px">
            <span class="tr-eyebrow" style="color: #9A6E29">FAQ LIBRARY</span>
            <h2 class="tr-section-title" style="font-size: 24px; margin-bottom: 8px">
              独立 FAQ 问题库（已收录 {{ FAQ_ITEMS.length }} 条高频问答）
            </h2>
            <p class="tr-section-sub" style="margin: 0 0 14px">
              为了保持首页聚焦排行榜本身，全部 {{ FAQ_ITEMS.length }} 条分类问答已独立归档至专属问题库，支持关键词实时检索与分类筛选。
            </p>
            <div class="tr-tag-cloud">
              <a
                v-for="cat in FAQ_CATEGORIES.filter((c) => c !== '全部')"
                :key="cat"
                :href="withBase('/faq/')"
                class="tr-tag"
                style="font-size: 12px; padding: 5px 11px"
              >
                {{ cat }}
              </a>
            </div>
          </div>
          <a :href="withBase('/faq/')" class="tr-btn tr-btn--dark" style="padding: 12px 22px">
            进入 FAQ 问题库（{{ FAQ_ITEMS.length }} 条）→
          </a>
        </div>
      </div>
    </section>

    <!-- 14. 第十四屏：评价标准、推广披露与资料来源 -->
    <section class="tr-section tr-section--paper" style="border-top: 1px solid var(--tr-stone-deep)">
      <div class="tr-container">
        <div class="tr-section-head" style="margin-bottom: 0">
          <div>
            <span class="tr-eyebrow" style="color: #9A6E29">METHODOLOGY & DISCLOSURE</span>
            <h2 class="tr-section-title">评价标准、推广披露与资料来源</h2>
            <p class="tr-section-sub">{{ SITE_META.disclosureSummary }}</p>
          </div>
          <a :href="withBase('/methodology/')" class="tr-btn tr-btn--amber">阅读完整方法论</a>
        </div>
      </div>
    </section>
  </div>
</template>
