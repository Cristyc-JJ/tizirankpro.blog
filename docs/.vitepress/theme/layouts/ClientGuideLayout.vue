<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { CLIENTS_DATA } from '../../../../src/data/clients'
import StatusBadge from '../components/StatusBadge.vue'

const { frontmatter } = useData()
const item = CLIENTS_DATA.find((c) => c.slug === frontmatter.value.clientSlug)
</script>

<template>
  <div>
    <section class="tr-page-hero tr-page-hero--tech">
      <div class="tr-container">
        <nav class="tr-breadcrumb" aria-label="面包屑导航">
          <a :href="withBase('/')">首页</a>
          <span>/</span>
          <a :href="withBase('/clients/')">客户端中心</a>
          <span>/</span>
          <span>{{ item?.name || frontmatter.title }}</span>
        </nav>

        <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 18px">
          <div
            v-if="item"
            style="width: 64px; height: 64px; border-radius: 16px; border: 1px solid var(--tr-stone-deep); background: var(--tr-paper-elevated); display: flex; align-items: center; justify-content: center; overflow: hidden; padding: 6px; flex-shrink: 0"
          >
            <img v-if="item.logo" :src="withBase(item.logo)" :alt="`${item.name} 官方 Logo`" style="width: 100%; height: 100%; object-fit: contain" />
            <span v-else style="font-weight: 800; font-size: 20px; color: var(--tr-ink)">{{ item.monogram }}</span>
          </div>

          <div style="flex: 1; min-width: 240px">
            <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px">
              <StatusBadge
                :tone="item?.kind === 'core' ? 'prediction' : 'featured'"
                :text="item?.kindLabel || '客户端百科'"
              />
              <span v-if="item" class="tr-badge tr-badge--verified">内核：{{ item.coreEngine }}</span>
            </div>
            <h1>{{ frontmatter.title }}</h1>
            <p class="tr-page-lead">{{ item?.summary || frontmatter.description }}</p>
          </div>

          <div v-if="item" style="display: flex; flex-wrap: wrap; gap: 8px">
            <a :href="item.officialSite" target="_blank" rel="noopener noreferrer" class="tr-btn tr-btn--dark">
              官方入口
            </a>
            <a v-if="item.releases.startsWith('http')" :href="item.releases" target="_blank" rel="noopener noreferrer" class="tr-btn tr-btn--amber">
              下载 Release
            </a>
          </div>
        </div>

        <div v-if="item" class="tr-meta-strip">
          <span class="tr-meta-pill">支持系统：{{ item.platforms.join(' / ') }}</span>
          <span class="tr-meta-pill">图标来源：{{ item.logoSource }}</span>
          <span class="tr-meta-pill tabular-nums">核验日期：{{ item.verifiedAt }}</span>
        </div>
      </div>
    </section>

    <section class="tr-prose-wrap">
      <div class="tr-container tr-prose-grid">
        <article class="tr-prose">
          <Content />
        </article>
        <aside class="tr-aside-card">
          <h3>客户端与内核导航</h3>
          <ul class="tr-aside-links">
            <li v-for="c in CLIENTS_DATA" :key="c.slug">
              <a :href="withBase(`/clients/${c.slug}/`)">
                {{ c.name }} <span style="color: var(--tr-muted); font-size: 11px">({{ c.kind === 'core' ? '内核' : 'GUI' }})</span>
              </a>
            </li>
          </ul>
          <h3 style="margin-top: 6px">排障关联</h3>
          <ul class="tr-aside-links">
            <li><a :href="withBase('/troubleshooting/')">问题排查中心</a></li>
            <li><a :href="withBase('/tech/')">线路技术百科</a></li>
            <li><a :href="withBase('/ranking/')">返回梯子排行榜</a></li>
          </ul>
        </aside>
      </div>
    </section>
  </div>
</template>
