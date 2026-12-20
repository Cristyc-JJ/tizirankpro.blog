<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import TopNav from '../components/TopNav.vue'
import EditorialFooter from '../components/EditorialFooter.vue'
import CompareDrawer from '../components/CompareDrawer.vue'
import HomePage from '../components/HomePage.vue'
import RankingArticleLayout from './RankingArticleLayout.vue'
import BrandReviewLayout from './BrandReviewLayout.vue'
import ComparisonLayout from './ComparisonLayout.vue'
import AnnualReportLayout from './AnnualReportLayout.vue'
import BuyingGuideLayout from './BuyingGuideLayout.vue'
import TechnicalArticleLayout from './TechnicalArticleLayout.vue'
import ClientGuideLayout from './ClientGuideLayout.vue'
import AIToolLayout from './AIToolLayout.vue'
import TroubleshootingLayout from './TroubleshootingLayout.vue'

const { page, frontmatter } = useData()

const layoutName = computed(() => frontmatter.value.layout || 'technical-article')
</script>

<template>
  <div class="tr-shell">
    <TopNav />
    <main class="tr-main">
      <section v-if="page.isNotFound" class="tr-section tr-section--paper">
        <div class="tr-container" style="text-align: center; padding: 64px 0">
          <span class="tr-eyebrow">404 NOT FOUND</span>
          <h1 style="font-size: 36px; color: var(--tr-ink); margin: 0 0 12px">页面不存在</h1>
          <p style="color: var(--tr-muted); margin-bottom: 24px">你访问的页面可能已移动或尚未发布。</p>
          <a :href="withBase('/')" class="tr-btn tr-btn--dark">返回首页排行榜</a>
        </div>
      </section>
      <HomePage v-else-if="layoutName === 'home-rankboard'" />
      <RankingArticleLayout v-else-if="layoutName === 'ranking-article'" />
      <BrandReviewLayout v-else-if="layoutName === 'brand-review'" />
      <ComparisonLayout v-else-if="layoutName === 'comparison'" />
      <AnnualReportLayout v-else-if="layoutName === 'annual-report'" />
      <BuyingGuideLayout v-else-if="layoutName === 'buying-guide'" />
      <ClientGuideLayout v-else-if="layoutName === 'client-guide'" />
      <AIToolLayout v-else-if="layoutName === 'ai-tool'" />
      <TroubleshootingLayout v-else-if="layoutName === 'troubleshooting'" />
      <TechnicalArticleLayout v-else />
    </main>
    <CompareDrawer />
    <EditorialFooter />
  </div>
</template>
