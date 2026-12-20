<script setup lang="ts">
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { AI_TOOLS_DATA } from '../../../../src/data/ai-tools'
import StatusBadge from './StatusBadge.vue'

const activePlatform = ref<string>('all')
const query = ref('')

const platformOptions = ['all', 'Web', 'iOS', 'Android', 'macOS', 'Windows', 'API', 'VS Code']

const filteredTools = computed(() => {
  const q = query.value.trim().toLowerCase()
  return AI_TOOLS_DATA.filter((item) => {
    if (activePlatform.value !== 'all' && !item.platforms.some((p) => p.toLowerCase().includes(activePlatform.value.toLowerCase()))) {
      return false
    }
    if (!q) return true
    return (
      item.name.toLowerCase().includes(q) ||
      item.vendor.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.scenarios.some((s) => s.toLowerCase().includes(q))
    )
  })
})
</script>

<template>
  <div class="tr-matrix-wrap">
    <div class="tr-filter-bar" role="region" aria-label="AI 工具筛选">
      <input
        v-model="query"
        type="search"
        class="tr-filter-input"
        placeholder="搜索 AI 工具、厂商或场景（如代码、检索、写作）…"
        aria-label="搜索 AI 工具"
      />
      <div style="display: flex; flex-wrap: wrap; gap: 6px">
        <button
          v-for="plat in platformOptions"
          :key="plat"
          type="button"
          class="tr-tag"
          :class="{ 'is-active': activePlatform === plat }"
          style="padding: 5px 10px; font-size: 12px"
          @click="activePlatform = plat"
        >
          {{ plat === 'all' ? '全部平台' : plat }}
        </button>
      </div>
    </div>

    <div class="tr-card-grid-3">
      <article v-for="tool in filteredTools" :key="tool.slug" class="tr-card" style="justify-content: space-between">
        <div>
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px">
            <div
              style="width: 48px; height: 48px; border-radius: 12px; background: var(--tr-paper); border: 1px solid var(--tr-stone-deep); display: flex; align-items: center; justify-content: center; padding: 10px; flex-shrink: 0"
            >
              <img :src="withBase(tool.logo)" :alt="`${tool.name} 官方 Logo`" style="width: 100%; height: 100%; object-fit: contain" />
            </div>
            <div style="min-width: 0">
              <h3 style="margin: 0; font-size: 16.5px">{{ tool.name }}</h3>
              <span style="font-size: 12px; color: var(--tr-muted)">{{ tool.vendor }}</span>
            </div>
          </div>

          <p style="font-size: 13.5px; line-height: 1.6; margin-bottom: 10px">{{ tool.summary }}</p>

          <div style="display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 10px">
            <span
              v-for="plat in tool.platforms"
              :key="plat"
              style="font-size: 11px; padding: 2px 8px; border-radius: 999px; background: var(--tr-stone); color: var(--tr-ink); font-weight: 600"
            >
              {{ plat }}
            </span>
          </div>

          <div style="font-size: 12px; color: #8F6420; background: rgba(213, 167, 93, 0.1); border-radius: 8px; padding: 8px 10px; line-height: 1.5">
            <strong>连接建议：</strong>{{ tool.networkTip }}
          </div>
        </div>

        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--tr-stone)">
          <a :href="withBase(`/ai/${tool.slug}/`)" class="tr-btn tr-btn--dark" style="padding: 6px 12px; font-size: 12px; flex: 1">
            使用与网络指南
          </a>
          <a
            :href="tool.officialSite"
            target="_blank"
            rel="noopener noreferrer"
            class="tr-btn tr-btn--ghost-dark"
            style="padding: 6px 12px; font-size: 12px"
          >
            官网 ↗
          </a>
        </div>
      </article>
    </div>

    <div v-if="filteredTools.length === 0" style="text-align: center; padding: 32px; color: var(--tr-muted)">
      未找到匹配的 AI 工具，请清空关键词或切换平台。
    </div>
  </div>
</template>
