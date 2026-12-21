import { defineConfig } from 'vitepress';
import { brands, SITE_META } from '../data/brands';
import { faqs } from '../data/faq';

const ALLOW_INDEX = process.env.SITE_INDEX !== 'false';
const DOMAIN = SITE_META.domain;

function toCanonical(relativePath: string): string {
  const clean = relativePath
    .replace(/\\/g, '/')
    .replace(/(^|\/)index\.md$/, '$1')
    .replace(/\.md$/, '/');
  if (!clean || clean === '/') return `${DOMAIN}/`;
  return `${DOMAIN}/${clean.replace(/^\/+/, '').replace(/\/?$/, '/')}`;
}

export default defineConfig({
  lang: 'zh-CN',
  title: '2027 VPN机场榜',
  titleTemplate: ':title｜2027 VPN机场榜',
  description: '2027vpnrank.blog 是专注于 2027 年度机场排行榜与专业评测的研究中心，收录 12 家机场品牌档案、统一套餐价格库、AI 工具库、客户端中心与 20 篇深度选购指南。',
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: DOMAIN,
    transformItems(items) {
      return items.filter((item) => {
        const clean = item.url.replace(/^\/+/, '');
        return !clean.startsWith('404') && !clean.startsWith('search');
      });
    },
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: '2027 VPN机场榜 RSS', href: '/rss.xml' }],
    ['meta', { name: 'theme-color', content: '#0b192c' }],
    ['meta', { name: 'format-detection', content: 'telephone=no' }],
    ['meta', { name: 'robots', content: ALLOW_INDEX ? 'index, follow' : 'noindex, nofollow' }],
    ['meta', { property: 'og:site_name', content: '2027 VPN机场榜' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],
  transformHead({ pageData }) {
    const head: [string, Record<string, string>][] = [];
    const canonical = toCanonical(pageData.relativePath);
    const title = pageData.title ? `${pageData.title}｜2027 VPN机场榜` : '2027 VPN机场榜｜2027年度机场排行榜与专业评测研究中心';
    const desc = pageData.description || '独立品牌化 2027 年度机场排行榜与专业评测研究中心，统一收录 12 家机场品牌档案与套餐数据库。';

    head.push(['link', { rel: 'canonical', href: canonical }]);
    head.push(['meta', { property: 'og:title', content: title }]);
    head.push(['meta', { property: 'og:description', content: desc }]);
    head.push(['meta', { property: 'og:url', content: canonical }]);
    head.push(['meta', { property: 'og:type', content: pageData.relativePath.startsWith('guide/') ? 'article' : 'website' }]);
    head.push(['meta', { name: 'twitter:title', content: title }]);
    head.push(['meta', { name: 'twitter:description', content: desc }]);

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': `${DOMAIN}/#organization`,
        name: '2027 VPN机场榜',
        alternateName: '2027 VPN AIRPORT RANKING',
        url: `${DOMAIN}/`,
        logo: `${DOMAIN}/logo.svg`,
      },
      {
        '@type': 'WebSite',
        '@id': `${DOMAIN}/#website`,
        name: '2027 VPN机场榜',
        url: `${DOMAIN}/`,
        inLanguage: 'zh-CN',
        publisher: { '@id': `${DOMAIN}/#organization` },
      },
    ];

    const parts = pageData.relativePath.replace(/\.md$/, '').split('/').filter(Boolean);
    const crumbs = [{ '@type': 'ListItem', position: 1, name: '首页', item: `${DOMAIN}/` }];
    if (parts.length && parts[0] !== 'index') {
      crumbs.push({
        '@type': 'ListItem',
        position: 2,
        name: pageData.title || parts[parts.length - 1],
        item: canonical,
      });
    }
    graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs });

    if (pageData.relativePath === 'index.md' || pageData.relativePath === 'rankings/index.md') {
      graph.push({
        '@type': 'ItemList',
        name: '2027年度机场综合排行榜（12家）',
        itemListElement: brands.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `${b.nameZh} (${b.nameEn})`,
          url: `${DOMAIN}${b.url}`,
        })),
      });
    }

    if (pageData.relativePath.startsWith('guide/') && pageData.relativePath !== 'guide/index.md') {
      graph.push({
        '@type': 'Article',
        headline: pageData.title,
        description: desc,
        datePublished: '2026-12-21',
        dateModified: '2026-12-21',
        author: { '@type': 'Organization', name: '2027 VPN机场榜编辑部' },
        publisher: { '@id': `${DOMAIN}/#organization` },
        mainEntityOfPage: canonical,
      });
    }

    if (pageData.relativePath === 'faq/index.md') {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.slice(0, 12).map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      });
    }

    head.push([
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
    ]);

    return head;
  },
  themeConfig: {
    logo: { light: '/logo.svg', dark: '/logo-dark.svg', alt: '2027 VPN机场榜' },
    siteTitle: false,
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '外观切换',
    lastUpdatedText: '最后更新',
    nav: [
      { text: '首页', link: '/' },
      { text: '2027机场推荐', link: '/recommend/' },
      {
        text: '机场排行榜',
        items: [
          { text: '2027年度综合榜', link: '/rankings/' },
          { text: '2027性价比榜', link: '/rankings/value/' },
          { text: '稳定机场榜', link: '/rankings/stable/' },
          { text: '便宜机场榜', link: '/rankings/cheap/' },
          { text: '月付机场榜', link: '/rankings/monthly/' },
          { text: '年付机场榜', link: '/rankings/annual/' },
          { text: '大流量机场榜', link: '/rankings/high-traffic/' },
          { text: '新手机场榜', link: '/rankings/beginner/' },
          { text: 'AI使用场景榜', link: '/rankings/ai/' },
        ],
      },
      { text: '品牌档案', link: '/brands/' },
      { text: '套餐价格', link: '/pricing/' },
      { text: '品牌对比', link: '/compare/' },
      { text: 'AI工具库', link: '/ai-tools/' },
      { text: '客户端中心', link: '/clients/' },
      { text: '机场知识库', link: '/guide/' },
      { text: 'FAQ', link: '/faq/' },
      { text: '关于本站', link: '/about/' },
      { text: '搜索', link: '/search/' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '知识库总览',
          items: [{ text: '全部 20 篇专题文章', link: '/guide/' }],
        },
        {
          text: 'A. 新手选购指南',
          items: [
            { text: '2027机场避坑白皮书（五维体系）', link: '/guide/2027-airport-guide/' },
            { text: '排行榜可信度红线与评级隔离', link: '/guide/ranking-methodology-2027/' },
            { text: '2026跨境订阅年度复盘实录', link: '/guide/2026-annual-review/' },
            { text: '2027前瞻：主备韧性与规则生态', link: '/guide/2027-buying-outlook/' },
            { text: '零基础买第一家机场 6 步实操', link: '/guide/first-airport-guide/' },
          ],
        },
        {
          text: 'B. 机场套餐与价格',
          items: [
            { text: '月付与年付决策及回本周期', link: '/guide/monthly-vs-annual/' },
            { text: '拆解机场定价暗箱（每GB账本）', link: '/guide/cost-per-gb/' },
            { text: '流量倍率 0.5x–5x 底层逻辑', link: '/guide/traffic-multiplier/' },
            { text: '1x 与 2x 场景消耗实测模型', link: '/guide/multiplier-1x-vs-2x/' },
            { text: '套餐真实价格 7 点排雷手册', link: '/guide/real-price-check/' },
            { text: '12家优惠码使用与核验指南', link: '/guide/coupon-usage/' },
          ],
        },
        {
          text: 'C. 客户端与订阅',
          items: [
            { text: '订阅格式全解析与报错排查', link: '/guide/import-subscription/' },
            { text: 'Clash Verge Rev 完全上手', link: '/guide/clash-guide/' },
            { text: 'Shadowrocket 小火箭避坑教程', link: '/guide/shadowrocket-guide/' },
            { text: 'Windows v2rayN 多内核配置', link: '/guide/v2rayn-guide/' },
          ],
        },
        {
          text: 'D. 网络线路与协议',
          items: [
            { text: 'IPLC/IEPL/BGP 架构与冗余', link: '/guide/iplc-vs-iepl/' },
            { text: '3 天晚高峰稳定性自检方法论', link: '/guide/how-to-judge-stability/' },
          ],
        },
        {
          text: 'E. AI与流媒体使用',
          items: [{ text: 'AI掉线与风控排查（TUN实战）', link: '/guide/ai-client-selection/' }],
        },
        {
          text: 'F. 机场风险与常见问题',
          items: [
            { text: '年付机场 5 类跑路前兆与止损', link: '/guide/annual-plan-risk/' },
            { text: '仿冒官网识别与订阅泄露急救', link: '/guide/spot-fake-airport/' },
          ],
        },
      ],
    },
  },
});
