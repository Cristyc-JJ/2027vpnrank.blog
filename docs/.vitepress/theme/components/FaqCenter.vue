<script setup lang="ts">
import { ref, computed } from 'vue';
import { faqs, faqCategories } from '../../../data/faq';

const activeCat = ref('全部');
const query = ref('');

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  return faqs.filter((item) => {
    if (activeCat.value !== '全部' && item.category !== activeCat.value) return false;
    if (!q) return true;
    return item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
  });
});
</script>

<template>
  <div>
    <div class="ri-compare-bar" style="justify-content:space-between;">
      <div class="ri-tab-bar" style="margin:0;">
        <button v-for="c in ['全部', ...faqCategories]" :key="c" type="button" class="ri-tab" :class="{ active: activeCat === c }" @click="activeCat = c">
          {{ c }}
        </button>
      </div>
      <input
        v-model="query"
        type="search"
        placeholder="搜索常见问题..."
        style="padding:9px 14px; border-radius:10px; border:1px solid var(--ri-border-strong); background:var(--ri-bg-page); min-width:220px; font-size:13.5px;"
      />
    </div>

    <div class="ri-faq-list">
      <details v-for="item in filtered" :key="item.id" class="ri-faq-item">
        <summary>
          <span><span class="ri-badge ri-badge-tier-A" style="margin-right:8px;">{{ item.category }}</span>{{ item.question }}</span>
        </summary>
        <div class="ri-faq-body">
          <p style="margin:0 0 10px;">{{ item.answer }}</p>
          <div style="display:flex; gap:16px; flex-wrap:wrap; font-size:13px;">
            <a v-if="item.relatedGuide" :href="item.relatedGuide.url" style="color:var(--ri-cobalt); font-weight:700;">{{ item.relatedGuide.label }} →</a>
            <a v-if="item.relatedBrand" :href="item.relatedBrand.url" style="color:var(--ri-amber-dark); font-weight:700;">{{ item.relatedBrand.label }} →</a>
          </div>
        </div>
      </details>
    </div>
  </div>
</template>
