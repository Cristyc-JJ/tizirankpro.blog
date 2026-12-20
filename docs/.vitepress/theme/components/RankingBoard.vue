<script setup lang="ts">
import { withBase } from 'vitepress'
import { useRankingFilter } from '../composables/useRankingFilter'
import { useCompare } from '../composables/useCompare'
import { BRAND_SLOTS } from '../../../../src/data/brands'
import type { NeedTag } from '../../../../src/data/types'
import RankMedal from './RankMedal.vue'
import StatusBadge from './StatusBadge.vue'

const props = withDefaults(
  defineProps<{
    initialNeed?: NeedTag | 'all'
    compact?: boolean
    title?: string
  }>(),
  {
    initialNeed: 'all',
    compact: false,
    title: '排行榜数据明细'
  }
)

const { query, need, sortBy, showAll, filtered, visibleRows, resetFilters } = useRankingFilter(
  BRAND_SLOTS,
  props.initialNeed
)
const { isSelected, toggleCompare } = useCompare(BRAND_SLOTS)

const needOptions: Array<{ label: string; value: NeedTag | 'all' }> = [
  { label: '全部需求', value: 'all' },
  { label: '稳定性', value: 'stability' },
  { label: '性价比', value: 'value' },
  { label: '低价套餐', value: 'budget' },
  { label: '高速需求', value: 'speed' },
  { label: 'AI 使用', value: 'ai' },
  { label: '多设备', value: 'multi-device' },
  { label: '月付试用', value: 'monthly' },
  { label: '年付预算', value: 'annual' },
  { label: '新手入门', value: 'beginners' }
]
</script>

<template>
  <div class="tr-board">
    <div v-if="!compact" class="tr-filter-bar" role="region" aria-label="排行榜筛选器">
      <input
        v-model="query"
        type="search"
        class="tr-filter-input"
        placeholder="搜索品牌名、英文名、线路关键词…"
        aria-label="搜索排行榜"
      />
      <select v-model="need" class="tr-filter-select" aria-label="按需求筛选">
        <option v-for="opt in needOptions" :key="opt.value" :value="opt.value">
          {{ opt.label }}
        </option>
      </select>
      <select v-model="sortBy" class="tr-filter-select" aria-label="排序方式">
        <option value="rank">按排名顺序</option>
        <option value="name">按名称排序</option>
      </select>
      <button type="button" class="tr-btn tr-btn--ghost-dark" style="padding: 7px 14px" @click="resetFilters">
        重置
      </button>
    </div>

    <div class="tr-table-card">
      <div class="tr-table-scroll">
        <table class="tr-rank-table tr-rank-table--light">
          <thead>
            <tr>
              <th>排名</th>
              <th>品牌</th>
              <th>定位与状态</th>
              <th>月付参考</th>
              <th>年付 / 折算</th>
              <th>线路信息</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in visibleRows" :key="row.id">
              <td class="tabular-nums">
                <div style="display: flex; align-items: center; gap: 8px">
                  <RankMedal :rank="row.rankSlot" />
                  <span style="font-size: 12px; color: var(--tr-muted)">#{{ String(row.rankSlot).padStart(3, '0') }}</span>
                </div>
              </td>
              <td>
                <a :href="withBase(`/brands/${row.slug}/`)" class="tr-brand-mini">
                  <img :src="withBase(row.logo)" :alt="`${row.name} Logo`" />
                  <div>
                    <div style="font-weight: 700; color: var(--tr-ink)">{{ row.name }}</div>
                    <div style="font-size: 11.5px; color: var(--tr-muted)">{{ row.englishCode }}</div>
                  </div>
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
              <td>{{ row.lineLabel }}</td>
              <td>
                <div style="display: flex; align-items: center; gap: 6px; white-space: nowrap">
                  <button
                    type="button"
                    class="tr-compare-btn"
                    :class="{ 'is-selected': isSelected(row.id) }"
                    @click="toggleCompare(row.id)"
                  >
                    {{ isSelected(row.id) ? '已加入' : '+ 对比' }}
                  </button>
                  <a
                    :href="withBase(`/brands/${row.slug}/`)"
                    class="tr-compare-btn"
                    style="text-decoration: none"
                  >
                    详情
                  </a>
                  <a
                    v-if="row.officialLink"
                    :href="row.officialLink"
                    target="_blank"
                    rel="sponsored nofollow noopener"
                    class="tr-compare-btn"
                    :style="row.featuredCommercial ? 'background: var(--tr-amber); border-color: var(--tr-amber); color: var(--tr-ink-deep)' : ''"
                  >
                    {{ row.featuredCommercial ? '官网(推广)' : '访问' }}
                  </a>
                </div>
              </td>
            </tr>
            <tr v-if="filtered.length === 0">
              <td colspan="7" style="text-align: center; padding: 28px; color: var(--tr-muted)">
                没有匹配当前筛选条件的品牌，请点击「重置」查看全部。
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div
      v-if="filtered.length > 6"
      style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px"
    >
      <span style="font-size: 12.5px; color: var(--tr-muted)" class="tabular-nums">
        当前显示 {{ visibleRows.length }} / {{ filtered.length }} 家品牌
      </span>
      <button type="button" class="tr-btn tr-btn--ghost-dark" @click="showAll = !showAll">
        {{ showAll ? '收起列表' : `展开全部 ${filtered.length} 家品牌` }}
      </button>
    </div>
  </div>
</template>
