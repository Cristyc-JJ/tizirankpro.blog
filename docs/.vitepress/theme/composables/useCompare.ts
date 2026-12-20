import { ref, computed } from 'vue'
import type { BrandRecord } from '../../../../src/data/types'

const selectedIds = ref<string[]>([])
const modalOpen = ref(false)

export function useCompare(allBrands: BrandRecord[]) {
  const selectedBrands = computed(() =>
    selectedIds.value
      .map((id) => allBrands.find((b) => b.id === id))
      .filter((b): b is BrandRecord => Boolean(b))
  )

  function isSelected(id: string) {
    return selectedIds.value.includes(id)
  }

  function toggleCompare(id: string) {
    if (selectedIds.value.includes(id)) {
      selectedIds.value = selectedIds.value.filter((item) => item !== id)
      return
    }
    if (selectedIds.value.length >= 4) {
      selectedIds.value = [...selectedIds.value.slice(1), id]
    } else {
      selectedIds.value = [...selectedIds.value, id]
    }
  }

  function clearCompare() {
    selectedIds.value = []
    modalOpen.value = false
  }

  function openModal() {
    if (selectedIds.value.length > 0) modalOpen.value = true
  }

  function closeModal() {
    modalOpen.value = false
  }

  return {
    selectedIds,
    selectedBrands,
    modalOpen,
    isSelected,
    toggleCompare,
    clearCompare,
    openModal,
    closeModal
  }
}
