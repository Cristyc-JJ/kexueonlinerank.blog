export type FaqCategory =
  | '科学上网基础问题'
  | '科学上网排行榜问题'
  | '机场推荐榜问题'
  | '梯子推荐榜问题'
  | '机场套餐与价格问题'
  | '网络速度与稳定性问题'
  | '网络线路与协议问题'
  | 'AI网络使用问题'
  | '客户端使用问题'
  | '机场购买及风险问题'
  | '品牌专属问题'
  | '网络故障排查问题';

export const FAQ_CATEGORIES: FaqCategory[] = [
  '科学上网基础问题',
  '科学上网排行榜问题',
  '机场推荐榜问题',
  '梯子推荐榜问题',
  '机场套餐与价格问题',
  '网络速度与稳定性问题',
  '网络线路与协议问题',
  'AI网络使用问题',
  '客户端使用问题',
  '机场购买及风险问题',
  '品牌专属问题',
  '网络故障排查问题',
];

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  relatedHref?: string;
  isHot?: boolean;
}

export const FAQS: FaqItem[] = [
  // 1. 科学上网基础问题
  {
    id: 'faq-01',
    category: '科学上网基础问题',
    question: '什么是“机场”？它和传统一键 VPN 软件有什么本质区别？',
    answer: '“机场”是指提供 Shadowsocks、Trojan、VLESS 等现代代理节点订阅的服务商，用户需在 Clash Verge Rev 或 Shadowrocket 等第三方客户端中导入订阅并使用本地规则分流；传统 VPN 通常使用固定公开 IP 与全局加密隧道，国内网站也会被绕路且在跨境链路上更易受干扰。',
    relatedHref: '/research/kexue-shangwang-2026-2027-decision-study/',
    isHot: true,
  },
  {
    id: 'faq-02',
    category: '科学上网基础问题',
    question: '科学上网工具只能用于看视频吗？常见的合规应用场景有哪些？',
    answer: '日常高频合规场景包括跨国学术文献检索（Google Scholar、arXiv）、开源代码仓库与技术文档同步（GitHub、Docker Hub）、海外 AI 研发工具调用、外贸独立站运营以及跨国团队远程办公协同。',
  },
  {
    id: 'faq-03',
    category: '科学上网基础问题',
    question: '为什么不建议使用搜索引擎上随便下载的“永久免费 VPN”？',
    answer: '免费代理节点往往缺乏可持续的带宽营收模式，部分来历不明的免费软件存在记录明文 DNS 请求、劫持广告流量甚至窃取账号会话的安全隐患，且在晚高峰几乎无法维持可用连通率。',
  },
  {
    id: 'faq-04',
    category: '科学上网基础问题',
    question: '开启科学上网后，访问国内淘宝、微信或网银会变慢吗？',
    answer: '如果使用支持规则分流（Rule Mode）的现代客户端，客户端会自动识别国内 IP 与域名并直连（DIRECT），不会绕道海外，因此国内应用速度不受影响；只有误开了全局模式（Global）才会导致国内流量绕路变慢。',
  },
  {
    id: 'faq-05',
    category: '科学上网基础问题',
    question: '订阅链接（Subscription URL）是什么？为什么不能随便发给别人？',
    answer: '订阅链接是包含您个人账户鉴权 Token 与全部节点地址的配置接口。任何人拿到完整订阅 URL 都可以导入您的节点并消耗您的月度流量配额，严重时还会触发多 IP 并发风控封号。',
  },

  // 2. 科学上网排行榜问题
  {
    id: 'faq-06',
    category: '科学上网排行榜问题',
    question: '科学上网榜的“编辑推荐榜”和“客观条件排行”有什么区别？',
    answer: '编辑推荐榜包含本站唯一的商业主推品牌「边缘节点」，其首位展示与推广合作关系已在页面明确披露；客观条件排行则严格按已核验的月付入门价、年付折算价或每GB单价进行纯算术排序，绝不因商业合作篡改客观价格名次。',
    relatedHref: '/methodology/',
    isHot: true,
  },
  {
    id: 'faq-07',
    category: '科学上网排行榜问题',
    question: '为什么科学上网榜不直接给每家机场打“9.8分”或列出速度百分比？',
    answer: '在没有跨电信、联通、移动三大运营商统一硬件连续采样条件前，给机场打综合评分或虚构测速 Mbps 属于误导行为。本站仅展示可核验公开资料，未核验字段明确标为「待核验」。',
  },
  {
    id: 'faq-08',
    category: '科学上网排行榜问题',
    question: '页面顶部的动态仪表盘为什么标注“模拟演示 · 非真实监测数据”？',
    answer: '该仪表盘用于直观展示超跑级交互体验与波形动效，数值为连续平滑演示动画，不代表边缘节点或任何一家收录机场的真实测速与延迟结果。',
  },
  {
    id: 'faq-09',
    category: '科学上网排行榜问题',
    question: '如何阅读榜单上的“部分字段待核验”标记？',
    answer: '当某家机场的退款政策、精确流量倍率或底层协议列表未能从一手官方渠道直接核实时，本站绝不编造填满，而是保留「待核验」标记提醒您在下单结算页二次确认。',
  },
  {
    id: 'faq-10',
    category: '科学上网排行榜问题',
    question: '本站一共收录了多少家机场？会不会有未披露的隐形次推？',
    answer: '本站严格收录 12 家机场品牌：仅「边缘节点」为全站唯一主推品牌，其余 11 家均为普通收录，明确不设次推。',
    relatedHref: '/brands/',
  },

  // 3. 机场推荐榜问题
  {
    id: 'faq-11',
    category: '机场推荐榜问题',
    question: '2026机场推荐榜和2027机场推荐榜的主要筛选逻辑有何变化？',
    answer: '2026 榜单侧重归档百元轻量年付小包与标准月付基准价；2027 榜单在此基础上进一步强调 IPLC/IEPL 专线渗透率、1x 流量倍率透明度、VLESS/Hysteria2 现代协议兼容以及 AI 工具节点可用性。',
    relatedHref: '/rankings/2027-jichang/',
  },
  {
    id: 'faq-12',
    category: '机场推荐榜问题',
    question: '如果我的月预算只有 15 元左右，机场推荐榜里应该看哪个专题？',
    answer: '建议直接进入「便宜机场推荐榜」或使用「价格区间筛选器」设置月付上限为 15 元，系统会按公开月付最低入门价客观升序展示可选项（如光年梯参考入门档、快狸、可信云等）。',
    relatedHref: '/rankings/pianyi-jichang/',
  },
  {
    id: 'faq-13',
    category: '机场推荐榜问题',
    question: '为什么同一家机场在不同城市的推荐评价差异很大？',
    answer: '中国大陆电信、联通、移动三大运营商以及不同省份的国际出口与国内 BGP 入口互联策略差异明显。他人所在城市的测速不能直接等同于您本地宽带的实际体验。',
  },
  {
    id: 'faq-14',
    category: '机场推荐榜问题',
    question: '多设备同时在线的用户看机场推荐榜时要优先看什么指标？',
    answer: '应优先核对「设备限制」字段。同时持有电脑、手机、平板的用户建议锁定明确标注「不限同时在线设备数（限个人合理使用）」的品牌，例如边缘节点、极连云、大佬云等。',
  },
  {
    id: 'faq-15',
    category: '机场推荐榜问题',
    question: '机场推荐榜中带有 rel="sponsored" 的链接是什么意思？',
    answer: '这是遵循 Google Search Central 规范对商业推广合作链接进行的合规属性标注，确保搜索引擎与用户清晰知晓本站与唯一主推品牌「边缘节点」之间的商业推广关系。',
  },

  // 4. 梯子推荐榜问题
  {
    id: 'faq-16',
    category: '梯子推荐榜问题',
    question: '新手第一次用“梯子”，买机场和买海外商业 VPN 哪个更容易上手？',
    answer: '海外商业 VPN 提供一键官方客户端但国内跨境抗干扰与分流灵活性较弱；机场需要多一步“下载 Clash Verge Rev 或 Shadowrocket 并粘贴订阅链接”的操作，但一旦导入成功，日常自动化体验与性价比明显更高。',
    relatedHref: '/rankings/tizi-tuijian/',
  },
  {
    id: 'faq-17',
    category: '梯子推荐榜问题',
    question: '“好用梯子推荐榜”为什么强调先月付试水？',
    answer: '新手首次配置尚未完全熟悉客户端与本地宽带兼容性，先买 1 个月小额月付把单次试错成本控制在 ¥10–¥24 元之间，是最稳妥的入门策略。',
    relatedHref: '/rankings/haoyong-tizi/',
  },
  {
    id: 'faq-18',
    category: '梯子推荐榜问题',
    question: '梯子购买后一定要在手机和电脑上分别买两份吗？',
    answer: '不需要。只要选择支持多平台通用订阅且允许 3 台以上或不限设备并发的机场，同一份订阅链接可以同时导入您的 Windows/macOS 电脑与 iOS/Android 手机。',
  },
  {
    id: 'faq-19',
    category: '梯子推荐榜问题',
    question: '市面上宣传“永久不限流量、几块钱一年”的梯子可信吗？',
    answer: '不符合物理带宽成本规律。IPLC/IEPL 跨境带宽按月采购且成本固定，明显低于行业合理成本线的极低价通常伴随严重超售、高丢包或短周期停服风险。',
  },
  {
    id: 'faq-20',
    category: '梯子推荐榜问题',
    question: '只用浏览器查资料，需要开软路由当全屋梯子吗？',
    answer: '不需要。仅个人电脑与手机使用时，在终端安装 Clash Verge Rev 或 Shadowrocket 即可；只有智能电视、游戏主机等无法安装代理 App 的设备才需要考虑软路由方案。',
  },

  // 5. 机场套餐与价格问题
  {
    id: 'faq-21',
    category: '机场套餐与价格问题',
    question: '怎么计算一个机场套餐的真实“每GB流量成本”？',
    answer: '计算公式为：套餐实付价格 ÷（标称月流量 ÷ 节点流量倍率）。例如 120GB 套餐售价 ¥22 且全节点 1x 倍率，则每GB成本为 ¥0.183/GB；若常用节点为 2x 倍率，实际可用流量减半为 60GB，真实单价翻倍至 ¥0.367/GB。',
    relatedHref: '/tools/cost-per-gb/',
    isHot: true,
  },
  {
    id: 'faq-22',
    category: '机场套餐与价格问题',
    question: '为什么新手第一次买机场强烈建议先选月付，而不是直接年付？',
    answer: '以 ¥96–¥108/年的轻量年付对比 ¥22/月的标准月付，年付回本周期接近 5 个月。前 4 个月内若遇到本地宽带不兼容或线路波动，年付用户将承担更高的预付资金沉没风险。',
    relatedHref: '/tools/billing-compare/',
  },
  {
    id: 'faq-23',
    category: '机场套餐与价格问题',
    question: '一次性不限时流量包适合作为主力长期使用吗？',
    answer: '通常不适合重度用户。一次性包（如 ¥100/100GB）单价约 ¥1.00/GB，远高于周期月付的 ¥0.15–¥0.25/GB；它更适合月消耗极低的用户或作为主力断线时的跨年冷备救援包。',
    relatedHref: '/rankings/onetime-jichang/',
  },
  {
    id: 'faq-24',
    category: '机场套餐与价格问题',
    question: '大流量套餐（500GB/600GB）标称每GB单价更低，普通人买它划算吗？',
    answer: '不划算。周期套餐月底未用完的流量会自动清零，如果您每月实际只用 80GB 却买了 ¥66/600GB 套餐，有效消费单价高达 ¥0.825/GB，反而比 ¥22/120GB 套餐贵三倍以上。',
    relatedHref: '/research/bianyuan-jiedian-and-12-brands-economics/',
  },
  {
    id: 'faq-25',
    category: '机场套餐与价格问题',
    question: '新人优惠码（如 7 折或 8 折）在次月自动续费时还会生效吗？',
    answer: '不一定。部分优惠码仅限首次下单减免，次月续费将恢复 100% 原价。做长期预算规划时请一律以原始套餐标价为基准。',
  },

  // 6. 网络速度与稳定性问题
  {
    id: 'faq-26',
    category: '网络速度与稳定性问题',
    question: '如何判断一个机场是否稳定，而不是只看白天测速截图？',
    answer: '真正的稳定性检验窗口是每日 20:00–23:00 的晚高峰时段。白天空闲期即便普通直连 VPS 也能跑出高带宽，只有晚高峰依然保持低丢包与视频不缓冲才说明入口与跨境链路余量充足。',
  },
  {
    id: 'faq-27',
    category: '网络速度与稳定性问题',
    question: '机场节点在客户端里显示的“延迟多少毫秒（ms）”才算正常？',
    answer: '对于物理距离较近的香港节点，延迟通常在 30ms–80ms 之间较为理想；日本与新加坡节点常见在 60ms–130ms；美国西海岸节点因跨太平洋光缆物理距离，140ms–200ms 属于完全正常的物理极限区间。',
  },
  {
    id: 'faq-28',
    category: '网络速度与稳定性问题',
    question: '为什么测速显示延迟只有 40ms，打开网页却感觉很慢甚至超时？',
    answer: '客户端内置的 URL-Test 仅测量一次轻量 HTTP 握手延迟（Ping/RTT），不能完全反映带宽丢包率、DNS 解析耗时或目标网站对共享机房 IP 的人机验证拦截。',
  },
  {
    id: 'faq-29',
    category: '网络速度与稳定性问题',
    question: '遇到重大节假日或敏感时期，全线节点波动怎么办？',
    answer: '这是跨境代理行业的周期性常态。最可靠的应对方法是在客户端内提前配置「1 家主力专线机场 + 1 份不同入口的冷备一次性流量包」，主力波动时 10 秒内切换备用配置。',
  },
  {
    id: 'faq-30',
    category: '网络速度与稳定性问题',
    question: '观看 4K HDR 视频大概需要多少兆（Mbps）带宽和月流量？',
    answer: '流畅播放 4K 60fps 视频通常需要 25–40 Mbps 以上的稳定吞吐，每小时消耗流量约 5GB–8GB。高频观影用户建议通过本站「流量需求计算器」提前估算配额。',
    relatedHref: '/tools/traffic-calculator/',
  },

  // 7. 网络线路与协议问题
  {
    id: 'faq-31',
    category: '网络线路与协议问题',
    question: 'IPLC 和 IEPL 专线与普通 BGP 公网中转有什么本质区别？',
    answer: '普通 BGP 中转仅优化国内到中转入口的连接，出境段依然走拥塞的公共国际出口；IPLC（国际私有租用线路）与 IEPL（国际以太网专线）通过企业级内网点对点过境，晚高峰抗拥塞与低抖动能力显著更强。',
    relatedHref: '/rankings/iplc-jichang/',
    isHot: true,
  },
  {
    id: 'faq-32',
    category: '网络线路与协议问题',
    question: 'Shadowsocks、Trojan、VLESS-Reality 和 Hysteria2 协议有什么差异？',
    answer: 'SS 轻量低耗；Trojan 伪装成标准 TLS HTTPS 流量；VLESS-Reality 无需自建域名证书即可借用高信誉站点 TLS 指纹；Hysteria2 基于 QUIC UDP 加速，擅长高丢包弱网但部分校园网可能对 UDP 限速。',
    relatedHref: '/guides/clash-shadowrocket-singbox-client-selection/',
  },
  {
    id: 'faq-33',
    category: '网络线路与协议问题',
    question: '节点名称后面标注的 [1x]、[2x]、[0.5x] 倍率是什么意思？',
    answer: '代表流量扣费系数。使用 2x 节点下载 1GB 文件会在后台扣除 2GB 套餐配额；使用 0.5x 节点仅扣除 0.5GB；1x 全节点则按真实消耗 1:1 透明扣费。',
    relatedHref: '/tools/multiplier-calculator/',
  },
  {
    id: 'faq-34',
    category: '网络线路与协议问题',
    question: '什么是“原生 IP”或“双 ISP 住宅出口”？普通用户必须买吗？',
    answer: '原生/双 ISP IP 指被目标地区运营商数据库识别为当地家庭或商业宽带的 IP 段，在访问 TikTok、流媒体或高风控 AI 平台时更不容易触发验证码；纯查资料或普通开发用户使用标准专线机房节点即可。',
  },
  {
    id: 'faq-35',
    category: '网络线路与协议问题',
    question: '为什么有些老旧客户端导入 VLESS 或 Hysteria2 节点后无法连接？',
    answer: '因为原版 Clash 内核早已停更，不支持 VLESS-Reality 与 Hysteria2 新协议。必须更换为基于 Mihomo、Xray-core 或 Sing-box 内核的现代客户端。',
  },

  // 8. AI网络使用问题
  {
    id: 'faq-36',
    category: 'AI网络使用问题',
    question: '使用 ChatGPT、Claude 或 Gemini 时，为什么不能选香港节点？',
    answer: '绝大多数海外主流大模型服务商对香港地区 IP 实施严格的区域访问限制。使用 AI 工具时请务必在客户端内将节点切换至日本、新加坡、台湾或美国等支持地区。',
    relatedHref: '/rankings/ai-jichang/',
    isHot: true,
  },
  {
    id: 'faq-37',
    category: 'AI网络使用问题',
    question: '为什么使用 AI 编程工具（Cursor / Claude）时频繁掉登录或弹人机验证？',
    answer: '常见原因是客户端开启了“极短间隔自动测速切换（URL-Test）”，导致短时间内出口 IP 在日本、新加坡、美国之间反复横跳触发风控。建议将 AI 策略组设为手动固定单地区节点。',
  },
  {
    id: 'faq-38',
    category: 'AI网络使用问题',
    question: '高频使用 AI 对话和代码补全，每月大概消耗多少机场流量？',
    answer: '纯文本与代码接口请求的数据量极小，即使全天高强度开发，月均 AI 流量消耗通常也仅在 10GB–30GB 之间，选择百元级轻量年付或 100GB 标准月付已绰绰有余。',
  },
  {
    id: 'faq-39',
    category: 'AI网络使用问题',
    question: '浏览器能打开 ChatGPT，为什么本地终端的 Python SDK 或 Git 还是连不上？',
    answer: '因为浏览器读取了“系统代理”，而命令行终端默认不走 HTTP 系统代理。请在 Clash Verge Rev 或 Mihomo Party 中开启「TUN 虚拟网卡模式」以接管终端底层流量。',
  },
  {
    id: 'faq-40',
    category: 'AI网络使用问题',
    question: '12 家收录机场中哪些品牌明确标注支持 AI 解锁？',
    answer: '边缘节点、极连云、光年梯、大佬云、闪电鼠等 12 家收录品牌在公开资料中均提及支持 ChatGPT 等主流 AI 服务解锁，具体可用性受节点地区与实时 IP 负载影响。',
  },

  // 9. 客户端使用问题
  {
    id: 'faq-41',
    category: '客户端使用问题',
    question: 'Windows 和 macOS 桌面端目前最推荐用哪款科学上网客户端？',
    answer: '推荐基于 Mihomo 内核仍在活跃维护的 Clash Verge Rev 或 Mihomo Party，资源占用低、支持 TUN 模式与自定义规则覆写；偏向 VLESS/Xray 生态的用户也可选用新版 v2rayN。',
    relatedHref: '/tools/client-compatibility/',
  },
  {
    id: 'faq-42',
    category: '客户端使用问题',
    question: 'iPhone / iPad 端使用 Shadowrocket（小火箭）需要注意什么？',
    answer: '由于国区 App Store 下架，需使用非大陆区 Apple ID 购买正版。切勿在系统 iCloud 设置中登录来历不明的“免费共享账号”，以免被远程锁机造成财产损失。',
  },
  {
    id: 'faq-43',
    category: '客户端使用问题',
    question: '什么是客户端里的 Fake-IP 模式？为什么 ping 域名会返回 198.18.0.x？',
    answer: 'Fake-IP 通过在本地分配 198.18.0.0/16 保留网段映射域名，将真实 DNS 解析推迟到海外节点完成，从而彻底防止本地 DNS 污染并降低首包延迟。ping 返回 198.18.x.x 是正常机制，不代表真实远程延迟。',
  },
  {
    id: 'faq-44',
    category: '客户端使用问题',
    question: 'Android 手机锁屏后代理总是自动断开怎么办？',
    answer: '请在手机系统“电池优化”中将 Clash Meta for Android 或 v2rayNG 设为“不受限制 / 允许后台运行”，并在多任务界面锁定应用卡片以防被系统省电策略清理。',
  },
  {
    id: 'faq-45',
    category: '客户端使用问题',
    question: '可以使用网上随便搜到的“免费在线订阅转换网页”吗？',
    answer: '不建议。将包含个人鉴权 Token 的订阅链接粘贴到未知第三方网站，存在订阅地址被后台记录盗刷流量的风险。应优先使用客户端原生支持的订阅格式。',
  },

  // 10. 机场购买及风险问题
  {
    id: 'faq-46',
    category: '机场购买及风险问题',
    question: '机场买完后如果发现与本地宽带不兼容，一般能无条件退款吗？',
    answer: '绝大多数机场因虚拟流量与订阅密钥一旦生成即可被提取，不支持无条件全额退款（本站数据库已如实将各品牌退款政策标为待核验或注明限制）。因此首单务必选择最小月付测试。',
  },
  {
    id: 'faq-47',
    category: '机场购买及风险问题',
    question: '如何通过“主力 + 冷备”双机场方案把断网风险降到最低？',
    answer: '日常主力使用稳定 IPLC 专线月付，同时花 ¥100 左右配置一份不限时一次性流量包导入同一客户端作为冷备配置文件。主力临时维护时 10 秒即可切换恢复联网。',
  },
  {
    id: 'faq-48',
    category: '机场购买及风险问题',
    question: '使用 USDT 加密货币购买小额月付套餐划算吗？',
    answer: '通常不划算。购买 ¥15–¥22 元的小额月付时，链上转账固定的 Gas 手续费可能占订单金额的 15%–30%，建议将网关手续费一并计入真实成本考量。',
  },
  {
    id: 'faq-49',
    category: '机场购买及风险问题',
    question: '为什么不建议同时在第三方平台购买合租的“共享机场账号”？',
    answer: '共享合租账号不仅面临他人瞬时跑光流量、修改密码的风险，且高频跨省市并发 IP 极易触发机场反滥用风控导致账号直接被封禁。',
  },
  {
    id: 'faq-50',
    category: '机场购买及风险问题',
    question: '本站提供的实用计算器和筛选器会收集我的账号或订阅吗？',
    answer: '不会。本站为纯静态站点，全部 8 款实用工具均在浏览器本地执行计算，绝不要求、不收集、不传输任何订阅 URL、账号或密码。',
    relatedHref: '/privacy/',
  },

  // 11. 品牌专属问题
  {
    id: 'faq-51',
    category: '品牌专属问题',
    question: '边缘节点（EdgeNova）作为科学上网榜唯一主推品牌，核心优势是什么？',
    answer: '边缘节点公开披露全线采用 IPLC 国际私有专线骨干网、全节点统一 1x 流量倍率且个人合理使用下不限同时在线设备数，同时提供 ¥22/月、¥108/年与 ¥100 一次性不限时三种计费形态。',
    relatedHref: '/brands/bianyuan-jiedian/',
    isHot: true,
  },
  {
    id: 'faq-52',
    category: '品牌专属问题',
    question: '边缘节点的 ¥108/年 限时年付套餐适合重度看 4K 视频的用户吗？',
    answer: '不适合。该年付套餐每月提供 45GB 重置流量，专为轻度查阅、AI 对话与备用场景设计；高频 4K 观影用户建议选择标准月付或更大流量梯度套餐。',
  },
  {
    id: 'faq-53',
    category: '品牌专属问题',
    question: '极连云与云界线在 500GB 以上大流量月付档位上有什么区别？',
    answer: '极连云主打 IPLC/IEPL 专线与 Trojan 协议（L3 Ultra ¥65.5/500GB，明确不限设备）；云界线提供御云高级版 ¥66/600GB 及一次性包，但部分协议与倍率细节尚标为待核验。',
    relatedHref: '/tools/compare/',
  },
  {
    id: 'faq-54',
    category: '品牌专属问题',
    question: '光年梯、快狸、可信云这几家低门槛入门品牌选购时要注意什么？',
    answer: '这三家入门月付参考门槛较低（¥5.18–¥15 区间），非常适合低成本月付试水；但需留意运营观察期、优惠续费原价差异以及部分尚未公开披露的退款与并发条款。',
  },
  {
    id: 'faq-55',
    category: '品牌专属问题',
    question: '大佬云、环球梯、闪电鼠提供的 ¥96/年 轻量包适合什么场景？',
    answer: '这类百元年付小包折合 ¥8/月（每月约 60GB），适合已经在单月月付中验证过本地宽带兼容性、且全年保持轻度固定用量的用户。',
  },

  // 12. 网络故障排查问题
  {
    id: 'faq-56',
    category: '网络故障排查问题',
    question: '导入订阅后所有节点均显示 Timeout（超时），最常见的本地原因是什么？',
    answer: '第一检查电脑或手机的系统时间与标准网络时间误差是否超过 60 秒（TLS/Trojan/VLESS 对时间戳极度敏感）；第二确认是否同时开启了多个代理软件或浏览器残留代理插件产生端口冲突。',
  },
  {
    id: 'faq-57',
    category: '网络故障排查问题',
    question: '订阅链接点击“更新订阅”失败提示网络错误怎么办？',
    answer: '部分机场主控面板域名可能受本地 DNS 干扰，可尝试先开启客户端内现有可用节点再更新订阅，或登录机场最新发布的备用面板地址复制新订阅链接。',
  },
  {
    id: 'faq-58',
    category: '网络故障排查问题',
    question: '切换节点后网页依然提示 ERR_NAME_NOT_RESOLVED 怎么办？',
    answer: '这是典型的本地 DNS 缓存污染或浏览器开启了独立“安全 DNS（DoH）”绕过了代理客户端。尝试关闭浏览器内置安全 DNS 并刷新本地 DNS 缓存后重连。',
  },
  {
    id: 'faq-59',
    category: '网络故障排查问题',
    question: '为什么月初流量刚重置没几天就突然显示耗尽？',
    answer: '常见原因包括：误开了全局模式导致国内网盘或视频走代理、在系统后台自动更新大型游戏或系统镜像未绕过代理，或订阅链接意外泄露给他人使用。',
  },
  {
    id: 'faq-60',
    category: '网络故障排查问题',
    question: '向机场客服提交故障工单时应该附带哪些信息最有效？',
    answer: '应写明客户端名称与内核版本、本地宽带运营商与省份、具体超时的节点名称及发生时段，并附上脱敏后的报错日志（切勿在工单截图或文本中泄露完整订阅 Token）。',
  },
];
