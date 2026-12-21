<script setup lang="ts">
import { ref, computed } from 'vue';
import { aiTools, aiCategories } from '../../../data/ai-tools';

const activeCat = ref('全部');
const query = ref('');

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  return aiTools.filter((t) => {
    if (activeCat.value !== '全部' && t.category !== activeCat.value) return false;
    if (!q) return true;
    return [t.name, t.summary, t.scenarios, t.networkNote].some((s) => s.toLowerCase().includes(q));
  });
});
</script>

<template>
  <div>
    <div class="ri-compare-bar" style="justify-content:space-between;">
      <div class="ri-tab-bar" style="margin:0;">
        <button v-for="c in ['全部', ...aiCategories]" :key="c" type="button" class="ri-tab" :class="{ active: activeCat === c }" @click="activeCat = c">
          {{ c }}
        </button>
      </div>
      <input
        v-model="query"
        type="search"
        placeholder="搜索 AI 工具（ChatGPT、Claude、Cursor...）"
        style="padding:9px 14px; border-radius:10px; border:1px solid var(--ri-border-strong); background:var(--ri-bg-page); min-width:240px; font-size:13.5px;"
      />
    </div>

    <div class="ri-brand-grid">
      <article v-for="tool in filtered" :key="tool.id" class="ri-brand-card">
        <div class="ri-brand-card-top">
          <div class="ri-logo-box">
            <img v-if="tool.logo" :src="tool.logo" :alt="`${tool.name} Logo`" loading="lazy" />
            <span v-else style="font-size:11px; font-weight:800; color:var(--ri-slate-500);">待补图</span>
          </div>
          <div style="min-width:0;">
            <h3>{{ tool.name }}</h3>
            <span class="ri-badge ri-badge-tier-A">{{ tool.category }}</span>
          </div>
        </div>
        <p style="font-size:13px; line-height:1.65; color:var(--ri-slate-600); margin:0;">{{ tool.summary }}</p>
        <div style="font-size:12.5px; background:var(--ri-bg-page); border:1px solid var(--ri-border); border-radius:10px; padding:10px 12px;">
          <div style="margin-bottom:4px;"><strong>支持平台：</strong>{{ tool.platforms }}</div>
          <div style="margin-bottom:4px;"><strong>适用场景：</strong>{{ tool.scenarios }}</div>
          <div style="color:var(--ri-amber-dark);"><strong>网络提示：</strong>{{ tool.networkNote }}</div>
        </div>
        <p v-if="tool.logoNote" style="font-size:11.5px; color:var(--ri-slate-500); margin:0;">图标说明：{{ tool.logoNote }}</p>
        <div style="display:flex; gap:8px; margin-top:auto;">
          <a :href="tool.officialUrl" target="_blank" rel="noopener noreferrer nofollow" class="ri-btn ri-btn-primary ri-btn-sm" style="flex:1;">官方网站 ↗</a>
          <a :href="tool.docsUrl" target="_blank" rel="noopener noreferrer nofollow" class="ri-btn ri-btn-ghost ri-btn-sm" style="flex:1;">官方文档 ↗</a>
        </div>
      </article>
    </div>
  </div>
</template>
