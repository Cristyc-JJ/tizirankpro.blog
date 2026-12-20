<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ rank: number }>()

const medalClass = computed(() => {
  if (props.rank === 1) return 'tr-medal--gold'
  if (props.rank === 2) return 'tr-medal--silver'
  if (props.rank === 3) return 'tr-medal--bronze'
  return 'tr-medal--default'
})
</script>

<template>
  <span class="tr-medal" :class="medalClass" :aria-label="`第 ${rank} 名`">
    <template v-if="rank === 1">01</template>
    <template v-else-if="rank < 10">0{{ rank }}</template>
    <template v-else>{{ rank }}</template>
  </span>
</template>
