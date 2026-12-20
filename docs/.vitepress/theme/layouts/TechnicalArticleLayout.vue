<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import ClientsMatrix from '../components/ClientsMatrix.vue'
import FaqLibrary from '../components/FaqLibrary.vue'

const { frontmatter } = useData()
</script>

<template>
  <div>
    <section class="tr-page-hero tr-page-hero--tech">
      <div class="tr-container">
        <nav class="tr-breadcrumb" aria-label="面包屑导航">
          <a :href="withBase('/')">首页</a>
          <span>/</span>
          <span>{{ frontmatter.title }}</span>
        </nav>
        <span class="tr-eyebrow">TECHNICAL & METHODOLOGY</span>
        <h1>{{ frontmatter.title }}</h1>
        <p class="tr-page-lead">{{ frontmatter.description }}</p>
      </div>
    </section>

    <section v-if="frontmatter.showClientsMatrix" class="tr-section tr-section--stone" style="padding: 28px 0">
      <div class="tr-container">
        <ClientsMatrix />
      </div>
    </section>

    <section v-if="frontmatter.showFaqLibrary" class="tr-section tr-section--stone" style="padding: 28px 0">
      <div class="tr-container">
        <FaqLibrary />
      </div>
    </section>

    <section class="tr-prose-wrap">
      <div class="tr-container tr-prose-grid">
        <article class="tr-prose">
          <Content />
        </article>
        <aside class="tr-aside-card">
          <h3>延伸阅读</h3>
          <ul class="tr-aside-links">
            <li><a :href="withBase('/methodology/')">公开评价标准</a></li>
            <li><a :href="withBase('/articles/iepl-vs-iplc/')">IEPL 与 IPLC 区别</a></li>
            <li><a :href="withBase('/articles/traffic-multiplier/')">流量倍率与每 GB 成本</a></li>
            <li><a :href="withBase('/clients/')">客户端使用专题</a></li>
            <li><a :href="withBase('/faq/')">常见问题 FAQ</a></li>
          </ul>
        </aside>
      </div>
    </section>
  </div>
</template>
