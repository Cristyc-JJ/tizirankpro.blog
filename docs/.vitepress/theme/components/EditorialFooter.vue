<script setup lang="ts">
import { withBase } from 'vitepress'
import BrandLogo from './BrandLogo.vue'
import { SITE_META } from '../../../../src/data/site-meta'
</script>

<template>
  <footer class="tr-footer">
    <div class="tr-container">
      <div class="tr-footer-grid">
        <div>
          <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px">
            <BrandLogo :size="32" />
            <div>
              <div style="color: var(--tr-ink); font-weight: 800; font-size: 15px">{{ SITE_META.brandZh }}</div>
              <div style="color: #9A6E29; font-size: 9px; font-weight: 700; letter-spacing: 0.14em">TIZIRANK PRO</div>
            </div>
          </div>
          <p style="margin: 0 0 10px; font-size: 13px; line-height: 1.7">
            {{ SITE_META.slogan }}
          </p>
          <p style="margin: 0; font-size: 12px; line-height: 1.65">
            {{ SITE_META.disclosureSummary }}
          </p>
        </div>

        <div>
          <h4>核心榜单</h4>
          <ul>
            <li><a :href="withBase('/ranking/')">梯子推荐总榜</a></li>
            <li><a :href="withBase('/ranking/2026/')">2026 年度榜单</a></li>
            <li><a :href="withBase('/ranking/2027/')">2027 选购前瞻</a></li>
            <li><a :href="withBase('/ranking/value/')">性价比推荐榜</a></li>
            <li><a :href="withBase('/ranking/budget/')">便宜套餐榜</a></li>
          </ul>
        </div>

        <div>
          <h4>决策工具</h4>
          <ul>
            <li><a :href="withBase('/brands/')">品牌资料库</a></li>
            <li><a :href="withBase('/compare/')">品牌横向对比</a></li>
            <li><a :href="withBase('/plans/')">套餐价格榜</a></li>
            <li><a :href="withBase('/guide/')">购买指南</a></li>
            <li><a :href="withBase('/clients/')">客户端专题</a></li>
          </ul>
        </div>

        <div>
          <h4>百科与技术</h4>
          <ul>
            <li><a :href="withBase('/clients/')">客户端中心（10）</a></li>
            <li><a :href="withBase('/ai/')">AI 工具中心（8）</a></li>
            <li><a :href="withBase('/knowledge/')">知识科普板块</a></li>
            <li><a :href="withBase('/faq/')">FAQ 问题库</a></li>
            <li><a :href="withBase('/troubleshooting/')">问题排查手册</a></li>
          </ul>
        </div>
      </div>

      <div class="tr-footer-bottom">
        <span>© 2026 {{ SITE_META.brandZh }} ({{ SITE_META.brandEn }}) · {{ SITE_META.domain }}</span>
        <span class="tabular-nums">版本 {{ SITE_META.version }} · 最近更新 {{ SITE_META.updatedAt }}</span>
      </div>
    </div>
  </footer>
</template>
