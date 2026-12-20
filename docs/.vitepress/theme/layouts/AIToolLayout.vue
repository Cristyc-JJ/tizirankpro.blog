<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { AI_TOOLS_DATA } from '../../../../src/data/ai-tools'
import StatusBadge from '../components/StatusBadge.vue'

const { frontmatter } = useData()
const tool = AI_TOOLS_DATA.find((t) => t.slug === frontmatter.value.aiSlug)
</script>

<template>
  <div>
    <section class="tr-page-hero tr-page-hero--annual">
      <div class="tr-container">
        <nav class="tr-breadcrumb" aria-label="面包屑导航">
          <a :href="withBase('/')">首页</a>
          <span>/</span>
          <a :href="withBase('/ai/')">AI 工具中心</a>
          <span>/</span>
          <span>{{ tool?.name || frontmatter.title }}</span>
        </nav>

        <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 18px">
          <div
            v-if="tool"
            style="width: 64px; height: 64px; border-radius: 16px; border: 1px solid var(--tr-amber-border); background: var(--tr-paper-elevated); display: flex; align-items: center; justify-content: center; padding: 14px; flex-shrink: 0"
          >
            <img :src="withBase(tool.logo)" :alt="`${tool.name} 官方 Logo`" style="width: 100%; height: 100%; object-fit: contain" />
          </div>

          <div style="flex: 1; min-width: 240px">
            <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px">
              <StatusBadge tone="featured" :text="tool?.vendor || 'AI 官方工具'" />
              <span v-if="tool" class="tr-badge tr-badge--verified">平台：{{ tool.platforms.join(' / ') }}</span>
            </div>
            <h1>{{ frontmatter.title }}</h1>
            <p class="tr-page-lead">{{ tool?.summary || frontmatter.description }}</p>
          </div>

          <a
            v-if="tool"
            :href="tool.officialSite"
            target="_blank"
            rel="noopener noreferrer"
            class="tr-btn tr-btn--dark"
          >
            访问 {{ tool.name }} 官网
          </a>
        </div>
      </div>
    </section>

    <section class="tr-prose-wrap">
      <div class="tr-container tr-prose-grid">
        <article class="tr-prose">
          <Content />
        </article>
        <aside class="tr-aside-card">
          <h3>AI 工具导航</h3>
          <ul class="tr-aside-links">
            <li v-for="t in AI_TOOLS_DATA" :key="t.slug">
              <a :href="withBase(`/ai/${t.slug}/`)">{{ t.name }}</a>
            </li>
          </ul>
          <h3 style="margin-top: 6px">配套入口</h3>
          <ul class="tr-aside-links">
            <li><a :href="withBase('/ranking/ai/')">AI 专题梯子榜</a></li>
            <li><a :href="withBase('/clients/')">客户端使用中心</a></li>
            <li><a :href="withBase('/troubleshooting/')">连接故障排查</a></li>
          </ul>
        </aside>
      </div>
    </section>
  </div>
</template>
