<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 36 })
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    <rect width="64" height="64" rx="14" fill="#343B49" stroke="rgba(213,167,93,0.45)" stroke-width="2" />
    <rect x="13" y="34" width="10" height="17" rx="2.5" fill="#ECEAE4" fill-opacity="0.78" />
    <rect x="27" y="21" width="10" height="30" rx="2.5" fill="#D5A75D" />
    <rect x="41" y="28" width="10" height="23" rx="2.5" fill="#ECEAE4" fill-opacity="0.92" />
    <circle cx="32" cy="14" r="3.5" fill="#D5A75D" />
  </svg>
</template>
