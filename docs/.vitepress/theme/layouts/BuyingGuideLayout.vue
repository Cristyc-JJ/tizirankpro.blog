<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import AiToolsMatrix from '../components/AiToolsMatrix.vue'

const { frontmatter } = useData()
</script>

<template>
  <div>
    <section class="tr-page-hero tr-page-hero--guide">
      <div class="tr-container">
        <nav class="tr-breadcrumb" aria-label="面包屑导航">
          <a :href="withBase('/')">首页</a>
          <span>/</span>
          <span>{{ frontmatter.title }}</span>
        </nav>
        <span class="tr-eyebrow" style="color: #8F6420">BUYING GUIDE</span>
        <h1>{{ frontmatter.title }}</h1>
        <p class="tr-page-lead">{{ frontmatter.description }}</p>
      </div>
    </section>

    <section v-if="frontmatter.showAiMatrix" class="tr-section tr-section--stone" style="padding: 28px 0">
      <div class="tr-container">
        <AiToolsMatrix />
      </div>
    </section>

    <section class="tr-prose-wrap">
      <div class="tr-container tr-prose-grid">
        <article class="tr-prose">
          <Content />
        </article>
        <aside class="tr-aside-card">
          <h3>选购决策路径</h3>
          <ul class="tr-aside-links">
            <li><a :href="withBase('/ranking/beginners/')">1. 新手入门清单</a></li>
            <li><a :href="withBase('/ranking/monthly/')">2. 先看月付试用</a></li>
            <li><a :href="withBase('/plans/')">3. 核验每 GB 成本</a></li>
            <li><a :href="withBase('/articles/iepl-vs-iplc/')">4. 了解线路差异</a></li>
            <li><a :href="withBase('/methodology/')">5. 核对披露规则</a></li>
          </ul>
        </aside>
      </div>
    </section>
  </div>
</template>
