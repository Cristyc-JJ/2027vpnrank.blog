import { brands, type Brand } from './brands';

export interface RankingBoard {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  description: string;
  criteria: string;
  url: string;
  brandIds: string[];
}

export const rankingBoards: RankingBoard[] = [
  {
    id: 'overall',
    slug: 'overall',
    title: '2027年度机场综合榜',
    shortTitle: '年度综合榜',
    badge: 'OVERALL 2027',
    description: '综合线路架构公开透明度、套餐规则清晰度、流量倍率、客户端兼容与品牌资料完整度，完整展示全部 12 家收录品牌。',
    criteria: '商业推荐位仅对「边缘节点」作重点标注；编辑评分独立于广告合作，且不含虚构测速。',
    url: '/rankings/',
    brandIds: brands.map((b) => b.id),
  },
  {
    id: 'value',
    slug: 'value',
    title: '2027高性价比机场榜',
    shortTitle: '性价比榜',
    badge: 'BEST VALUE',
    description: '优先对比明确公开流量配额与月付/年付折算价的品牌，按单 GB 参考成本与 1x 倍率透明度筛选。',
    criteria: '未公开具体流量配额的 B 级品牌暂不参与单 GB 最低价排序，避免信息不对称误导。',
    url: '/rankings/value/',
    brandIds: ['edgenova', 'guangnianti', 'jilianyun', 'kexinyun', 'kuaili'],
  },
  {
    id: 'stable',
    slug: 'stable',
    title: '2027稳定机场榜',
    shortTitle: '稳定机场榜',
    badge: 'STABILITY',
    description: '聚焦公开标注 IPLC / IEPL 专线、多线 BGP 或双入口冗余架构的机场品牌。',
    criteria: '稳定性最终取决于本地宽带运营商与晚高峰负载，建议先用月付试错。',
    url: '/rankings/stable/',
    brandIds: ['edgenova', 'jilianyun', 'guangnianti', 'sujie', 'shandianshu', 'dalaoyun'],
  },
  {
    id: 'cheap',
    slug: 'cheap',
    title: '2027便宜机场榜',
    shortTitle: '便宜机场榜',
    badge: 'BUDGET PICK',
    description: '围绕月付起步 ¥15–¥18 区间及优惠码折后低门槛方案进行横向对比，区分真实月付价与年付折算价。',
    criteria: '严格标注折算价与优惠码前提条件，避免低价误导。',
    url: '/rankings/cheap/',
    brandIds: ['edgenova', 'kexinyun', 'kuaili', 'guangnianti', 'yunjiexian'],
  },
  {
    id: 'monthly',
    slug: 'monthly',
    title: '2027月付机场榜',
    shortTitle: '月付机场榜',
    badge: 'MONTHLY FLEX',
    description: '适合首次购买、短周期试错和灵活换线的用户，收录支持明确月付结算的品牌。',
    criteria: '优先展示真实月付原价、流量配额与已知优惠码。',
    url: '/rankings/monthly/',
    brandIds: brands.map((b) => b.id),
  },
  {
    id: 'annual',
    slug: 'annual',
    title: '2027年付机场榜',
    shortTitle: '年付机场榜',
    badge: 'ANNUAL PLAN',
    description: '汇总已公开年付或限时年付方案的品牌，并重点提示一次性年付的长期运营风险。',
    criteria: '年付折算价不等同真实月付；下单前务必核对实付金额与活动条款。',
    url: '/rankings/annual/',
    brandIds: ['edgenova', 'kexinyun', 'jilianyun', 'guangnianti', 'sujie'],
  },
  {
    id: 'high-traffic',
    slug: 'high-traffic',
    title: '2027大流量机场榜',
    shortTitle: '大流量榜',
    badge: 'HIGH TRAFFIC',
    description: '面向高清流媒体、远程办公与重度开发用户，重点对比公开支持 500GB—1TB/月 或大额不限时包的品牌。',
    criteria: '核对流量重置规则与节点倍率，防止 2x/3x 高倍率稀释实际可用额度。',
    url: '/rankings/high-traffic/',
    brandIds: ['jilianyun', 'sujie', 'edgenova', 'kexinyun', 'kuaili'],
  },
  {
    id: 'beginner',
    slug: 'beginner',
    title: '2027新手机场榜',
    shortTitle: '新手榜',
    badge: 'BEGINNER',
    description: '从低门槛试错成本、一键订阅兼容性、规则配置复杂度三方面筛选适合第一家机场的候选品牌。',
    criteria: '强烈建议搭配 Clash Verge Rev（桌面）或 Shadowrocket（iOS）完成首月验证。',
    url: '/rankings/beginner/',
    brandIds: ['edgenova', 'kuaili', 'kexinyun', 'huanqiuti', 'shenxing'],
  },
  {
    id: 'ai',
    slug: 'ai',
    title: '2027 AI使用场景机场榜',
    shortTitle: 'AI 场景榜',
    badge: 'AI READY',
    description: '针对 ChatGPT、Claude、Gemini、Perplexity、Cursor 等 AI 工具高频连接场景整理候选品牌与节点选区提示。',
    criteria: 'AI 平台风控策略动态调整，建议固定美/日/新/台等支持地区出口，避免频繁跨区切换。',
    url: '/rankings/ai/',
    brandIds: ['edgenova', 'jilianyun', 'guangnianti', 'kexinyun', 'kuaili'],
  },
];

export function getBrandsForBoard(boardId: string): Brand[] {
  const board = rankingBoards.find((b) => b.id === boardId);
  if (!board) return brands;
  return board.brandIds
    .map((id) => brands.find((b) => b.id === id))
    .filter((b): b is Brand => Boolean(b));
}

export const tierGroups = {
  S: brands.filter((b) => b.tier === 'S'),
  A: brands.filter((b) => b.tier === 'A'),
  B: brands.filter((b) => b.tier === 'B'),
};
