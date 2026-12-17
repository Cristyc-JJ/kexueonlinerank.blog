export interface SerpObservation {
  keyword: string;
  searchDate: string;
  observedUrl: string;
  observedTitle: string;
  searchIntent: string;
  contentStructure: string;
}

export interface RoadmapCategory {
  id: string;
  name: string;
  targetArticles: number;
  description: string;
}

/** Section 02: 真实搜索引擎研究记录（检索日期：2026-12-17，不捏造竞争网站流量/排名/收录量） */
export const SERP_OBSERVATIONS: SerpObservation[] = [
  {
    keyword: '科学上网',
    searchDate: '2026-12-17',
    observedUrl: 'https://github.io / https://runtushare.net',
    observedTitle: '2026—2027 科学上网与机场选购指南',
    searchIntent: '信息型与商业调查混合：用户既想了解科学上网基础架构（IPLC/IEPL、Hysteria2、VLESS-Reality），又需要筛选可用客户端与靠谱服务商。',
    contentStructure: '协议与线路原理介绍 -> 主流梯子/机场分类列表 -> 客户端适配说明 -> 防跑路月付建议与免责声明。',
  },
  {
    keyword: '机场推荐榜',
    searchDate: '2026-12-17',
    observedUrl: 'https://ermao.net / https://jichangssr.vip',
    observedTitle: '机场推荐榜与高性价比专线机场整理',
    searchIntent: '商业比较型：用户明确在寻找可对比价格、流量、专线类型、流媒体与 AI 解锁能力的机场候选名单。',
    contentStructure: '主推与梯队分组 -> 套餐价格与流量额度对比 -> 线路类型标注 -> 优惠码与注册入口 -> 晚高峰测速提示。',
  },
  {
    keyword: '梯子推荐榜',
    searchDate: '2026-12-17',
    observedUrl: 'https://kejileida.com / https://tuijianvpn.com',
    observedTitle: '科学上网梯子推荐榜：商业 VPN 与机场横向对比',
    searchIntent: '决策型：新手用户在“传统一键 VPN”与“机场 + 第三方客户端”之间权衡成本与上手难度。',
    contentStructure: '商业 VPN 与机场差异对比 -> 按预算与稳定性分档推荐 -> 各平台客户端清单 -> 免费软件风险提示。',
  },
  {
    keyword: '2026机场推荐榜 / 2027机场推荐榜',
    searchDate: '2026-12-17',
    observedUrl: 'https://gptvpnhelper.com / https://airportrank.blog',
    observedTitle: '2026/2027 年度稳定专线与 AI 解锁机场榜单',
    searchIntent: '时效性商业调查：用户关注最新年度仍正常运营、能稳定解锁 ChatGPT/Claude/Gemini 且支持主流客户端的服务商。',
    contentStructure: '年度协议变化总结 -> 第一梯队稳定专线 -> 入门与月付防踩坑清单 -> 运营风险提示。',
  },
];

/** Section 11: 120篇深度研究规划与 300 FAQ 长期建设目标 */
export const ROADMAP_CATEGORIES: RoadmapCategory[] = [
  { id: 'pillar', name: '核心科学上网与年度支柱内容', targetArticles: 12, description: '覆盖科学上网综合榜、2026/2027年度研究、总决策框架。' },
  { id: 'ranking-study', name: '分类榜单研究文章', targetArticles: 18, description: '对应全站 18+ 专题榜单的深度选题分析与适用边界。' },
  { id: 'brand-review', name: '品牌深度档案与评测', targetArticles: 12, description: '12 家收录品牌一对一独立长篇档案与核验记录。' },
  { id: 'brand-compare', name: '产品选择与品牌比较', targetArticles: 18, description: '主流品牌间两两或多维横向对比决策研究。' },
  { id: 'economics', name: '价格及套餐经济性分析', targetArticles: 20, description: '每GB成本、年付/月付风险模型、流量倍率损耗测算。' },
  { id: 'clients', name: '客户端与工具选择', targetArticles: 12, description: 'Clash Verge Rev、Mihomo、Shadowrocket、Sing-box 等适配指南。' },
  { id: 'tech-data', name: '网络技术与数据解读', targetArticles: 12, description: 'IPLC/IEPL/BGP 架构解读、测速可比性与延迟口径分析。' },
  { id: 'risk', name: '故障与服务风险分析', targetArticles: 10, description: '跑路预警特征、运营商差异、敏感时期冗余备份方案。' },
  { id: 'methodology', name: '榜单评价与数据研究方法', targetArticles: 6, description: '商业披露准则、客观排序算法与数据核验流程。' },
];

export const TARGET_TOTAL_ARTICLES = 120;
export const TARGET_TOTAL_FAQS = 300;
export const MIN_WORDCOUNT_PER_ARTICLE = 10000;
