export interface CommunityQuestion {
  id: number;
  title: string;
  channel: string;
  author: string;
  date: string;
  views: number;
  likes: number;
  isHot: boolean;
  isReward: boolean;
  rewardAmount?: number;
  content: string;
  tags: string[];
  answers: {
    id: number;
    author: string;
    authorRole: string;
    isBest: boolean;
    likes: number;
    date: string;
    content: string;
  }[];
}

export const communityQuestions: CommunityQuestion[] = [
  {
    id: 1,
    title: "于都卫生间防水一般做多高？",
    channel: "施工问题",
    author: "装修小白",
    date: "2026-05-10",
    views: 3560,
    likes: 24,
    isHot: true,
    isReward: false,
    content: "最近准备装修，听说于都回南天特别潮，卫生间防水是不是要多做一点？淋浴区墙面需要做到多高？地面防水有什么特殊要求吗？",
    tags: ["防水", "卫生间", "于都适用"],
    answers: [
      {
        id: 101,
        author: "张工",
        authorRole: "资深监理",
        isBest: true,
        likes: 56,
        date: "2026-05-10",
        content: "于都卫生间防水建议：\n1. 淋浴区墙面至少做到1.8米高，如果预算允许建议做到2.2米（到顶最好）；\n2. 干区墙面做到0.3米即可；\n3. 地面防水要翻上墙面至少30cm形成防水坝；\n4. 门槛石下方必须做止水坎，这是漏水高发区；\n5. 建议刷3遍防水（于都梅雨季建议多刷一遍）；\n6. 闭水试验必须做满48小时，且要到楼下确认无渗漏。",
      },
      {
        id: 102,
        author: "陈工长",
        authorRole: "资深工长",
        isBest: false,
        likes: 32,
        date: "2026-05-11",
        content: "补充一点：于都回南天期间（2-3月）不建议做防水，基层潮湿会影响防水涂料附着力。最好选在4月以后或9-11月施工。",
      },
    ],
  },
  {
    id: 2,
    title: "回南天贴瓷砖要注意什么？",
    channel: "施工问题",
    author: "准备开工",
    date: "2026-05-08",
    views: 2890,
    likes: 18,
    isHot: true,
    isReward: false,
    content: "我家打算3月份开工，正好是回南天。泥工师傅说可以贴砖，但我担心会不会有什么问题？于都的业主们有回南天贴砖的经验吗？",
    tags: ["回南天", "瓷砖", "泥瓦", "于都适用"],
    answers: [
      {
        id: 201,
        author: "陈工长",
        authorRole: "资深工长",
        isBest: true,
        likes: 48,
        date: "2026-05-08",
        content: "回南天贴砖可以，但要注意以下几点：\n1. 瓷砖胶必须使用C2型（增强型），普通水泥砂浆在潮湿环境粘结力下降；\n2. 铺贴后养护时间延长至72小时以上（正常48小时）；\n3. 勾缝建议用美缝剂，不要用白水泥（白水泥回南天极易发霉变黑）；\n4. 贴砖当天关闭门窗，避免潮气进入；\n5. 全屋准备除湿机，湿度控制在70%以下最佳。",
      },
    ],
  },
  {
    id: 3,
    title: "于都哪家装修公司口碑好？",
    channel: "本地推荐",
    author: "首套房业主",
    date: "2026-05-12",
    views: 8900,
    likes: 45,
    isHot: true,
    isReward: true,
    rewardAmount: 50,
    content: "房子在金融中心，102㎡三房，准备全包装修。看了几家装修公司，艺之峰、于都名匠、衍界装饰都有接触。有没有在这几家做过的业主分享一下真实体验？增项多不多？施工质量怎么样？",
    tags: ["装修公司", "于都", "口碑", "推荐"],
    answers: [
      {
        id: 301,
        author: "金融中心业主A",
        authorRole: "已入住业主",
        isBest: true,
        likes: 89,
        date: "2026-05-12",
        content: "我是金融中心102㎡，去年找的艺之峰全包，总价13.8万。说说真实感受：\n优点：项目经理比较负责，每周发工地照片；工人手艺还行，瓷砖贴得平整；增项控制在5%以内（主要是水电点位超了）。\n缺点：设计比较套路化，没有太多个性化；工期比合同约定晚了10天。\n总体：性价比可以，适合不想太操心的业主。",
      },
      {
        id: 302,
        author: "嘉福尊品业主",
        authorRole: "已入住业主",
        isBest: false,
        likes: 67,
        date: "2026-05-12",
        content: "我家127㎡找的于都名匠，做的半包+主材自购。设计师很专业，新中式风格还原度很高。半包9.6万，主材自己买花了8万左右。总预算控制得不错。建议如果预算充足且对设计有要求，可以选名匠。",
      },
      {
        id: 303,
        author: "时代南郡业主",
        authorRole: "已入住业主",
        isBest: false,
        likes: 45,
        date: "2026-05-13",
        content: "衍界装饰我家刚完工，130㎡现代简约，全包16.8万。创始人是设计师出身，审美在线，微水泥墙地一体的效果很惊艳。施工人员也比较规范，每天收工会打扫工地。就是价格比普通公司贵一点。",
      },
    ],
  },
  {
    id: 4,
    title: "102㎡三房水电改造大概多少钱？",
    channel: "预算交流",
    author: "预算紧张",
    date: "2026-05-14",
    views: 2100,
    likes: 12,
    isHot: false,
    isReward: false,
    content: "房子在于都金融中心，102㎡三房两厅一卫。装修公司报价水电改造1.5万，按点位算的，大概65个点位。这个价格合理吗？有没有懂行的帮忙看看？",
    tags: ["水电", "预算", "102㎡", "于都"],
    answers: [
      {
        id: 401,
        author: "张工",
        authorRole: "资深监理",
        isBest: true,
        likes: 38,
        date: "2026-05-14",
        content: "于都102㎡水电改造价格参考：\n1. 按点位算：普通点位约180-220元/个，65个点位总价约1.2-1.4万；\n2. 按面积算：约120-150元/㎡，102㎡总价约1.2-1.5万；\n3. 你报的1.5万/65个点位，平均230元/点，稍微偏高但如果在合理范围内（看是否包含弱电、开关面板等）。\n建议：让装修公司列明细清单，包括每个点位的位置、用途。另外注意空开、配电箱是否包含在内。",
      },
      {
        id: 402,
        author: "陈工长",
        authorRole: "资深工长",
        isBest: false,
        likes: 22,
        date: "2026-05-14",
        content: "于都水电工费近年涨了，前两年120元/㎡就能做，现在要140-150了。如果用的是伟星管、熊猫线这种好材料，1.5万是正常价。如果材料一般，那就偏贵了。",
      },
    ],
  },
  {
    id: 5,
    title: "东鹏瓷砖YD8001于都哪家店最便宜？",
    channel: "材料咨询",
    author: "瓷砖选购中",
    date: "2026-05-13",
    views: 1560,
    likes: 15,
    isHot: false,
    isReward: false,
    content: "看上了东鹏YD8001这款柔光砖，跑了乐都建材市场和上欧建材城两家店，报价差不少。乐都店标价188/㎡说给6折，上欧店标价175/㎡说给5.8折。还有没有更优惠的渠道？",
    tags: ["瓷砖", "东鹏", "于都", "价格"],
    answers: [
      {
        id: 501,
        author: "乐都建材老板",
        authorRole: "商家",
        isBest: true,
        likes: 42,
        date: "2026-05-13",
        content: "作为行业内的人给你透露一下：\n1. 东鹏YD8001出厂价大概在标价的3.5-4折左右；\n2. 乐都店188标价6折=112.8/㎡，上欧店175标价5.8折=101.5/㎡；\n3. 实际上这款砖在于都的正常成交价在85-95/㎡之间（全包送货）；\n4. 建议多跑两家，东部商贸城也有东鹏店，三家对比砍价。\n5. 如果量大（全屋80㎡以上），可以直接找区域代理谈，有可能拿到80以下。",
      },
    ],
  },
  {
    id: 6,
    title: "一楼房子装修怎么防潮？",
    channel: "施工问题",
    author: "一楼业主",
    date: "2026-05-11",
    views: 3200,
    likes: 28,
    isHot: true,
    isReward: false,
    content: "买了于都老城区一楼的房子，以前租过一楼知道回南天有多难受。这次装修想彻底解决防潮问题，有没有过来人给点建议？地面、墙面、柜子都要注意什么？",
    tags: ["一楼", "防潮", "回南天", "于都适用"],
    answers: [
      {
        id: 601,
        author: "张工",
        authorRole: "资深监理",
        isBest: true,
        likes: 72,
        date: "2026-05-11",
        content: "一楼防潮是系统工程，必须地面墙面一起做：\n【地面】\n1. 地面下挖10-15cm，铺碎石垫层排水；\n2. 铺SBS防水卷材；\n3. 浇筑5cm细石混凝土保护层；\n4. 刷2遍防水涂料；\n5. 铺2cm保温板；\n6. 最后铺地砖（瓷砖首选，地板建议SPC石塑）。\n\n【墙面】\n1. 墙面刷防水腻子（N型）；\n2. 离地50cm范围内刷防水涂料；\n3. 使用防霉乳胶漆；\n4. 踢脚线用铝合金或石材。\n\n【柜体】\n1. 板材选防潮板（大王椰有专门系列）；\n2. 柜体底部留空或垫高15cm；\n3. 柜体背板与墙面留1-2cm缝隙通风。",
      },
      {
        id: 602,
        author: "一楼住户",
        authorRole: "已入住业主",
        isBest: false,
        likes: 45,
        date: "2026-05-12",
        content: "我家就是一楼，装修时地面做了防水+保温板，墙面刷到50cm，现在回南天地面完全不返潮。唯一的遗憾是当初没做除湿机预留管道，现在只能买移动除湿机。建议预埋除湿机排水管到卫生间。",
      },
    ],
  },
  {
    id: 7,
    title: "于都装修合同有什么陷阱要注意？",
    channel: "维权曝光",
    author: "合同小白",
    date: "2026-05-09",
    views: 4200,
    likes: 35,
    isHot: true,
    isReward: true,
    rewardAmount: 30,
    content: "明天就要签合同了，装修公司发来的报价单密密麻麻看不明白。求教各位大神，于都装修合同有哪些常见陷阱？增项一般出现在哪些环节？",
    tags: ["合同", "增项", "避坑", "于都"],
    answers: [
      {
        id: 701,
        author: "王律师",
        authorRole: "法律顾问",
        isBest: true,
        likes: 95,
        date: "2026-05-09",
        content: "签合同前务必注意以下8点：\n1. 材料必须写明品牌+型号+规格，不能只写『一线品牌』；\n2. 水电改造必须约定按点位还是按米算，单价多少；\n3. 增项超过合同总额5%需书面确认，否则可拒付；\n4. 付款建议3331（签约30%、水电30%、泥木30%、竣工10%）；\n5. 工期延期赔偿不低于合同总额0.1%/天；\n6. 保修：基础2年、防水5年、水电10年；\n7. 垃圾清运费谁承担要明确；\n8. 口头承诺必须写进合同附件。",
      },
      {
        id: 702,
        author: "被骗过的业主",
        authorRole: "已入住业主",
        isBest: false,
        likes: 68,
        date: "2026-05-10",
        content: "血泪教训！我家增项出了2万多：\n1. 水电点位超了20个，每个补220元；\n2. 瓷砖异形切割，斜铺每个加30元/㎡；\n3. 墙面找平说是额外项目，加了3000多；\n4. 垃圾清运一开始说包含，后来又说太远要加钱。\n一定要把这些写进合同！",
      },
    ],
  },
  {
    id: 8,
    title: "梅雨季可以刷乳胶漆吗？",
    channel: "施工问题",
    author: "着急入住",
    date: "2026-05-15",
    views: 1800,
    likes: 10,
    isHot: false,
    isReward: false,
    content: "房子在于都，本来计划5月底刷漆，但看天气预报接下来半个月都是雨。梅雨季刷乳胶漆会不会出问题？如果必须刷要注意什么？",
    tags: ["梅雨季", "乳胶漆", "油漆", "于都适用"],
    answers: [
      {
        id: 801,
        author: "李薇",
        authorRole: "独立设计师",
        isBest: true,
        likes: 34,
        date: "2026-05-15",
        content: "梅雨季刷漆风险较高，建议能避开尽量避开。如果工期紧张必须刷，注意以下几点：\n1. 湿度必须低于70%，高于80%绝对不要刷；\n2. 每遍腻子干透时间延长至2-3天（正常1天）；\n3. 开启除湿机或空调除湿模式，保持室内干燥；\n4. 关闭门窗施工，刷完也不要马上开窗通风（容易进潮气）；\n5. 底漆一定要用抗碱封闭底漆，防止基层返碱；\n6. 选择防霉型乳胶漆（如立邦抗霉系列）。",
      },
    ],
  },
];

export const communityChannels = [
  { name: "施工问题", slug: "shigong", count: 3, icon: "🔨" },
  { name: "设计讨论", slug: "sheji", count: 0, icon: "🎨" },
  { name: "材料咨询", slug: "cailiao", count: 2, icon: "🧱" },
  { name: "本地推荐", slug: "bendi", count: 1, icon: "📍" },
  { name: "预算交流", slug: "yusuan", count: 1, icon: "💰" },
  { name: "维权曝光", slug: "weiquan", count: 1, icon: "⚠️" },
];
