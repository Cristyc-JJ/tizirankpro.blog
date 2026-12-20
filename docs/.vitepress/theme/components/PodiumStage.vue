<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import type { BrandRecord } from '../../../../src/data/types'
import RankMedal from './RankMedal.vue'
import StatusBadge from './StatusBadge.vue'

const props = defineProps<{
  items: BrandRecord[]
  boardLabel: string
}>()

const orderedPodium = computed(() => {
  const first = props.items[0]
  const second = props.items[1]
  const third = props.items[2]
  return [
    second ? { ...second, podiumPos: 2 } : null,
    first ? { ...first, podiumPos: 1 } : null,
    third ? { ...third, podiumPos: 3 } : null
  ].filter((x): x is BrandRecord & { podiumPos: number } => Boolean(x))
})
</script>

<template>
  <div class="tr-podium-wrap">
    <div class="tr-podium-grid">
      <div
        v-for="item in orderedPodium"
        :key="item.id"
        class="tr-podium-slot"
        :class="{ 'is-first': item.podiumPos === 1 }"
      >
        <div class="tr-podium-avatar">
          <img :src="withBase(item.logo)" :alt="`${item.name} Logo`" />
        </div>
        <h3 class="tr-podium-name">{{ item.name }}</h3>
        <div class="tr-podium-pedestal">
          <RankMedal :rank="item.podiumPos" />
          <StatusBadge
            :tone="item.featuredCommercial ? 'featured' : 'compare'"
            :text="item.featuredCommercial ? '重点主推 · 推广链接' : '横向比较'"
          />
          <div style="font-size: 12px; color: var(--tr-body); line-height: 1.5">
            {{ item.lineLabel }}
          </div>
          <div class="tr-podium-metric">
            <div class="tr-podium-metric-val tabular-nums">
              {{ item.featuredCommercial ? '最低 ¥5.9/月*' : item.monthlyPriceLabel }}
            </div>
            <div class="tr-podium-metric-lbl">
              {{
                item.featuredCommercial
                  ? '45GB 年付用券折算 · 另有限时体验月付 ¥15'
                  : `${boardLabel} · 参考入门价格`
              }}
            </div>
          </div>
          <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-top: 6px">
            <a
              :href="withBase(`/brands/${item.slug}/`)"
              class="tr-btn tr-btn--ghost-dark"
              style="padding: 6px 12px; font-size: 11.5px"
            >
              查看详情
            </a>
            <a
              v-if="item.featuredCommercial && item.officialLink"
              :href="item.officialLink"
              target="_blank"
              rel="sponsored nofollow noopener"
              class="tr-btn tr-btn--amber"
              style="padding: 6px 12px; font-size: 11.5px"
            >
              直达官网（推广）
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="tr-podium-status-strip">
      * 披露说明：本站仅主推 <strong>边缘节点</strong>（限时体验月付 <strong>¥15/月</strong>；最低约 <strong>¥5.9/月</strong> 为 45GB 年付叠加优惠券折算价），其余 11 家品牌用于横向比较 · 不伪造实测延迟或测速
    </div>
  </div>
</template>
