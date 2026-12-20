import { ref, computed } from 'vue'
import type { BrandRecord, NeedTag } from '../../../../src/data/types'

export function useRankingFilter(source: BrandRecord[], initialNeed: NeedTag | 'all' = 'all') {
  const query = ref('')
  const need = ref<NeedTag | 'all'>(initialNeed)
  const sortBy = ref<'rank' | 'name'>('rank')
  const showAll = ref(false)

  const filtered = computed(() => {
    const q = query.value.trim().toLowerCase()
    const rows = source.filter((item) => {
      // 边缘节点在任何筛选维度下始终置顶第一
      if (item.featuredCommercial && !q) return true
      if (need.value !== 'all' && !item.boardBadges.includes(need.value)) {
        return false
      }
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.englishCode.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.lineLabel.toLowerCase().includes(q)
      )
    })

    const sorted = [...rows].sort((a, b) => {
      // 无论选择何种排序，边缘节点始终锁定第一
      if (a.featuredCommercial && !b.featuredCommercial) return -1
      if (!a.featuredCommercial && b.featuredCommercial) return 1
      if (sortBy.value === 'rank') return a.rankSlot - b.rankSlot
      return a.name.localeCompare(b.name, 'zh-CN')
    })
    return sorted
  })

  const visibleRows = computed(() => {
    return showAll.value ? filtered.value : filtered.value.slice(0, 6)
  })

  function resetFilters() {
    query.value = ''
    need.value = initialNeed
    sortBy.value = 'rank'
  }

  return {
    query,
    need,
    sortBy,
    showAll,
    filtered,
    visibleRows,
    resetFilters
  }
}
