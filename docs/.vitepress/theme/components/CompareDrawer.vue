<script setup lang="ts">
import { useCompare } from '../composables/useCompare'
import { BRAND_SLOTS } from '../../../../src/data/brands'
import StatusBadge from './StatusBadge.vue'

const { selectedBrands, modalOpen, openModal, closeModal, clearCompare, toggleCompare } =
  useCompare(BRAND_SLOTS)
</script>

<template>
  <div v-if="selectedBrands.length > 0" class="tr-compare-bar" role="region" aria-label="已选品牌对比栏">
    <span style="font-size: 13px; font-weight: 600" class="tabular-nums">
      已选 {{ selectedBrands.length }} / 4 项对比
    </span>
    <button type="button" class="tr-btn tr-btn--amber" style="padding: 6px 14px" @click="openModal">
      查看横向对比
    </button>
    <button type="button" class="tr-btn tr-btn--ghost-light" style="padding: 6px 12px" @click="clearCompare">
      清空
    </button>
  </div>

  <div
    v-if="modalOpen"
    class="tr-modal-backdrop"
    role="dialog"
    aria-modal="true"
    aria-label="品牌横向对比表"
    @click.self="closeModal"
  >
    <div class="tr-modal">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px">
        <div>
          <h2 style="margin: 0; font-size: 20px; color: var(--tr-ink)">品牌横向对比矩阵</h2>
          <p style="margin: 4px 0 0; font-size: 13px; color: var(--tr-muted)">
            仅比较公开核验字段，不展示虚构测速与评分。
          </p>
        </div>
        <button type="button" class="tr-btn tr-btn--ghost-dark" @click="closeModal">关闭</button>
      </div>

      <div class="tr-table-scroll">
        <table class="tr-rank-table tr-rank-table--light">
          <thead>
            <tr>
              <th>对比维度</th>
              <th v-for="b in selectedBrands" :key="b.id">
                <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px">
                  <span>{{ b.name }}</span>
                  <button
                    type="button"
                    style="background: transparent; border: 0; color: var(--tr-muted); font-size: 12px"
                    @click="toggleCompare(b.id)"
                  >
                    移除
                  </button>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>核验状态</strong></td>
              <td v-for="b in selectedBrands" :key="b.id">
                <StatusBadge tone="pending" :text="b.verificationLabel" />
              </td>
            </tr>
            <tr>
              <td><strong>披露说明</strong></td>
              <td v-for="b in selectedBrands" :key="b.id">{{ b.disclosureNote }}</td>
            </tr>
            <tr>
              <td><strong>月付参考</strong></td>
              <td v-for="b in selectedBrands" :key="b.id" class="tabular-nums">{{ b.monthlyPriceLabel }}</td>
            </tr>
            <tr>
              <td><strong>年付参考</strong></td>
              <td v-for="b in selectedBrands" :key="b.id" class="tabular-nums">{{ b.annualPriceLabel }}</td>
            </tr>
            <tr>
              <td><strong>每 GB 成本</strong></td>
              <td v-for="b in selectedBrands" :key="b.id">{{ b.costPerGbLabel }}</td>
            </tr>
            <tr>
              <td><strong>线路信息</strong></td>
              <td v-for="b in selectedBrands" :key="b.id">{{ b.lineLabel }}</td>
            </tr>
            <tr>
              <td><strong>资料来源</strong></td>
              <td v-for="b in selectedBrands" :key="b.id">{{ b.sourceLabel }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
