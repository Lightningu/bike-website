/* ==========================================================================
   BANGZAI — site data
   --------------------------------------------------------------------------
   Everything the site displays about the company and the product range lives
   in this file. Edit it, save, refresh — no build step needed.

   • Company / contact details:  SITE
   • Product range:              PRODUCTS
   • Photos: set `photo` on a product to a file path, e.g.
     photo: "assets/img/kr-mt2-pinkgrey.jpg". Leave it empty to use the built-in
     vector illustration. See README.md for the full guide.
   ========================================================================== */

const SITE = {
  brand: "BANGZAI",
  brandZh: "棒仔",
  company: {
    zh: "平乡县棒仔儿童玩具有限公司",
    en: "Pingxiang County Bangzai Children's Toys Co., Ltd.",
    ru: "Pingxiang County Bangzai Children's Toys Co., Ltd."
  },
  city: {
    zh: "中国 · 河北 · 邢台平乡",
    en: "Pingxiang, Xingtai, Hebei, China",
    ru: "Пинсян, Синтай, Хэбэй, Китай"
  },
  address: {
    zh: "中国河北省邢台市平乡县童车产业园 3 号车间",
    en: "Workshop 3, Children's Bicycle Industrial Park, Pingxiang, Xingtai, Hebei, China",
    ru: "Цех № 3, Промышленный парк детских велосипедов, уезд Пинсян, Синтай, Хэбэй, Китай"
  },
  phone: "+86 138 0000 0000",       // ← 替换为真实电话
  phoneHref: "+8613800000000",
  whatsapp: "8613800000000",        // ← 替换为真实 WhatsApp 号（国际格式，无 +）
  email: "sales@kidrider.cn",       // ← 替换为真实邮箱
  hours: {
    zh: "周一至周六 08:30 – 18:00（北京时间）",
    en: "Mon – Sat, 08:30 – 18:00 (GMT+8)",
    ru: "Пн – Сб, 08:30 – 18:00 (GMT+8)"
  },
  established: 2009,
  stats: {
    models: 15,
    sizeRange: "12–26″",
    monthly: "8,000"
  }
};

const CATEGORIES = [
  {
    id: "balance",
    zh: "平衡滑步车",
    en: "Balance Bikes",
    ru: "Беговелы",
    spec: {
      zh: "12 寸 / 2.8 kg / 2–5 岁",
      en: '12" / 2.8 kg / ages 2–5',
      ru: '12" / 2,8 кг / 2–5 лет'
    },
    lead: false
  },
  {
    id: "kids",
    zh: "儿童自行车",
    en: "Kids Bikes",
    ru: "Детские велосипеды",
    spec: {
      zh: "12–20 寸 / 辅助轮 · 车篮 / 3–10 岁",
      en: '12–20" / training wheels · basket / ages 3–10',
      ru: '12–20" / доп. колёса · корзина / 3–10 лет'
    },
    lead: true
  },
  {
    id: "geared",
    zh: "儿童山地车",
    en: "Kids Mountain Bikes",
    ru: "Детские горные велосипеды",
    spec: {
      zh: "16–26 寸 / 7 速 / 碟刹",
      en: '16–26" / 7 speed / disc brakes',
      ru: '16–26" / 7 скоростей / дисковые тормоза'
    },
    lead: false
  }
];

const SPEC_LABELS = {
  wheel:   { zh: "轮径", en: "Wheel size", ru: "Размер колеса" },
  frame:   { zh: "车架", en: "Frame", ru: "Рама" },
  age:     { zh: "适用年龄", en: "Rider age", ru: "Возраст райдера" },
  height:  { zh: "建议身高", en: "Rider height", ru: "Рост райдера" },
  weight:  { zh: "整车重量", en: "Bike weight", ru: "Вес велосипеда" },
  load:    { zh: "最大承重", en: "Max load", ru: "Макс. нагрузка" },
  brake:   { zh: "刹车", en: "Brakes", ru: "Тормоза" },
  gearing: { zh: "变速系统", en: "Drivetrain", ru: "Трансмиссия" },
  fork:    { zh: "前叉", en: "Fork", ru: "Вилка" },
  tire:    { zh: "轮胎", en: "Tires", ru: "Шины" },
  carton:  { zh: "外箱尺寸", en: "Carton size", ru: "Размер коробки" },
  cbm:     { zh: "单箱体积", en: "Carton volume", ru: "Объём коробки" },
  pcs40hq: { zh: "40HQ 装载", en: "Units per 40HQ", ru: "Штук в 40HQ" },
  moq:     { zh: "起订量", en: "MOQ", ru: "MOQ" }
};

const PRODUCTS = [
  {
    id: "kr-b12",
    code: "KR-B12",
    category: "balance",
    type: "balance",
    featured: false,
    badge: { zh: "入门首选", en: "First bike", ru: "Первый велосипед" },
    name: { zh: "12 寸儿童平衡滑步车", en: '12" Kids Balance Bike', ru: 'Беговел 12" для детей' },
    tagline: { zh: "先学平衡，再学骑行", en: "Balance first, pedals later", ru: "Сначала баланс, потом педали" },
    summary: {
      zh: "为 2–5 岁幼儿设计的第一台车。无脚踏结构让孩子专注掌握平衡与转向，低跨点车架方便上下车，EVA 免充气轮胎不怕扎。",
      en: "A first bike for ages 2–5. The pedal-free design lets children focus on balance and steering, the low standover makes mounting easy, and puncture-proof EVA tires handle any playground.",
      ru: "Первый велосипед для детей 2–5 лет. Без педалей ребёнок учится держать равновесие и рулить, низкая рама облегчает посадку, а шины EVA не боятся проколов."
    },
    color: "#8FD3B6",
    colors: [
      { hex: "#8FD3B6", zh: "薄荷绿", en: "Mint", ru: "Мятный" },
      { hex: "#FF7A59", zh: "珊瑚橙", en: "Coral", ru: "Коралловый" },
      { hex: "#7EC8F2", zh: "天空蓝", en: "Sky Blue", ru: "Голубой" }
    ],
    wheel: '12″',
    frame: { zh: "高碳钢低跨点车架", en: "High-carbon steel, low standover", ru: "Высокоуглеродистая сталь, низкая посадка" },
    age: { zh: "2–5 岁", en: "2–5 years", ru: "2–5 лет" },
    height: { zh: "85–110 cm", en: "85–110 cm", ru: "85–110 см" },
    weight: "2.8 kg",
    load: "30 kg",
    brake: { zh: "后轮鼓刹（选配）", en: "Rear drum brake (optional)", ru: "Задний барабанный тормоз (опция)" },
    gearing: { zh: "无脚踏 / 单速", en: "Pedal-free / single speed", ru: "Без педалей / одна скорость" },
    fork: { zh: "钢制前叉", en: "Steel fork", ru: "Стальная вилка" },
    tire: { zh: "12 × 1.75 EVA 免充气胎", en: "12 × 1.75 EVA airless", ru: "12 × 1.75 EVA, бескамерные" },
    carton: "78 × 18 × 32 cm",
    cbm: "0.045 m³",
    pcs40hq: { zh: "1,050 台", en: "1,050 pcs", ru: "1 050 шт." },
    moq: { zh: "100 台 / 款", en: "100 pcs / model", ru: "100 шт. / модель" },
    features: [
      { zh: "可调座高 33–43 cm", en: "Seat height 33–43 cm", ru: "Высота седла 33–43 см" },
      { zh: "360° 限位转向", en: "360° steering limiter", ru: "Ограничитель поворота 360°" },
      { zh: "EVA 免充气轮胎", en: "Puncture-proof EVA tires", ru: "Шины EVA без проколов" },
      { zh: "圆角安全螺母", en: "Rounded safety hardware", ru: "Скруглённый крепёж" }
    ],
    options: [
      { zh: "车架颜色定制", en: "Custom frame colors", ru: "Индивидуальный цвет рамы" },
      { zh: "品牌贴花", en: "Brand decals", ru: "Брендированные наклейки" },
      { zh: "彩盒包装", en: "Color-box packing", ru: "Цветная коробка" }
    ]
  },
  {
    id: "kr-ch16",
    code: "KR-CH16",
    category: "kids",
    type: "kids",
    featured: true,
    // 实拍图：photo 为默认展示图，每个颜色在 colors[].photo 里绑定对应照片，
    // 详情页切换色块时自动换图；照片缺失或加载失败会回退到内置 SVG 插画。
    photo: "assets/img/kr-ch16-orange.jpg",
    badge: { zh: "新款实拍", en: "New arrival", ru: "Новинка" },
    name: { zh: "16/20 寸美式巡航童车", en: '16" / 20" Chopper Kids Cruiser', ru: 'Детский велосипед-чоппер 16" / 20"' },
    tagline: { zh: "加长低跨车架，骑出街头范", en: "Long, low chopper frame with street attitude", ru: "Длинная низкая рама в стиле чоппер" },
    summary: {
      zh: "加长弧形巡航车架搭配一体式旋风轮毂与前后挡泥板，活力橙、竞速红、宝石蓝、青柠绿四色可选。单速传动、前后 V 刹、后座软垫与高把位车把，提供 16 寸与 20 寸两种轮径，适合 5–10 岁孩子；贴花、颜色与配件均可按单定制。",
      en: "A stretched, curved chopper frame on one-piece turbine mag wheels with front and rear fenders, in Vivid Orange, Racing Red, Royal Blue and Lime Green. Single-speed drivetrain, front and rear V-brakes, a padded rear seat and high-rise chopper bars; choose 16-inch or 20-inch wheels for ages 5–10. Decals, colours and accessories can be customised per order.",
      ru: "Удлинённая изогнутая рама-чоппер, цельные литые колёса-турбины и крылья спереди и сзади — в оранжевом, красном, синем и лаймовом цветах. Одна скорость, передний и задний V-тормоза, мягкая задняя подушка и высокий руль-чоппер; доступны колёса 16 и 20 дюймов для детей 5–10 лет. Наклейки, цвета и аксессуары — под заказ."
    },
    color: "#D65A1E",
    colors: [
      { hex: "#D65A1E", zh: "活力橙", en: "Vivid Orange", ru: "Оранжевый", photo: "assets/img/kr-ch16-orange.jpg" },
      { hex: "#BC1E1E", zh: "竞速红", en: "Racing Red", ru: "Красный", photo: "assets/img/kr-ch16-red.jpg" },
      { hex: "#1B3390", zh: "宝石蓝", en: "Royal Blue", ru: "Синий", photo: "assets/img/kr-ch16-blue.jpg" },
      { hex: "#A8AD20", zh: "青柠绿", en: "Lime Green", ru: "Зелёный", photo: "assets/img/kr-ch16-green.jpg" }
    ],
    wheel: "16″/20″",
    frame: { zh: "高碳钢加长弧形巡航车架", en: "Stretched high-carbon steel chopper frame", ru: "Удлинённая рама-чоппер из высокоуглеродистой стали" },
    age: { zh: "5–10 岁", en: "5–10 years", ru: "5–10 лет" },
    height: { zh: "110–145 cm", en: "110–145 cm", ru: "110–145 см" },
    // 以下重量、承重、装箱与装柜数据按 20 寸版本估算，请替换为工厂实际数据
    weight: "11.5 kg",
    load: "60 kg",
    brake: { zh: "前后 V 刹（双手刹）", en: "Front & rear V-brakes (hand)", ru: "Передний и задний V-тормоза (ручные)" },
    gearing: { zh: "单速", en: "Single speed", ru: "Одна скорость" },
    fork: { zh: "钢制加长巡航前叉", en: "Long steel chopper fork", ru: "Удлинённая стальная вилка-чоппер" },
    tire: { zh: "16 × 2.125 / 20 × 2.125 充气胎", en: "16 × 2.125 / 20 × 2.125 pneumatic", ru: "16 × 2.125 / 20 × 2.125, пневматические" },
    carton: "122 × 25 × 62 cm",
    cbm: "0.189 m³",
    pcs40hq: { zh: "310 台", en: "310 pcs", ru: "310 шт." },
    moq: { zh: "50 台 / 款", en: "50 pcs / model", ru: "50 шт. / модель" },
    features: [
      { zh: "加长弧形巡航车架", en: "Stretched chopper frame", ru: "Удлинённая рама-чоппер" },
      { zh: "一体式旋风轮毂（排气造型轴头）", en: "Turbine mag wheels with exhaust-style hubs", ru: "Литые колёса-турбины с колпаками под выхлоп" },
      { zh: "前后挡泥板与后座软垫", en: "Front & rear fenders, padded rear seat", ru: "Крылья спереди и сзади, мягкая задняя подушка" },
      { zh: "高把位车把与香蕉鞍座", en: "High-rise bars & banana saddle", ru: "Высокий руль и седло-«банан»" },
      { zh: "前后 V 刹与全包链罩", en: "Front & rear V-brakes, full chain guard", ru: "Передний и задний V-тормоза, полный кожух цепи" },
      { zh: "16 寸 / 20 寸两种轮径", en: '16" and 20" wheel options', ru: 'Колёса 16" и 20"' }
    ],
    options: [
      { zh: "贴花与车架颜色定制", en: "Custom decals & frame colours", ru: "Индивидуальные наклейки и цвета рамы" },
      { zh: "轮毂 / 鞍座配色", en: "Wheel & saddle colour matching", ru: "Подбор цвета колёс и седла" },
      { zh: "彩盒与品牌包装", en: "Colour box & branded packing", ru: "Цветная коробка и брендированная упаковка" },
      { zh: "车铃 / 反光片 / 水壶架", en: "Bell, reflectors, bottle cage", ru: "Звонок, отражатели, держатель бутылки" }
    ]
  },
  // ------------------------------------------------------------------------
  // 实拍车型（用户提供的产品照片）
  // 实拍图约定：photo 为默认展示图；每个颜色在 colors[].photo 绑定对应照片；
  // photoBg 为照片底色（CSS 背景值），用于卡片 / 详情页留白处与照片融合，
  // 单独颜色可在 colors[].photoBg 覆盖。照片缺失或加载失败会自动回退到内置 SVG。
  // 注：以下 13 款车型的重量、承重、外箱、体积与 40HQ 装载为按对应轮径的估算值，
  // 请替换为工厂实际数据。12–20 寸童车的重量 / 外箱按 16 寸、KR-MT1 按 20 寸、
  // KR-MT2 按 24 寸估算。
  // ------------------------------------------------------------------------
  {
    id: "kr-k02",
    code: "KR-K02",
    category: "kids",
    type: "city",
    featured: true,
    photo: "assets/img/kr-k02-orange.jpg",
    photoBg: "linear-gradient(to bottom, #f4f4f6, #e9e9ea)",
    badge: { zh: "实拍新款", en: "New arrival", ru: "Новинка" },
    name: { zh: "12–20 寸车篮城市童车", en: '12–20" Kids City Bike with Basket', ru: 'Городской детский велосипед 12–20" с корзиной' },
    tagline: { zh: "车篮、后货架、挡泥板，一次配齐", en: "Basket, rack and fenders — ready for the school run", ru: "Корзина, багажник и крылья — готов к школе" },
    summary: {
      zh: "带前车篮、后货架、前后挡泥板与可拆卸辅助轮的 12–20 寸城市童车，配色延伸到鞍座、把套与轮圈。单速传动配全包链罩，前钳刹加后倒刹，适合 3–10 岁孩子日常上学与小区骑行。",
      en: "A 12–20-inch city bike with a front basket, rear rack, front and rear fenders and removable training wheels, with colour-matched saddle, grips and rims. Single-speed with a full chain guard, front caliper and rear coaster brake for ages 3–10 on school runs and neighbourhood rides.",
      ru: "Городской велосипед 12–20 дюймов с передней корзиной, задним багажником, крыльями и съёмными дополнительными колёсами; седло, грипсы и обода подобраны в цвет. Одна скорость, полный кожух цепи, передний ободной и задний ножной тормоз — для детей 3–10 лет."
    },
    color: "#EC6747",
    colors: [
      { hex: "#EC6747", zh: "活力橙", en: "Vivid Orange", ru: "Оранжевый", photo: "assets/img/kr-k02-orange.jpg" },
      { hex: "#D42027", zh: "竞速红", en: "Racing Red", ru: "Красный", photo: "assets/img/kr-k02-red.jpg" },
      { hex: "#8FD94B", zh: "青柠绿", en: "Lime Green", ru: "Зелёный", photo: "assets/img/kr-k02-green.jpg" },
      { hex: "#1846AD", zh: "宝石蓝", en: "Royal Blue", ru: "Синий", photo: "assets/img/kr-k02-blue.jpg" }
    ],
    wheel: "12″–20″",
    frame: { zh: "高碳钢低跨点车架", en: "High-carbon steel, low standover", ru: "Высокоуглеродистая сталь, низкая посадка" },
    age: { zh: "3–10 岁", en: "3–10 years", ru: "3–10 лет" },
    height: { zh: "90–145 cm", en: "90–145 cm", ru: "90–145 см" },
    weight: "8.4 kg",
    load: "55 kg",
    brake: { zh: "前钳刹 + 后倒刹", en: "Front caliper + rear coaster", ru: "Передний ободной + задний ножной" },
    gearing: { zh: "单速", en: "Single speed", ru: "Одна скорость" },
    fork: { zh: "钢制前叉", en: "Steel fork", ru: "Стальная вилка" },
    tire: { zh: "12–20 × 1.75 充气胎", en: "12–20 × 1.75 pneumatic", ru: "12–20 × 1.75, пневматические" },
    carton: "98 × 21 × 46 cm",
    cbm: "0.095 m³",
    pcs40hq: { zh: "600 台", en: "600 pcs", ru: "600 шт." },
    moq: { zh: "100 台 / 款", en: "100 pcs / model", ru: "100 шт. / модель" },
    features: [
      { zh: "前车篮与后货架", en: "Front basket & rear rack", ru: "Передняя корзина и задний багажник" },
      { zh: "前后挡泥板", en: "Front & rear fenders", ru: "Переднее и заднее крылья" },
      { zh: "可拆卸辅助轮", en: "Removable training wheels", ru: "Съёмные дополнительные колёса" },
      { zh: "全包链罩", en: "Full chain guard", ru: "Полный кожух цепи" },
      { zh: "鞍座、把套、轮圈同色搭配", en: "Colour-matched saddle, grips & rims", ru: "Седло, грипсы и обода в цвет рамы" }
    ],
    options: [
      { zh: "车篮 / 车铃 / 水壶架", en: "Basket, bell, bottle cage", ru: "Корзина / звонок / держатель бутылки" },
      { zh: "挡泥板与货架配色", en: "Fender & rack colours", ru: "Цвета крыльев и багажника" },
      { zh: "贴花与彩盒定制", en: "Custom decals & colour box", ru: "Индивидуальные наклейки и коробка" }
    ]
  },
  {
    id: "kr-k03",
    code: "KR-K03",
    category: "kids",
    type: "kids",
    featured: false,
    photo: "assets/img/kr-k03-lightblue.jpg",
    photoBg: "#ffffff",
    badge: { zh: "运动款", en: "Sporty", ru: "Спортивный" },
    name: { zh: "12–20 寸运动童车", en: '12–20" Sport Kids Bike', ru: 'Спортивный детский велосипед 12–20"' },
    tagline: { zh: "越野胎、车篮与货架，运动外形一步到位", en: "Knobby tires, basket and rack in a sporty frame", ru: "Внедорожные шины, корзина и багажник в спортивной раме" },
    summary: {
      zh: "运动车架搭配越野花纹轮胎，配前车篮、后货架、挡泥板与辅助轮。单速传动、全包链罩，前钳刹加后倒刹，四款亮色覆盖 12–20 寸，适合 3–10 岁孩子的第一台“山地风格”童车。",
      en: "A sporty frame on knobby tires with a front basket, rear rack, fenders and training wheels. Single-speed with a full chain guard, front caliper and rear coaster brake; four bright colours across 12–20 inches for ages 3–10 — a first mountain-style kids' bike.",
      ru: "Спортивная рама на внедорожных шинах с передней корзиной, задним багажником, крыльями и дополнительными колёсами. Одна скорость, полный кожух цепи, передний ободной и задний ножной тормоз; четыре ярких цвета, размеры 12–20 дюймов, для детей 3–10 лет."
    },
    color: "#1E81D6",
    colors: [
      { hex: "#1E81D6", zh: "天空蓝", en: "Sky Blue", ru: "Голубой", photo: "assets/img/kr-k03-lightblue.jpg" },
      { hex: "#1D3D9D", zh: "深宝蓝", en: "Deep Blue", ru: "Тёмно-синий", photo: "assets/img/kr-k03-darkblue.jpg" },
      { hex: "#D2342D", zh: "竞速红", en: "Racing Red", ru: "Красный", photo: "assets/img/kr-k03-red.jpg" },
      { hex: "#D2E82C", zh: "荧光黄", en: "Lime Yellow", ru: "Ярко-жёлтый", photo: "assets/img/kr-k03-yellow.jpg" }
    ],
    wheel: "12″–20″",
    frame: { zh: "高碳钢运动车架", en: "High-carbon steel sport frame", ru: "Спортивная рама из высокоуглеродистой стали" },
    age: { zh: "3–10 岁", en: "3–10 years", ru: "3–10 лет" },
    height: { zh: "90–145 cm", en: "90–145 cm", ru: "90–145 см" },
    weight: "9.2 kg",
    load: "55 kg",
    brake: { zh: "前钳刹 + 后倒刹", en: "Front caliper + rear coaster", ru: "Передний ободной + задний ножной" },
    gearing: { zh: "单速", en: "Single speed", ru: "Одна скорость" },
    fork: { zh: "钢制前叉", en: "Steel fork", ru: "Стальная вилка" },
    tire: { zh: "12–20 × 1.95 越野胎", en: "12–20 × 1.95 knobby", ru: "12–20 × 1.95, внедорожные" },
    carton: "100 × 22 × 47 cm",
    cbm: "0.103 m³",
    pcs40hq: { zh: "560 台", en: "560 pcs", ru: "560 шт." },
    moq: { zh: "100 台 / 款", en: "100 pcs / model", ru: "100 шт. / модель" },
    features: [
      { zh: "运动车架与越野胎", en: "Sport frame & knobby tires", ru: "Спортивная рама и внедорожные шины" },
      { zh: "前车篮 + 后货架", en: "Front basket + rear rack", ru: "Передняя корзина + задний багажник" },
      { zh: "前后挡泥板", en: "Front & rear fenders", ru: "Переднее и заднее крылья" },
      { zh: "可拆卸辅助轮", en: "Removable training wheels", ru: "Съёмные дополнительные колёса" },
      { zh: "全包链罩", en: "Full chain guard", ru: "Полный кожух цепи" }
    ],
    options: [
      { zh: "车篮 / 车铃 / 反光片", en: "Basket, bell, reflectors", ru: "Корзина / звонок / отражатели" },
      { zh: "轮圈与轮胎配色", en: "Rim & tire colours", ru: "Цвета ободов и шин" },
      { zh: "贴花与彩盒定制", en: "Custom decals & colour box", ru: "Индивидуальные наклейки и коробка" }
    ]
  },
  {
    id: "kr-k04",
    code: "KR-K04",
    category: "kids",
    type: "kids",
    featured: false,
    photo: "assets/img/kr-k04-red.jpg",
    photoBg: "#ffffff",
    badge: { zh: "亲子双座", en: "Two seats", ru: "Два места" },
    name: { zh: "12–20 寸亲子双座童车", en: '12–20" Parent-Child Kids Bike', ru: 'Детский велосипед 12–20" с детским сиденьем' },
    tagline: { zh: "后座带靠背与脚踏，带娃一起出门", en: "Rear child seat with backrest and footrests", ru: "Заднее сиденье со спинкой и подножками" },
    summary: {
      zh: "为孩子准备的后置儿童座椅配有靠背、独立鞍座与脚踏，前车篮、挡泥板、辅助轮和全包链罩一应俱全。单速传动配前钳刹与后倒刹，红蓝两色，12–20 寸，适合 3–10 岁；亲子出行一台车解决。",
      en: "A rear child seat with backrest, its own saddle and footrests — plus front basket, fenders, training wheels and full chain guard. Single-speed with front caliper and rear coaster brakes; red or blue, 12–20 inches, ages 3–10. One bike for school runs with a little passenger.",
      ru: "Заднее детское сиденье со спинкой, отдельным седлом и подножками, а также передняя корзина, крылья, дополнительные колёса и полный кожух цепи. Одна скорость, передний ободной и задний ножной тормоз; красный или синий, 12–20 дюймов, для детей 3–10 лет — один велосипед для поездок с маленьким пассажиром."
    },
    color: "#B01A22",
    colors: [
      { hex: "#B01A22", zh: "竞速红", en: "Racing Red", ru: "Красный", photo: "assets/img/kr-k04-red.jpg" },
      { hex: "#153F9C", zh: "宝石蓝", en: "Royal Blue", ru: "Синий", photo: "assets/img/kr-k04-blue.jpg" }
    ],
    wheel: "12″–20″",
    frame: { zh: "高碳钢加长车架", en: "Extended high-carbon steel frame", ru: "Удлинённая рама из высокоуглеродистой стали" },
    age: { zh: "3–10 岁", en: "3–10 years", ru: "3–10 лет" },
    height: { zh: "90–145 cm", en: "90–145 cm", ru: "90–145 см" },
    weight: "10.2 kg",
    load: "75 kg",
    brake: { zh: "前钳刹 + 后倒刹", en: "Front caliper + rear coaster", ru: "Передний ободной + задний ножной" },
    gearing: { zh: "单速", en: "Single speed", ru: "Одна скорость" },
    fork: { zh: "钢制前叉", en: "Steel fork", ru: "Стальная вилка" },
    tire: { zh: "12–20 × 1.75 充气胎", en: "12–20 × 1.75 pneumatic", ru: "12–20 × 1.75, пневматические" },
    carton: "104 × 24 × 48 cm",
    cbm: "0.120 m³",
    pcs40hq: { zh: "490 台", en: "490 pcs", ru: "490 шт." },
    moq: { zh: "100 台 / 款", en: "100 pcs / model", ru: "100 шт. / модель" },
    features: [
      { zh: "后置儿童座椅（靠背 / 鞍座 / 脚踏）", en: "Rear child seat with backrest, saddle & footrests", ru: "Заднее детское сиденье со спинкой, седлом и подножками" },
      { zh: "前车篮与前后挡泥板", en: "Front basket & front/rear fenders", ru: "Передняя корзина и крылья" },
      { zh: "可拆卸辅助轮", en: "Removable training wheels", ru: "Съёмные дополнительные колёса" },
      { zh: "全包链罩", en: "Full chain guard", ru: "Полный кожух цепи" },
      { zh: "加长双座车架", en: "Extended two-seat frame", ru: "Удлинённая рама на два места" }
    ],
    options: [
      { zh: "亲子座椅样式", en: "Child-seat style", ru: "Стиль детского сиденья" },
      { zh: "车篮 / 车铃", en: "Basket / bell", ru: "Корзина / звонок" },
      { zh: "贴花与彩盒定制", en: "Custom decals & colour box", ru: "Индивидуальные наклейки и коробка" }
    ]
  },
  {
    id: "kr-k05",
    code: "KR-K05",
    category: "kids",
    type: "city",
    featured: false,
    photo: "assets/img/kr-k05-pink.jpg",
    photoBg: "#ffffff",
    badge: { zh: "公主款", en: "Princess", ru: "Принцесса" },
    name: { zh: "12–20 寸公主车篮童车", en: '12–20" Princess Basket Kids Bike', ru: 'Детский велосипед «Принцесса» с корзиной 12–20"' },
    tagline: { zh: "花瓣车篮与卡通链罩，女孩的第一台车", en: "Petal basket and cartoon chain guard for her first bike", ru: "Корзина-лепесток и кожух цепи с рисунками для первого велосипеда" },
    summary: {
      zh: "公主风车架配前置塑料车篮、后货架、前后挡泥板与辅助轮，全包链罩印有卡通图案。单速传动、前钳刹加后倒刹，粉、紫、红三色，12–20 寸，适合 3–10 岁女孩。",
      en: "A princess-style frame with a front plastic basket, rear rack, fenders and training wheels, plus a full chain guard decorated with cartoon graphics. Single-speed, front caliper and rear coaster brake; pink, purple or red, 12–20 inches, for girls aged 3–10.",
      ru: "Рама в стиле «принцесса» с передней пластиковой корзиной, задним багажником, крыльями и дополнительными колёсами; полный кожух цепи с мультяшными рисунками. Одна скорость, передний ободной и задний ножной тормоз; розовый, фиолетовый или красный, 12–20 дюймов, для девочек 3–10 лет."
    },
    color: "#E883B3",
    colors: [
      { hex: "#E883B3", zh: "樱花粉", en: "Blossom Pink", ru: "Розовый", photo: "assets/img/kr-k05-pink.jpg" },
      { hex: "#70389E", zh: "葡萄紫", en: "Grape Purple", ru: "Фиолетовый", photo: "assets/img/kr-k05-purple.jpg" },
      { hex: "#C10F15", zh: "樱桃红", en: "Cherry Red", ru: "Красный", photo: "assets/img/kr-k05-red.jpg" }
    ],
    wheel: "12″–20″",
    frame: { zh: "高碳钢公主车架（低跨点）", en: "High-carbon steel princess frame, step-through", ru: "Рама «принцесса» из высокоуглеродистой стали, низкая посадка" },
    age: { zh: "3–10 岁", en: "3–10 years", ru: "3–10 лет" },
    height: { zh: "90–145 cm", en: "90–145 cm", ru: "90–145 см" },
    weight: "8.6 kg",
    load: "50 kg",
    brake: { zh: "前钳刹 + 后倒刹", en: "Front caliper + rear coaster", ru: "Передний ободной + задний ножной" },
    gearing: { zh: "单速", en: "Single speed", ru: "Одна скорость" },
    fork: { zh: "钢制前叉", en: "Steel fork", ru: "Стальная вилка" },
    tire: { zh: "12–20 × 1.75 充气胎", en: "12–20 × 1.75 pneumatic", ru: "12–20 × 1.75, пневматические" },
    carton: "98 × 21 × 46 cm",
    cbm: "0.095 m³",
    pcs40hq: { zh: "600 台", en: "600 pcs", ru: "600 шт." },
    moq: { zh: "100 台 / 款", en: "100 pcs / model", ru: "100 шт. / модель" },
    features: [
      { zh: "前置塑料车篮", en: "Front plastic basket", ru: "Передняя пластиковая корзина" },
      { zh: "卡通图案全包链罩", en: "Full chain guard with cartoon graphics", ru: "Полный кожух цепи с мультяшными рисунками" },
      { zh: "后货架与前后挡泥板", en: "Rear rack & front/rear fenders", ru: "Задний багажник и крылья" },
      { zh: "可拆卸辅助轮", en: "Removable training wheels", ru: "Съёмные дополнительные колёса" },
      { zh: "低跨点公主车架", en: "Step-through princess frame", ru: "Низкая рама в стиле принцессы" }
    ],
    options: [
      { zh: "车篮颜色与贴花", en: "Basket colours & decals", ru: "Цвета корзины и наклейки" },
      { zh: "车铃 / 流苏把套", en: "Bell / tassel grips", ru: "Звонок / грипсы с бахромой" },
      { zh: "礼盒包装", en: "Gift-box packing", ru: "Подарочная упаковка" }
    ]
  },
  {
    id: "kr-k06",
    code: "KR-K06",
    category: "kids",
    type: "kids",
    featured: false,
    photo: "assets/img/kr-k06-red.jpg",
    photoBg: "#ffffff",
    badge: { zh: "高旗杆", en: "Flag edition", ru: "С флажком" },
    name: { zh: "12–20 寸龙纹越野童车", en: '12–20" Dragon Flag Kids Bike', ru: 'Детский велосипед «Дракон» с флажком 12–20"' },
    tagline: { zh: "高旗杆与越野胎，小区里最醒目的那台", en: "A tall flag and knobby tires — impossible to miss", ru: "Высокий флажок и внедорожные шины — этот велосипед не пропустишь" },
    summary: {
      zh: "车尾高位旗杆随风摆动，搭配越野花纹轮胎、前车篮、挡泥板与辅助轮。单速传动、全包链罩、前钳刹加后倒刹，红绿蓝三色，12–20 寸，适合 3–10 岁。",
      en: "A tall rear flag pole, knobby tires, front basket, fenders and training wheels. Single-speed with a full chain guard, front caliper and rear coaster brake; red, green or blue, 12–20 inches, ages 3–10.",
      ru: "Высокий задний флажок, внедорожные шины, передняя корзина, крылья и дополнительные колёса. Одна скорость, полный кожух цепи, передний ободной и задний ножной тормоз; красный, зелёный или синий, 12–20 дюймов, для детей 3–10 лет."
    },
    color: "#B81622",
    colors: [
      { hex: "#B81622", zh: "竞速红", en: "Racing Red", ru: "Красный", photo: "assets/img/kr-k06-red.jpg" },
      { hex: "#2BC922", zh: "荧光绿", en: "Lime Green", ru: "Зелёный", photo: "assets/img/kr-k06-green.jpg" },
      { hex: "#1B33AA", zh: "宝石蓝", en: "Royal Blue", ru: "Синий", photo: "assets/img/kr-k06-blue.jpg" }
    ],
    wheel: "12″–20″",
    frame: { zh: "高碳钢运动车架", en: "High-carbon steel sport frame", ru: "Спортивная рама из высокоуглеродистой стали" },
    age: { zh: "3–10 岁", en: "3–10 years", ru: "3–10 лет" },
    height: { zh: "90–145 cm", en: "90–145 cm", ru: "90–145 см" },
    weight: "9.0 kg",
    load: "55 kg",
    brake: { zh: "前钳刹 + 后倒刹", en: "Front caliper + rear coaster", ru: "Передний ободной + задний ножной" },
    gearing: { zh: "单速", en: "Single speed", ru: "Одна скорость" },
    fork: { zh: "钢制前叉", en: "Steel fork", ru: "Стальная вилка" },
    tire: { zh: "12–20 × 1.95 越野胎", en: "12–20 × 1.95 knobby", ru: "12–20 × 1.95, внедорожные" },
    carton: "100 × 22 × 47 cm",
    cbm: "0.103 m³",
    pcs40hq: { zh: "560 台", en: "560 pcs", ru: "560 шт." },
    moq: { zh: "100 台 / 款", en: "100 pcs / model", ru: "100 шт. / модель" },
    features: [
      { zh: "高位后旗杆", en: "Tall rear flag pole", ru: "Высокий задний флажок" },
      { zh: "越野花纹轮胎", en: "Knobby tires", ru: "Внедорожные шины" },
      { zh: "前车篮与前后挡泥板", en: "Front basket & fenders", ru: "Передняя корзина и крылья" },
      { zh: "可拆卸辅助轮", en: "Removable training wheels", ru: "Съёмные дополнительные колёса" },
      { zh: "全包链罩", en: "Full chain guard", ru: "Полный кожух цепи" }
    ],
    options: [
      { zh: "旗面颜色与图案", en: "Flag colour & print", ru: "Цвет и рисунок флажка" },
      { zh: "车篮 / 车铃", en: "Basket / bell", ru: "Корзина / звонок" },
      { zh: "贴花与彩盒定制", en: "Custom decals & colour box", ru: "Индивидуальные наклейки и коробка" }
    ]
  },
  {
    id: "kr-k07",
    code: "KR-K07",
    category: "kids",
    type: "city",
    featured: true,
    photo: "assets/img/kr-k07-lightpink.jpg",
    photoBg: "#ffffff",
    badge: { zh: "娃娃座", en: "Doll seat", ru: "Сиденье для куклы" },
    name: { zh: "12–20 寸公主娃娃座童车", en: '12–20" Princess Doll-Seat Kids Bike', ru: 'Детский велосипед «Принцесса» с сиденьем для куклы 12–20"' },
    tagline: { zh: "皇冠车篮、娃娃座与风车把饰", en: "Crown basket, doll seat and pinwheel", ru: "Корзина-корона, сиденье для куклы и вертушка" },
    summary: {
      zh: "为小女孩准备的公主童车：皇冠造型前车篮、爱心靠背娃娃座与后置储物盒、车把风车装饰和彩珠，搭配辅助轮、挡泥板与卡通链罩。单速传动，前钳刹加后倒刹，浅粉、深粉、紫三色，12–20 寸，适合 3–10 岁。",
      en: "A princess bike for little girls: a crown-shaped front basket, a heart-backrest doll seat with a rear storage box, a pinwheel handlebar charm and beads — plus training wheels, fenders and a cartoon chain guard. Single-speed, front caliper and rear coaster brake; light pink, hot pink or purple, 12–20 inches, ages 3–10.",
      ru: "Велосипед «Принцесса» для маленьких девочек: передняя корзина в форме короны, сиденье для куклы со спинкой-сердечком и задним боксом, вертушка и бусины на руле, а также дополнительные колёса, крылья и кожух цепи с рисунками. Одна скорость, передний ободной и задний ножной тормоз; нежно-розовый, ярко-розовый или фиолетовый, 12–20 дюймов, для детей 3–10 лет."
    },
    color: "#CA7CAC",
    colors: [
      { hex: "#CA7CAC", zh: "浅粉", en: "Light Pink", ru: "Нежно-розовый", photo: "assets/img/kr-k07-lightpink.jpg" },
      { hex: "#E43B90", zh: "深粉", en: "Hot Pink", ru: "Ярко-розовый", photo: "assets/img/kr-k07-deeppink.jpg" },
      { hex: "#604E9E", zh: "葡萄紫", en: "Grape Purple", ru: "Фиолетовый", photo: "assets/img/kr-k07-purple.jpg" }
    ],
    wheel: "12″–20″",
    frame: { zh: "高碳钢公主车架（低跨点）", en: "High-carbon steel princess frame, step-through", ru: "Рама «принцесса» из высокоуглеродистой стали, низкая посадка" },
    age: { zh: "3–10 岁", en: "3–10 years", ru: "3–10 лет" },
    height: { zh: "90–145 cm", en: "90–145 cm", ru: "90–145 см" },
    weight: "10.2 kg",
    load: "50 kg",
    brake: { zh: "前钳刹 + 后倒刹", en: "Front caliper + rear coaster", ru: "Передний ободной + задний ножной" },
    gearing: { zh: "单速", en: "Single speed", ru: "Одна скорость" },
    fork: { zh: "钢制前叉", en: "Steel fork", ru: "Стальная вилка" },
    tire: { zh: "12–20 × 1.75 充气胎", en: "12–20 × 1.75 pneumatic", ru: "12–20 × 1.75, пневматические" },
    carton: "104 × 24 × 50 cm",
    cbm: "0.125 m³",
    pcs40hq: { zh: "470 台", en: "470 pcs", ru: "470 шт." },
    moq: { zh: "100 台 / 款", en: "100 pcs / model", ru: "100 шт. / модель" },
    features: [
      { zh: "皇冠造型前置车篮", en: "Crown-shaped front basket", ru: "Передняя корзина в форме короны" },
      { zh: "爱心靠背娃娃座与后置储物盒", en: "Heart-backrest doll seat & rear storage box", ru: "Сиденье для куклы со спинкой-сердечком и задний бокс" },
      { zh: "风车把饰与彩珠", en: "Pinwheel handlebar charm & beads", ru: "Вертушка на руле и бусины" },
      { zh: "可拆卸辅助轮与挡泥板", en: "Training wheels & fenders", ru: "Дополнительные колёса и крылья" },
      { zh: "卡通图案全包链罩", en: "Cartoon full chain guard", ru: "Полный кожух цепи с рисунками" }
    ],
    options: [
      { zh: "车篮 / 风车 / 彩珠配色", en: "Basket, pinwheel & bead colours", ru: "Цвета корзины, вертушки и бусин" },
      { zh: "娃娃座垫颜色", en: "Doll-seat pad colours", ru: "Цвета подушки сиденья для куклы" },
      { zh: "礼盒包装", en: "Gift-box packing", ru: "Подарочная упаковка" }
    ]
  },
  {
    id: "kr-k08",
    code: "KR-K08",
    category: "kids",
    type: "city",
    featured: false,
    photo: "assets/img/kr-k08-pink.jpg",
    photoBg: "#ffffff",
    badge: { zh: "复古配色", en: "Retro colours", ru: "Ретро-цвета" },
    name: { zh: "12–20 寸复古奶油童车", en: '12–20" Retro Pastel Kids Bike', ru: 'Ретро-велосипед 12–20" в пастельных тонах' },
    tagline: { zh: "奶油车架与藤编车篮，复古又清新", en: "Cream frame and a wicker-look basket — retro and fresh", ru: "Кремовая рама и плетёная корзина — ретро и свежо" },
    summary: {
      zh: "低饱和奶油色系车架搭配棕色鞍座与把套，藤编造型前车篮、前后挡泥板、辅助轮与卡通链罩。单速传动，前钳刹加后倒刹，浅粉、浅紫、米黄、青色，12–20 寸，适合 3–10 岁。",
      en: "A low-saturation pastel frame with brown saddle and grips, a wicker-look front basket, fenders, training wheels and a cartoon chain guard. Single-speed, front caliper and rear coaster brake; pink, lilac, beige or teal, 12–20 inches, ages 3–10.",
      ru: "Рама в пастельных тонах, коричневое седло и грипсы, передняя корзина под лозу, крылья, дополнительные колёса и кожух цепи с рисунками. Одна скорость, передний ободной и задний ножной тормоз; розовый, сиреневый, бежевый или бирюзовый, 12–20 дюймов, для детей 3–10 лет."
    },
    color: "#F3B7CB",
    colors: [
      { hex: "#F3B7CB", zh: "浅粉", en: "Pastel Pink", ru: "Нежно-розовый", photo: "assets/img/kr-k08-pink.jpg" },
      { hex: "#C9A6DD", zh: "浅紫", en: "Lilac", ru: "Сиреневый", photo: "assets/img/kr-k08-lilac.jpg" },
      { hex: "#F1E0B0", zh: "米黄", en: "Cream Beige", ru: "Бежевый", photo: "assets/img/kr-k08-beige.jpg" },
      { hex: "#A9DED4", zh: "薄荷青", en: "Mint Teal", ru: "Мятно-бирюзовый", photo: "assets/img/kr-k08-teal.jpg" }
    ],
    wheel: "12″–20″",
    frame: { zh: "高碳钢复古低跨点车架", en: "Retro high-carbon steel step-through frame", ru: "Ретро-рама из высокоуглеродистой стали, низкая посадка" },
    age: { zh: "3–10 岁", en: "3–10 years", ru: "3–10 лет" },
    height: { zh: "90–145 cm", en: "90–145 cm", ru: "90–145 см" },
    weight: "8.2 kg",
    load: "50 kg",
    brake: { zh: "前钳刹 + 后倒刹", en: "Front caliper + rear coaster", ru: "Передний ободной + задний ножной" },
    gearing: { zh: "单速", en: "Single speed", ru: "Одна скорость" },
    fork: { zh: "钢制前叉", en: "Steel fork", ru: "Стальная вилка" },
    tire: { zh: "12–20 × 1.75 充气胎", en: "12–20 × 1.75 pneumatic", ru: "12–20 × 1.75, пневматические" },
    carton: "97 × 21 × 45 cm",
    cbm: "0.092 m³",
    pcs40hq: { zh: "620 台", en: "620 pcs", ru: "620 шт." },
    moq: { zh: "100 台 / 款", en: "100 pcs / model", ru: "100 шт. / модель" },
    features: [
      { zh: "低饱和奶油色系涂装", en: "Soft pastel paint", ru: "Мягкая пастельная окраска" },
      { zh: "藤编造型前车篮", en: "Wicker-look front basket", ru: "Передняя корзина под лозу" },
      { zh: "棕色鞍座与把套", en: "Brown saddle & grips", ru: "Коричневые седло и грипсы" },
      { zh: "前后挡泥板与辅助轮", en: "Fenders & training wheels", ru: "Крылья и дополнительные колёса" },
      { zh: "卡通图案全包链罩", en: "Cartoon full chain guard", ru: "Полный кожух цепи с рисунками" }
    ],
    options: [
      { zh: "车篮 / 把套 / 鞍座配色", en: "Basket, grip & saddle colours", ru: "Цвета корзины, грипс и седла" },
      { zh: "车铃 / 流苏把套", en: "Bell / tassel grips", ru: "Звонок / грипсы с бахромой" },
      { zh: "礼盒包装", en: "Gift-box packing", ru: "Подарочная упаковка" }
    ]
  },
  {
    id: "kr-k09",
    code: "KR-K09",
    category: "kids",
    type: "kids",
    featured: false,
    photo: "assets/img/kr-k09-red.jpg",
    photoBg: "linear-gradient(to bottom, #a9ab9e, #88857e)",
    badge: { zh: "实拍热款", en: "Popular pick", ru: "Хит" },
    name: { zh: "12–20 寸运动车篮童车", en: '12–20" Sport Kids Bike with Basket', ru: 'Спортивный детский велосипед 12–20" с корзиной' },
    tagline: { zh: "黑色车篮配运动车架，日常通勤款", en: "Black basket on a sporty frame — the everyday ride", ru: "Чёрная корзина и спортивная рама — на каждый день" },
    summary: {
      zh: "运动车架配黑色塑料前车篮、前后挡泥板与辅助轮，单速传动与全包链罩，前钳刹加后倒刹。红绿两色，12–20 寸，适合 3–10 岁日常骑行。",
      en: "A sporty frame with a black plastic front basket, front and rear fenders and training wheels, plus single-speed drive, full chain guard, front caliper and rear coaster brake. Red or green, 12–20 inches, ages 3–10 for everyday riding.",
      ru: "Спортивная рама с чёрной пластиковой корзиной, крыльями и дополнительными колёсами; одна скорость, полный кожух цепи, передний ободной и задний ножной тормоз. Красный или зелёный, 12–20 дюймов, для детей 3–10 лет."
    },
    color: "#B32A2F",
    colors: [
      { hex: "#B32A2F", zh: "竞速红", en: "Racing Red", ru: "Красный", photo: "assets/img/kr-k09-red.jpg", photoBg: "linear-gradient(to bottom, #a9ab9e, #88857e)" },
      { hex: "#6BC94F", zh: "草绿", en: "Grass Green", ru: "Зелёный", photo: "assets/img/kr-k09-green.jpg", photoBg: "linear-gradient(to bottom, #9d9b8f, #817e75)" }
    ],
    wheel: "12″–20″",
    frame: { zh: "高碳钢运动车架", en: "High-carbon steel sport frame", ru: "Спортивная рама из высокоуглеродистой стали" },
    age: { zh: "3–10 岁", en: "3–10 years", ru: "3–10 лет" },
    height: { zh: "90–145 cm", en: "90–145 cm", ru: "90–145 см" },
    weight: "8.4 kg",
    load: "55 kg",
    brake: { zh: "前钳刹 + 后倒刹", en: "Front caliper + rear coaster", ru: "Передний ободной + задний ножной" },
    gearing: { zh: "单速", en: "Single speed", ru: "Одна скорость" },
    fork: { zh: "钢制前叉", en: "Steel fork", ru: "Стальная вилка" },
    tire: { zh: "12–20 × 1.75 充气胎", en: "12–20 × 1.75 pneumatic", ru: "12–20 × 1.75, пневматические" },
    carton: "96 × 20 × 45 cm",
    cbm: "0.086 m³",
    pcs40hq: { zh: "650 台", en: "650 pcs", ru: "650 шт." },
    moq: { zh: "100 台 / 款", en: "100 pcs / model", ru: "100 шт. / модель" },
    features: [
      { zh: "黑色塑料前车篮", en: "Black plastic front basket", ru: "Чёрная пластиковая передняя корзина" },
      { zh: "运动车架", en: "Sport frame", ru: "Спортивная рама" },
      { zh: "前后挡泥板", en: "Front & rear fenders", ru: "Переднее и заднее крылья" },
      { zh: "可拆卸辅助轮", en: "Removable training wheels", ru: "Съёмные дополнительные колёса" },
      { zh: "全包链罩", en: "Full chain guard", ru: "Полный кожух цепи" }
    ],
    options: [
      { zh: "车篮颜色", en: "Basket colours", ru: "Цвета корзины" },
      { zh: "车铃 / 反光片", en: "Bell / reflectors", ru: "Звонок / отражатели" },
      { zh: "贴花与彩盒定制", en: "Custom decals & colour box", ru: "Индивидуальные наклейки и коробка" }
    ]
  },
  {
    id: "kr-k10",
    code: "KR-K10",
    category: "kids",
    type: "kids",
    featured: false,
    photo: "assets/img/kr-k10-red.jpg",
    photoBg: "#ffffff",
    badge: { zh: "2.5 宽胎", en: "2.5 wide tires", ru: "Шины 2.5" },
    name: { zh: "12–20 寸宽胎运动童车", en: '12–20" Wide-Tire Sport Kids Bike', ru: 'Спортивный детский велосипед 12–20" на широких шинах' },
    tagline: { zh: "2.5 宽胎，抓地更稳", en: "2.5-inch wide tires for extra grip", ru: "Шины шириной 2.5 дюйма для лучшего сцепления" },
    summary: {
      zh: "运动车架配 2.5 宽胎、前车篮、后货架、挡泥板与辅助轮，单速传动、全包链罩，前钳刹加后倒刹。红蓝黄三色，12–20 寸，适合 3–10 岁；宽胎在小区路面与公园土路上都更稳。",
      en: "A sporty frame on 2.5-inch wide tires with a front basket, rear rack, fenders and training wheels; single-speed, full chain guard, front caliper and rear coaster brake. Red, blue or yellow, 12–20 inches, ages 3–10 — wider rubber feels steadier on pavement and park paths.",
      ru: "Спортивная рама на широких шинах 2,5 дюйма с передней корзиной, задним багажником, крыльями и дополнительными колёсами; одна скорость, полный кожух цепи, передний ободной и задний ножной тормоз. Красный, синий или жёлтый, 12–20 дюймов, для детей 3–10 лет — широкая резина увереннее на асфальте и парковых дорожках."
    },
    color: "#C4382F",
    colors: [
      { hex: "#C4382F", zh: "竞速红", en: "Racing Red", ru: "Красный", photo: "assets/img/kr-k10-red.jpg" },
      { hex: "#2979CA", zh: "宝石蓝", en: "Royal Blue", ru: "Синий", photo: "assets/img/kr-k10-blue.jpg" },
      { hex: "#CFCF5D", zh: "芥末黄", en: "Mustard Yellow", ru: "Жёлтый", photo: "assets/img/kr-k10-yellow.jpg" }
    ],
    wheel: "12″–20″",
    frame: { zh: "高碳钢运动车架", en: "High-carbon steel sport frame", ru: "Спортивная рама из высокоуглеродистой стали" },
    age: { zh: "3–10 岁", en: "3–10 years", ru: "3–10 лет" },
    height: { zh: "90–145 cm", en: "90–145 cm", ru: "90–145 см" },
    weight: "9.5 kg",
    load: "60 kg",
    brake: { zh: "前钳刹 + 后倒刹", en: "Front caliper + rear coaster", ru: "Передний ободной + задний ножной" },
    gearing: { zh: "单速", en: "Single speed", ru: "Одна скорость" },
    fork: { zh: "钢制前叉", en: "Steel fork", ru: "Стальная вилка" },
    tire: { zh: "12–20 × 2.5 宽胎", en: "12–20 × 2.5 wide", ru: "12–20 × 2.5, широкие" },
    carton: "100 × 23 × 46 cm",
    cbm: "0.106 m³",
    pcs40hq: { zh: "550 台", en: "550 pcs", ru: "550 шт." },
    moq: { zh: "100 台 / 款", en: "100 pcs / model", ru: "100 шт. / модель" },
    features: [
      { zh: "2.5 宽胎", en: "2.5-inch wide tires", ru: "Широкие шины 2,5 дюйма" },
      { zh: "前车篮 + 后货架", en: "Front basket + rear rack", ru: "Передняя корзина + задний багажник" },
      { zh: "前后挡泥板与辅助轮", en: "Fenders & training wheels", ru: "Крылья и дополнительные колёса" },
      { zh: "全包链罩", en: "Full chain guard", ru: "Полный кожух цепи" },
      { zh: "运动车架", en: "Sport frame", ru: "Спортивная рама" }
    ],
    options: [
      { zh: "车篮 / 车铃 / 反光片", en: "Basket, bell, reflectors", ru: "Корзина / звонок / отражатели" },
      { zh: "轮胎与轮圈配色", en: "Tire & rim colours", ru: "Цвета шин и ободов" },
      { zh: "贴花与彩盒定制", en: "Custom decals & colour box", ru: "Индивидуальные наклейки и коробка" }
    ]
  },
  {
    id: "kr-k11",
    code: "KR-K11",
    category: "kids",
    type: "kids",
    featured: false,
    photo: "assets/img/kr-k11-orange.jpg",
    photoBg: "#ffffff",
    badge: { zh: "灯罩车篮", en: "Lamp basket", ru: "Корзина-фонарь" },
    name: { zh: "12–20 寸灯罩车篮童车", en: '12–20" Lamp-Basket Kids Bike', ru: 'Детский велосипед с корзиной-фонарём 12–20"' },
    tagline: { zh: "灯罩形大车篮与一体式轮毂", en: "Lamp-shaped basket and one-piece mag wheels", ru: "Большая корзина-фонарь и цельные литые колёса" },
    summary: {
      zh: "造型独特的灯罩形大前篮，搭配一体式三辐轮毂、前后挡泥板、辅助轮与全包链罩。单速传动，前钳刹加后倒刹，橙、粉、红、蓝四色，12–20 寸，适合 3–10 岁。",
      en: "A distinctive lamp-shaped front basket with one-piece three-spoke mag wheels, fenders, training wheels and a full chain guard. Single-speed, front caliper and rear coaster brake; orange, pink, red or blue, 12–20 inches, ages 3–10.",
      ru: "Оригинальная большая передняя корзина в форме фонаря, цельные трёхспицевые литые колёса, крылья, дополнительные колёса и полный кожух цепи. Одна скорость, передний ободной и задний ножной тормоз; оранжевый, розовый, красный или синий, 12–20 дюймов, для детей 3–10 лет."
    },
    color: "#F7821B",
    colors: [
      { hex: "#F7821B", zh: "活力橙", en: "Vivid Orange", ru: "Оранжевый", photo: "assets/img/kr-k11-orange.jpg" },
      { hex: "#DA7E99", zh: "樱花粉", en: "Blossom Pink", ru: "Розовый", photo: "assets/img/kr-k11-pink.jpg" },
      { hex: "#D32828", zh: "竞速红", en: "Racing Red", ru: "Красный", photo: "assets/img/kr-k11-red.jpg", photoBg: "linear-gradient(to bottom, #c96c71 0%, #d37e83 45%, #f9ced7 100%)" },
      { hex: "#154FC5", zh: "宝石蓝", en: "Royal Blue", ru: "Синий", photo: "assets/img/kr-k11-blue.jpg" }
    ],
    wheel: "12″–20″",
    frame: { zh: "高碳钢低跨点车架", en: "High-carbon steel, low standover", ru: "Высокоуглеродистая сталь, низкая посадка" },
    age: { zh: "3–10 岁", en: "3–10 years", ru: "3–10 лет" },
    height: { zh: "90–145 cm", en: "90–145 cm", ru: "90–145 см" },
    weight: "9.4 kg",
    load: "55 kg",
    brake: { zh: "前钳刹 + 后倒刹", en: "Front caliper + rear coaster", ru: "Передний ободной + задний ножной" },
    gearing: { zh: "单速", en: "Single speed", ru: "Одна скорость" },
    fork: { zh: "钢制前叉", en: "Steel fork", ru: "Стальная вилка" },
    tire: { zh: "12–20 × 1.75 充气胎", en: "12–20 × 1.75 pneumatic", ru: "12–20 × 1.75, пневматические" },
    carton: "100 × 23 × 48 cm",
    cbm: "0.110 m³",
    pcs40hq: { zh: "530 台", en: "530 pcs", ru: "530 шт." },
    moq: { zh: "100 台 / 款", en: "100 pcs / model", ru: "100 шт. / модель" },
    features: [
      { zh: "灯罩造型大前篮", en: "Lamp-shaped front basket", ru: "Большая корзина в форме фонаря" },
      { zh: "一体式三辐轮毂", en: "One-piece three-spoke mag wheels", ru: "Цельные трёхспицевые литые колёса" },
      { zh: "前后挡泥板与辅助轮", en: "Fenders & training wheels", ru: "Крылья и дополнительные колёса" },
      { zh: "全包链罩", en: "Full chain guard", ru: "Полный кожух цепи" },
      { zh: "低跨点车架", en: "Low standover frame", ru: "Низкая рама" }
    ],
    options: [
      { zh: "车篮配色", en: "Basket colours", ru: "Цвета корзины" },
      { zh: "轮毂颜色", en: "Wheel colours", ru: "Цвета колёс" },
      { zh: "贴花与彩盒定制", en: "Custom decals & colour box", ru: "Индивидуальные наклейки и коробка" }
    ]
  },
  {
    id: "kr-k12",
    code: "KR-K12",
    category: "kids",
    type: "kids",
    featured: false,
    photo: "assets/img/kr-k12-orange.jpg",
    photoBg: "#fef9fe",
    badge: { zh: "一体轮", en: "Mag wheels", ru: "Литые колёса" },
    name: { zh: "12–20 寸一体轮车篮童车", en: '12–20" Mag-Wheel Basket Kids Bike', ru: 'Детский велосипед с литыми колёсами и корзиной 12–20"' },
    tagline: { zh: "一体式轮毂加前车篮，维护更省心", en: "Mag wheels and a basket — low maintenance", ru: "Литые колёса и корзина — минимум ухода" },
    summary: {
      zh: "实用型车篮童车：前车篮、挡泥板、辅助轮、全包链罩与一体式轮毂。单速传动，前钳刹加后倒刹，橙、粉、红、绿四色，12–20 寸，适合 3–10 岁。",
      en: "A practical basket bike: front basket, fenders, training wheels, full chain guard and one-piece mag wheels. Single-speed, front caliper and rear coaster brake; orange, pink, red or green, 12–20 inches, ages 3–10.",
      ru: "Практичный велосипед с корзиной: передняя корзина, крылья, дополнительные колёса, полный кожух цепи и цельные литые колёса. Одна скорость, передний ободной и задний ножной тормоз; оранжевый, розовый, красный или зелёный, 12–20 дюймов, для детей 3–10 лет."
    },
    color: "#E6672B",
    colors: [
      { hex: "#E6672B", zh: "活力橙", en: "Vivid Orange", ru: "Оранжевый", photo: "assets/img/kr-k12-orange.jpg" },
      { hex: "#E993C1", zh: "樱花粉", en: "Blossom Pink", ru: "Розовый", photo: "assets/img/kr-k12-pink.jpg" },
      { hex: "#DC1D2A", zh: "竞速红", en: "Racing Red", ru: "Красный", photo: "assets/img/kr-k12-red.jpg" },
      { hex: "#BFE089", zh: "苹果绿", en: "Apple Green", ru: "Зелёный", photo: "assets/img/kr-k12-green.jpg" }
    ],
    wheel: "12″–20″",
    frame: { zh: "高碳钢低跨点车架", en: "High-carbon steel, low standover", ru: "Высокоуглеродистая сталь, низкая посадка" },
    age: { zh: "3–10 岁", en: "3–10 years", ru: "3–10 лет" },
    height: { zh: "90–145 cm", en: "90–145 cm", ru: "90–145 см" },
    weight: "9.2 kg",
    load: "55 kg",
    brake: { zh: "前钳刹 + 后倒刹", en: "Front caliper + rear coaster", ru: "Передний ободной + задний ножной" },
    gearing: { zh: "单速", en: "Single speed", ru: "Одна скорость" },
    fork: { zh: "钢制前叉", en: "Steel fork", ru: "Стальная вилка" },
    tire: { zh: "12–20 × 1.75 充气胎", en: "12–20 × 1.75 pneumatic", ru: "12–20 × 1.75, пневматические" },
    carton: "99 × 22 × 47 cm",
    cbm: "0.102 m³",
    pcs40hq: { zh: "560 台", en: "560 pcs", ru: "560 шт." },
    moq: { zh: "100 台 / 款", en: "100 pcs / model", ru: "100 шт. / модель" },
    features: [
      { zh: "一体式轮毂", en: "One-piece mag wheels", ru: "Цельные литые колёса" },
      { zh: "前车篮", en: "Front basket", ru: "Передняя корзина" },
      { zh: "前后挡泥板与辅助轮", en: "Fenders & training wheels", ru: "Крылья и дополнительные колёса" },
      { zh: "全包链罩", en: "Full chain guard", ru: "Полный кожух цепи" },
      { zh: "低跨点车架", en: "Low standover frame", ru: "Низкая рама" }
    ],
    options: [
      { zh: "车篮配色", en: "Basket colours", ru: "Цвета корзины" },
      { zh: "车铃 / 反光片", en: "Bell / reflectors", ru: "Звонок / отражатели" },
      { zh: "贴花与彩盒定制", en: "Custom decals & colour box", ru: "Индивидуальные наклейки и коробка" }
    ]
  },
  {
    id: "kr-mt1",
    code: "KR-MT1",
    category: "geared",
    type: "mtb",
    featured: false,
    photo: "assets/img/kr-mt1-grey.jpg",
    photoBg: "#07080b",
    badge: { zh: "新款实拍", en: "New arrival", ru: "Новинка" },
    name: { zh: "16–22 寸 7 速儿童山地车", en: '16–22" 7-Speed Kids Mountain Bike', ru: 'Детский горный велосипед 16–22", 7 скоростей' },
    tagline: { zh: "碟刹加 7 速，第一台真正的山地车", en: "Disc brakes and 7 speeds — their first real MTB", ru: "Дисковые тормоза и 7 скоростей — первый настоящий MTB" },
    summary: {
      zh: "为 5–10 岁孩子准备的 16–22 寸山地车：前后机械碟刹、7 速后拨、越野宽胎与前后挡泥板，一体式轮毂结实耐造。灰、玫瑰金、白三色可选，适合从小区第一次骑到公园土路。",
      en: "A 16–22-inch mountain bike for ages 5–10: front and rear mechanical disc brakes, a 7-speed rear derailleur, wide knobby tires, front and rear fenders and sturdy one-piece mag wheels. Choose grey, rose gold or white for first rides from the block to park trails.",
      ru: "Горный велосипед 16–22 дюйма для детей 5–10 лет: передние и задние механические дисковые тормоза, задний переключатель на 7 скоростей, широкие внедорожные шины, крылья и прочные цельные литые колёса. Серый, розовое золото или белый — для первых поездок от двора до парковых троп."
    },
    color: "#8A8F96",
    colors: [
      { hex: "#8A8F96", zh: "金属灰", en: "Gunmetal Grey", ru: "Серый металлик", photo: "assets/img/kr-mt1-grey.jpg" },
      { hex: "#B78E8A", zh: "玫瑰金", en: "Rose Gold", ru: "Розовое золото", photo: "assets/img/kr-mt1-rosegold.jpg" },
      { hex: "#F2F2F2", zh: "珍珠白", en: "Pearl White", ru: "Жемчужно-белый", photo: "assets/img/kr-mt1-white.jpg" }
    ],
    wheel: "16″–22″",
    frame: { zh: "高碳钢山地车架", en: "High-carbon steel MTB frame", ru: "Рама MTB из высокоуглеродистой стали" },
    age: { zh: "5–10 岁", en: "5–10 years", ru: "5–10 лет" },
    height: { zh: "105–145 cm", en: "105–145 cm", ru: "105–145 см" },
    weight: "11.5 kg",
    load: "70 kg",
    brake: { zh: "前后机械碟刹", en: "Front & rear mechanical disc", ru: "Передние и задние механические дисковые" },
    gearing: { zh: "7 速后拨", en: "7-speed rear derailleur", ru: "Задний переключатель, 7 скоростей" },
    fork: { zh: "钢制硬叉", en: "Rigid steel fork", ru: "Жёсткая стальная вилка" },
    tire: { zh: "16–22 × 1.95 越野胎", en: "16–22 × 1.95 knobby", ru: "16–22 × 1.95, внедорожные" },
    carton: "126 × 21 × 64 cm",
    cbm: "0.169 m³",
    pcs40hq: { zh: "370 台", en: "370 pcs", ru: "370 шт." },
    moq: { zh: "50 台 / 款", en: "50 pcs / model", ru: "50 шт. / модель" },
    features: [
      { zh: "前后机械碟刹", en: "Front & rear mechanical disc brakes", ru: "Передние и задние механические дисковые тормоза" },
      { zh: "7 速后拨", en: "7-speed rear derailleur", ru: "Задний переключатель на 7 скоростей" },
      { zh: "越野宽胎", en: "Wide knobby tires", ru: "Широкие внедорожные шины" },
      { zh: "前后挡泥板", en: "Front & rear fenders", ru: "Переднее и заднее крылья" },
      { zh: "一体式轮毂", en: "One-piece mag wheels", ru: "Цельные литые колёса" }
    ],
    options: [
      { zh: "挡泥板 / 后货架", en: "Mudguards / rear rack", ru: "Крылья / задний багажник" },
      { zh: "轮毂配色", en: "Wheel colours", ru: "Цвета колёс" },
      { zh: "贴花与彩盒定制", en: "Custom decals & colour box", ru: "Индивидуальные наклейки и коробка" }
    ]
  },
  {
    id: "kr-mt2",
    code: "KR-MT2",
    category: "geared",
    type: "mtb",
    featured: true,
    photo: "assets/img/kr-mt2-pinkgrey.jpg",
    photoBg: "linear-gradient(to bottom, #111312 0%, #3a3b37 38%, #7e807b 72%, #8a8c87 100%)",
    badge: { zh: "新款实拍", en: "New arrival", ru: "Новинка" },
    name: { zh: "18–26 寸 7 速儿童山地车", en: '18–26" 7-Speed Kids Mountain Bike', ru: 'Детский горный велосипед 18–26", 7 скоростей' },
    tagline: { zh: "前避震与碟刹，从小区一路骑到山道", en: "Suspension, discs and 7 speeds — from the block to the trail", ru: "Амортизация, диски и 7 скоростей — от двора до трассы" },
    summary: {
      zh: "覆盖 18–26 寸的进阶山地车：前避震前叉、前后机械碟刹、7 速后拨与越野花纹轮胎，细辐条轮组更轻快。粉灰单车色，适合 7–14 岁孩子从日常通勤骑到周末山道。",
      en: "A step-up mountain bike across 18–26 inches: suspension fork, front and rear mechanical disc brakes, 7-speed rear derailleur and knobby tires on lighter spoked wheels. One pink-grey finish for ages 7–14, from weekday commutes to weekend trails.",
      ru: "Горный велосипед для уверенных поездок в размерах 18–26 дюймов: амортизационная вилка, передние и задние механические дисковые тормоза, задний переключатель на 7 скоростей и внедорожные шины на более лёгких спицевых колёсах. Окраска «розово-серый», для детей 7–14 лет — от поездок в школу до выходных на трассе."
    },
    color: "#CF5A94",
    colors: [
      { hex: "#CF5A94", zh: "粉灰色", en: "Pink Grey", ru: "Розово-серый", photo: "assets/img/kr-mt2-pinkgrey.jpg", photoBg: "linear-gradient(to bottom, #111312 0%, #3a3b37 38%, #7e807b 72%, #8a8c87 100%)" }
    ],
    wheel: "18″–26″",
    frame: { zh: "高碳钢避震车架", en: "High-carbon steel frame with suspension", ru: "Рама из высокоуглеродистой стали с амортизацией" },
    age: { zh: "7–14 岁", en: "7–14 years", ru: "7–14 лет" },
    height: { zh: "120–165 cm", en: "120–165 cm", ru: "120–165 см" },
    weight: "14.5 kg",
    load: "90 kg",
    brake: { zh: "前后机械碟刹", en: "Front & rear mechanical disc", ru: "Передние и задние механические дисковые" },
    gearing: { zh: "7 速后拨", en: "7-speed rear derailleur", ru: "Задний переключатель, 7 скоростей" },
    fork: { zh: "50 mm 避震前叉", en: "50 mm suspension fork", ru: "Амортизационная вилка 50 мм" },
    tire: { zh: "18–26 × 1.95 越野胎", en: "18–26 × 1.95 knobby", ru: "18–26 × 1.95, внедорожные" },
    carton: "132 × 22 × 68 cm",
    cbm: "0.197 m³",
    pcs40hq: { zh: "300 台", en: "300 pcs", ru: "300 шт." },
    moq: { zh: "50 台 / 款", en: "50 pcs / model", ru: "50 шт. / модель" },
    features: [
      { zh: "50 mm 避震前叉", en: "50 mm suspension fork", ru: "Амортизационная вилка 50 мм" },
      { zh: "前后机械碟刹", en: "Front & rear mechanical disc brakes", ru: "Передние и задние механические дисковые тормоза" },
      { zh: "7 速后拨", en: "7-speed rear derailleur", ru: "Задний переключатель на 7 скоростей" },
      { zh: "越野花纹轮胎", en: "Knobby tires", ru: "Внедорожные шины" },
      { zh: "细辐条轮组", en: "Spoked wheelset", ru: "Спицевые колёса" }
    ],
    options: [
      { zh: "前叉行程升级", en: "Fork-travel upgrade", ru: "Апгрейд хода вилки" },
      { zh: "挡泥板 / 后货架", en: "Mudguards / rear rack", ru: "Крылья / задний багажник" },
      { zh: "定制涂装与贴花", en: "Custom paint & decals", ru: "Индивидуальная окраска и наклейки" },
      { zh: "液压碟刹", en: "Hydraulic disc brakes", ru: "Гидравлические дисковые тормоза" }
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
