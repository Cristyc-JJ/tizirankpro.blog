<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import StatusBadge from '../components/StatusBadge.vue'

const { frontmatter } = useData()
</script>

<template>
  <div>
    <section class="tr-page-hero tr-page-hero--outlook">
      <div class="tr-container">
        <nav class="tr-breadcrumb" aria-label="面包屑导航">
          <a :href="withBase('/')">首页</a>
          <span>/</span>
          <a :href="withBase('/troubleshooting/')">问题排查</a>
          <span>/</span>
          <span>{{ frontmatter.title }}</span>
        </nav>
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 10px">
          <span class="tr-eyebrow" style="margin-bottom: 0; color: #9A6E29">TROUBLESHOOTING PLAYBOOK</span>
          <StatusBadge tone="compare" text="按步骤排查" />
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
          <h3>常见故障快查</h3>
          <ul class="tr-aside-links">
            <li><a :href="withBase('/troubleshooting/')">排查总览</a></li>
            <li><a :href="withBase('/troubleshooting/subscription-update-failed/')">订阅无法更新</a></li>
            <li><a :href="withBase('/troubleshooting/node-timeout/')">节点连接超时</a></li>
            <li><a :href="withBase('/troubleshooting/connected-no-internet/')">连上却打不开网页</a></li>
            <li><a :href="withBase('/troubleshooting/dns-tun-proxy/')">DNS / TUN / 系统代理</a></li>
          </ul>
          <h3 style="margin-top: 6px">延伸</h3>
          <ul class="tr-aside-links">
            <li><a :href="withBase('/clients/')">客户端使用百科</a></li>
            <li><a :href="withBase('/tech/')">线路技术百科</a></li>
          </ul>
        </aside>
      </div>
    </section>
  </div>
</template>
