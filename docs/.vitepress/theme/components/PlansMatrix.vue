<script setup lang="ts">
import { ref, computed } from 'vue';
import { allPlans } from '../../../data/plans';

const cycle = ref('全部');
const cycles = ['全部', '月付', '年付', '一次性流量包'];

const list = computed(() => (cycle.value === '全部' ? allPlans : allPlans.filter((p) => p.cycle === cycle.value)));
</script>

<template>
  <div>
    <div class="ri-tab-bar">
      <button v-for="c in cycles" :key="c" type="button" class="ri-tab" :class="{ active: cycle === c }" @click="cycle = c">
        {{ c }}
      </button>
    </div>

    <div class="ri-rank-table-wrap">
      <table class="ri-rank-table">
        <thead>
          <tr>
            <th>品牌</th>
            <th>等级</th>
            <th>套餐名称</th>
            <th>周期</th>
            <th>标价 / 折算说明</th>
            <th>流量配额</th>
            <th>折合单 GB 成本</th>
            <th>倍率</th>
            <th>核验状态</th>
            <th>入口</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in list" :key="p.id" :class="{ 'is-sponsor': p.isPrimarySponsor }">
            <td>
              <a :href="p.brandUrl" style="display:flex; align-items:center; gap:8px; font-weight:700; color:var(--ri-slate-900); text-decoration:none;">
                <span class="ri-logo-box ri-logo-box-sm"><img :src="p.brandLogo" :alt="`${p.brandName} Logo`" /></span>
                <span>{{ p.brandName }}</span>
              </a>
            </td>
            <td><span class="ri-badge" :class="`ri-badge-tier-${p.tier}`">{{ p.tier }}级</span></td>
            <td>
              <strong>{{ p.name }}</strong>
              <div style="font-size:11.5px; color:var(--ri-slate-500); margin-top:2px;">{{ p.couponNote }}</div>
            </td>
            <td><span class="ri-badge ri-badge-tier-A">{{ p.cycle }}</span></td>
            <td class="ri-num">
              <div>{{ p.priceDisplay }}</div>
              <div v-if="p.isEquivalentOnly" style="font-size:11px; color:var(--ri-amber-dark);">※ 年付折算，非真实月付</div>
            </td>
            <td class="ri-num">{{ p.trafficDisplay }}</td>
            <td class="ri-num" style="font-weight:800; color:var(--ri-cobalt);">{{ p.costPerGbDisplay }}</td>
            <td>{{ p.multiplier }}</td>
            <td style="font-size:11.5px; color:var(--ri-slate-500);">{{ p.status }}</td>
            <td>
              <a :href="p.registerUrl" target="_blank" rel="noopener noreferrer sponsored nofollow" class="ri-btn ri-btn-sm" :class="p.isPrimarySponsor ? 'ri-btn-amber' : 'ri-btn-primary'">注册 ↗</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
