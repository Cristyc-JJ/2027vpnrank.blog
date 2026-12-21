<script setup lang="ts">
import { primaryBrand } from '../../../data/brands';
</script>

<template>
  <div class="ri-aside-sponsor">
    <div class="label">全站唯一重点商业主推</div>
    <div class="ri-aside-sponsor-head">
      <span class="ri-logo-box ri-logo-box-sm">
        <img :src="primaryBrand.logo" :alt="`${primaryBrand.nameZh} Logo`" />
      </span>
      <div>
        <h4>{{ primaryBrand.nameZh }}</h4>
        <div style="font-size:11px; color:var(--ri-slate-500);">{{ primaryBrand.nameEn }} · S级</div>
      </div>
    </div>
    <p>
      限时体验月付 <strong>¥15/月</strong>；年付 45GB/月优惠折算约 <strong>¥5.9/月</strong>（实付以结算页为准）。
    </p>
    <a
      :href="primaryBrand.registerUrl"
      target="_blank"
      rel="noopener noreferrer sponsored nofollow"
      class="ri-btn ri-btn-amber ri-btn-sm"
      style="width:100%;"
    >
      官方注册入口 ↗
    </a>
  </div>
</template>
