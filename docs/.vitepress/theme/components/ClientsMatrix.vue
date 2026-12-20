<script setup lang="ts">
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { CLIENTS_DATA } from '../../../../src/data/clients'
import StatusBadge from './StatusBadge.vue'

const kindFilter = ref<'all' | 'client' | 'core'>('all')
const platformFilter = ref<string>('all')

const platformOptions = ['all', 'Windows', 'macOS', 'iOS', 'Android', 'Linux']

const filteredClients = computed(() => {
  return CLIENTS_DATA.filter((item) => {
    if (kindFilter.value !== 'all' && item.kind !== kindFilter.value) return false
    if (platformFilter.value !== 'all' && !item.platforms.some((p) => p.includes(platformFilter.value))) return false
    return true
  })
})
</script>

<template>
  <div class="tr-matrix-wrap">
    <div class="tr-filter-bar" role="region" aria-label="客户端与内核筛选">
      <div style="display: flex; flex-wrap: wrap; gap: 6px">
        <button type="button" class="tr-tag" :class="{ 'is-active': kindFilter === 'all' }" @click="kindFilter = 'all'">
          全部（10）
        </button>
        <button type="button" class="tr-tag" :class="{ 'is-active': kindFilter === 'client' }" @click="kindFilter = 'client'">
          GUI 图形客户端（8）
        </button>
        <button type="button" class="tr-tag" :class="{ 'is-active': kindFilter === 'core' }" @click="kindFilter = 'core'">
          代理内核（2）
        </button>
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-left: auto">
        <button
          v-for="plat in platformOptions"
          :key="plat"
          type="button"
          class="tr-tag"
          :class="{ 'is-active': platformFilter === plat }"
          style="padding: 5px 10px; font-size: 12px"
          @click="platformFilter = plat"
        >
          {{ plat === 'all' ? '全平台' : plat }}
        </button>
      </div>
    </div>

    <div class="tr-card-grid-3">
      <article v-for="item in filteredClients" :key="item.slug" class="tr-card" style="justify-content: space-between">
        <div>
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px">
            <div style="display: flex; align-items: center; gap: 12px">
              <div
                style="width: 48px; height: 48px; border-radius: 12px; background: var(--tr-paper); border: 1px solid var(--tr-stone-deep); display: flex; align-items: center; justify-content: center; overflow: hidden; padding: 6px; flex-shrink: 0"
              >
                <img v-if="item.logo" :src="withBase(item.logo)" :alt="`${item.name} 官方 Logo`" style="width: 100%; height: 100%; object-fit: contain" />
                <span v-else style="font-weight: 800; font-size: 16px; color: var(--tr-ink)">{{ item.monogram }}</span>
              </div>
              <div>
                <h3 style="margin: 0; font-size: 16.5px">{{ item.name }}</h3>
                <span style="font-size: 11.5px; color: var(--tr-muted)">{{ item.coreEngine }}</span>
              </div>
            </div>
            <StatusBadge
              :tone="item.kind === 'core' ? 'prediction' : 'featured'"
              :text="item.kind === 'core' ? '内核' : 'GUI'"
            />
          </div>

          <p style="font-size: 13.5px; line-height: 1.6; margin-bottom: 10px">{{ item.summary }}</p>

          <div style="display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 10px">
            <span
              v-for="plat in item.platforms"
              :key="plat"
              style="font-size: 11px; padding: 2px 8px; border-radius: 999px; background: var(--tr-stone); color: var(--tr-ink); font-weight: 600"
            >
              {{ plat }}
            </span>
          </div>

          <ul style="margin: 0; padding-left: 16px; font-size: 12.5px; color: var(--tr-body); line-height: 1.6">
            <li v-for="h in item.highlights" :key="h">{{ h }}</li>
          </ul>
        </div>

        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--tr-stone)">
          <a :href="withBase(`/clients/${item.slug}/`)" class="tr-btn tr-btn--dark" style="padding: 6px 12px; font-size: 12px; flex: 1">
            查看教程
          </a>
          <a
            :href="item.releases.startsWith('http') ? item.releases : item.officialSite"
            target="_blank"
            rel="noopener noreferrer"
            class="tr-btn tr-btn--amber"
            style="padding: 6px 12px; font-size: 12px"
          >
            官方下载 ↗
          </a>
        </div>
      </article>
    </div>
  </div>
</template>
