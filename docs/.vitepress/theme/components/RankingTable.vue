<script setup lang="ts">
import { computed } from 'vue';
import { brands } from '../../../data/brands';
import { getBrandsForBoard } from '../../../data/rankings';

const props = defineProps<{
  boardId?: string;
}>();

const list = computed(() => (props.boardId ? getBrandsForBoard(props.boardId) : brands));
</script>

<template>
  <div class="ri-rank-table-wrap">
    <table class="ri-rank-table">
      <thead>
        <tr>
          <th style="width:64px;">序号</th>
          <th>机场品牌</th>
          <th>等级</th>
          <th>编辑指数*</th>
          <th>线路架构（公开资料）</th>
          <th>月付 / 年付参考</th>
          <th>倍率</th>
          <th>参考优惠码</th>
          <th style="width:140px;">操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(b, idx) in list" :key="b.id" :class="{ 'is-sponsor': b.isPrimarySponsor }">
          <td><span class="ri-rank-num">{{ String(idx + 1).padStart(2, '0') }}</span></td>
          <td>
            <div style="display:flex; align-items:center; gap:11px;">
              <span class="ri-logo-box ri-logo-box-sm">
                <img :src="b.logo" :alt="`${b.nameZh} Logo`" loading="lazy" />
              </span>
              <div>
                <a :href="b.url" style="font-weight:800; color:var(--ri-slate-900); text-decoration:none; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                  <span>{{ b.nameZh }}</span>
                  <span v-if="b.isPrimarySponsor" class="ri-badge ri-badge-sponsor">唯一主推</span>
                </a>
                <div style="font-size:11.5px; color:var(--ri-slate-500); font-family:var(--ri-font-mono);">{{ b.nameEn }}</div>
              </div>
            </div>
          </td>
          <td><span class="ri-badge" :class="`ri-badge-tier-${b.tier}`">{{ b.tier }}级</span></td>
          <td><span class="ri-score-pill">{{ b.editorialScore.toFixed(1) }}</span></td>
          <td style="font-size:12.5px; color:var(--ri-slate-700); max-width:210px;">{{ b.lineType.replace('（第三方公开资料，待官方核验）', '').replace('（第三方公开资料）', '') }}</td>
          <td style="font-size:12.5px;">
            <div style="font-weight:700;">{{ b.monthlyStartDisplay }}</div>
            <div v-if="b.isPrimarySponsor" style="font-size:11.5px; color:var(--ri-amber-dark);">年付45GB折算约¥5.9/月*</div>
          </td>
          <td style="font-size:12.5px; white-space:nowrap;">{{ b.multiplier.includes('1x') ? '1x' : '待核验' }}</td>
          <td><code style="font-size:12px;">{{ b.couponCode }}</code></td>
          <td style="white-space:nowrap;">
            <div style="display:flex; gap:6px; flex-wrap:nowrap;">
              <a :href="b.url" class="ri-btn ri-btn-ghost ri-btn-sm" style="white-space:nowrap; padding:6px 12px;">档案</a>
              <a
                :href="b.registerUrl"
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                class="ri-btn ri-btn-sm"
                :class="b.isPrimarySponsor ? 'ri-btn-amber' : 'ri-btn-primary'"
                style="white-space:nowrap; padding:6px 12px;"
              >
                注册 ↗
              </a>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    <div style="padding:12px 16px; font-size:12px; color:var(--ri-slate-500); background:var(--ri-bg-subtle); border-top:1px solid var(--ri-border);">
      * 编辑指数仅反映公开架构描述、套餐规则透明度与资料完整度，不代表实时测速或长期在线率。带有“年付折算”标注的价格需一次性支付年费，请勿视为真实月付价。
    </div>
  </div>
</template>
