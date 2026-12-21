<script setup lang="ts">
import { brands, primaryBrand, SITE_META } from '../../../data/brands';
import { rankingBoards, tierGroups } from '../../../data/rankings';
import { verifiedCostPlans } from '../../../data/plans';
import { featuredAiTools } from '../../../data/ai-tools';
import { clients } from '../../../data/clients';
import { featuredArticles } from '../../../data/articles';
import { faqs } from '../../../data/faq';
import RankingTable from './RankingTable.vue';

const topPreview = brands.slice(0, 5);
const sideBrands = brands.slice(0, 6);
const homeFaqs = faqs.slice(0, 6);
const homeClients = clients.slice(0, 8);
const portalAnchors = [
  ['边缘节点主推', '#spotlight'],
  ['12家综合榜', '#ranking-2027'],
  ['S/A/B 分级榜', '#tier-board'],
  ['专项排行榜', '#boards'],
  ['品牌数据库', '#brand-db'],
  ['套餐价格比较', '#pricing'],
  ['2026/2027 研判', '#outlook'],
  ['AI 工具库', '#ai-hub'],
  ['客户端中心', '#clients'],
  ['知识库精选', '#knowledge'],
  ['热门 FAQ', '#faq'],
  ['方法与披露', '#methodology'],
];
</script>

<template>
  <div class="ri-home">
    <div class="ri-container">
      <!-- 1. Bright Color-Block Hero -->
      <div class="ri-hero-wrap">
        <section class="ri-hero">
          <div class="ri-hero-grid">
            <div>
              <div class="ri-hero-brand">
                <img src="/logo.svg" alt="2027 VPN机场榜" width="160" height="36" />
              </div>
              <h1 class="ri-hero-title">
                2027 VPN机场榜<br />
                <span>让每一次机场选择，都有清晰的排名依据。</span>
              </h1>
              <p class="ri-hero-subtitle">
                独立品牌化的年度机场排行榜与专业评测研究中心。统一收录 12 家机场品牌档案与套餐数据库，严格区分商业合作披露与编辑资料评分，拒绝虚构测速与模糊定价。
              </p>
              <div class="ri-hero-actions">
                <a href="/rankings/" class="ri-btn ri-btn-primary">进入 2027 年度排行榜 →</a>
                <a href="/brands/" class="ri-btn ri-btn-outline-light">查看 12 家机场品牌</a>
                <a href="/compare/" class="ri-btn ri-btn-outline-light">品牌横向对比</a>
              </div>
              <div class="ri-hero-meta">
                <div class="ri-hero-stat">
                  <strong>{{ SITE_META.totalBrands }}</strong>
                  <span>收录机场品牌</span>
                </div>
                <div class="ri-hero-stat">
                  <strong>9</strong>
                  <span>专项排行榜单</span>
                </div>
                <div class="ri-hero-stat">
                  <strong>20</strong>
                  <span>深度知识库文章</span>
                </div>
                <div class="ri-hero-stat">
                  <strong>{{ SITE_META.lastUpdated }}</strong>
                  <span>数据最后更新</span>
                </div>
              </div>
            </div>

            <div class="ri-hero-panel">
              <div class="ri-panel-title">
                <span>2027 RANKING SNAPSHOT</span>
                <span>S / A / B TIER</span>
              </div>
              <div class="ri-panel-list">
                <a
                  v-for="b in topPreview"
                  :key="b.id"
                  :href="b.url"
                  class="ri-panel-row"
                >
                  <span class="idx">#{{ b.index }}</span>
                  <span class="ri-logo-box ri-logo-box-sm">
                    <img :src="b.logo" :alt="`${b.nameZh} Logo`" loading="lazy" />
                  </span>
                  <span>
                    <span class="name">{{ b.nameZh }} {{ b.nameEn }}</span>
                    <span class="sub">{{ b.isPrimarySponsor ? '唯一主推 · ¥15体验 / 折算¥5.9/月' : b.monthlyStartDisplay }}</span>
                  </span>
                  <span class="ri-badge" :class="`ri-badge-tier-${b.tier}`">{{ b.tier }}级</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- 3-Column Wide Portal Shell (Left Rail + Main Flow + Right Rail) -->
      <div class="ri-portal-shell">
        <!-- LEFT SIDE RAIL -->
        <aside class="ri-side-rail left-rail" aria-label="快速导航侧栏">
          <div class="ri-rail-card tint-blue">
            <h3 class="ri-rail-title">页面导览 <span>12 节</span></h3>
            <ul class="ri-rail-links">
              <li v-for="[label, href] in portalAnchors" :key="href">
                <a :href="href">{{ label }} <span>›</span></a>
              </li>
            </ul>
          </div>

          <div class="ri-rail-card">
            <h3 class="ri-rail-title">热门专项榜</h3>
            <ul class="ri-rail-links">
              <li><a href="/rankings/value/">2027 性价比榜 <span>→</span></a></li>
              <li><a href="/rankings/stable/">稳定机场榜 <span>→</span></a></li>
              <li><a href="/rankings/cheap/">便宜机场榜 <span>→</span></a></li>
              <li><a href="/rankings/monthly/">月付机场榜 <span>→</span></a></li>
              <li><a href="/rankings/ai/">AI 场景榜 <span>→</span></a></li>
            </ul>
          </div>

          <div class="ri-rail-card tint-mint">
            <h3 class="ri-rail-title">数据库规模</h3>
            <div style="display:grid; gap:8px; font-size:12.5px; color:var(--ri-slate-700);">
              <div style="display:flex; justify-content:space-between;"><span>机场品牌档案</span><strong class="ri-num">12 家</strong></div>
              <div style="display:flex; justify-content:space-between;"><span>AI 工具收录</span><strong class="ri-num">27 款</strong></div>
              <div style="display:flex; justify-content:space-between;"><span>客户端中心</span><strong class="ri-num">10 款</strong></div>
              <div style="display:flex; justify-content:space-between;"><span>知识库文章</span><strong class="ri-num">20 篇</strong></div>
              <div style="display:flex; justify-content:space-between;"><span>FAQ 问答库</span><strong class="ri-num">18 条</strong></div>
            </div>
          </div>
        </aside>

        <!-- MAIN PORTAL CONTENT -->
        <main class="ri-portal-main">
          <!-- 2. Primary Sponsor Spotlight: EdgeNova -->
          <section class="ri-spotlight" id="spotlight">
            <div class="ri-spotlight-grid">
              <div>
                <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
                  <span class="ri-badge ri-badge-sponsor">全站唯一重点商业主推</span>
                  <span class="ri-badge ri-badge-tier-S">S 级 · #01</span>
                  <span class="ri-badge ri-badge-verify">推广披露已标注</span>
                </div>
                <div class="ri-spotlight-head">
                  <div class="ri-logo-box ri-logo-box-lg">
                    <img :src="primaryBrand.logo" :alt="`${primaryBrand.nameZh} 官方Logo`" />
                  </div>
                  <div>
                    <h3>{{ primaryBrand.nameZh }}（{{ primaryBrand.nameEn }}）</h3>
                    <div style="font-size:13px; color:var(--ri-slate-600);">{{ primaryBrand.positioning }}</div>
                  </div>
                </div>
                <p style="font-size:14px; line-height:1.72; color:var(--ri-slate-600); margin:0 0 14px;">
                  {{ primaryBrand.summary }}
                </p>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                  <a
                    :href="primaryBrand.registerUrl"
                    target="_blank"
                    rel="noopener noreferrer sponsored nofollow"
                    class="ri-btn ri-btn-amber"
                  >
                    官方注册入口 ↗
                  </a>
                  <a :href="primaryBrand.url" class="ri-btn ri-btn-ghost">查看完整品牌档案 →</a>
                </div>
              </div>

              <div style="display:flex; flex-direction:column; gap:12px; justify-content:space-between;">
                <div class="ri-plan-cards">
                  <div class="ri-plan-box">
                    <div>
                      <span class="ri-badge ri-badge-tier-A">套餐A · 限时体验月付</span>
                      <div class="ri-plan-price">¥15<small> / 月</small></div>
                      <p style="font-size:12.5px; line-height:1.6; color:var(--ri-slate-600); margin:0;">
                        真实月付低门槛试错方案，流量配额与库存以官方结算页核验为准。
                      </p>
                    </div>
                  </div>

                  <div class="ri-plan-box highlight">
                    <div>
                      <span class="ri-badge ri-badge-sponsor">套餐B · 年付折算优惠</span>
                      <div class="ri-plan-price">≈¥5.9<small> / 月*</small></div>
                      <p style="font-size:12.5px; line-height:1.6; color:var(--ri-slate-600); margin:0;">
                        <strong>45GB / 月</strong> 优惠券后年付折算价，<span style="color:var(--ri-amber-dark);">非真实月付价</span>。
                      </p>
                    </div>
                  </div>
                </div>

                <div class="ri-disclosure">
                  <strong>商业披露：</strong>边缘节点为本站唯一重点商业主推（含 <code>rel="sponsored nofollow"</code>），参考优惠码：<code>{{ primaryBrand.couponCode }}</code>。
                </div>
              </div>
            </div>
          </section>

          <!-- 3. Full 12-Brand Ranking -->
          <section class="ri-portal-block soft-sky" id="ranking-2027">
            <div class="ri-section-head">
              <div>
                <span class="ri-eyebrow">2027 OVERALL LEADERBOARD</span>
                <h2 class="ri-h2">2027年度机场综合排行榜（完整12家）</h2>
                <p class="ri-lead">评分代表编辑资料完整度与公开架构评估指数，绝不伪造实时测速或长期在线率。</p>
              </div>
              <a href="/rankings/" class="ri-btn ri-btn-ghost ri-btn-sm">展开专项榜单 →</a>
            </div>
            <RankingTable />
          </section>

          <!-- 4. S / A / B Tier Board -->
          <section class="ri-portal-block" id="tier-board">
            <div class="ri-section-head">
              <div>
                <span class="ri-eyebrow">TIER CLASSIFICATION</span>
                <h2 class="ri-h2">S / A / B 等级排行榜</h2>
                <p class="ri-lead">按公开线路架构、套餐透明度与流量倍率披露客观分层。</p>
              </div>
            </div>
            <div class="ri-tier-stack">
              <div class="ri-tier-band">
                <div class="ri-tier-head tier-S">
                  <div style="display:flex; align-items:center; gap:10px;">
                    <span class="ri-badge ri-badge-tier-S">S 级</span>
                    <strong>全站唯一重点主推 · 核心架构档案完整</strong>
                  </div>
                  <span style="font-size:12px; color:var(--ri-slate-600);">{{ tierGroups.S.length }} 家</span>
                </div>
                <div class="ri-tier-items">
                  <a v-for="b in tierGroups.S" :key="b.id" :href="b.url" class="ri-tier-chip">
                    <span class="ri-logo-box ri-logo-box-sm"><img :src="b.logo" :alt="`${b.nameZh} Logo`" /></span>
                    <span>
                      <strong style="display:block; font-size:13.5px;">{{ b.nameZh }} {{ b.nameEn }}</strong>
                      <span style="font-size:11.5px; color:var(--ri-slate-500);">¥15 体验 / 折算 ¥5.9 月 · 1x</span>
                    </span>
                  </a>
                </div>
              </div>

              <div class="ri-tier-band">
                <div class="ri-tier-head tier-A">
                  <div style="display:flex; align-items:center; gap:10px;">
                    <span class="ri-badge ri-badge-tier-A">A 级</span>
                    <strong>公开月付价格与流量额度 · 适合横向对比</strong>
                  </div>
                  <span style="font-size:12px; color:var(--ri-slate-600);">{{ tierGroups.A.length }} 家</span>
                </div>
                <div class="ri-tier-items">
                  <a v-for="b in tierGroups.A" :key="b.id" :href="b.url" class="ri-tier-chip">
                    <span class="ri-logo-box ri-logo-box-sm"><img :src="b.logo" :alt="`${b.nameZh} Logo`" /></span>
                    <span>
                      <strong style="display:block; font-size:13.5px;">{{ b.nameZh }} {{ b.nameEn }}</strong>
                      <span style="font-size:11.5px; color:var(--ri-slate-500);">{{ b.monthlyStartDisplay }}</span>
                    </span>
                  </a>
                </div>
              </div>

              <div class="ri-tier-band">
                <div class="ri-tier-head tier-B">
                  <div style="display:flex; align-items:center; gap:10px;">
                    <span class="ri-badge ri-badge-tier-B">B 级</span>
                    <strong>基础资料已收录 · 具体流量配额待核验</strong>
                  </div>
                  <span style="font-size:12px; color:var(--ri-slate-600);">{{ tierGroups.B.length }} 家</span>
                </div>
                <div class="ri-tier-items">
                  <a v-for="b in tierGroups.B" :key="b.id" :href="b.url" class="ri-tier-chip">
                    <span class="ri-logo-box ri-logo-box-sm"><img :src="b.logo" :alt="`${b.nameZh} Logo`" /></span>
                    <span>
                      <strong style="display:block; font-size:13.5px;">{{ b.nameZh }} {{ b.nameEn }}</strong>
                      <span style="font-size:11.5px; color:var(--ri-slate-500);">{{ b.monthlyStartDisplay }}</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          <!-- 5. Specialized Rankings Matrix -->
          <section class="ri-portal-block soft-mint" id="boards">
            <div class="ri-section-head">
              <div>
                <span class="ri-eyebrow">SPECIALIZED BOARDS</span>
                <h2 class="ri-h2">不同需求专项排行榜</h2>
                <p class="ri-lead">覆盖年度综合、高性价比、稳定、便宜、月付、年付、大流量、新手与 AI 场景。</p>
              </div>
            </div>
            <div class="ri-board-grid">
              <a v-for="board in rankingBoards" :key="board.id" :href="board.url" class="ri-board-card">
                <span class="tag">{{ board.badge }}</span>
                <h3>{{ board.title }}</h3>
                <p>{{ board.description }}</p>
                <span style="font-size:12.5px; font-weight:700; color:var(--ri-cobalt); margin-top:auto;">
                  查看 {{ board.brandIds.length }} 家候选 →
                </span>
              </a>
            </div>
          </section>

          <!-- 6. 12-Brand Database Matrix -->
          <section class="ri-portal-block" id="brand-db">
            <div class="ri-section-head">
              <div>
                <span class="ri-eyebrow">BRAND DATABASE</span>
                <h2 class="ri-h2">12家机场品牌数据库</h2>
                <p class="ri-lead">统一数据源驱动，每家均配备真实品牌 Logo 与独立档案页。</p>
              </div>
              <a href="/brands/" class="ri-btn ri-btn-ghost ri-btn-sm">筛选品牌库 →</a>
            </div>
            <div class="ri-brand-grid">
              <div
                v-for="b in brands"
                :key="b.id"
                class="ri-brand-card"
                :class="{ 'is-sponsor': b.isPrimarySponsor }"
              >
                <div class="ri-brand-card-top">
                  <div class="ri-logo-box"><img :src="b.logo" :alt="`${b.nameZh} Logo`" loading="lazy" /></div>
                  <div style="min-width:0;">
                    <h3>{{ b.nameZh }}</h3>
                    <div class="en">#{{ b.index }} · {{ b.nameEn }}</div>
                  </div>
                  <span class="ri-badge" :class="`ri-badge-tier-${b.tier}`" style="margin-left:auto;">{{ b.tier }}级</span>
                </div>
                <div style="font-size:12.5px; color:var(--ri-slate-600); line-height:1.55;">{{ b.positioning }}</div>
                <div class="ri-brand-kv">
                  <div><span>月付参考</span><strong>{{ b.monthlyStart ? `¥${b.monthlyStart}起` : '待核验' }}</strong></div>
                  <div><span>流量倍率</span><strong>{{ b.multiplier.includes('1x') ? '1x' : '以官网为准' }}</strong></div>
                </div>
                <div style="display:flex; gap:8px; margin-top:auto;">
                  <a :href="b.url" class="ri-btn ri-btn-ghost ri-btn-sm" style="flex:1;">档案</a>
                  <a
                    :href="b.registerUrl"
                    target="_blank"
                    rel="noopener noreferrer sponsored nofollow"
                    class="ri-btn ri-btn-sm"
                    :class="b.isPrimarySponsor ? 'ri-btn-amber' : 'ri-btn-primary'"
                    style="flex:1;"
                  >
                    注册 ↗
                  </a>
                </div>
              </div>
            </div>
          </section>

          <!-- 7. Pricing Matrix -->
          <section class="ri-portal-block soft-sky" id="pricing">
            <div class="ri-section-head">
              <div>
                <span class="ri-eyebrow">PRICING INTELLIGENCE</span>
                <h2 class="ri-h2">套餐价格与流量比较</h2>
                <p class="ri-lead">仅对已公开价格与明确流量额度的套餐测算单 GB 参考成本，年付折算价独立标注。</p>
              </div>
              <a href="/pricing/" class="ri-btn ri-btn-ghost ri-btn-sm">完整套餐库 →</a>
            </div>
            <div class="ri-rank-table-wrap">
              <table class="ri-rank-table">
                <thead>
                  <tr>
                    <th>品牌</th>
                    <th>套餐名称</th>
                    <th>周期</th>
                    <th>标价 / 说明</th>
                    <th>流量配额</th>
                    <th>折合单 GB</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="p in verifiedCostPlans" :key="p.id" :class="{ 'is-sponsor': p.isPrimarySponsor }">
                    <td><a :href="p.brandUrl" style="font-weight:700; color:var(--ri-slate-900); text-decoration:none;">{{ p.brandName }}</a></td>
                    <td>{{ p.name }}</td>
                    <td><span class="ri-badge ri-badge-tier-A">{{ p.cycle }}</span></td>
                    <td class="ri-num">{{ p.priceDisplay }}</td>
                    <td class="ri-num">{{ p.trafficDisplay }}</td>
                    <td class="ri-num" style="font-weight:800; color:var(--ri-cobalt);">{{ p.costPerGbDisplay }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <!-- 8 & 9. 2026 Review & 2027 Outlook -->
          <section class="ri-editorial-grid" id="outlook">
            <article class="ri-editorial-card">
              <span class="ri-eyebrow">2026 ANNUAL REVIEW</span>
              <h3>2026年度测评总结</h3>
              <ul>
                <li>IPLC / IEPL 专线成为标配，入口冗余与倍率透明度成为关键差异。</li>
                <li>入门月付稳定在 ¥15–¥25 区间，折算年付营销明显增多。</li>
                <li>ChatGPT、Claude 对出口地区一致性与 IP 纯净度要求提升。</li>
              </ul>
              <a href="/guide/2026-annual-review/" class="ri-btn ri-btn-ghost ri-btn-sm">阅读 2026 总结 →</a>
            </article>

            <article class="ri-editorial-card dark-tone">
              <span class="ri-eyebrow">2027 OUTLOOK</span>
              <h3>2027年度选购前瞻</h3>
              <ul>
                <li>坚持“月付试错 → 验证晚高峰与 AI 连通性 → 再决定续费”。</li>
                <li>计算 1x 等效单 GB 成本，不被低价年付折算数字误导。</li>
                <li>保留备用订阅或按量不限时包，降低单品牌维护风险。</li>
              </ul>
              <a href="/guide/2027-buying-outlook/" class="ri-btn ri-btn-primary ri-btn-sm">阅读 2027 前瞻 →</a>
            </article>
          </section>

          <!-- 10. AI Tools Hub -->
          <section class="ri-portal-block" id="ai-hub">
            <div class="ri-section-head">
              <div>
                <span class="ri-eyebrow">AI TOOLS HUB</span>
                <h2 class="ri-h2">AI 工具库</h2>
                <p class="ri-lead">收录 ChatGPT、Claude、Gemini、DeepSeek、Perplexity、Microsoft Copilot、Grok 等主流工具。</p>
              </div>
              <a href="/ai-tools/" class="ri-btn ri-btn-ghost ri-btn-sm">全部 AI 工具 →</a>
            </div>
            <div class="ri-ai-strip">
              <a v-for="tool in featuredAiTools.slice(0, 8)" :key="tool.id" href="/ai-tools/" class="ri-mini-card">
                <div class="ri-logo-box ri-logo-box-sm">
                  <img v-if="tool.logo" :src="tool.logo" :alt="`${tool.name} Logo`" loading="lazy" />
                  <span v-else style="font-size:10px; font-weight:800; color:var(--ri-slate-500);">AI</span>
                </div>
                <div style="min-width:0;">
                  <strong style="display:block; font-size:13.5px;">{{ tool.name }}</strong>
                  <span style="font-size:11.5px; color:var(--ri-slate-500);">{{ tool.category }}</span>
                </div>
              </a>
            </div>
          </section>

          <!-- 11. Client Center -->
          <section class="ri-portal-block soft-mint" id="clients">
            <div class="ri-section-head">
              <div>
                <span class="ri-eyebrow">CLIENT CENTER</span>
                <h2 class="ri-h2">客户端中心</h2>
                <p class="ri-lead">官方 GitHub Releases 与 App Store 直达，覆盖全平台系统。</p>
              </div>
              <a href="/clients/" class="ri-btn ri-btn-ghost ri-btn-sm">按系统筛选 →</a>
            </div>
            <div class="ri-client-strip">
              <a v-for="c in homeClients" :key="c.id" href="/clients/" class="ri-mini-card">
                <div class="ri-logo-box ri-logo-box-sm"><img :src="c.logo" :alt="`${c.name} Logo`" loading="lazy" /></div>
                <div style="min-width:0;">
                  <strong style="display:block; font-size:13px;">{{ c.name }}</strong>
                  <span style="font-size:11.5px; color:var(--ri-slate-500);">{{ c.platformsDisplay }}</span>
                </div>
              </a>
            </div>
          </section>

          <!-- 12. Featured Knowledge Articles -->
          <section class="ri-portal-block" id="knowledge">
            <div class="ri-section-head">
              <div>
                <span class="ri-eyebrow">KNOWLEDGE BASE</span>
                <h2 class="ri-h2">机场知识库精选</h2>
                <p class="ri-lead">围绕选购、价格、订阅、协议、AI 与风险防范 6 大栏目持续建设。</p>
              </div>
              <a href="/guide/" class="ri-btn ri-btn-ghost ri-btn-sm">全部 20 篇 →</a>
            </div>
            <div class="ri-article-grid">
              <a v-for="art in featuredArticles" :key="art.id" :href="art.url" class="ri-article-card">
                <span class="ri-badge ri-badge-tier-A" style="width:fit-content;">{{ art.category }}</span>
                <h3>{{ art.title }}</h3>
                <p>{{ art.summary }}</p>
                <div style="font-size:11.5px; color:var(--ri-slate-500); margin-top:auto;">
                  {{ art.updated }} · {{ art.readMinutes }} 分钟阅读
                </div>
              </a>
            </div>
          </section>

          <!-- 13. Hot FAQ -->
          <section class="ri-portal-block soft-sky" id="faq">
            <div class="ri-section-head">
              <div>
                <span class="ri-eyebrow">FAQ</span>
                <h2 class="ri-h2">热门 FAQ</h2>
                <p class="ri-lead">快速解答选购、折算价、倍率、客户端与 AI 访问疑问。</p>
              </div>
              <a href="/faq/" class="ri-btn ri-btn-ghost ri-btn-sm">完整 FAQ →</a>
            </div>
            <div class="ri-faq-list">
              <details v-for="item in homeFaqs" :key="item.id" class="ri-faq-item">
                <summary>{{ item.question }}</summary>
                <div class="ri-faq-body">
                  <p style="margin:0 0 8px;">{{ item.answer }}</p>
                  <div style="display:flex; gap:14px; font-size:12.5px; flex-wrap:wrap;">
                    <a v-if="item.relatedGuide" :href="item.relatedGuide.url" style="color:var(--ri-cobalt); font-weight:700;">{{ item.relatedGuide.label }} →</a>
                    <a v-if="item.relatedBrand" :href="item.relatedBrand.url" style="color:var(--ri-amber-dark); font-weight:700;">{{ item.relatedBrand.label }} →</a>
                  </div>
                </div>
              </details>
            </div>
          </section>

          <!-- 14. Methodology & Disclosure -->
          <section class="ri-section-navy" id="methodology">
            <span class="ri-eyebrow">TRANSPARENCY & METHODOLOGY</span>
            <h2 class="ri-h2" style="margin-bottom:10px;">评选方法、资料来源、商业披露与免责声明</h2>
            <p class="ri-lead" style="margin-bottom:20px;">
              2027vpnrank.blog 坚持透明公开的资料整理原则，不对无法核实的测速、节点总数或运营年限作出虚假承诺。
            </p>
            <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(210px,1fr)); gap:14px; margin-bottom:20px;">
              <div style="background:rgba(255,255,255,0.8); border:1px solid rgba(37,99,235,0.14); border-radius:20px; padding:16px;">
                <h4 style="margin:0 0 6px; font-size:14px; font-weight:800;">1. 评选依据</h4>
                <p style="margin:0; font-size:12.5px; line-height:1.65; color:var(--ri-slate-600);">考量线路架构披露、价格规则透明度、倍率说明与档案完整度。</p>
              </div>
              <div style="background:rgba(255,255,255,0.8); border:1px solid rgba(37,99,235,0.14); border-radius:20px; padding:16px;">
                <h4 style="margin:0 0 6px; font-size:14px; font-weight:800;">2. 商业披露</h4>
                <p style="margin:0; font-size:12.5px; line-height:1.65; color:var(--ri-slate-600);">全站仅将「边缘节点」设为唯一重点主推，其余 11 家正常收录。</p>
              </div>
              <div style="background:rgba(255,255,255,0.8); border:1px solid rgba(37,99,235,0.14); border-radius:20px; padding:16px;">
                <h4 style="margin:0 0 6px; font-size:14px; font-weight:800;">3. 资料来源</h4>
                <p style="margin:0; font-size:12.5px; line-height:1.65; color:var(--ri-slate-600);">基于公开渠道整理与编辑部核验归档，未实时核实字段均清晰标注待核验。</p>
              </div>
              <div style="background:rgba(255,255,255,0.8); border:1px solid rgba(37,99,235,0.14); border-radius:20px; padding:16px;">
                <h4 style="margin:0 0 6px; font-size:14px; font-weight:800;">4. 风险提示</h4>
                <p style="margin:0; font-size:12.5px; line-height:1.65; color:var(--ri-slate-600);">价格与活动以官方结算页为准，强烈建议先从月付体验档试错。</p>
              </div>
            </div>
            <a href="/about/" class="ri-btn ri-btn-outline-light ri-btn-sm">查看完整核验记录 →</a>
          </section>
        </main>

        <!-- RIGHT SIDE RAIL -->
        <aside class="ri-side-rail right-rail" aria-label="推荐与快捷工具侧栏">
          <div class="ri-rail-card tint-amber">
            <div style="font-size:11px; font-weight:800; color:var(--ri-amber-dark); margin-bottom:8px;">唯一重点商业主推</div>
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
              <span class="ri-logo-box ri-logo-box-sm"><img :src="primaryBrand.logo" :alt="`${primaryBrand.nameZh} Logo`" /></span>
              <div>
                <strong style="display:block; font-size:14px;">{{ primaryBrand.nameZh }}</strong>
                <span style="font-size:11.5px; color:var(--ri-slate-600);">{{ primaryBrand.nameEn }} · S级</span>
              </div>
            </div>
            <p style="font-size:12px; line-height:1.6; color:var(--ri-slate-700); margin:0 0 12px;">
              限时体验月付 <strong>¥15/月</strong>；年付 45GB/月优惠折算约 <strong>¥5.9/月*</strong>。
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

          <div class="ri-rail-card">
            <h3 class="ri-rail-title">热门品牌速达</h3>
            <div style="display:grid; gap:6px;">
              <a v-for="b in sideBrands" :key="b.id" :href="b.url" class="ri-rail-mini-brand">
                <span class="ri-logo-box ri-logo-box-sm" style="width:32px; height:32px; border-radius:10px;">
                  <img :src="b.logo" :alt="`${b.nameZh} Logo`" loading="lazy" />
                </span>
                <span style="min-width:0; flex:1;">
                  <strong style="display:block; font-size:12.5px;">{{ b.nameZh }}</strong>
                  <span style="font-size:11px; color:var(--ri-slate-500);">{{ b.monthlyStart ? `¥${b.monthlyStart}起` : '待核验' }}</span>
                </span>
                <span class="ri-badge" :class="`ri-badge-tier-${b.tier}`" style="font-size:10.5px; padding:2px 8px;">{{ b.tier }}</span>
              </a>
            </div>
          </div>

          <div class="ri-rail-card tint-blue">
            <h3 class="ri-rail-title">常用工具入口</h3>
            <ul class="ri-rail-links">
              <li><a href="/compare/">双品牌横向对比 <span>⇄</span></a></li>
              <li><a href="/pricing/">套餐单 GB 成本 <span>¥</span></a></li>
              <li><a href="/clients/">客户端官方下载 <span>↓</span></a></li>
              <li><a href="/ai-tools/">AI 工具网络提示 <span>✦</span></a></li>
              <li><a href="/search/">全站全文搜索 <span>⌕</span></a></li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>
