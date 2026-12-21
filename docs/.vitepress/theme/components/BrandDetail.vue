<script setup lang="ts">
import { computed } from 'vue';
import { getBrandById, brands } from '../../../data/brands';

const props = defineProps<{ brandId: string }>();
const brand = computed(() => getBrandById(props.brandId) || brands[0]);
const related = computed(() => brands.filter((b) => b.id !== brand.value.id).slice(0, 4));
</script>

<template>
  <div class="ri-brand-detail">
    <div class="ri-page-hero">
      <nav class="ri-breadcrumb" aria-label="面包屑导航">
        <a href="/">首页</a><span>/</span><a href="/brands/">品牌档案</a><span>/</span><span>{{ brand.nameZh }}</span>
      </nav>
      <div style="display:flex; align-items:center; gap:20px; flex-wrap:wrap;">
        <div class="ri-logo-box ri-logo-box-lg">
          <img :src="brand.logo" :alt="`${brand.nameZh} 官方Logo`" />
        </div>
        <div style="flex:1; min-width:240px;">
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
            <span class="ri-badge" :class="`ri-badge-tier-${brand.tier}`">{{ brand.tier }}级 · #{{ brand.index }}</span>
            <span v-if="brand.isPrimarySponsor" class="ri-badge ri-badge-sponsor">全站唯一重点商业主推</span>
            <span v-else class="ri-badge" style="background:rgba(255,255,255,0.14); color:#fff;">正常收录对比品牌</span>
          </div>
          <h1>{{ brand.nameZh }}（{{ brand.nameEn }}）</h1>
          <p>{{ brand.positioning }}</p>
        </div>
        <a
          :href="brand.registerUrl"
          target="_blank"
          rel="noopener noreferrer sponsored nofollow"
          class="ri-btn ri-btn-amber"
        >
          官方注册入口 ↗
        </a>
      </div>
    </div>

    <div class="ri-detail-grid">
      <div>
        <div class="ri-disclosure" style="margin-bottom:24px;">
          <strong>信息透明声明：</strong>{{ brand.verificationStatus }}。最后更新日期：{{ brand.lastVerified }}。
          <span v-if="brand.isPrimarySponsor"> 本品牌为本站唯一重点商业主推合作方，外链已标注 <code>rel="sponsored nofollow"</code>；年付折算价并非真实月付价。</span>
        </div>

        <h2 style="margin-top:0;">品牌简介</h2>
        <p style="font-size:15px; line-height:1.78; color:var(--ri-slate-700);">{{ brand.summary }}</p>

        <h2>核心亮点与注意事项</h2>
        <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:16px; margin:14px 0 28px;">
          <div style="background:var(--ri-bg-surface); border:1px solid var(--ri-cobalt-border); border-radius:14px; padding:18px;">
            <h3 style="margin:0 0 10px; font-size:15px; color:var(--ri-cobalt);">主要特点</h3>
            <ul style="margin:0; padding-left:18px; font-size:13.5px; line-height:1.75; color:var(--ri-slate-700);">
              <li v-for="h in brand.highlights" :key="h">{{ h }}</li>
            </ul>
          </div>
          <div style="background:var(--ri-bg-surface); border:1px solid var(--ri-amber-border); border-radius:14px; padding:18px;">
            <h3 style="margin:0 0 10px; font-size:15px; color:var(--ri-amber-dark);">核验提示 / 风险注意</h3>
            <ul style="margin:0; padding-left:18px; font-size:13.5px; line-height:1.75; color:var(--ri-slate-700);">
              <li v-for="c in brand.caveats" :key="c">{{ c }}</li>
            </ul>
          </div>
        </div>

        <h2>套餐价格列表</h2>
        <div class="ri-rank-table-wrap" style="margin:14px 0 28px;">
          <table class="ri-rank-table" style="min-width:680px;">
            <thead>
              <tr>
                <th>套餐名称</th>
                <th>周期</th>
                <th>价格 / 折算说明</th>
                <th>流量配额</th>
                <th>倍率</th>
                <th>核验状态</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in brand.plans" :key="p.id">
                <td>
                  <strong>{{ p.name }}</strong>
                  <div style="font-size:12px; color:var(--ri-slate-500); margin-top:2px;">{{ p.couponNote }}</div>
                </td>
                <td><span class="ri-badge ri-badge-tier-A">{{ p.cycle }}</span></td>
                <td class="ri-num">
                  <strong>{{ p.priceDisplay }}</strong>
                  <div v-if="p.isEquivalentOnly" style="font-size:11.5px; color:var(--ri-amber-dark);">※ 年付折算，非真实月付</div>
                </td>
                <td class="ri-num">{{ p.trafficDisplay }}</td>
                <td>{{ p.multiplier }}</td>
                <td style="font-size:12px; color:var(--ri-slate-500);">{{ p.status }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>完整品牌参数档案</h2>
        <table class="ri-spec-table">
          <tbody>
            <tr><th>中文名称</th><td>{{ brand.nameZh }}</td></tr>
            <tr><th>英文名称</th><td>{{ brand.nameEn }}</td></tr>
            <tr><th>编辑档案评分</th><td><span class="ri-score-pill">{{ brand.editorialScore.toFixed(1) }}</span> <span style="font-size:12px; color:var(--ri-slate-500);">{{ brand.editorialScoreNote }}</span></td></tr>
            <tr><th>月付价格</th><td>{{ brand.monthlyStartDisplay }}</td></tr>
            <tr><th>季付价格</th><td>{{ brand.quarterlyDisplay }}</td></tr>
            <tr><th>半年付价格</th><td>{{ brand.semiAnnualDisplay }}</td></tr>
            <tr><th>年付价格</th><td>{{ brand.annualDisplay }}</td></tr>
            <tr><th>流量额度</th><td>{{ brand.trafficRange }}</td></tr>
            <tr><th>流量倍率</th><td>{{ brand.multiplier }}</td></tr>
            <tr><th>线路资料</th><td>{{ brand.lineType }}</td></tr>
            <tr><th>节点地区</th><td>{{ brand.regions }}</td></tr>
            <tr><th>协议支持</th><td>{{ brand.protocols }}</td></tr>
            <tr><th>设备限制</th><td>{{ brand.deviceLimit }}</td></tr>
            <tr><th>客户端支持</th><td>{{ brand.clients }}</td></tr>
            <tr><th>AI 兼容性</th><td>{{ brand.aiSupport }}</td></tr>
            <tr><th>流媒体资料</th><td>{{ brand.streamingSupport }}</td></tr>
            <tr><th>参考优惠码</th><td><code>{{ brand.couponCode }}</code>（{{ brand.couponDetail }}）</td></tr>
            <tr><th>套餐规则</th><td>{{ brand.planRules }}</td></tr>
            <tr><th>退款规则</th><td>{{ brand.refundPolicy }}</td></tr>
            <tr><th>资料来源</th><td>{{ brand.sources.join('；') }}</td></tr>
            <tr><th>最后核验时间</th><td>{{ brand.lastVerified }}</td></tr>
          </tbody>
        </table>
      </div>

      <aside style="display:grid; gap:18px; position:sticky; top:88px;">
        <div style="background:var(--ri-bg-surface); border:1px solid var(--ri-border); border-radius:16px; padding:20px; box-shadow:var(--ri-shadow-sm);">
          <div style="font-size:11.5px; font-weight:700; color:var(--ri-slate-500); margin-bottom:10px;">官方入口与对比</div>
          <a
            :href="brand.registerUrl"
            target="_blank"
            rel="noopener noreferrer sponsored nofollow"
            class="ri-btn ri-btn-amber"
            style="width:100%; margin-bottom:10px;"
          >
            前往官方注册 ↗
          </a>
          <a :href="`/compare/?a=${brand.id}&b=${brand.id === 'edgenova' ? 'jilianyun' : 'edgenova'}`" class="ri-btn ri-btn-ghost" style="width:100%; margin-bottom:10px;">
            加入横向对比
          </a>
          <a href="/clients/" class="ri-btn ri-btn-ghost" style="width:100%;">下载配套客户端</a>
          <p style="font-size:11.5px; line-height:1.55; color:var(--ri-slate-500); margin:12px 0 0;">
            注册前请核对浏览器地址栏域名，并使用独立密码。建议优先选择月付体验套餐试错。
          </p>
        </div>

        <div style="background:var(--ri-bg-surface); border:1px solid var(--ri-border); border-radius:16px; padding:20px;">
          <div style="font-size:13px; font-weight:800; margin-bottom:12px;">其他收录品牌</div>
          <div style="display:grid; gap:10px;">
            <a v-for="r in related" :key="r.id" :href="r.url" class="ri-tier-chip" style="padding:9px 11px;">
              <span class="ri-logo-box ri-logo-box-sm"><img :src="r.logo" :alt="`${r.nameZh} Logo`" /></span>
              <span>
                <strong style="display:block; font-size:13px;">{{ r.nameZh }}</strong>
                <span style="font-size:11px; color:var(--ri-slate-500);">{{ r.tier }}级 · {{ r.monthlyStartDisplay.split('（')[0] }}</span>
              </span>
            </a>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>
