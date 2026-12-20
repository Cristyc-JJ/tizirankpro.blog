<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, withBase } from 'vitepress'
import BrandLogo from './BrandLogo.vue'
import { PRIMARY_NAV, SITE_META } from '../../../../src/data/site-meta'

const route = useRoute()
const drawerOpen = ref(false)

function isActive(link: string) {
  const normRoute = route.path.replace(/\/index\.html$/, '/').replace(/\/$/, '') || '/'
  const normLink = link.replace(/\/$/, '') || '/'
  if (normLink === '/') return normRoute === '/'
  if (normLink === '/ranking') {
    return normRoute === '/ranking' || (normRoute.startsWith('/ranking/') && normRoute !== '/ranking/2026' && normRoute !== '/ranking/2027')
  }
  return normRoute === normLink || normRoute.startsWith(`${normLink}/`)
}

watch(() => route.path, () => {
  drawerOpen.value = false
})
</script>

<template>
  <header class="tr-header">
    <div class="tr-container tr-header-inner">
      <a :href="withBase('/')" class="tr-brand-link" aria-label="梯子榜 PRO 首页">
        <BrandLogo :size="36" />
        <span class="tr-brand-text">
          <span class="tr-brand-name">{{ SITE_META.brandZh }}</span>
          <span class="tr-brand-en">TIZIRANK PRO</span>
        </span>
      </a>

      <nav class="tr-nav-pills" aria-label="主导航">
        <a
          v-for="item in PRIMARY_NAV.filter((n) => n.group === 'primary')"
          :key="item.link"
          :href="withBase(item.link)"
          class="tr-nav-pill"
          :class="{ 'is-active': isActive(item.link) }"
        >
          <span v-if="isActive(item.link)" class="tr-nav-dot" aria-hidden="true" />
          <span>{{ item.text }}</span>
          <span v-if="item.hot" class="tr-nav-hot">热</span>
        </a>
      </nav>

      <div class="tr-header-actions">
        <a :href="withBase('/methodology/')" class="tr-status-chip">
          <span class="tr-nav-dot" aria-hidden="true" />
          <span class="tabular-nums">{{ SITE_META.version }}</span>
        </a>
        <button
          type="button"
          class="tr-menu-btn"
          :aria-expanded="drawerOpen"
          aria-label="打开菜单"
          @click="drawerOpen = true"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        </button>
      </div>
    </div>

    <div
      v-if="drawerOpen"
      class="tr-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="全站导航"
      @click.self="drawerOpen = false"
    >
      <div class="tr-drawer">
        <div class="tr-drawer-head">
          <div class="tr-brand-link">
            <BrandLogo :size="30" />
            <span class="tr-brand-name">{{ SITE_META.brandZh }}</span>
          </div>
          <button
            type="button"
            class="tr-menu-btn"
            style="display: inline-flex"
            aria-label="关闭菜单"
            @click="drawerOpen = false"
          >
            ✕
          </button>
        </div>

        <nav class="tr-drawer-nav" aria-label="移动端导航">
          <a
            v-for="item in PRIMARY_NAV"
            :key="item.link"
            :href="withBase(item.link)"
            class="tr-drawer-link"
            :class="{ 'is-active': isActive(item.link) }"
          >
            <span>{{ item.text }}</span>
            <span v-if="item.hot" class="tr-nav-hot">热门</span>
          </a>
        </nav>

        <p style="font-size: 12px; color: var(--tr-on-dark-muted); margin-top: auto; line-height: 1.6">
          {{ SITE_META.slogan }}<br />
          核验日期：{{ SITE_META.updatedAt }}
        </p>
      </div>
    </div>
  </header>
</template>
