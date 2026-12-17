export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

/** 一级导航（10项，全部对应真实可访问路由） */
export const PRIMARY_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  { label: '科学上网榜', href: '/rankings/kexue-shangwang/' },
  { label: '机场推荐榜', href: '/rankings/jichang-tuijian/' },
  { label: '梯子推荐榜', href: '/rankings/tizi-tuijian/' },
  { label: '年度排行榜', href: '/annual/' },
  { label: '分类榜单', href: '/rankings/' },
  { label: '品牌数据库', href: '/brands/' },
  { label: '套餐对比', href: '/plans/' },
  { label: '榜单研究', href: '/research/' },
  { label: '使用指南', href: '/guides/' },
];

/** 二级横向榜单导航（11项，全部对应真实可访问路由） */
export const SECONDARY_RANK_NAV: NavItem[] = [
  { label: '2027机场推荐榜', href: '/rankings/2027-jichang/' },
  { label: '2026机场推荐榜', href: '/rankings/2026-jichang/' },
  { label: '稳定机场榜', href: '/rankings/wending-jichang/' },
  { label: '便宜机场榜', href: '/rankings/pianyi-jichang/' },
  { label: '性价比榜', href: '/rankings/xingjiabi-jichang/' },
  { label: '高速机场榜', href: '/rankings/gaosu-jichang/' },
  { label: 'AI机场榜', href: '/rankings/ai-jichang/' },
  { label: '专线机场榜', href: '/rankings/iplc-jichang/' },
  { label: '月付机场榜', href: '/rankings/yuefu-jichang/' },
  { label: '年付机场榜', href: '/rankings/nianfu-jichang/' },
  { label: '新手机场榜', href: '/rankings/haoyong-tizi/' },
];

/** 实用工具导航（8项） */
export const TOOLS_NAV: NavItem[] = [
  { label: '多品牌并排比较器', href: '/tools/compare/' },
  { label: '价格区间筛选器', href: '/tools/price-filter/' },
  { label: '每GB流量成本计算器', href: '/tools/cost-per-gb/' },
  { label: '年付月付成本比较器', href: '/tools/billing-compare/' },
  { label: '流量需求计算器', href: '/tools/traffic-calculator/' },
  { label: '套餐流量倍率计算器', href: '/tools/multiplier-calculator/' },
  { label: '客户端适配查询器', href: '/tools/client-compatibility/' },
  { label: '机场选购条件筛选器', href: '/tools/airport-finder/' },
];

/** 页脚三组索引 */
export const FOOTER_GROUPS = [
  {
    title: '科学上网榜与年度推荐',
    links: [
      { label: '科学上网综合榜', href: '/rankings/kexue-shangwang/' },
      { label: '2027机场推荐榜', href: '/rankings/2027-jichang/' },
      { label: '2026机场推荐榜', href: '/rankings/2026-jichang/' },
      { label: '机场推荐榜', href: '/rankings/jichang-tuijian/' },
      { label: '梯子推荐榜', href: '/rankings/tizi-tuijian/' },
      { label: '好用梯子推荐榜', href: '/rankings/haoyong-tizi/' },
      { label: '年度排行榜总览', href: '/annual/' },
    ],
  },
  {
    title: '分类榜单、品牌数据与套餐比较',
    links: [
      { label: '稳定机场选购榜', href: '/rankings/wending-jichang/' },
      { label: '便宜机场推荐榜', href: '/rankings/pianyi-jichang/' },
      { label: '性价比机场推荐榜', href: '/rankings/xingjiabi-jichang/' },
      { label: '高速机场选购榜', href: '/rankings/gaosu-jichang/' },
      { label: 'AI机场选购榜', href: '/rankings/ai-jichang/' },
      { label: 'IPLC / IEPL 专线榜', href: '/rankings/iplc-jichang/' },
      { label: '12家品牌数据库', href: '/brands/' },
      { label: '结构化套餐对比台', href: '/plans/' },
    ],
  },
  {
    title: '网络知识、工具、指南及FAQ',
    links: [
      { label: '实用选购工具箱（8款）', href: '/tools/' },
      { label: '深度研究报告', href: '/research/' },
      { label: '客户端与使用指南', href: '/guides/' },
      { label: '榜单评价方法说明', href: '/methodology/' },
      { label: '常见问题 FAQ', href: '/faq/' },
      { label: '全站数据变更记录', href: '/changelog/' },
    ],
  },
];

export const FOOTER_LEGAL_LINKS: NavItem[] = [
  { label: '关于我们', href: '/about/' },
  { label: '隐私政策', href: '/privacy/' },
  { label: '服务条款', href: '/terms/' },
  { label: '免责声明', href: '/disclaimer/' },
  { label: '内容纠错', href: '/corrections/' },
  { label: '更新记录', href: '/changelog/' },
  { label: 'Sitemap', href: '/sitemap/' },
];
