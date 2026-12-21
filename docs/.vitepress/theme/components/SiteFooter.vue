<script setup lang="ts">
import { SITE_META } from '../../../data/brands';
</script>

<template>
  <footer class="ri-footer">
    <div class="ri-container">
      <div class="ri-footer-grid">
        <div>
          <img src="/logo.svg" alt="2027 VPN机场榜" style="height:36px; margin-bottom:14px;" />
          <p style="font-size:13px; line-height:1.7; color:var(--ri-slate-600); margin:0 0 12px; max-width:340px;">
            {{ SITE_META.slogan }}<br />
            独立整理的 2027 年度机场排行榜、12 家品牌档案、统一套餐库、AI 工具与客户端中心。
          </p>
          <p style="font-size:11.5px; color:var(--ri-slate-500); margin:0;">
            商业披露：本站唯一重点商业主推为「边缘节点 EdgeNova」，其余 11 家为正常收录对比品牌。
          </p>
        </div>

        <div>
          <h4>排行榜中心</h4>
          <ul>
            <li><a href="/rankings/">2027年度综合榜</a></li>
            <li><a href="/rankings/value/">2027性价比榜</a></li>
            <li><a href="/rankings/stable/">稳定机场榜</a></li>
            <li><a href="/rankings/cheap/">便宜机场榜</a></li>
            <li><a href="/rankings/monthly/">月付机场榜</a></li>
            <li><a href="/rankings/ai/">AI使用场景榜</a></li>
          </ul>
        </div>

        <div>
          <h4>数据库与工具</h4>
          <ul>
            <li><a href="/brands/">12家品牌档案</a></li>
            <li><a href="/pricing/">套餐价格比较</a></li>
            <li><a href="/compare/">品牌横向对比</a></li>
            <li><a href="/ai-tools/">AI 工具库</a></li>
            <li><a href="/clients/">客户端中心</a></li>
            <li><a href="/search/">全站搜索</a></li>
          </ul>
        </div>

        <div>
          <h4>知识与合规</h4>
          <ul>
            <li><a href="/recommend/">2027机场推荐</a></li>
            <li><a href="/guide/">机场知识库（20篇）</a></li>
            <li><a href="/faq/">FAQ 问答中心</a></li>
            <li><a href="/about/">关于本站与评选方法</a></li>
            <li><a href="/sitemap.xml">XML Sitemap</a></li>
            <li><a href="/rss.xml">RSS 订阅</a></li>
          </ul>
        </div>
      </div>

      <div class="ri-footer-bottom">
        <span>© 2026–2027 {{ SITE_META.brandName }}（2027vpnrank.blog）. 数据最后更新：{{ SITE_META.lastUpdated }}</span>
        <span>信息仅供对比参考 · 严禁伪造测速 · 购买前请核验官网实时价格与条款</span>
      </div>
    </div>
  </footer>
</template>
