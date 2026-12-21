import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('docs/.vitepress/dist');
const domain = 'https://2027vpnrank.blog';
const now = new Date().toUTCString();

const articles = [
  ['2027-airport-guide', '2027机场避坑白皮书：从“只看月付折算价”到五维透明选购体系', '摒弃模板化软文，从定价拆解、线路冗余、倍率折算、AI地区风控与本地宽带自测五维度构建选购体系。'],
  ['ranking-methodology-2027', '机场排行榜的可信度红线：2027 VPN机场榜如何把商业合作与客观评级物理隔离', '公开 S/A/B 分层门槛、资料完整度权重与商业主推物理隔离规范。'],
  ['2026-annual-review', '2026 跨境订阅年度复盘：专线普及、低价折算潮与 AI 风控洗牌实录', '复盘专线名词普及、折算双轨制、AI 风控收紧与双内核客户端集中趋势。'],
  ['2027-buying-outlook', '2027 机场选购前瞻：订阅策略怎么从“拼低价”转向“主备韧性与规则生态”', '面向 2027 年提供轻量、AI 办公与家庭大流量三套订阅组合模板。'],
  ['monthly-vs-annual', '机场月付与年付怎么决策？用现金流风险矩阵和回本周期算清这笔账', '用真实公开数据演示回本月数测算与三阶升级法。'],
  ['cost-per-gb', '拆解机场定价暗箱：真实每GB成本核算公式、折算价陷阱与12家公开账本对照', '拆解年付折算、高倍率腰斩、首续差价与闲置损耗五层包装，核算12家公开账本。'],
  ['traffic-multiplier', '看懂机场流量倍率计费底层逻辑：为什么“0.5x 到 5x”能改变你一整年的账单', '从上游带宽成本讲清倍率设计逻辑与 4 条防坑守则。'],
  ['multiplier-1x-vs-2x', '1x 与 2x 节点差的不止是一倍流量：4K 影音、AI 编码与日常办公消耗实测模型', '量化 100GB 基准下五类场景的真实可用时长差距。'],
  ['iplc-vs-iepl', 'IPLC、IEPL 与 BGP 中转架构拆解：别只看宣传名词，看懂入口冗余与晚高峰抖动', '对比四类常见跨境传输路径特征与两大误区。'],
  ['real-price-check', '机场套餐真实价格排雷手册：识别“折算月均、首购券、隐藏限速”的 7 个核对点', '付款前逐项打勾的 7 点价格排雷清单。'],
  ['first-airport-guide', '零基础买第一家机场防踩坑全流程：从注册邮箱到首周晚高峰验收的 6 步实操', '零门槛覆盖独立邮箱、月付试错、官方客户端与首周验收。'],
  ['how-to-judge-stability', '别再轻信别人发来的测速图：用本地宽带完成 3 天晚高峰稳定性自检的方法论', '提供 5 项晚高峰体感自检表与决策规则。'],
  ['import-subscription', '机场订阅链接格式全解析：YAML、Base64 与 sing-box JSON 导入报错排查指南', '区分三大订阅格式并秒解 6 类高频导入报错。'],
  ['clash-guide', 'Clash Verge Rev 与 Mihomo 桌面端完全上手：规则覆写、延迟测速与分流实战', '覆盖选包、订阅导入、AI 固定分组与 TUN 虚拟网卡。'],
  ['shadowrocket-guide', 'iPhone / iPad 小火箭（Shadowrocket）避坑教程：外区下载、订阅安全与省电分流', '外区商店安全红线、Subscribe 导入与配置模式教程。'],
  ['v2rayn-guide', 'Windows 经典客户端 v2rayN 深度配置：多内核切换、.NET 依赖与故障排查', '免安装规范、.NET 运行时处理与多内核切换指引。'],
  ['ai-client-selection', 'ChatGPT / Claude / Cursor 掉线与风控排查手册：2027 AI 分流规则与终端 TUN 实战', '按症状→根因→配置→分流梳理 7 类高频 AI 报错与终端 TUN 实战。'],
  ['coupon-usage', '机场优惠码使用与核验指南：首购折扣、续费原价与活动条款防坑清单', '12 家参考优惠码总览、4 步验证流程与满减防坑提示。'],
  ['annual-plan-risk', '年付机场风险控制指南：5 类跑路前兆、止损边界与主备订阅方案设计', '梳理 4 类客观风险、5 类异常前兆与失联后急救。'],
  ['spot-fake-airport', '仿冒机场官网与钓鱼页面识别手册：域名校验、密码隔离与订阅泄露急救', '拆解 4 种仿冒伪装手法与订阅泄露 4 步急救。'],
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const items = articles
  .map(
    ([slug, title, desc]) => `    <item>
      <title>${esc(title)}</title>
      <link>${domain}/guide/${slug}/</link>
      <guid>${domain}/guide/${slug}/</guid>
      <description>${esc(desc)}</description>
      <pubDate>${now}</pubDate>
    </item>`
  )
  .join('\n');

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>2027 VPN机场榜</title>
    <link>${domain}/</link>
    <description>2027年度机场排行榜、12家品牌数据库与深度选购知识库</description>
    <language>zh-CN</language>
    <lastBuildDate>${now}</lastBuildDate>
    <atom:link href="${domain}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;

fs.mkdirSync(distDir, { recursive: true });
fs.writeFileSync(path.join(distDir, 'rss.xml'), rss, 'utf8');
console.log('Generated rss.xml with', articles.length, 'items');
