<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import StatusBadge from '../components/StatusBadge.vue'

const { frontmatter } = useData()
</script>

<template>
  <div>
    <section class="tr-page-hero tr-page-hero--annual">
      <div class="tr-container">
        <nav class="tr-breadcrumb" aria-label="面包屑导航">
          <a :href="withBase('/')">首页</a>
          <span>/</span>
          <span>年度专题</span>
          <span>/</span>
          <span>{{ frontmatter.yearLabel || frontmatter.title }}</span>
        </nav>
        <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 10px">
          <span class="tr-eyebrow" style="margin-bottom: 0">ANNUAL REPORT · {{ frontmatter.yearLabel || '2026–2027' }}</span>
          <StatusBadge
            :tone="frontmatter.isPrediction ? 'prediction' : 'verified'"
            :text="frontmatter.isPrediction ? '已区分事实与预测' : '年度复盘档案'"
          />
        </div>
        <h1>{{ frontmatter.title }}</h1>
        <p class="tr-page-lead">{{ frontmatter.description }}</p>
      </div>
    </section>

    <section class="tr-prose-wrap">
      <div class="tr-container tr-prose-grid">
        <article class="tr-prose">
          <Content />
        </article>
        <aside class="tr-aside-card">
          <h3>年度专题切换</h3>
          <ul class="tr-aside-links">
            <li><a :href="withBase('/ranking/2026/')">2026 年度榜单</a></li>
            <li><a :href="withBase('/annual/2026-review/')">2026 年度总结</a></li>
            <li><a :href="withBase('/ranking/2027/')">2027 前瞻榜</a></li>
            <li><a :href="withBase('/annual/2027-outlook/')">2027 前瞻报告</a></li>
          </ul>
        </aside>
      </div>
    </section>
  </div>
</template>
