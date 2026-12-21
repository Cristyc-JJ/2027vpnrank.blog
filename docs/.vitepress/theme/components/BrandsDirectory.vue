<script setup lang="ts">
import { ref, computed } from 'vue';
import { brands } from '../../../data/brands';

const query = ref('');
const tier = ref<'ALL' | 'S' | 'A' | 'B'>('ALL');

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  return brands.filter((b) => {
    if (tier.value !== 'ALL' && b.tier !== tier.value) return false;
    if (!q) return true;
    return [b.nameZh, b.nameEn, b.lineType, b.positioning, b.couponCode].some((v) => v.toLowerCase().includes(q));
  });
});
</script>

<template>
  <div>
    <div class="ri-compare-bar" style="justify-content:space-between;">
      <div class="ri-tab-bar" style="margin:0;">
        <button v-for="t in ['ALL', 'S', 'A', 'B']" :key="t" type="button" class="ri-tab" :class="{ active: tier === t }" @click="tier = t as any">
          {{ t === 'ALL' ? `全部 (${brands.length})` : `${t} 级` }}
        </button>
      </div>
      <input
        v-model="query"
        type="search"
        placeholder="搜索品牌名、线路（IPLC/IEPL/BGP）、优惠码..."
        style="padding:9px 14px; border-radius:10px; border:1px solid var(--ri-border-strong); background:var(--ri-bg-page); min-width:260px; font-size:13.5px;"
      />
    </div>

    <div class="ri-brand-grid">
      <article v-for="b in filtered" :key="b.id" class="ri-brand-card" :class="{ 'is-sponsor': b.isPrimarySponsor }">
        <div class="ri-brand-card-top">
          <div class="ri-logo-box"><img :src="b.logo" :alt="`${b.nameZh} Logo`" /></div>
          <div style="min-width:0;">
            <h3>{{ b.nameZh }}</h3>
            <div class="en">#{{ b.index }} · {{ b.nameEn }}</div>
          </div>
          <span class="ri-badge" :class="`ri-badge-tier-${b.tier}`" style="margin-left:auto;">{{ b.tier }}级</span>
        </div>
        <div v-if="b.isPrimarySponsor">
          <span class="ri-badge ri-badge-sponsor">全站唯一重点商业主推</span>
        </div>
        <p style="font-size:13px; line-height:1.62; color:var(--ri-slate-600); margin:0;">{{ b.summary.slice(0, 88) }}...</p>
        <div class="ri-brand-kv">
          <div><span>月付参考</span><strong>{{ b.monthlyStartDisplay.split('（')[0] }}</strong></div>
          <div><span>流量范围</span><strong>{{ b.trafficRange.includes('待核验') ? '待核验' : b.trafficRange.slice(0, 14) }}</strong></div>
          <div><span>协议</span><strong>{{ b.protocols.includes('待核验') ? '待核验' : b.protocols.split('（')[0] }}</strong></div>
          <div><span>优惠码</span><strong><code>{{ b.couponCode }}</code></strong></div>
        </div>
        <div style="font-size:11.5px; color:var(--ri-slate-500);">状态：{{ b.verificationStatus }}</div>
        <div style="display:flex; gap:8px; margin-top:auto;">
          <a :href="b.url" class="ri-btn ri-btn-ghost ri-btn-sm" style="flex:1;">完整档案</a>
          <a :href="b.registerUrl" target="_blank" rel="noopener noreferrer sponsored nofollow" class="ri-btn ri-btn-sm" :class="b.isPrimarySponsor ? 'ri-btn-amber' : 'ri-btn-primary'" style="flex:1;">官方注册 ↗</a>
        </div>
      </article>
    </div>

    <p v-if="!filtered.length" style="text-align:center; padding:40px 0; color:var(--ri-slate-500);">未找到匹配品牌，请清空筛选条件重试。</p>
  </div>
</template>
