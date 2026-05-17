export const stages = [
  { id: "preparation", name: "准备期", desc: "了解流程、预算规划" },
  { id: "design", name: "设计期", desc: "找设计师、确定方案" },
  { id: "construction", name: "施工中", desc: "水电泥瓦、木作油漆" },
  { id: "soft", name: "软装阶段", desc: "家具家电、窗帘灯具" },
  { id: "moved", name: "已入住", desc: "维护保养、局部改造" },
];

export const navItems = [
  { name: "首页", href: "/" },
  { name: "装修百科", href: "/baike" },
  { name: "灵感图库", href: "/gallery" },
  { name: "材料选购", href: "/material" },
  { name: "服务商目录", href: "/service" },
  { name: "预算工具", href: "/budget" },
  { name: "社区问答", href: "/community" },
];

export const quickEntries = [
  { title: "装修百科", desc: "200+ 于都本地装修知识", href: "/baike", color: "bg-blue-50 text-blue-700" },
  { title: "灵感图库", desc: "100+ 本地实景案例", href: "/gallery", color: "bg-amber-50 text-amber-700" },
  { title: "材料选购", desc: "建材价格透明对比", href: "/material", color: "bg-emerald-50 text-emerald-700" },
  { title: "服务商目录", desc: "50+ 认证装修公司", href: "/service", color: "bg-rose-50 text-rose-700" },
];

export const hotMaterials = [
  { name: "东鹏瓷砖 YD8001", price: "¥88/㎡", trend: "up", shop: "乐都建材市场", tags: ["防滑", "低吸水率"] },
  { name: "立邦抗甲醛乳胶漆", price: "¥358/桶", trend: "stable", shop: "上欧建材城", tags: ["零VOC", "耐擦洗"] },
  { name: "九牧智能马桶", price: "¥2199", trend: "down", shop: "东部商贸城", tags: ["即热", "抗菌"] },
  { name: "大王椰防潮板材", price: "¥165/张", trend: "up", shop: "乐都建材市场", tags: ["防潮", "E0级"] },
];

export const topServices = [
  { name: "艺之峰装饰", rating: 4.8, reviews: 45, type: "全包/整装", tags: ["老房翻新", "现代简约"] },
  { name: "于都名匠家装", rating: 4.7, reviews: 32, type: "半包/全包", tags: ["新中式", "别墅"] },
  { name: "独立设计师·李薇", rating: 4.9, reviews: 18, type: "纯设计", tags: ["奶油风", "小户型"] },
  { name: "陈工长施工队", rating: 4.6, reviews: 56, type: "施工", tags: ["回南天工艺", "水电"] },
];

export const galleryCases = [
  { id: 1, title: "金融中心 102㎡ 现代简约", style: "现代简约", area: "102㎡", community: "金融中心", image: "/cases/1.jpg", tags: ["三房", "白色系", "收纳"] },
  { id: 2, title: "嘉福尊品 127㎡ 新中式", style: "新中式", area: "127㎡", community: "嘉福尊品", image: "/cases/2.jpg", tags: ["四房", "实木", "屏风"] },
  { id: 3, title: "时代南郡 89㎡ 奶油风", style: "奶油风", area: "89㎡", community: "时代南郡", image: "/cases/3.jpg", tags: ["两房", "弧形", "柔光砖"] },
  { id: 4, title: "金融中心 115㎡ 轻奢", style: "轻奢", area: "115㎡", community: "金融中心", image: "/cases/4.jpg", tags: ["三房", "大理石", "金属"] },
  { id: 5, title: "贡江雅苑 95㎡ 日式原木", style: "日式原木", area: "95㎡", community: "贡江雅苑", image: "/cases/5.jpg", tags: ["三房", "榻榻米", "白橡木"] },
  { id: 6, title: "嘉福尊品 130㎡ 现代简约", style: "现代简约", area: "130㎡", community: "嘉福尊品", image: "/cases/6.jpg", tags: ["四房", "无主灯", "微水泥"] },
];

export const budgetShares = [
  { area: "102㎡", type: "全包", total: "13.8万", city: "于都", style: "现代简约", date: "2026-04" },
  { area: "127㎡", type: "半包", total: "9.6万", city: "于都", style: "新中式", date: "2026-03" },
  { area: "89㎡", type: "全包", total: "11.2万", city: "于都", style: "奶油风", date: "2026-05" },
  { area: "115㎡", type: "整装", total: "18.5万", city: "于都", style: "轻奢", date: "2026-02" },
];

export const hotQuestions = [
  { id: 1, title: "于都卫生间防水一般做多高？", answers: 8, views: 1240, tag: "施工问题" },
  { id: 2, title: "回南天贴瓷砖要注意什么？", answers: 12, views: 3560, tag: "于都气候" },
  { id: 3, title: "于都哪家装修公司口碑好？", answers: 15, views: 8900, tag: "本地推荐" },
  { id: 4, title: "102㎡三房水电改造大概多少钱？", answers: 6, views: 2100, tag: "预算咨询" },
];

export const baikeCategories = [
  {
    stage: "前期准备",
    items: ["装修流程总览", "预算规划", "合同签订注意事项", "于都装修吉日", "物业报建流程"],
  },
  {
    stage: "设计阶段",
    items: ["户型改造原则", "于都金融中心102㎡方案", "采光设计", "收纳规划", "色彩搭配"],
  },
  {
    stage: "施工阶段",
    items: ["水电改造", "防水施工", "瓷砖铺贴", "木工吊顶", "油漆涂刷", "于都梅雨季施工指南"],
  },
  {
    stage: "入住维护",
    items: ["甲醛治理", "回南天墙面保养", "一楼防潮方案", "家电选购", "软装搭配"],
  },
];

export const materialCategories = [
  {
    name: "硬装主材",
    children: [
      { name: "瓷砖", icon: "grid" },
      { name: "地板", icon: "layers" },
      { name: "涂料", icon: "paintbrush" },
      { name: "卫浴", icon: "droplets" },
      { name: "定制柜", icon: "box" },
      { name: "门窗", icon: "door-open" },
    ],
  },
  {
    name: "软装家电",
    children: [
      { name: "灯具", icon: "lightbulb" },
      { name: "窗帘", icon: "panel-top" },
      { name: "家具", icon: "sofa" },
      { name: "家电", icon: "tv" },
    ],
  },
];

export const services = [
  { id: 1, name: "艺之峰装饰", type: "施工服务", subtype: "全包/整装", rating: 4.8, reviews: 45, years: 8, team: 35, certified: true, tags: ["老房翻新", "现代简约", "回南天工艺保障"], address: "于都县贡江镇福熙城", priceRange: "1200-1800元/㎡" },
  { id: 2, name: "于都名匠家装", type: "施工服务", subtype: "半包/全包", rating: 4.7, reviews: 32, years: 12, team: 50, certified: true, tags: ["新中式", "别墅", "大户型"], address: "于都县上欧建材城A区", priceRange: "1000-1600元/㎡" },
  { id: 3, name: "李薇设计工作室", type: "设计服务", subtype: "纯设计", rating: 4.9, reviews: 18, years: 5, team: 3, certified: true, tags: ["奶油风", "小户型", "收纳设计"], address: "于都县金融中心写字楼", priceRange: "80-150元/㎡" },
  { id: 4, name: "陈工长施工队", type: "施工服务", subtype: "半包", rating: 4.6, reviews: 56, years: 15, team: 12, certified: false, tags: ["回南天工艺", "水电", "性价比高"], address: "于都县乐都建材市场附近", priceRange: "600-900元/㎡" },
  { id: 5, name: "衍界装饰", type: "施工服务", subtype: "全包/半包", rating: 4.8, reviews: 28, years: 6, team: 28, certified: true, tags: ["现代简约", "轻奢", "全屋定制"], address: "万达广场后面水云南苑C-77", priceRange: "970-1200元/㎡" },
];

export const budgetItems = [
  { category: "设计费", ratio: 0.04, desc: "按面积计费" },
  { category: "拆除改造", ratio: 0.05, desc: "拆墙、砌墙、清运" },
  { category: "水电工程", ratio: 0.10, desc: "全屋水电、开关插座" },
  { category: "泥瓦工程", ratio: 0.12, desc: "防水、贴砖、找平" },
  { category: "木作工程", ratio: 0.10, desc: "吊顶、柜体、门套" },
  { category: "油漆工程", ratio: 0.08, desc: "墙面、顶面涂刷" },
  { category: "主材", ratio: 0.28, desc: "瓷砖、地板、卫浴、门窗" },
  { category: "软装家电", ratio: 0.23, desc: "家具、灯具、窗帘、家电" },
];
