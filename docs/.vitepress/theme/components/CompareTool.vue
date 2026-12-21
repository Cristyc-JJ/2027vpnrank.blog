<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { brands, getBrandById } from '../../../data/brands';

const idA = ref('edgenova');
const idB = ref('jilianyun');

onMounted(() => {
  const params = new URLSearchParams(window.location.search);
  const qa = params.get('a');
  const qb = params.get('b');
  if (qa && getBrandById(qa)) idA.value = qa;
  if (qb && getBrandById(qb)) idB.value = qb;
});

const a = computed(() => getBrandById(idA.value) || brands[0]);
const b = computed(() => getBrandById(idB.value) || brands[1]);

const swap = () => {
  const tmp = idA.value;
  idA.value = idB.value;
  idB.value = tmp;
};

const rows = computed(() => [
  { label: '等级与编辑指数', va: `${a.value.tier}级（${a.value.editorialScore.toFixed(1)}）`, vb: `${b.value.tier}级（${b.value.editorialScore.toFixed(1)}）` },
  { label: '商业属性', va: a.value.commercialTag, vb: b.value.commercialTag },
  { label: '产品定位', va: a.value.positioning, vb: b.value.positioning },
  { label: '月付参考', va: a.value.monthlyStartDisplay, vb: b.value.monthlyStartDisplay },
  { label: '年付参考', va: a.value.annualDisplay, vb: b.value.annualDisplay },
  { label: '流量范围', va: a.value.trafficRange, vb: b.value.trafficRange },
  { label: '流量倍率', va: a.value.multiplier, vb: b.value.multiplier },
  { label: '线路架构', va: a.value.lineType, vb: b.value.lineType },
  { label: '协议支持', va: a.value.protocols, vb: b.value.protocols },
  { label: '设备限制', va: a.value.deviceLimit, vb: b.value.deviceLimit },
  { label: 'AI 兼容性', va: a.value.aiSupport, vb: b.value.aiSupport },
  { label: '参考优惠码', va: a.value.couponCode, vb: b.value.couponCode },
  { label: '退款规则', va: a.value.refundPolicy, vb: b.value.refundPolicy },
  { label: '核验状态', va: a.value.verificationStatus, vb: b.value.verificationStatus },
]);
</script>

<template>
  <div>
    <div class="ri-compare-bar">
      <label style="font-size:13px; font-weight:700;">品牌 A：</label>
      <select v-model="idA">
        <option v-for="item in brands" :key="item.id" :value="item.id">{{ item.index }} · {{ item.nameZh }} ({{ item.nameEn }})</option>
      </select>
      <button type="button" class="ri-btn ri-btn-ghost ri-btn-sm" @click="swap">⇄ 互换</button>
      <label style="font-size:13px; font-weight:700;">品牌 B：</label>
      <select v-model="idB">
        <option v-for="item in brands" :key="item.id" :value="item.id">{{ item.index }} · {{ item.nameZh }} ({{ item.nameEn }})</option>
      </select>
    </div>

    <div class="ri-rank-table-wrap">
      <table class="ri-rank-table" style="min-width:680px;">
        <thead>
          <tr>
            <th style="width:160px;">对比维度</th>
            <th>
              <div style="display:flex; align-items:center; gap:10px;">
                <span class="ri-logo-box ri-logo-box-sm"><img :src="a.logo" :alt="`${a.nameZh} Logo`" /></span>
                <span>{{ a.nameZh }}（{{ a.nameEn }}）</span>
              </div>
            </th>
            <th>
              <div style="display:flex; align-items:center; gap:10px;">
                <span class="ri-logo-box ri-logo-box-sm"><img :src="b.logo" :alt="`${b.nameZh} Logo`" /></span>
                <span>{{ b.nameZh }}（{{ b.nameEn }}）</span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.label">
            <td style="font-weight:700; background:var(--ri-bg-subtle);">{{ row.label }}</td>
            <td>{{ row.va }}</td>
            <td>{{ row.vb }}</td>
          </tr>
          <tr>
            <td style="font-weight:700; background:var(--ri-bg-subtle);">官方入口</td>
            <td>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <a :href="a.url" class="ri-btn ri-btn-ghost ri-btn-sm">档案页</a>
                <a :href="a.registerUrl" target="_blank" rel="noopener noreferrer sponsored nofollow" class="ri-btn ri-btn-sm" :class="a.isPrimarySponsor ? 'ri-btn-amber' : 'ri-btn-primary'">官方注册 ↗</a>
              </div>
            </td>
            <td>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <a :href="b.url" class="ri-btn ri-btn-ghost ri-btn-sm">档案页</a>
                <a :href="b.registerUrl" target="_blank" rel="noopener noreferrer sponsored nofollow" class="ri-btn ri-btn-sm" :class="b.isPrimarySponsor ? 'ri-btn-amber' : 'ri-btn-primary'">官方注册 ↗</a>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
