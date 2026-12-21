<script setup lang="ts">
import { ref, computed } from 'vue';
import { clients, clientOSFilters, type ClientOS } from '../../../data/clients';

const activeOS = ref<'全部' | ClientOS>('全部');

const filtered = computed(() =>
  activeOS.value === '全部' ? clients : clients.filter((c) => c.platforms.includes(activeOS.value as ClientOS))
);
</script>

<template>
  <div>
    <div class="ri-tab-bar">
      <button v-for="os in clientOSFilters" :key="os" type="button" class="ri-tab" :class="{ active: activeOS === os }" @click="activeOS = os">
        {{ os }}
      </button>
    </div>

    <div class="ri-brand-grid">
      <article v-for="c in filtered" :key="c.id" class="ri-brand-card">
        <div class="ri-brand-card-top">
          <div class="ri-logo-box"><img :src="c.logo" :alt="`${c.name} Logo`" loading="lazy" /></div>
          <div style="min-width:0;">
            <h3>{{ c.name }}</h3>
            <span class="ri-badge ri-badge-tier-A">{{ c.badge }}</span>
          </div>
        </div>
        <p style="font-size:13px; line-height:1.65; color:var(--ri-slate-600); margin:0;">{{ c.summary }}</p>
        <div style="font-size:12.5px; background:var(--ri-bg-page); border:1px solid var(--ri-border); border-radius:10px; padding:11px 12px; display:grid; gap:4px;">
          <div><strong>核心内核：</strong>{{ c.core }}</div>
          <div><strong>支持系统：</strong>{{ c.platformsDisplay }}</div>
          <div><strong>订阅兼容：</strong>{{ c.subscriptionCompat }}</div>
          <div style="color:var(--ri-cobalt);"><strong>选包提示：</strong>{{ c.downloadHint }}</div>
        </div>

        <details style="font-size:12.5px; border:1px solid var(--ri-border); border-radius:10px; padding:8px 12px; background:var(--ri-bg-page);">
          <summary style="cursor:pointer; font-weight:700;">安装、配置与排障要点</summary>
          <div style="margin-top:8px; line-height:1.65; color:var(--ri-slate-600);">
            <div><strong>安装：</strong>{{ c.installSteps.join('；') }}</div>
            <div style="margin-top:4px;"><strong>配置：</strong>{{ c.configSteps.join('；') }}</div>
            <div style="margin-top:4px;"><strong>排障：</strong>{{ c.troubleshooting.join('；') }}</div>
          </div>
        </details>

        <div style="display:flex; gap:8px; margin-top:auto;">
          <a :href="c.downloadUrl" target="_blank" rel="noopener noreferrer nofollow" class="ri-btn ri-btn-primary ri-btn-sm" style="flex:1;">官方下载 ↗</a>
          <a :href="c.tutorialUrl" class="ri-btn ri-btn-ghost ri-btn-sm" style="flex:1;">配置教程</a>
        </div>
      </article>
    </div>
  </div>
</template>
