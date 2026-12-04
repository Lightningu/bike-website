/* ==========================================================================
   KIDRIDER — site data
   --------------------------------------------------------------------------
   Everything the site displays about the company and the product range lives
   in this file. Edit it, save, refresh — no build step needed.

   • Company / contact details:  SITE
   • Product range:              PRODUCTS
   • Photos: set `photo` on a product to a file path, e.g.
     photo: "assets/img/kr-m20.jpg". Leave it empty to use the built-in
     vector illustration. See README.md for the full guide.
   ========================================================================== */

const SITE = {
  brand: "KIDRIDER",
  brandZh: "小骑士",
  company: {
    zh: "河北小骑士童车制造有限公司",
    en: "Hebei KIDRIDER Children's Bicycle Co., Ltd."
  },
  city: {
    zh: "中国 · 河北 · 邢台平乡",
    en: "Pingxiang, Xingtai, Hebei, China"
  },
  address: {
    zh: "河北省邢台市平乡县童车产业园 3 号车间",
    en: "Workshop 3, Children's Bicycle Industrial Park, Pingxiang, Xingtai, Hebei, China"
  },
  phone: "+86 138 0000 0000",       // ← 替换为真实电话
  phoneHref: "+8613800000000",
  whatsapp: "8613800000000",        // ← 替换为真实 WhatsApp 号（国际格式，无 +）
  email: "sales@kidrider.cn",       // ← 替换为真实邮箱
  hours: {
    zh: "周一至周六 08:30 – 18:00（北京时间）",
    en: "Mon – Sat, 08:30 – 18:00 (GMT+8)"
  },
  established: 2009,
  stats: {
    models: 8,
    sizeRange: "12–26″",
    monthly: "8,000"
  }
};

const CATEGORIES = [
  {
    id: "balance",
    zh: "平衡滑步车",
    en: "Balance Bikes",
    spec: { zh: "12 寸 / 2.8 kg / 2–5 岁", en: '12" / 2.8 kg / ages 2–5' },
    lead: true
  },
  {
    id: "kids",
    zh: "儿童自行车",
    en: "Kids Bikes",
    spec: { zh: "14–16 寸 / 辅助轮 / 3–8 岁", en: '14–16" / training wheels / ages 3–8' },
    lead: false
  },
  {
    id: "geared",
    zh: "儿童变速车",
    en: "Kids Geared Bikes",
    spec: { zh: "20–24 寸 / 6–21 速 / 碟刹", en: '20–24" / 6–21 speed / disc brakes' },
    lead: false
  },
  {
    id: "youth",
    zh: "青少年山地车",
    en: "Youth Mountain Bikes",
    spec: { zh: "26 寸 / 21 速 / 12 岁+", en: '26" / 21-speed / ages 12+' },
    lead: false
  },
  {
    id: "folding",
    zh: "折叠童车",
    en: "Folding Bikes",
    spec: { zh: "16 寸 / 折叠车架 / 5–9 岁", en: '16" / folding frame / ages 5–9' },
    lead: false
  }
];

const SPEC_LABELS = {
  wheel:   { zh: "轮径", en: "Wheel size" },
  frame:   { zh: "车架", en: "Frame" },
  age:     { zh: "适用年龄", en: "Rider age" },
  height:  { zh: "建议身高", en: "Rider height" },
  weight:  { zh: "整车重量", en: "Bike weight" },
  load:    { zh: "最大承重", en: "Max load" },
  brake:   { zh: "刹车", en: "Brakes" },
  gearing: { zh: "变速系统", en: "Drivetrain" },
  fork:    { zh: "前叉", en: "Fork" },
  tire:    { zh: "轮胎", en: "Tires" },
  carton:  { zh: "外箱尺寸", en: "Carton size" },
  cbm:     { zh: "单箱体积", en: "Carton volume" },
  pcs40hq: { zh: "40HQ 装载", en: "Units per 40HQ" },
  moq:     { zh: "起订量", en: "MOQ" }
};

const PRODUCTS = [
  {
    id: "kr-b12",
    code: "KR-B12",
    category: "balance",
    type: "balance",
    featured: false,
    badge: { zh: "入门首选", en: "First bike" },
    name: { zh: "12 寸儿童平衡滑步车", en: '12" Kids Balance Bike' },
    tagline: { zh: "先学平衡，再学骑行", en: "Balance first, pedals later" },
    summary: {
      zh: "为 2–5 岁幼儿设计的第一台车。无脚踏结构让孩子专注掌握平衡与转向，低跨点车架方便上下车，EVA 免充气轮胎不怕扎。",
      en: "A first bike for ages 2–5. The pedal-free design lets children focus on balance and steering, the low standover makes mounting easy, and puncture-proof EVA tires handle any playground."
    },
    color: "#8FD3B6",
    colors: [
      { hex: "#8FD3B6", zh: "薄荷绿", en: "Mint" },
      { hex: "#FF7A59", zh: "珊瑚橙", en: "Coral" },
      { hex: "#7EC8F2", zh: "天空蓝", en: "Sky Blue" }
    ],
    wheel: '12″',
    frame: { zh: "高碳钢低跨点车架", en: "High-carbon steel, low standover" },
    age: { zh: "2–5 岁", en: "2–5 years" },
    height: { zh: "85–110 cm", en: "85–110 cm" },
    weight: "2.8 kg",
    load: "30 kg",
    brake: { zh: "后轮鼓刹（选配）", en: "Rear drum brake (optional)" },
    gearing: { zh: "无脚踏 / 单速", en: "Pedal-free / single speed" },
    fork: { zh: "钢制前叉", en: "Steel fork" },
    tire: { zh: "12 × 1.75 EVA 免充气胎", en: "12 × 1.75 EVA airless" },
    carton: "78 × 18 × 32 cm",
    cbm: "0.045 m³",
    pcs40hq: "1,050 台",
    moq: { zh: "100 台 / 款", en: "100 pcs / model" },
    features: [
      { zh: "可调座高 33–43 cm", en: "Seat height 33–43 cm" },
      { zh: "360° 限位转向", en: "360° steering limiter" },
      { zh: "EVA 免充气轮胎", en: "Puncture-proof EVA tires" },
      { zh: "圆角安全螺母", en: "Rounded safety hardware" }
    ],
    options: [
      { zh: "车架颜色定制", en: "Custom frame colors" },
      { zh: "品牌贴花", en: "Brand decals" },
      { zh: "彩盒包装", en: "Color-box packing" }
    ]
  },
  {
    id: "kr-k14",
    code: "KR-K14",
    category: "kids",
    type: "kids",
    featured: true,
    badge: { zh: "热卖", en: "Hot seller" },
    name: { zh: "14 寸儿童自行车（带辅助轮）", en: '14" Kids Bike with Training Wheels' },
    tagline: { zh: "从辅助轮到独立骑行的第一步", en: "The first step to riding solo" },
    summary: {
      zh: "经典 14 寸童车，配可拆卸辅助轮与前车篮。全包链罩保护小手小脚，前钳刹 + 后倒刹组合，适合 3–6 岁孩子日常练习。",
      en: "A classic 14-inch kids bike with removable training wheels and a front basket. The full chain guard protects little hands and feet, while the front caliper and rear coaster brake suit everyday practice for ages 3–6."
    },
    color: "#E23B32",
    colors: [
      { hex: "#E23B32", zh: "中国红", en: "Red" },
      { hex: "#2F6FD0", zh: "宝石蓝", en: "Blue" },
      { hex: "#F19AB8", zh: "樱花粉", en: "Pink" },
      { hex: "#4FAE7A", zh: "草地绿", en: "Green" }
    ],
    wheel: '14″',
    frame: { zh: "高碳钢低跨点车架", en: "High-carbon steel, low standover" },
    age: { zh: "3–6 岁", en: "3–6 years" },
    height: { zh: "95–115 cm", en: "95–115 cm" },
    weight: "3.8 kg",
    load: "40 kg",
    brake: { zh: "前钳刹 + 后倒刹", en: "Front caliper + rear coaster" },
    gearing: { zh: "单速", en: "Single speed" },
    fork: { zh: "钢制前叉", en: "Steel fork" },
    tire: { zh: "14 × 1.75 充气胎", en: "14 × 1.75 pneumatic" },
    carton: "86 × 18 × 40 cm",
    cbm: "0.062 m³",
    pcs40hq: "800 台",
    moq: { zh: "100 台 / 款", en: "100 pcs / model" },
    features: [
      { zh: "可拆卸辅助轮", en: "Removable training wheels" },
      { zh: "全包链罩", en: "Full chain guard" },
      { zh: "前置车篮", en: "Front basket" },
      { zh: "可调鞍座与车把", en: "Adjustable seat & bars" }
    ],
    options: [
      { zh: "车篮 / 车铃 / 水壶架", en: "Basket, bell, bottle cage" },
      { zh: "辅助轮颜色", en: "Training-wheel colors" },
      { zh: "定制彩盒", en: "Custom color box" }
    ]
  },
  {
    id: "kr-k16",
    code: "KR-K16",
    category: "kids",
    type: "kids",
    featured: true,
    badge: { zh: "经销商常订", en: "Dealer favorite" },
    name: { zh: "16 寸儿童自行车", en: '16" Kids Bike' },
    tagline: { zh: "陪孩子骑过整个童年", en: "Grows with the first years" },
    summary: {
      zh: "面向 4–8 岁的主力 16 寸车型，V 刹制动灵敏，车把与鞍座均可调。支持辅助轮、车篮、挡泥板整包选配，适合零售与礼品渠道。",
      en: "The 16-inch workhorse for ages 4–8, with responsive V-brakes and a fully adjustable seat and handlebar. Training wheels, basket and mudguards can be bundled for retail and gift channels."
    },
    color: "#2F6FD0",
    colors: [
      { hex: "#2F6FD0", zh: "宝石蓝", en: "Blue" },
      { hex: "#E23B32", zh: "中国红", en: "Red" },
      { hex: "#F2C230", zh: "阳光黄", en: "Sunshine Yellow" },
      { hex: "#F19AB8", zh: "樱花粉", en: "Pink" }
    ],
    wheel: '16″',
    frame: { zh: "高碳钢低跨点车架", en: "High-carbon steel, low standover" },
    age: { zh: "4–8 岁", en: "4–8 years" },
    height: { zh: "105–125 cm", en: "105–125 cm" },
    weight: "4.6 kg",
    load: "45 kg",
    brake: { zh: "前后 V 刹", en: "Front & rear V-brakes" },
    gearing: { zh: "单速", en: "Single speed" },
    fork: { zh: "钢制前叉", en: "Steel fork" },
    tire: { zh: "16 × 1.75 充气胎", en: "16 × 1.75 pneumatic" },
    carton: "96 × 19 × 44 cm",
    cbm: "0.080 m³",
    pcs40hq: "680 台",
    moq: { zh: "100 台 / 款", en: "100 pcs / model" },
    features: [
      { zh: "前后 V 刹", en: "Front & rear V-brakes" },
      { zh: "可拆卸辅助轮", en: "Removable training wheels" },
      { zh: "加厚坐垫", en: "Padded saddle" },
      { zh: "防滑把套", en: "Non-slip grips" }
    ],
    options: [
      { zh: "前车篮 / 后货架", en: "Front basket / rear rack" },
      { zh: "挡泥板套装", en: "Mudguard set" },
      { zh: "车铃与反光片", en: "Bell & reflectors" }
    ]
  },
  {
    id: "kr-c16",
    code: "KR-C16",
    category: "kids",
    type: "city",
    featured: true,
    badge: { zh: "女孩款", en: "Girls' style" },
    name: { zh: "16 寸低跨点城市童车", en: '16" Step-Through City Bike' },
    tagline: { zh: "公主车也可以很轻巧", en: "A city bike made for little riders" },
    summary: {
      zh: "低跨点弧形车架搭配藤编前篮与白色轮胎，穿裙子也能轻松上下车。适合城市零售、母婴与礼品渠道的橱窗款。",
      en: "A curved step-through frame with a woven front basket and white tires — easy to mount even in a dress. A window piece for city retail, baby and gift channels."
    },
    color: "#F4A6C0",
    colors: [
      { hex: "#F4A6C0", zh: "樱花粉", en: "Blush Pink" },
      { hex: "#EFE7D7", zh: "奶油白", en: "Cream" },
      { hex: "#9FD8C4", zh: "薄荷绿", en: "Mint" }
    ],
    wheel: '16″',
    frame: { zh: "高碳钢弧形低跨点车架", en: "Curved high-carbon steel step-through" },
    age: { zh: "4–8 岁", en: "4–8 years" },
    height: { zh: "105–125 cm", en: "105–125 cm" },
    weight: "5.2 kg",
    load: "45 kg",
    brake: { zh: "前钳刹 + 后倒刹", en: "Front caliper + rear coaster" },
    gearing: { zh: "单速", en: "Single speed" },
    fork: { zh: "钢制前叉", en: "Steel fork" },
    tire: { zh: "16 × 1.75 白边胎", en: "16 × 1.75 whitewall" },
    carton: "98 × 20 × 46 cm",
    cbm: "0.090 m³",
    pcs40hq: "620 台",
    moq: { zh: "100 台 / 款", en: "100 pcs / model" },
    features: [
      { zh: "藤编前车篮", en: "Woven front basket" },
      { zh: "低跨点车架", en: "Step-through frame" },
      { zh: "白边复古轮胎", en: "Whitewall tires" },
      { zh: "镀铬车把与泥瓦", en: "Chrome bars & fenders" }
    ],
    options: [
      { zh: "车篮样式定制", en: "Custom basket style" },
      { zh: "流苏把套", en: "Tassel grips" },
      { zh: "礼盒包装", en: "Gift-box packing" }
    ]
  },
  {
    id: "kr-m20",
    code: "KR-M20",
    category: "geared",
    type: "mtb",
    featured: true,
    flagship: true,
    // 有实拍图时取消下一行注释即可自动替换 SVG 插画（建议 1600×1000 px）
    // photo: "assets/img/kr-m20.jpg",
    badge: { zh: "主推车型", en: "Flagship" },
    name: { zh: "20 寸 6 速儿童山地车", en: '20" 6-Speed Kids Mountain Bike' },
    tagline: { zh: "第一台真正的变速车", en: "Their first real geared bike" },
    summary: {
      zh: "小骑士主推的 20 寸变速童车：铝合金车架、Shimano 6 速后拨、前避震前叉与机械碟刹。为孩子第一次上山、第一次换挡准备的一台车。",
      en: "Our flagship 20-inch geared kids bike: an aluminum frame, Shimano 6-speed rear derailleur, suspension fork and mechanical disc brakes. Built for their first hill and their first shift."
    },
    color: "#F26A21",
    colors: [
      { hex: "#F26A21", zh: "活力橙", en: "Blaze Orange" },
      { hex: "#2FA9A0", zh: "湖水青", en: "Teal" },
      { hex: "#23252B", zh: "曜石黑", en: "Matte Black" },
      { hex: "#2F6FD0", zh: "宝石蓝", en: "Blue" }
    ],
    wheel: '20″',
    frame: { zh: "6061 铝合金硬尾", en: "6061 aluminum hardtail" },
    age: { zh: "6–12 岁", en: "6–12 years" },
    height: { zh: "120–150 cm", en: "120–150 cm" },
    weight: "11.5 kg",
    load: "80 kg",
    brake: { zh: "前后机械碟刹", en: "Front & rear mechanical disc" },
    gearing: { zh: "Shimano 6 速", en: "Shimano 6-speed" },
    fork: { zh: "80 mm 避震前叉", en: "80 mm suspension fork" },
    tire: { zh: "20 × 2.125 越野胎", en: "20 × 2.125 knobby" },
    carton: "118 × 20 × 58 cm",
    cbm: "0.137 m³",
    pcs40hq: "420 台",
    moq: { zh: "50 台 / 款", en: "50 pcs / model" },
    features: [
      { zh: "Shimano 6 速后拨", en: "Shimano 6-speed derailleur" },
      { zh: "机械碟刹", en: "Mechanical disc brakes" },
      { zh: "80 mm 避震前叉", en: "80 mm suspension fork" },
      { zh: "铝合金车架", en: "Aluminum frame" },
      { zh: "防滑宽胎", en: "Wide knobby tires" },
      { zh: "可锁快拆座管夹", en: "Quick-release seat clamp" }
    ],
    options: [
      { zh: "7 速升级", en: "7-speed upgrade" },
      { zh: "液压碟刹", en: "Hydraulic disc brakes" },
      { zh: "挡泥板 / 后货架", en: "Mudguards / rear rack" },
      { zh: "定制涂装与贴花", en: "Custom paint & decals" }
    ]
  },
  {
    id: "kr-m24",
    code: "KR-M24",
    category: "geared",
    type: "mtb",
    featured: true,
    badge: { zh: "进阶款", en: "Step-up" },
    name: { zh: "24 寸 21 速儿童山地车", en: '24" 21-Speed Kids Mountain Bike' },
    tagline: { zh: "从小区骑到山道", en: "From the block to the trail" },
    summary: {
      zh: "24 寸铝合金山地车，Shimano 21 速传动搭配机械碟刹与可锁避震前叉。适合 9–14 岁青少年，是门店升级销售的主力车型。",
      en: "A 24-inch aluminum MTB with a Shimano 21-speed drivetrain, mechanical disc brakes and a lockout suspension fork. Built for ages 9–14 and a strong trade-up model for bike shops."
    },
    color: "#2FA9A0",
    colors: [
      { hex: "#2FA9A0", zh: "湖水青", en: "Teal" },
      { hex: "#F26A21", zh: "活力橙", en: "Blaze Orange" },
      { hex: "#23252B", zh: "曜石黑", en: "Matte Black" }
    ],
    wheel: '24″',
    frame: { zh: "6061 铝合金硬尾", en: "6061 aluminum hardtail" },
    age: { zh: "9–14 岁", en: "9–14 years" },
    height: { zh: "135–165 cm", en: "135–165 cm" },
    weight: "13.2 kg",
    load: "90 kg",
    brake: { zh: "前后机械碟刹", en: "Front & rear mechanical disc" },
    gearing: { zh: "Shimano 21 速", en: "Shimano 21-speed" },
    fork: { zh: "100 mm 可锁避震前叉", en: "100 mm lockout suspension fork" },
    tire: { zh: "24 × 2.10 越野胎", en: "24 × 2.10 knobby" },
    carton: "132 × 21 × 66 cm",
    cbm: "0.183 m³",
    pcs40hq: "330 台",
    moq: { zh: "50 台 / 款", en: "50 pcs / model" },
    features: [
      { zh: "Shimano 21 速", en: "Shimano 21-speed" },
      { zh: "可锁避震前叉", en: "Lockout suspension fork" },
      { zh: "机械碟刹", en: "Mechanical disc brakes" },
      { zh: "双层铝合金轮圈", en: "Double-wall alloy rims" },
      { zh: "内走线设计", en: "Internal cable routing" },
      { zh: "快拆前后轮", en: "Quick-release wheels" }
    ],
    options: [
      { zh: "油压碟刹", en: "Hydraulic disc brakes" },
      { zh: "27 速升级", en: "27-speed upgrade" },
      { zh: "后货架 / 挡泥板", en: "Rear rack / mudguards" },
      { zh: "品牌定制涂装", en: "Custom paint" }
    ]
  },
  {
    id: "kr-y26",
    code: "KR-Y26",
    category: "youth",
    type: "youth",
    featured: true,
    badge: { zh: "青少年", en: "Youth" },
    name: { zh: "26 寸 21 速青少年山地车", en: '26" 21-Speed Youth Mountain Bike' },
    tagline: { zh: "成人规格，青少年几何", en: "Adult hardware, youth geometry" },
    summary: {
      zh: "为 12 岁以上青少年准备的 26 寸山地车：21 速传动、油压碟刹、可锁避震前叉与内走线车架，整柜出口与自有品牌项目均可承接。",
      en: "A 26-inch MTB for riders 12 and up: 21-speed drivetrain, hydraulic disc brakes, lockout fork and internal routing. Available for container programs and private-label projects."
    },
    color: "#23252B",
    colors: [
      { hex: "#23252B", zh: "曜石黑 / 橙", en: "Black / Orange" },
      { hex: "#8E95A3", zh: "钛灰", en: "Titanium Grey" },
      { hex: "#2F6FD0", zh: "宝石蓝", en: "Blue" }
    ],
    wheel: '26″',
    frame: { zh: "6061 铝合金内走线硬尾", en: "6061 aluminum, internal routing" },
    age: { zh: "12 岁以上", en: "12+ years" },
    height: { zh: "150–175 cm", en: "150–175 cm" },
    weight: "14.5 kg",
    load: "100 kg",
    brake: { zh: "前后油压碟刹", en: "Front & rear hydraulic disc" },
    gearing: { zh: "Shimano 21 速", en: "Shimano 21-speed" },
    fork: { zh: "100 mm 气压避震前叉", en: "100 mm air suspension fork" },
    tire: { zh: "26 × 2.10 越野胎", en: "26 × 2.10 knobby" },
    carton: "140 × 22 × 74 cm",
    cbm: "0.228 m³",
    pcs40hq: "280 台",
    moq: { zh: "50 台 / 款", en: "50 pcs / model" },
    features: [
      { zh: "Shimano 21 速", en: "Shimano 21-speed" },
      { zh: "油压碟刹", en: "Hydraulic disc brakes" },
      { zh: "气压避震前叉", en: "Air suspension fork" },
      { zh: "内走线车架", en: "Internal cable routing" },
      { zh: "双层轮圈", en: "Double-wall rims" },
      { zh: "铝合金把组", en: "Alloy cockpit" }
    ],
    options: [
      { zh: "27.5 寸轮组", en: "27.5″ wheelset" },
      { zh: "12 速单盘系统", en: "1×12 drivetrain" },
      { zh: "升降座管", en: "Dropper post" },
      { zh: "自有品牌整车项目", en: "Private-label program" }
    ]
  },
  {
    id: "kr-f16",
    code: "KR-F16",
    category: "folding",
    type: "folding",
    featured: false,
    badge: { zh: "便携", en: "Compact" },
    name: { zh: "16 寸折叠儿童自行车", en: '16" Folding Kids Bike' },
    tagline: { zh: "收起一辆车，腾出一整个后备箱", en: "Fold it flat, pack the car" },
    summary: {
      zh: "16 寸折叠车架，10 秒收折，适合公寓家庭与自驾出行。单速传动配前后 V 刹，整车 9.8 kg，可选配折叠脚踏与收纳包。",
      en: "A 16-inch folding frame that packs in ten seconds — made for apartment families and road trips. Single-speed with front and rear V-brakes, 9.8 kg, with optional folding pedals and a carry bag."
    },
    color: "#F2C230",
    colors: [
      { hex: "#F2C230", zh: "阳光黄", en: "Sunshine Yellow" },
      { hex: "#2FA9A0", zh: "湖水青", en: "Teal" },
      { hex: "#E23B32", zh: "中国红", en: "Red" }
    ],
    wheel: '16″',
    frame: { zh: "高碳钢折叠车架", en: "High-carbon steel folding frame" },
    age: { zh: "5–9 岁", en: "5–9 years" },
    height: { zh: "110–135 cm", en: "110–135 cm" },
    weight: "9.8 kg",
    load: "60 kg",
    brake: { zh: "前后 V 刹", en: "Front & rear V-brakes" },
    gearing: { zh: "单速", en: "Single speed" },
    fork: { zh: "钢制前叉", en: "Steel fork" },
    tire: { zh: "16 × 1.75 充气胎", en: "16 × 1.75 pneumatic" },
    carton: "78 × 26 × 56 cm",
    cbm: "0.114 m³",
    pcs40hq: "520 台",
    moq: { zh: "100 台 / 款", en: "100 pcs / model" },
    features: [
      { zh: "10 秒快速折叠", en: "10-second fold" },
      { zh: "折叠脚踏（选配）", en: "Folding pedals (optional)" },
      { zh: "铝合金折叠扣", en: "Alloy folding latch" },
      { zh: "收纳提手", en: "Carry handle" }
    ],
    options: [
      { zh: "专用收纳包", en: "Carry bag" },
      { zh: "内三速升级", en: "3-speed hub upgrade" },
      { zh: "定制颜色", en: "Custom colors" }
    ]
  }
];

/* Convenience lookups used by the page scripts */
const PRODUCT_BY_ID = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

/* Expose to the shared scripts (top-level consts are not window properties) */
window.SITE = SITE;
window.PRODUCTS = PRODUCTS;
window.CATEGORIES = CATEGORIES;
window.SPEC_LABELS = SPEC_LABELS;
window.PRODUCT_BY_ID = PRODUCT_BY_ID;
window.CATEGORY_BY_ID = CATEGORY_BY_ID;
