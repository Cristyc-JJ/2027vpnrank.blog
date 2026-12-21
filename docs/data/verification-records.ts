export interface VerificationRecord {
  date: string;
  scope: string;
  fields: string[];
  source: string;
  status: '已核对链接' | '第三方公开资料（待官方核验）' | '待人工核验';
  notes: string;
}

export const verificationRecords: VerificationRecord[] = [
  {
    date: '2026-12-21',
    scope: '12 家机场官方注册链接与推广参数',
    fields: ['registerUrl', 'code 参数'],
    source: '编辑部原样录入归档',
    status: '已核对链接',
    notes: '全部 12 条注册链接已原样录入统一数据源 docs/data/brands.ts，未修改任何推广参数。',
  },
  {
    date: '2026-12-21',
    scope: '12 家品牌真实 Logo 资源',
    fields: ['logo'],
    source: '公开品牌素材本地化',
    status: '已核对链接',
    notes: '已本地化至 docs/public/images/brands/，保留原始比例容器展示，未用文字或 AI 图标替代。',
  },
  {
    date: '2026-12-21',
    scope: '边缘节点重点套餐（15元限时体验月付 / 年付45GB折算约5.9元/月）',
    fields: ['plans', 'annualDisplay', 'couponNote'],
    source: '合作方公开套餐信息汇编',
    status: '待人工核验',
    notes: '已明确标注折算价与待核验状态；年付实际支付金额、优惠码适用范围及活动有效期需在官方结算页人工复核。',
  },
  {
    date: '2026-12-21',
    scope: '其余 11 家品牌套餐价格、优惠码与线路描述',
    fields: ['monthlyStart', 'annualDisplay', 'lineType', 'couponCode', 'trafficRange'],
    source: '行业公开资料汇编',
    status: '第三方公开资料（待官方核验）',
    notes: '所有第三方参考数据均已标注待核验标签；云界线、大佬云、环球梯、闪电鼠、榴莲云、神行加速缺少明确流量配额，已标记待核验。',
  },
  {
    date: '2026-12-21',
    scope: 'AI 工具库（36 款图标与简介）',
    fields: ['ai-tools', 'svg logo'],
    source: '公开产品标识本地化',
    status: '已核对链接',
    notes: '已本地化 36 枚真实 SVG 产品标识；Microsoft Copilot 单独收录并标注无本地 SVG 标识、待补图。',
  },
  {
    date: '2026-12-21',
    scope: '客户端中心（10 款客户端图标与官方 GitHub / App Store 下载入口）',
    fields: ['clients', 'downloadUrl', 'logo'],
    source: 'GitHub Releases / Apple App Store 官方发布页',
    status: '已核对链接',
    notes: '已本地化 10 枚客户端图标，所有下载入口均指向官方开源发布页或官方应用商店。',
  },
];
