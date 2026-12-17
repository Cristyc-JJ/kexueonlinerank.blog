import { BRANDS, type BrandProfile } from './brands';

export type RankingBasisType = '编辑推荐榜' | '客观条件排行' | '使用场景榜';

export interface RankingTopic {
  slug: string;
  title: string;
  shortTitle: string;
  kicker: string;
  basisType: RankingBasisType;
  targetKeyword: string;
  summary: string;
  methodologyNote: string;
  limitations: string;
  /** 返回按该榜单逻辑排序或筛选后的品牌列表 */
  getEntries: () => BrandProfile[];
  /** 每个品牌在该榜单中的客观展示指标 */
  getMetricLabel: (brand: BrandProfile) => string;
}

function sortByMonthlyPriceAsc(list: BrandProfile[]): BrandProfile[] {
  return [...list].sort((a, b) => {
    const pa = a.minMonthlyPriceCny ?? 9999;
    const pb = b.minMonthlyPriceCny ?? 9999;
    return pa - pb;
  });
}

function sortByAnnualPriceAsc(list: BrandProfile[]): BrandProfile[] {
  return [...list].sort((a, b) => {
    const pa = a.minAnnualPriceCny ?? 9999;
    const pb = b.minAnnualPriceCny ?? 9999;
    return pa - pb;
  });
}

function sortByCostPerGbAsc(list: BrandProfile[]): BrandProfile[] {
  return [...list].sort((a, b) => {
    const minA = Math.min(...a.plans.map((p) => p.costPerGbCny));
    const minB = Math.min(...b.plans.map((p) => p.costPerGbCny));
    return minA - minB;
  });
}

function editorialFirst(list: BrandProfile[]): BrandProfile[] {
  const featured = list.filter((b) => b.isFeatured);
  const rest = list.filter((b) => !b.isFeatured);
  return [...featured, ...rest];
}

export const RANKING_TOPICS: RankingTopic[] = [
  {
    slug: 'kexue-shangwang',
    title: '科学上网综合榜（2026–2027 旗舰名录）',
    shortTitle: '科学上网榜',
    kicker: 'MASTER INDEX · 01',
    basisType: '编辑推荐榜',
    targetKeyword: '科学上网',
    summary: '汇总本站收录的 12 家机场服务商，明确区分唯一商业主推（边缘节点）与其余 11 家普通收录品牌，并公开每家线路架构、入门价格与待核验字段。',
    methodologyNote: '编辑推荐位由唯一主推品牌「边缘节点」占据首位；其余 11 家按收录档案顺序展示，不设次推。',
    limitations: '本站未开展全网统一晚高峰硬件测速前，不发布虚构速度评分或在线率百分比。',
    getEntries: () => editorialFirst(BRANDS),
    getMetricLabel: (b) => `${b.lineCategory} · 月付 ${b.minMonthlyPriceCny ? `¥${b.minMonthlyPriceCny}起` : '待核验'}`,
  },
  {
    slug: 'jichang-tuijian',
    title: '机场推荐榜（12家核验对比目录）',
    shortTitle: '机场推荐榜',
    kicker: 'AIRPORT RANK · 02',
    basisType: '编辑推荐榜',
    targetKeyword: '机场推荐榜',
    summary: '围绕线路类型、计费周期、设备限制与客户端兼容性建立的机场选购推荐榜，优先呈现全线 IPLC 专线的边缘节点及各品牌可核验入门门槛。',
    methodologyNote: '综合编辑推荐关系与公开披露的专线/协议/价格字段进行结构化呈现。',
    limitations: '优惠码折扣与活动套餐随厂商后台实时变动，下单前请以结算页面为准。',
    getEntries: () => editorialFirst(BRANDS),
    getMetricLabel: (b) => `${b.deviceLimit.includes('不限') ? '不限设备' : '设备限制见档案'} · ${b.lineCategory}`,
  },
  {
    slug: 'tizi-tuijian',
    title: '梯子推荐榜（多终端工具与代理服务适配）',
    shortTitle: '梯子推荐榜',
    kicker: 'PROXY TOOLS · 03',
    basisType: '使用场景榜',
    targetKeyword: '梯子推荐榜',
    summary: '从 Windows、macOS、iOS 与 Android 用户的实际客户端生态出发，评估 12 家服务商在 Clash Verge Rev、Shadowrocket 与 Sing-box 上的兼容情况。',
    methodologyNote: '依据各品牌公开披露的协议支持与客户端兼容范围整理，边缘节点因兼顾多终端不限设备位列推荐首位。',
    limitations: '部分品牌底层协议细节标为待核验，使用特定客户端前请确认订阅格式。',
    getEntries: () => editorialFirst(BRANDS),
    getMetricLabel: (b) => `支持 ${b.clients.slice(0, 3).join(' / ')}`,
  },
  {
    slug: '2027-jichang',
    title: '2027机场推荐榜（前沿专线与协议演进趋势）',
    shortTitle: '2027机场推荐榜',
    kicker: 'ANNUAL 2027 · 04',
    basisType: '编辑推荐榜',
    targetKeyword: '2027机场推荐榜',
    summary: '面向 2027 年度选购决策的机场推荐专题，重点关注 IPLC/IEPL 专线渗透率、1x 流量倍率透明度及 AI 工具解锁稳定性。',
    methodologyNote: '结合 2026 年底最新核验档案与 2027 年度选购风险控制原则编制，边缘节点为唯一主推。',
    limitations: '2027 年度价格与线路调整将随实际变更记录持续更新。',
    getEntries: () => editorialFirst(BRANDS),
    getMetricLabel: (b) => `${b.lineType} · 核验于 ${b.verifiedAt}`,
  },
  {
    slug: '2026-jichang',
    title: '2026机场推荐榜（年度核验归档与对比）',
    shortTitle: '2026机场推荐榜',
    kicker: 'ANNUAL 2026 · 05',
    basisType: '编辑推荐榜',
    targetKeyword: '2026机场推荐榜',
    summary: '2026 年度机场格局复盘与 12 家品牌入门套餐对比，梳理年付轻量包（¥90–¥108/年）与月付主力档（¥15.5–¥24/月）的价格带分布。',
    methodologyNote: '保留 2026 年底公开可查的原始套餐价格与线路归档。',
    limitations: '部分 2026 年早期促销价格可能已调整，请核对最新信息变更记录。',
    getEntries: () => editorialFirst(BRANDS),
    getMetricLabel: (b) => `月付 ${b.minMonthlyPriceCny ? `¥${b.minMonthlyPriceCny}` : '待核验'} / 年付 ${b.minAnnualPriceCny ? `¥${b.minAnnualPriceCny}` : '暂无'}`,
  },
  {
    slug: 'wending-jichang',
    title: '稳定机场选购榜（IPLC / IEPL 专线架构筛选）',
    shortTitle: '稳定机场榜',
    kicker: 'STABILITY · 06',
    basisType: '使用场景榜',
    targetKeyword: '稳定机场榜',
    summary: '聚焦披露采用 IPLC 或 IEPL 国际专线的品牌，分析物理内网过境与公网中转在抗干扰机制上的结构差异。',
    methodologyNote: '优先筛选明确披露采用 IPLC / IEPL 专线的品牌；因无全网连续测速，不生成虚构稳定性分数。',
    limitations: '专线稳定性仍受入口带宽与本地运营商（电信/联通/移动）互联质量影响。',
    getEntries: () =>
      editorialFirst(BRANDS.filter((b) => b.lineCategory !== '中转/专线混合')),
    getMetricLabel: (b) => `${b.lineType}`,
  },
  {
    slug: 'pianyi-jichang',
    title: '便宜机场推荐榜（按最低月付入门价格客观排序）',
    shortTitle: '便宜机场榜',
    kicker: 'BUDGET · 07',
    basisType: '客观条件排行',
    targetKeyword: '便宜机场榜',
    summary: '严格按已披露的最低月付入门价格从低到高客观排序（不强制将主推品牌排在最低价位置），帮助预算敏感型用户快速定位低门槛方案。',
    methodologyNote: '纯算术升序排列：仅纳入已公开披露月付入门价的品牌，按元/月从低到高排序。',
    limitations: '低入门价往往伴随流量配额较小或属于新客促销价，需同时核算每GB成本与续费规则。',
    getEntries: () => sortByMonthlyPriceAsc(BRANDS.filter((b) => b.minMonthlyPriceCny !== null)),
    getMetricLabel: (b) => `最低月付 ¥${b.minMonthlyPriceCny}/月`,
  },
  {
    slug: 'xingjiabi-jichang',
    title: '性价比机场推荐榜（按每GB流量单价客观排序）',
    shortTitle: '性价比榜',
    kicker: 'VALUE / GB · 08',
    basisType: '客观条件排行',
    targetKeyword: '性价比机场榜',
    summary: '按各品牌已核验套餐中的最低「每GB流量单价（元/GB）」进行客观升序排列，破除只看总价不看流量的选购误区。',
    methodologyNote: '计算公式：套餐原始标价 ÷ 标称月流量或周期总流量，按最低每GB单价升序排列。',
    limitations: '每GB单价未计入未披露的节点倍率差异；若节点存在高倍率，实际可用流量会相应折减。',
    getEntries: () => sortByCostPerGbAsc(BRANDS),
    getMetricLabel: (b) => {
      const minGb = Math.min(...b.plans.map((p) => p.costPerGbCny));
      return `最低约 ¥${minGb.toFixed(3)}/GB`;
    },
  },
  {
    slug: 'gaosu-jichang',
    title: '高速机场选购榜（专线带宽与协议特征分析）',
    shortTitle: '高速机场榜',
    kicker: 'HIGH SPEED · 09',
    basisType: '使用场景榜',
    targetKeyword: '高速机场榜',
    summary: '从专线类型（IPLC/IEPL）、流量倍率透明度（1x）及现代协议（SS/Trojan/VLESS）角度分析具备高吞吐潜力的机场配置。',
    methodologyNote: '依据线路架构与协议特性筛选，不虚构未测量的 Mbps 峰值数据。',
    limitations: '实际下载速度取决于用户本地宽带峰值、时段拥塞及目标服务器距离。',
    getEntries: () => editorialFirst(BRANDS),
    getMetricLabel: (b) => `${b.lineCategory} · ${b.protocols[0]}`,
  },
  {
    slug: 'haoyong-tizi',
    title: '好用梯子推荐榜（新手上手友好度专题）',
    shortTitle: '新手机场榜',
    kicker: 'BEGINNER · 10',
    basisType: '使用场景榜',
    targetKeyword: '好用梯子榜',
    summary: '面向首次接触科学上网与机场订阅的新手用户，重点评估设备限制宽松度、主流客户端兼容性及入门试错成本。',
    methodologyNote: '优先展示支持通用客户端一键导入、不限设备或月付门槛明确的品牌。',
    limitations: '机场均需配合第三方客户端（如 Clash Verge Rev 或 Shadowrocket）使用，非传统一键式 VPN。',
    getEntries: () => editorialFirst(BRANDS),
    getMetricLabel: (b) => `${b.clients.slice(0, 2).join(' + ')} · ${b.minMonthlyPriceCny ? `¥${b.minMonthlyPriceCny}起` : '年付入门'}`,
  },
  {
    slug: 'ai-jichang',
    title: 'AI机场选购榜（ChatGPT / Claude / Gemini 访问适配）',
    shortTitle: 'AI机场榜',
    kicker: 'AI ACCESS · 11',
    basisType: '使用场景榜',
    targetKeyword: 'AI机场榜',
    summary: '针对高频使用 ChatGPT、Claude、Gemini 与 Cursor 的开发者与研究者，评估 12 家机场在主流地区节点覆盖与 AI 解锁声明上的表现。',
    methodologyNote: '基于各品牌公开披露的 AI 解锁支持与美国/日本/新加坡等常用 AI 节点地区覆盖整理。',
    limitations: 'AI 平台风控策略动态收紧，共享机房 IP 仍存在偶发验证或降智可能，建议优先专线与低拥挤节点。',
    getEntries: () => editorialFirst(BRANDS.filter((b) => b.supportsAiUnlock)),
    getMetricLabel: (b) => `覆盖 ${b.regions.slice(0, 4).join('、')} · AI 解锁声明`,
  },
  {
    slug: 'streaming-jichang',
    title: '流媒体机场选购榜（Netflix / Disney+ / 4K 观影）',
    shortTitle: '流媒体机场榜',
    kicker: 'STREAMING · 12',
    basisType: '使用场景榜',
    targetKeyword: '流媒体机场榜',
    summary: '面向跨区流媒体观影需求，重点比较各品牌 100GB–600GB 流量梯度成本与香港、日本、台湾、新加坡、美国节点覆盖情况。',
    methodologyNote: '结合流媒体解锁声明与大流量套餐经济性进行横向分析。',
    limitations: 'Netflix 等平台对非原生 IP 检测频繁，具体解锁地区以面板实时状态为准。',
    getEntries: () => editorialFirst(BRANDS.filter((b) => b.supportsStreaming)),
    getMetricLabel: (b) => `${b.regions.slice(0, 4).join(' / ')}`,
  },
  {
    slug: 'iplc-jichang',
    title: 'IPLC机场选购榜（国际私有专线品牌名录）',
    shortTitle: '专线机场榜',
    kicker: 'IPLC LINE · 13',
    basisType: '客观条件排行',
    targetKeyword: 'IPLC机场榜',
    summary: '专项收录明确披露采用 IPLC 国际私有专线或 IPLC/IEPL 混合专线的机场，解析 IPLC 物理内网过境的原理与成本构成。',
    methodologyNote: '按品牌公开资料中明确包含 IPLC 专线描述进行筛选。',
    limitations: '部分品牌未公开全部线路细节，未标注 IPLC 的品牌不代表绝对无专线，仅表示未获核验披露。',
    getEntries: () =>
      editorialFirst(
        BRANDS.filter((b) => b.lineCategory === 'IPLC专线' || b.lineCategory === 'IPLC/IEPL专线')
      ),
    getMetricLabel: (b) => `${b.lineType}`,
  },
  {
    slug: 'iepl-jichang',
    title: 'IEPL机场选购榜（以太网专线接入方案）',
    shortTitle: 'IEPL机场榜',
    kicker: 'IEPL LINE · 14',
    basisType: '客观条件排行',
    targetKeyword: 'IEPL机场榜',
    summary: '筛选公开披露采用 IEPL 专线及 BGP+IEPL 混合架构的服务商，对比其入门价格与多地区覆盖情况。',
    methodologyNote: '按品牌公开线路字段包含 IEPL 进行筛选与呈现。',
    limitations: 'IEPL 线路体验受限于跨境入口质量与端口负载。',
    getEntries: () =>
      BRANDS.filter((b) => b.lineCategory === 'IEPL专线' || b.lineCategory === 'IPLC/IEPL专线' || b.lineCategory === 'BGP中转+IEPL'),
    getMetricLabel: (b) => `${b.lineType}`,
  },
  {
    slug: 'yuefu-jichang',
    title: '月付机场推荐榜（低风险短期按月订阅排序）',
    shortTitle: '月付机场榜',
    kicker: 'MONTHLY · 15',
    basisType: '客观条件排行',
    targetKeyword: '月付机场榜',
    summary: '按各品牌已核验月付套餐的入门价格与月流量配额整理，坚持“先月付实测、不盲目囤长约”的风险控制原则。',
    methodologyNote: '仅筛选具备明确月付档位的品牌，按月付最低入门价格升序呈现。',
    limitations: '部分品牌月付优惠后价格与原价存在差异，请留意续费条款。',
    getEntries: () => sortByMonthlyPriceAsc(BRANDS.filter((b) => b.plans.some((p) => p.billingCycle === '月付'))),
    getMetricLabel: (b) => {
      const m = b.plans.find((p) => p.billingCycle === '月付');
      return m ? `¥${m.priceCny}/月 · ${m.trafficGb}GB` : '待核验';
    },
  },
  {
    slug: 'nianfu-jichang',
    title: '年付机场推荐榜（轻量年付小包折算成本对比）',
    shortTitle: '年付机场榜',
    kicker: 'ANNUAL PLAN · 16',
    basisType: '客观条件排行',
    targetKeyword: '年付机场榜',
    summary: '对比提供年付方案（如 ¥90–¥152.5/年）的品牌，客观计算折算月均成本与资金锁定风险。',
    methodologyNote: '按年付最低入门总价升序排列，并明确标示每月可用流量配额。',
    limitations: '年付存在服务商跑路或线路变更时的沉没成本风险，仅建议在月付实测满意后再考虑轻量年付小包。',
    getEntries: () => sortByAnnualPriceAsc(BRANDS.filter((b) => b.minAnnualPriceCny !== null)),
    getMetricLabel: (b) => {
      const a = b.plans.find((p) => p.billingCycle === '年付');
      return a ? `¥${a.priceCny}/年（约¥${a.monthlyEquivalentCny}/月 · ${a.trafficGb}GB/月）` : '暂无年付记录';
    },
  },
  {
    slug: 'onetime-jichang',
    title: '一次性流量套餐榜（不限时按量备用方案）',
    shortTitle: '一次性流量榜',
    kicker: 'ONETIME · 17',
    basisType: '客观条件排行',
    targetKeyword: '一次性流量套餐机场',
    summary: '筛选公开提供“不限时/365天用完即止”一次性流量包的品牌，适合低频使用或作为主力的冷备线路。',
    methodologyNote: '筛选 `hasOneTimePlan === true` 的品牌，分析一次性流量包与月付周期包的每GB成本差异。',
    limitations: '一次性流量包单价通常高于大流量月付包，高频重度用户购买反而更贵。',
    getEntries: () => editorialFirst(BRANDS.filter((b) => b.hasOneTimePlan)),
    getMetricLabel: (b) => `支持不限时/长效一次性流量包`,
  },
  {
    slug: 'clash-jichang',
    title: 'Clash机场推荐榜（Clash Verge Rev / Mihomo 适配）',
    shortTitle: 'Clash机场榜',
    kicker: 'CLASH / MIHOMO · 18',
    basisType: '使用场景榜',
    targetKeyword: 'Clash机场推荐',
    summary: '面向桌面端及安卓 Mihomo 内核用户，核验 12 家机场对 Clash 通用订阅格式的兼容性。',
    methodologyNote: '筛选公开支持 Clash Verge Rev / Mihomo 订阅导入的品牌。',
    limitations: '部分机场可能需开启 Clash 专属规则分流模板以发挥多地区节点优势。',
    getEntries: () =>
      editorialFirst(BRANDS.filter((b) => b.clients.some((c) => c.includes('Clash') || c.includes('Mihomo')))),
    getMetricLabel: (b) => `支持 ${b.clients.filter((c) => c.includes('Clash') || c.includes('Mihomo')).join(' / ')}`,
  },
  {
    slug: 'shadowrocket-jichang',
    title: '小火箭机场推荐榜（iOS Shadowrocket 适配）',
    shortTitle: '小火箭机场榜',
    kicker: 'SHADOWROCKET · 19',
    basisType: '使用场景榜',
    targetKeyword: '小火箭机场推荐',
    summary: '面向 iPhone 与 iPad 用户，整理支持 Shadowrocket（小火箭）一键导入订阅的机场品牌与设备限制情况。',
    methodologyNote: '筛选公开支持 Shadowrocket 的品牌，重点标注多设备并发限制政策。',
    limitations: 'iOS 端下载 Shadowrocket 需使用非中国大陆区 Apple ID 购买正版应用。',
    getEntries: () =>
      editorialFirst(BRANDS.filter((b) => b.clients.some((c) => c.includes('Shadowrocket')))),
    getMetricLabel: (b) => `支持 Shadowrocket · ${b.deviceLimit.includes('不限') ? '不限设备' : '设备数待核验'}`,
  },
];

export function getRankingBySlug(slug: string): RankingTopic | undefined {
  return RANKING_TOPICS.find((r) => r.slug === slug);
}
