<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { FAQ_ITEMS, FAQ_CATEGORIES } from '../../../../src/data/faq'

const activeCat = ref<string>('全部')
const query = ref('')
const openKey = ref<string | null>(FAQ_ITEMS[0]?.question ?? null)
const pageSize = 20
const visibleLimit = ref(pageSize)

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return FAQ_ITEMS.filter((item) => {
    if (activeCat.value !== '全部' && item.category !== activeCat.value) return false
    if (!q) return true
    return (
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    )
  })
})

const categoryCounts = computed(() => {
  const map: Record<string, number> = { 全部: FAQ_ITEMS.length }
  for (const item of FAQ_ITEMS) {
    map[item.category] = (map[item.category] || 0) + 1
  }
  return map
})

const displayed = computed(() => filtered.value.slice(0, visibleLimit.value))
const hasMore = computed(() => filtered.value.length > visibleLimit.value)

watch([activeCat, query], () => {
  visibleLimit.value = pageSize
  openKey.value = filtered.value[0]?.question ?? null
})

function toggle(key: string) {
  openKey.value = openKey.value === key ? null : key
}

function loadMore() {
  visibleLimit.value += 40
}

function showAll() {
  visibleLimit.value = filtered.value.length
}

function resetFilters() {
  activeCat.value = '全部'
  query.value = ''
}
</script>

<template>
  <div class="tr-faq-lib">
    <div class="tr-filter-bar" role="region" aria-label="FAQ 问题库检索">
      <input
        v-model="query"
        type="search"
        class="tr-filter-input"
        placeholder="搜索 156 条高频问答（如 月付、倍率、TUN、ChatGPT、超时、403）…"
        aria-label="搜索 FAQ"
      />
      <div style="display: flex; flex-wrap: wrap; gap: 6px">
        <button
          v-for="cat in FAQ_CATEGORIES"
          :key="cat"
          type="button"
          class="tr-tag"
          :class="{ 'is-active': activeCat === cat }"
          style="padding: 5px 11px; font-size: 12px"
          @click="activeCat = cat"
        >
          {{ cat }} ({{ categoryCounts[cat] || 0 }})
        </button>
      </div>
    </div>

    <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px; font-size: 12.5px; color: var(--tr-muted)" class="tabular-nums">
      <span>当前显示 {{ displayed.length }} / {{ filtered.length }} 条匹配问答（全库共 {{ FAQ_ITEMS.length }} 条）</span>
      <button v-if="activeCat !== '全部' || query" type="button" class="tr-compare-btn" @click="resetFilters">
        清空筛选
      </button>
    </div>

    <div class="tr-faq-list">
      <div v-for="item in displayed" :key="item.question" class="tr-faq-item">
        <button
          type="button"
          class="tr-faq-q"
          :aria-expanded="openKey === item.question"
          @click="toggle(item.question)"
        >
          <span style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px">
            <span style="font-size: 11px; padding: 2px 8px; border-radius: 999px; background: var(--tr-stone); color: #8F6420; font-weight: 700">
              {{ item.category }}
            </span>
            <span>{{ item.question }}</span>
          </span>
          <span style="color: var(--tr-amber); font-size: 18px; flex-shrink: 0">{{ openKey === item.question ? '−' : '+' }}</span>
        </button>
        <div v-if="openKey === item.question" class="tr-faq-a">{{ item.answer }}</div>
      </div>
    </div>

    <div v-if="hasMore" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 18px">
      <button type="button" class="tr-btn tr-btn--amber" @click="loadMore">
        加载更多问答（剩余 {{ filtered.length - displayed.length }} 条）
      </button>
      <button type="button" class="tr-btn tr-btn--ghost-dark" @click="showAll">
        展开全部 {{ filtered.length }} 条
      </button>
    </div>

    <div v-if="filtered.length === 0" style="text-align: center; padding: 28px; color: var(--tr-muted)">
      未找到匹配问题，请尝试更换关键词或点击「清空筛选」。
    </div>
  </div>
</template>
