<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import PlanPriceTable from '../components/PlanPriceTable.vue'
import RankingBoard from '../components/RankingBoard.vue'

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
        <span class="tr-eyebrow">COMPARISON MATRIX</span>
        <h1>{{ frontmatter.title }}</h1>
        <p class="tr-page-lead">{{ frontmatter.description }}</p>
      </div>
    </section>

    <section v-if="frontmatter.showPlansTable" class="tr-section tr-section--stone" style="padding: 32px 0">
      <div class="tr-container">
        <PlanPriceTable />
      </div>
    </section>

    <section v-if="frontmatter.showRankingBoard" class="tr-section tr-section--stone" style="padding: 32px 0">
      <div class="tr-container">
        <RankingBoard />
      </div>
    </section>

    <section class="tr-prose-wrap">
      <div class="tr-container">
        <article class="tr-prose">
          <Content />
        </article>
      </div>
    </section>
  </div>
</template>
