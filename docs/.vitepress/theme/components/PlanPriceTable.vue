<script setup lang="ts">
import { ref, computed } from 'vue'
import { PLAN_RECORDS } from '../../../../src/data/plans'
import type { BillingCycle } from '../../../../src/data/types'
import StatusBadge from './StatusBadge.vue'

const cycleFilter = ref<BillingCycle | 'all'>('all')

const visiblePlans = computed(() => {
  if (cycleFilter.value === 'all') return PLAN_RECORDS
  return PLAN_RECORDS.filter((p) => p.cycle === cycleFilter.value)
})

const cycleMap: Record<BillingCycle, string> = {
  monthly: '月付',
  quarterly: '季付',
  annual: '年付'
}
</script>

<template>
  <div>
    <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px">
      <button
        v-for="opt in [
          { key: 'all', label: '全部周期' },
          { key: 'monthly', label: '普通月付' },
          { key: 'quarterly', label: '季付' },
          { key: 'annual', label: '年付折算' }
        ]"
        :key="opt.key"
        type="button"
        class="tr-tag"
        :class="{ 'is-active': cycleFilter === opt.key }"
        @click="cycleFilter = opt.key as BillingCycle | 'all'"
      >
        {{ opt.label }}
      </button>
    </div>

    <div class="tr-table-card">
      <div class="tr-table-scroll">
        <table class="tr-rank-table tr-rank-table--light">
          <thead>
            <tr>
              <th>品牌</th>
              <th>套餐名称</th>
              <th>周期</th>
              <th>实付参考</th>
              <th>折算月价</th>
              <th>流量 / 成本口径</th>
              <th>核验条件</th>
              <th>状态</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="plan in visiblePlans" :key="plan.id">
              <td style="font-weight: 700; color: var(--tr-ink)">{{ plan.brandName }}</td>
              <td>{{ plan.planName }}</td>
              <td>{{ cycleMap[plan.cycle] }}</td>
              <td class="tabular-nums">{{ plan.priceLabel }}</td>
              <td class="tabular-nums" style="font-weight: 700; color: var(--tr-ink)">{{ plan.normalizedMonthlyLabel }}</td>
              <td>{{ plan.trafficLabel }} · {{ plan.costPerGbLabel }}</td>
              <td style="min-width: 220px">{{ plan.conditions }}</td>
              <td>
                <StatusBadge
                  :tone="plan.brandId === 'edge-node' ? 'featured' : 'verified'"
                  :text="plan.brandId === 'edge-node' ? '主推推荐' : '已收录'"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
