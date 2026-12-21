export type FaqCategory =
  | '机场推荐'
  | '机场排名'
  | '套餐价格'
  | '流量倍率'
  | '线路与协议'
  | '机场注册'
  | '客户端使用'
  | 'AI工具'
  | '机场安全'
  | '退款与售后';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  relatedGuide?: { label: string; url: string };
  relatedBrand?: { label: string; url: string };
}

export const faqCategories: FaqCategory[] = [
  '机场推荐',
  '机场排名',
  '套餐价格',
  '流量倍率',
  '线路与协议',
  '机场注册',
  '客户端使用',
  'AI工具',
  '机场安全',
  '退款与售后',
];

export const faqs: FaqItem[] = [
  {
    id: 'faq-1',
    category: '机场推荐',
    question: '2027年新手选第一家机场应该先看什么？',
    answer: '优先看四项可核实要素：1）是否支持低门槛月付试错；2）流量倍率是否透明（优先 1x）；3）线路架构是 IPLC/IEPL 专线还是公网中转；4）是否提供明确客户端订阅兼容性。不建议首单直接购买大额年付。',
    relatedGuide: { label: '新手如何选择第一家机场', url: '/guide/first-airport-guide/' },
    relatedBrand: { label: '边缘节点品牌档案', url: '/brands/edgenova/' },
  },
  {
    id: 'faq-2',
    category: '机场推荐',
    question: '为什么 2027 VPN机场榜把边缘节点作为重点推荐？',
    answer: '本站明确披露：边缘节点（EdgeNova）是本站唯一重点商业主推合作方。在商业展示位与重点套餐卡片中会优先露出其 15 元限时体验月付及 45GB/月年付折算约 5.9 元/月方案，同时在榜单页严格区分商业披露与编辑资料评分，绝不伪造测速数据。',
    relatedBrand: { label: '查看边缘节点档案', url: '/brands/edgenova/' },
  },
  {
    id: 'faq-3',
    category: '机场排名',
    question: '商业推广位和客观编辑排名有什么区别？',
    answer: '商业推广位代表合作展示关系（全站仅边缘节点设为唯一重点主推）；编辑评分则依据公开线路架构、套餐规则透明度、流量倍率说明与客户端兼容资料完整性给出，不掺杂虚构的测速、延迟或长期在线率指标。',
    relatedGuide: { label: '2027年机场排行榜与评选方法', url: '/guide/ranking-methodology-2027/' },
  },
  {
    id: 'faq-4',
    category: '机场排名',
    question: '为什么部分品牌在本站被列为 B 级？',
    answer: '本数据库收录的 6 家 B 级品牌（云界线、大佬云、环球梯、闪电鼠、榴莲云、神行加速）目前公开来源缺少明确月度流量配额与倍率明细，无法完成准确的每 GB 成本核算，因此编辑评级保守列为 B 级并标注待核验。',
    relatedGuide: { label: '查看 12 家综合排行榜', url: '/rankings/' },
  },
  {
    id: 'faq-5',
    category: '套餐价格',
    question: '“折算约 5.9 元/月”能直接当作月付价格吗？',
    answer: '不能。年付折算价是指一次性支付全年费用后除以 12 个月得到的均价，通常需要搭配优惠券且存在一次性支出风险。边缘节点的 5.9 元/月为 45GB/月年付优惠折算参考，真实月付入门请选择 15 元限时体验月付或常规月付档位。',
    relatedGuide: { label: '如何识别机场套餐的真实价格', url: '/guide/real-price-check/' },
    relatedBrand: { label: '边缘节点套餐对比', url: '/brands/edgenova/' },
  },
  {
    id: 'faq-6',
    category: '套餐价格',
    question: '机场每 GB 成本怎么计算才准确？',
    answer: '标准公式为：实付价格 ÷（标称月流量 ÷ 常用节点倍率）。例如 ¥18/月、100GB、1x 倍率约为 ¥0.18/GB；如果某节点为 2x 倍率，则实际可用流量减半，成本翻倍至 ¥0.36/GB。',
    relatedGuide: { label: '机场每 GB 成本如何计算', url: '/guide/cost-per-gb/' },
  },
  {
    id: 'faq-7',
    category: '流量倍率',
    question: '机场流量倍率 1x 和 2x 有什么区别？',
    answer: '流量倍率决定你实际下载 1GB 数据时后台扣除多少套餐流量。1x 倍率按 1:1 扣除；2x 倍率扣除 2GB。看 4K 视频或使用 AI 生成视频素材时，高倍率节点会非常快耗尽配额。',
    relatedGuide: { label: '1倍倍率和2倍倍率区别', url: '/guide/multiplier-1x-vs-2x/' },
  },
  {
    id: 'faq-8',
    category: '流量倍率',
    question: '标着 0.5x 低倍率的节点是不是更划算？',
    answer: '如果连接稳定性满足需求，低倍率节点确实能延长流量使用周期。但部分低倍率节点可能位于普通公网线路，晚高峰抖动更明显，建议在日常浏览时用低倍率，关键会议或 AI 长连接用 1x 稳定节点。',
    relatedGuide: { label: '机场流量倍率是什么意思', url: '/guide/traffic-multiplier/' },
  },
  {
    id: 'faq-9',
    category: '线路与协议',
    question: 'IPLC 和 IEPL 专线有什么区别？',
    answer: 'IPLC 是国际私有租用物理线路，IEPL 是国际以太网专线。两者都绕过拥挤的公网国际出口，通常具备更低的延迟抖动和更好的晚高峰稳定性。对普通用户来说，核心差异更多体现在机场自身的入口带宽冗余和节点负载控制。',
    relatedGuide: { label: 'IPLC 和 IEPL 有什么区别', url: '/guide/iplc-vs-iepl/' },
  },
  {
    id: 'faq-10',
    category: '线路与协议',
    question: '机场常见的 VLESS、Trojan、Shadowsocks 协议怎么选？',
    answer: '一般无需手动折腾协议细节，只要客户端支持且连接稳定即可。现代客户端如 Clash Verge Rev、Shadowrocket、sing-box 与 Hiddify 已原生兼容这些主流协议。',
    relatedGuide: { label: '查看客户端中心', url: '/clients/' },
  },
  {
    id: 'faq-11',
    category: '机场注册',
    question: '注册机场时为什么一定要核对官方域名？',
    answer: '热门机场常出现仿冒镜像站或钓鱼页面。建议通过固定书签、本站已核验入口或可信渠道进入，注册时不要使用与邮箱、网银相同的常用密码，优先使用独立邮箱。',
    relatedGuide: { label: '如何识别仿冒机场官网', url: '/guide/spot-fake-airport/' },
  },
  {
    id: 'faq-12',
    category: '机场注册',
    question: '优惠码怎么使用？失效了怎么办？',
    answer: '在结算页面的「优惠码 / 折扣券」输入框粘贴代码后点击「验证」，确认订单金额确实减少后再付款。如果提示过期或不适用于当前活动套餐，请勿强行付款，可切换适用档位或等待官方新活动。',
    relatedGuide: { label: '机场优惠码如何使用', url: '/guide/coupon-usage/' },
  },
  {
    id: 'faq-13',
    category: '客户端使用',
    question: 'Windows、macOS、iOS、Android 分别推荐什么客户端？',
    answer: 'Windows 与 macOS 推荐 Clash Verge Rev 或 v2rayN；iOS / iPadOS 推荐 Shadowrocket（小火箭）或 Stash；Android 推荐 Clash Meta for Android 或 v2rayNG；多端统一偏好可选 FlClash 或 Karing。',
    relatedGuide: { label: '进入客户端中心下载', url: '/clients/' },
  },
  {
    id: 'faq-14',
    category: '客户端使用',
    question: '为什么导入订阅链接后节点全部超时？',
    answer: '常见原因有四点：1）设备系统时间不准（误差超过 1 分钟会导致 TLS/AEAD 校验失败）；2）未关闭其他代理软件冲突；3）订阅已过期或流量耗尽；4）当前宽带 DNS 异常。可依次排查。',
    relatedGuide: { label: '如何正确导入机场订阅', url: '/guide/import-subscription/' },
  },
  {
    id: 'faq-15',
    category: 'AI工具',
    question: '访问 ChatGPT、Claude、Gemini 应该选哪个地区节点？',
    answer: '建议优先选择美国、日本、新加坡或台湾等官方支持地区，避开香港节点。同时建议为 AI 工具建立固定地区规则，不要在一次会话中频繁切换国家，以降低账号风控和验证码循环概率。',
    relatedGuide: { label: 'AI 工具使用的客户端选择', url: '/guide/ai-client-selection/' },
  },
  {
    id: 'faq-16',
    category: 'AI工具',
    question: 'Cursor、Claude Code 等终端 AI 工具走不了代理怎么办？',
    answer: '桌面客户端的「系统代理」通常只覆盖浏览器。终端 CLI 和部分 IDE 后台进程需要开启客户端的 TUN（虚拟网卡）模式，或在终端中显式设置 HTTP_PROXY / HTTPS_PROXY 环境变量。',
    relatedGuide: { label: '浏览 AI 工具库', url: '/ai-tools/' },
  },
  {
    id: 'faq-17',
    category: '机场安全',
    question: '购买年付机场有哪些主要风险？',
    answer: '包括服务商中途调整线路或停运（跑路风险）、后期超售导致晚高峰体验下降、活动套餐不支持中途退款等。因此即使优惠幅度大，也建议先用月付验证 1–2 个周期再决定是否长期续费。',
    relatedGuide: { label: '年付机场的购买风险', url: '/guide/annual-plan-risk/' },
  },
  {
    id: 'faq-18',
    category: '退款与售后',
    question: '机场服务通常支持无理由退款吗？',
    answer: '多数机场属于虚拟流量服务，官方未公开无理由退款承诺，或仅在极端故障下提供工单补偿。因此付款前务必确认条款、选择小额月付试错，并保留订单截图和工单沟通记录。',
    relatedGuide: { label: '机场月付和年付如何选择', url: '/guide/monthly-vs-annual/' },
  },
];
