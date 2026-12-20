<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { BRAND_SLOTS } from '../../../../src/data/brands'
import StatusBadge from '../components/StatusBadge.vue'

const { frontmatter } = useData()
const brand = BRAND_SLOTS.find((b) => b.slug === frontmatter.value.brandSlug)
</script>

<template>
  <div>
    <section class="tr-page-hero">
      <div class="tr-container">
        <nav class="tr-breadcrumb" aria-label="面包屑导航">
          <a :href="withBase('/')">首页</a>
          <span>/</span>
          <a :href="withBase('/brands/')">品牌资料库</a>
          <span>/</span>
          <span>{{ brand?.name || frontmatter.title }}</span>
        </nav>

        <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 18px">
          <img
            v-if="brand"
            :src="withBase(brand.logo)"
            :alt="`${brand.name} Logo`"
            style="width: 68px; height: 68px; border-radius: 16px; border: 2px solid var(--tr-amber); background: var(--tr-paper-elevated)"
          />
          <div style="flex: 1; min-width: 240px">
            <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 8px">
              <StatusBadge
                :tone="brand?.featuredCommercial ? 'featured' : 'compare'"
                :text="brand?.featuredCommercial ? '重点主推 · 推广链接' : '横向比较 · 推广链接'"
              />
              <span v-if="brand" class="tr-badge tr-badge--verified">核验日期：{{ brand.verifiedAt }}</span>
            </div>
            <h1>{{ frontmatter.title }}</h1>
            <p class="tr-page-lead">{{ brand?.summary || frontmatter.description }}</p>
          </div>
          <div v-if="brand?.officialLink" style="display: flex; flex-direction: column; gap: 6px; align-items: flex-end">
            <a
              :href="brand.officialLink"
              target="_blank"
              rel="sponsored nofollow noopener"
              class="tr-btn"
              :class="brand.featuredCommercial ? 'tr-btn--amber' : 'tr-btn--dark'"
            >
              前往 {{ brand.name }} 官网（推广链接）
            </a>
            <span style="font-size: 11px; color: var(--tr-muted)">rel="sponsored nofollow noopener"</span>
          </div>
        </div>

        <div v-if="brand" class="tr-meta-strip">
          <span class="tr-meta-pill tabular-nums">月付：{{ brand.monthlyPriceLabel }}</span>
          <span class="tr-meta-pill tabular-nums">年付/折算：{{ brand.annualPriceLabel }}</span>
          <span class="tr-meta-pill">线路：{{ brand.lineLabel }}</span>
          <span class="tr-meta-pill">流量：{{ brand.trafficLabel }}</span>
        </div>
      </div>
    </section>

    <section class="tr-prose-wrap">
      <div class="tr-container tr-prose-grid">
        <article class="tr-prose">
          <Content />
        </article>
        <aside class="tr-aside-card">
          <h3>品牌档案速览</h3>
          <div v-if="brand" style="font-size: 13px; line-height: 1.75; color: var(--tr-body)">
            <div><strong>英文识别：</strong>{{ brand.englishCode }}</div>
            <div><strong>参考地区：</strong>{{ brand.regions.join('、') }}</div>
            <div><strong>客户端：</strong>{{ brand.clients.join('、') }}</div>
            <div><strong>每 GB 成本：</strong>{{ brand.costPerGbLabel }}</div>
            <div><strong>资料来源：</strong>{{ brand.sourceLabel }}</div>
          </div>
          <h3>快捷导航</h3>
          <ul class="tr-aside-links">
            <li><a :href="withBase('/brands/')">返回品牌资料库</a></li>
            <li><a :href="withBase('/brands/edge-node/')">查看主推：边缘节点</a></li>
            <li><a :href="withBase('/compare/')">加入横向对比</a></li>
            <li><a :href="withBase('/plans/')">查看套餐价格榜</a></li>
            <li><a :href="withBase('/methodology/')">推广披露原则</a></li>
          </ul>
        </aside>
      </div>
    </section>
  </div>
</template>
