<script setup lang="ts">
defineProps<{
  tone: 'pending' | 'verified' | 'disclosure' | 'prediction' | 'featured' | 'compare'
  text: string
}>()
</script>

<template>
  <span class="tr-badge" :class="`tr-badge--${tone}`">{{ text }}</span>
</template>
