export type WorkshopPhase = "phase1" | "phase2";
export type WorkshopType = "standard" | "large-span" | "basement";

export interface WorkshopUnit {
  id: string;
  label: string;
  phase: WorkshopPhase;
  phaseLabel: string;
  deliveryDate: string;
  type: WorkshopType;
  typeLabel: string;
  floorsAbove: number;
  floorsBelow: number;
  heightMeters: number;
  footprint: string;
  aboveGroundArea: number;
  undergroundArea: number;
  totalArea: number;
  perFloorArea: number;
  structure: string;
  splitMode: string;
  recommendedFor: string;
  highlights: string[];
  image: string;
}

export const PARK_META = {
  brandName: "山东集优特智能产业园",
  englishName: "Shandong Jiyute Intelligent Industrial Park",
  developer: "山东集优特智能产业园有限公司",
  establishedDate: "2024年10月21日",
  registeredCapital: "5,000万元",
  legalRep: "谢学敏",
  address: "山东省德州市乐陵市杨安镇百味佳新村（滨德高速乐陵立交与248省道交汇处东侧）",
  shortAddress: "山东·德州·乐陵市杨安镇（滨德高速乐陵立交东侧）",
  hotlineDisplay: "400-800-XXXX（招商热线待替换）",
  hotlineCopyValue: "400-800-XXXX",
  siteAreaSqm: "74,162",
  siteAreaMu: "111.24",
  totalGfaSqm: "128,330.05",
  aboveGroundGfaSqm: "125,642.28",
  undergroundGfaSqm: "2,687.77",
  totalInvestment: "5亿元",
  constructionPeriod: "2025.12 – 2028.12",
  solarCapacity: "3MW",
  parkingTotal: 444,
  truckBays: 14,
  carBays: 416,
  envFacilityArea: "2,168.8",
  targetEnterprises: "30–45家",
  targetSmallProcessors: "150–220户",
};

export const HERO_METRICS = [
  { label: "总规划用地", value: "111.24", unit: "亩（74,162㎡）" },
  { label: "总建筑面积", value: "128,330", unit: "㎡" },
  { label: "标准化厂房", value: "16", unit: "栋（四层框架）" },
  { label: "屋顶分布式光伏", value: "3", unit: "MW 清洁供电" },
  { label: "计划总投资", value: "5.0", unit: "亿元" },
];

export const CLUSTER_FACTS = [
  {
    metric: "40%+",
    title: "全国香辛料市场份额",
    detail: "杨安镇是中国调味品协会命名的「中国调料第一城」，产品涵盖12大系列200余个品种。",
  },
  {
    metric: "300+",
    title: "本地调味品加工企业",
    detail: "集聚龙头骨干与高成长型加工企业，配套400余家贸易企业，形成「买全国、卖全国」全链条。",
  },
  {
    metric: "10分钟",
    title: "直达滨德高速乐陵立交",
    detail: "紧邻S248省道与高速出入口，20分钟车行圈覆盖乐陵市区与黄三角调味品产业新城。",
  },
  {
    metric: "444席",
    title: "全园机动及重卡停车位",
    detail: "含14个大型货车专用车位与416个小型车位，人货分流独立规划，保障大宗物料高效吞吐。",
  },
];

export const TARGET_TENANTS = [
  {
    tag: "本土扩产升级",
    title: "成长型调味品生产企业",
    desc: "满足香辛料精深加工、复合调味料、预制菜调料企业扩产需求，摆脱零散租厂与环保不达标掣肘。",
  },
  {
    tag: "京津冀产业承接",
    title: "外迁食品及包装配套企业",
    desc: "依托鲁西北区位与高速出入口优势，承接京津冀食品加工、包装辅料、仓储物流企业低成本规范落地。",
  },
  {
    tag: "作坊规范入园",
    title: "小微加工主体合规转型",
    desc: "为具备渠道与工艺经验的本地加工户提供可分割标准空间与集中排污配套，实现低门槛「拎包入驻」。",
  },
];

const PHASE_1_IDS = new Set(["2#", "3#", "4#", "5#", "9#", "10#", "11#", "12#"]);

function buildWorkshop(idNum: number): WorkshopUnit {
  const id = `${idNum}#`;
  const isPhase1 = PHASE_1_IDS.has(id);
  const phase: WorkshopPhase = isPhase1 ? "phase1" : "phase2";
  const phaseLabel = isPhase1 ? "一期 · 2026年11月交付" : "二期 · 2028年12月交付";
  const deliveryDate = isPhase1 ? "2025.12 – 2026.11" : "2026.09 – 2028.12";

  if (idNum === 12) {
    return {
      id,
      label: "12# 大跨度旗舰生产车间",
      phase,
      phaseLabel,
      deliveryDate,
      type: "large-span",
      typeLabel: "大跨度定制型",
      floorsAbove: 4,
      floorsBelow: 0,
      heightMeters: 22.8,
      footprint: "59.0m × 45.0m",
      aboveGroundArea: 10231.08,
      undergroundArea: 0,
      totalArea: 10231.08,
      perFloorArea: 2557.77,
      structure: "四层钢筋混凝土框架结构",
      splitMode: "支持整栋定制或按层分割（约2,557㎡/层）",
      recommendedFor: "自动化复合调味料产线、规模化预制菜调料中心、区域总部型制造企业",
      highlights: [
        "全园最大单栋建面 10,231.08㎡，45m 超宽进深适配大型连续化产线",
        "一期优先交付，2026年11月即可投产，抢占市场窗口期",
        "屋顶预留分布式光伏接入，直接享受低成本清洁生产电力",
      ],
      image: "./images/solar-green-park.jpg",
    };
  }

  if (idNum === 13) {
    return {
      id,
      label: "13# 含地下空间生产车间",
      phase,
      phaseLabel,
      deliveryDate,
      type: "basement",
      typeLabel: "含地下室功能型",
      floorsAbove: 4,
      floorsBelow: 1,
      heightMeters: 22.8,
      footprint: "59.0m × 33.0m",
      aboveGroundArea: 7635.08,
      undergroundArea: 1403.97,
      totalArea: 9039.05,
      perFloorArea: 1908.77,
      structure: "地上四层 + 地下一层混凝土框架",
      splitMode: "地上可分层分割（约1,908㎡/层），地下1,403.97㎡专属配套",
      recommendedFor: "需要恒温原料存储、发酵静置或地下设备管网的重度加工企业",
      highlights: [
        "独享 1,403.97㎡ 地下空间，适合原料阴凉储备或辅助动力设备布置",
        "地上四层 7,635.08㎡ 标准方正格局，生产、加工、仓储动线垂直闭环",
        "直连园区集中污水预处理管网，大幅节省单厂环保基建投入",
      ],
      image: "./images/workshop-standard.jpg",
    };
  }

  return {
    id,
    label: `${id} 标准化生产车间`,
    phase,
    phaseLabel,
    deliveryDate,
    type: "standard",
    typeLabel: "四层标准型",
    floorsAbove: 4,
    floorsBelow: 0,
    heightMeters: 22.8,
    footprint: "59.0m × 33.0m",
    aboveGroundArea: 7635.08,
    undergroundArea: 0,
    totalArea: 7635.08,
    perFloorArea: 1908.77,
    structure: "四层钢筋混凝土框架结构",
    splitMode: "按幢整租或按层灵活分割（单层约1,908㎡，最小可切分组合）",
    recommendedFor: "香辛料精选加工、复合调料分装、食品包装辅料、中小微合规升级商户",
    highlights: [
      "59m × 33m 方正大柱网，空间利用率高，支持「生产+仓储」一体化布局",
      "水电、排污管网预留到位，中小微企业可低固定资产投入「拎包入驻」",
      "紧邻园区主干货运通道与大型货车泊位，装卸周转高效顺畅",
    ],
    image: "./images/workshop-standard.jpg",
  };
}

export const WORKSHOPS: WorkshopUnit[] = Array.from({ length: 16 }, (_, i) =>
  buildWorkshop(i + 1)
);

export const PAIN_VS_SOLUTION = [
  {
    dimension: "生产用能成本",
    traditional: "零散工业用电单价高，峰谷电价波动大，夏季空调与冷链能耗负担重。",
    jiyoute: "车间屋顶建设 3MW 分布式光伏发电系统，自发自用、余电上网，直接压降企业综合用电成本。",
  },
  {
    dimension: "环保排污合规",
    traditional: "单厂自建污水处理站与固废暂存间投资动辄数十万，运维专业度不足易停产整改。",
    jiyoute: "园区统一配建 2,168.8㎡ 污水设备间与垃圾收集站，集中预处理与规范转运，入园即合规。",
  },
  {
    dimension: "厂房空间与扩产",
    traditional: "村镇作坊层高不足、荷载受限，扩产需重新拿地建厂，固定资产沉淀重、周期长。",
    jiyoute: "16 栋 22.8m 高标准四层框架厂房，可按幢按层灵活分割，轻资产「拎包入驻」快速投产。",
  },
  {
    dimension: "物流与产业协同",
    traditional: "重卡进出村道拥堵，上下游包装、检测、仓储分散在镇区各处，沟通履约成本高。",
    jiyoute: "紧邻滨德高速立交与 S248 省道，配 14 个大型货车泊位，上下游 30–45 家企业集聚协同。",
  },
];

export const ENTERPRISE_TIERS = [
  {
    id: "micro",
    label: "500–2,000㎡ · 小微规范入园",
    headline: "告别作坊散乱制约，低门槛实现合规扩产",
    spacePlan: "推荐选择一期标准车间单层分割单元（约 500–1,908㎡）",
    benefits: [
      "免除自建污水处理站高额前期投入，直接接入园区集中预处理管网",
      "共享 444 个全园车位与大型货车装卸区，原料进出与发货效率倍增",
      "可依托杨安镇成熟贸易渠道与电商集群，规范资质后承接商超/餐饮大单",
    ],
  },
  {
    id: "growth",
    label: "2,000–7,600㎡ · 成长型分层扩产",
    headline: "生产、检测、仓储垂直一体，精准匹配爬坡节奏",
    spacePlan: "推荐选择标准车间 2–4 层组合或半栋/整栋（7,635.08㎡）",
    benefits: [
      "底层设重型原料处理与成品出库，楼上布局洁净调配与自动化包装线",
      "优先享受 3MW 屋顶光伏清洁绿电供给，长期降低单位产品能耗成本",
      "一期 2#-5#、9#-12# 车间 2026 年 11 月交付，不耽误旺季扩产档期",
    ],
  },
  {
    id: "flagship",
    label: "7,600㎡+ · 龙头整栋定制",
    headline: "12# 大跨度与 13# 地下空间，承载区域总部级智造中心",
    spacePlan: "推荐 12# 大跨度车间（10,231.08㎡）或 13# 含地下室车间（9,039.05㎡）",
    benefits: [
      "59m × 45m 超宽平面或 1,403.97㎡ 地下阴凉储备区，适配连续化大型产线",
      "支持二期（2026.09–2028.12）提前介入工艺管网与专属荷载预留",
      "依托「中国调料第一城」集聚效应，辐射京津冀与全国餐饮供应链客户",
    ],
  },
];

export const GALLERY_ITEMS = [
  {
    id: "aerial-1",
    title: "园区总体鸟瞰效果",
    subtitle: "111.24 亩规整工业用地 · 16 栋标准车间矩阵排布",
    src: "./images/aerial-main.jpg",
  },
  {
    id: "workshop-std",
    title: "四层标准化生产车间",
    subtitle: "59m × 33m 大柱网 · 建筑高度 22.8m · 可按层灵活分割",
    src: "./images/workshop-standard.jpg",
  },
  {
    id: "solar-park",
    title: "3MW 屋顶光伏与绿色园区",
    subtitle: "清洁电力自发自用 + 集中式污水与固废环保站",
    src: "./images/solar-green-park.jpg",
  },
];

export const MILESTONES = [
  {
    date: "2025年12月",
    phase: "项目正式开工",
    detail: "启动一期 2#-5#、9#-12# 共 8 栋标准化生产车间主体与基础管网施工。",
  },
  {
    date: "2026年09月",
    phase: "二期工程启动",
    detail: "全面开工 1#、6#-8#、13#-16# 车间及污水设备间、垃圾收集站与 3MW 屋顶光伏。",
  },
  {
    date: "2026年11月",
    phase: "一期 8 栋竣工交付",
    detail: "含 12# 大跨度旗舰车间在内的一期厂房达到企业入驻条件，开启首批投产。",
  },
  {
    date: "2028年12月",
    phase: "全园全面建成投产",
    detail: "16 栋车间（128,330.05㎡）与环保能源配套全面投运，形成完整调味品智造集群。",
  },
];
