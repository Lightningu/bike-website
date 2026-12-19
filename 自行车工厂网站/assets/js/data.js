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
    zh: "中国河北省邢台市平乡县",
    en: "Pingxiang County, Xingtai, Hebei, China",
    ru: "уезд Пинсян, Синтай, Хэбэй, Китай"
  },
  phone: "+86 177 3193 7636",
  phoneHref: "+8617731937636",
  whatsapp: "8617731937636",        // 与 phone 同一号码；国际格式：国家码 + 号码，无 + 与空格
  phone2: "+86 134 0015 7377",
  phone2Href: "+8613400157377",
  whatsapp2: "8613400157377",       // 与 phone2 同一号码
  email: "sales@bangzaibike.com",   // Cloudflare Email Routing 转发邮箱
  hours: {
    zh: "周一至周六 08:30 – 18:00（北京时间）",
    en: "Mon – Sat, 08:30 – 18:00 (GMT+8)",
    ru: "Пн – Сб, 08:30 – 18:00 (GMT+8)"
  },
  established: 2009,
  stats: {
    models: 17,
    sizeRange: "12–26″",
    monthly: "8,000"
  }
};

const CATEGORIES = [
  {
    id: "kids",
    zh: "儿童自行车",
    en: "Kids Bikes",
    ru: "Детские велосипеды",
    spec: {
      zh: "12–20 寸 / 辅助轮 · 车篮 / 3–10 岁",
      en: '12–20" / training wheels · basket / ages 3–10',
      ru: '12–20" / доп. колёса · корзина / 3–10 лет'
    }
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
    }
  },
  {
    id: "scooter",
    zh: "儿童滑板车",
    en: "Kids Scooters",
    ru: "Детские самокаты",
    spec: {
      zh: "两轮 / 3–8 岁 / 车把 70–100 cm",
      en: "2-wheel / ages 3–8 / 70–100 cm bars",
      ru: "2 колеса / 3–8 лет / руль 70–100 см"
    }
  },
  {
    id: "stroller",
    zh: "遛娃神器",
    en: "Push Trikes",
    ru: "Прогулочные велоколяски",
    spec: {
      zh: "四轮手推 / 9–36 个月 / 3 色",
      en: "4-wheel push trike / 9–36 months / 3 colours",
      ru: "4-колёсный велотолкатель / 9–36 мес. / 3 цвета"
    }
  },
  {
    id: "suitcase",
    zh: "遛娃行李箱",
    en: "Ride-On Suitcases",
    ru: "Детские чемоданы-каталки",
    spec: {
      zh: "20 寸 / 3–8 岁 / 承重 50 kg",
      en: "20-inch / ages 3–8 / 50 kg load",
      ru: "20 дюймов / 3–8 лет / нагрузка 50 кг"
    }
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
  // 注：以下 14 款自行车车型的重量、承重、外箱、体积与 40HQ 装载为按对应轮径的估算值，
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
    featured: false,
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
  },
  // ------------------------------------------------------------------------
  // 新增产品线：儿童滑板车 / 遛娃神器 / 遛娃行李箱（各 1 款实拍样机）
  // 注：工厂未提供参数表，以下重量、承重、尺寸、外箱、体积与 40HQ 装载均为
  // 按样机照片与同类产品估算的参考值，量产前请替换为工厂实测数据。
  // 样机照片上的 “SCOOTER”“Baby Qiao”“BABY QIAO” 为样机图案/标识，量产可替换。
  // 可选扩展字段（product.js / products.js / bike-art.js 自动读取）：
  //   keyStats   详情页顶部 3 个核心数据 [{ value, label }]
  //   stageMeta  详情页主图下方参数摘要
  //   specGroups 自定义规格分组 [{ title, rows: [{ label, value }] }]
  //   logiRows   自定义包装与装柜行 [{ label, value, pcs? }]
  //   tableSpec  卡片与目录表“核心规格”摘要
  //   caption    主图说明前缀；views 自定义细节视图 [{ label, tf }]
  // ------------------------------------------------------------------------
  {
    id: "kr-sc01",
    code: "KR-SC01",
    category: "scooter",
    type: "scooter",
    featured: true,
    photo: "assets/img/kr-sc01-purple.jpg",
    photoBg: "linear-gradient(to bottom, #d9bb8d 0%, #cbab7c 58%, #a59e9d 74%, #999a9e 100%)",
    badge: { zh: "新款实拍", en: "New arrival", ru: "Новинка" },
    name: { zh: "两轮儿童滑板车", en: "Two-Wheel Kids Scooter", ru: "Двухколёсный детский самокат" },
    tagline: { zh: "一踩一蹬，从小区滑到公园", en: "Kick, glide and grow — from the block to the park", ru: "Оттолкнулся и поехал — от двора до парка" },
    summary: {
      zh: "梅子紫两轮儿童滑板车：T 型车把配 TPR 防滑把套，立杆高度 70–100 cm 可调并带锁紧夹环，踏板处可折叠收纳。加宽防滑踏板搭配白色三辐 PU 轮，后轮挡泥板兼作脚刹。铝制车架与立杆，适合 3–8 岁、身高 95–140 cm 的孩子；踏板图案可按客户图稿定制。",
      en: "A two-wheel kids scooter in Plum Purple: T-bar with TPR grips, a 70–100 cm height-adjustable stem with locking clamp, and a fold hinge at the deck. The wide anti-slip deck rides on white three-spoke PU wheels, with a rear fender that doubles as a foot brake. Aluminium frame and stem for ages 3–8 and riders 95–140 cm; the deck print can be replaced with the buyer's own artwork.",
      ru: "Двухколёсный детский самокат в сливовом цвете: Т-образный руль с противоскользящими грипсами TPR, регулируемая по высоте стойка 70–100 см с зажимом и складной механизм у деки. Широкая нескользящая дека на белых трёхспицевых колёсах PU, заднее крыло работает как ножной тормоз. Алюминиевая рама и стойка, для детей 3–8 лет ростом 95–140 см; рисунок на деке можно заменить на макет заказчика."
    },
    color: "#5E3048",
    colors: [
      { hex: "#5E3048", zh: "梅子紫", en: "Plum Purple", ru: "Сливовый", photo: "assets/img/kr-sc01-purple.jpg" }
    ],
    wheel: "120 mm",
    frame: { zh: "铝合金车架与立杆", en: "Aluminium frame & stem", ru: "Алюминиевая рама и стойка" },
    age: { zh: "3–8 岁", en: "3–8 years", ru: "3–8 лет" },
    height: { zh: "95–140 cm", en: "95–140 cm", ru: "95–140 см" },
    weight: "3.8 kg",
    load: "80 kg",
    brake: { zh: "后挡泥板脚刹", en: "Rear fender foot brake", ru: "Ножной тормоз-крыло сзади" },
    gearing: { zh: "两轮 / 脚蹬滑行", en: "2-wheel / kick glide", ru: "2 колеса / разгон ногой" },
    fork: { zh: "铝合金立杆，70–100 cm 可调", en: "Aluminium stem, 70–100 cm adjustable", ru: "Алюминиевая стойка, регулировка 70–100 см" },
    tire: { zh: "120 mm PU 轮（白色三辐轮毂）", en: "120 mm PU wheels (white 3-spoke hubs)", ru: "Колёса PU 120 мм (белые трёхспицевые)" },
    carton: "69 × 16 × 30 cm",
    cbm: "0.033 m³",
    pcs40hq: { zh: "1,700 台", en: "1,700 pcs", ru: "1 700 шт." },
    moq: { zh: "200 台 / 款", en: "200 pcs / model", ru: "200 шт. / модель" },
    keyStats: [
      { value: "70–100 cm", label: { zh: "车把高度", en: "Handlebar height", ru: "Высота руля" } },
      { value: "3.8 kg", label: { zh: "整车重量", en: "Weight", ru: "Вес" } },
      { value: "80 kg", label: { zh: "最大承重", en: "Max load", ru: "Макс. нагрузка" } }
    ],
    stageMeta: { zh: "两轮滑板车 / 3–8 岁 / 车把 70–100 cm 可调", en: "2-wheel scooter / ages 3–8 / 70–100 cm adjustable bars", ru: "Двухколёсный самокат / 3–8 лет / руль 70–100 см" },
    tableSpec: { zh: "两轮 / 车把 70–100 cm / 3.8 kg", en: "2-wheel / 70–100 cm bars / 3.8 kg", ru: "2 колеса / руль 70–100 см / 3,8 кг" },
    caption: { zh: "样机实拍 · ", en: "Sample photo · ", ru: "Фото образца · " },
    views: [
      { label: { zh: "侧面", en: "Side", ru: "Сбоку" }, tf: "none" },
      { label: { zh: "车把与立杆", en: "Bars & stem", ru: "Руль и стойка" }, tf: "translate(0%, 34%) scale(1.9)" },
      { label: { zh: "踏板与轮组", en: "Deck & wheels", ru: "Дека и колёса" }, tf: "translate(0%, -32%) scale(1.9)" }
    ],
    specGroups: [
      {
        title: { zh: "尺寸与车架", en: "Size & frame", ru: "Размеры и рама" },
        rows: [
          { label: { zh: "轮径", en: "Wheel size", ru: "Размер колёс" }, value: { zh: "120 mm PU 轮（白色三辐轮毂）", en: "120 mm PU wheels (white 3-spoke hubs)", ru: "Колёса PU 120 мм (белые трёхспицевые)" } },
          { label: { zh: "车架", en: "Frame", ru: "Рама" }, value: { zh: "铝合金车架与立杆", en: "Aluminium frame & stem", ru: "Алюминиевая рама и стойка" } },
          { label: { zh: "适用年龄", en: "Rider age", ru: "Возраст райдера" }, value: { zh: "3–8 岁", en: "3–8 years", ru: "3–8 лет" } },
          { label: { zh: "建议身高", en: "Rider height", ru: "Рост райдера" }, value: { zh: "95–140 cm", en: "95–140 cm", ru: "95–140 см" } },
          { label: { zh: "车把高度", en: "Handlebar height", ru: "Высота руля" }, value: { zh: "70–100 cm 可调", en: "70–100 cm, adjustable", ru: "70–100 см, регулируемая" } },
          { label: { zh: "整车重量", en: "Weight", ru: "Вес" }, value: "3.8 kg" },
          { label: { zh: "最大承重", en: "Max load", ru: "Макс. нагрузка" }, value: "80 kg" }
        ]
      },
      {
        title: { zh: "配置", en: "Equipment", ru: "Оснащение" },
        rows: [
          { label: { zh: "车把", en: "Handlebar", ru: "Руль" }, value: { zh: "T 型车把 + TPR 防滑把套", en: "T-bar with TPR grips", ru: "Т-образный руль с грипсами TPR" } },
          { label: { zh: "踏板", en: "Deck", ru: "Дека" }, value: { zh: "加宽防滑踏板，踏板处可折叠", en: "Wide anti-slip deck with fold hinge", ru: "Широкая нескользящая дека со складным узлом" } },
          { label: { zh: "立杆锁紧", en: "Stem clamp", ru: "Зажим стойки" }, value: { zh: "锁紧夹环", en: "Locking clamp", ru: "Зажимной хомут" } },
          { label: { zh: "刹车", en: "Brake", ru: "Тормоз" }, value: { zh: "后挡泥板脚刹", en: "Rear fender foot brake", ru: "Ножной тормоз-крыло сзади" } },
          { label: { zh: "轮组", en: "Wheels", ru: "Колёса" }, value: { zh: "白色三辐 PU 轮", en: "White 3-spoke PU wheels", ru: "Белые трёхспицевые колёса PU" } }
        ]
      }
    ],
    logiRows: [
      { label: { zh: "外箱尺寸", en: "Carton size", ru: "Размер коробки" }, value: "69 × 16 × 30 cm" },
      { label: { zh: "单箱体积", en: "Carton volume", ru: "Объём коробки" }, value: "0.033 m³" },
      { label: { zh: "40HQ 装载", en: "Units per 40HQ", ru: "Штук в 40HQ" }, value: { zh: "1,700 台", en: "1,700 pcs", ru: "1 700 шт." }, pcs: true },
      { label: { zh: "起订量", en: "MOQ", ru: "MOQ" }, value: { zh: "200 台 / 款", en: "200 pcs / model", ru: "200 шт. / модель" } }
    ],
    features: [
      { zh: "T 型车把配 TPR 防滑把套", en: "T-bar with TPR grips", ru: "Т-образный руль с грипсами TPR" },
      { zh: "立杆 70–100 cm 高度可调", en: "70–100 cm adjustable stem", ru: "Стойка с регулировкой 70–100 см" },
      { zh: "锁紧夹环，调节后固定牢靠", en: "Locking clamp holds the setting", ru: "Зажим надёжно фиксирует стойку" },
      { zh: "踏板处折叠结构，收纳方便", en: "Fold hinge at the deck for storage", ru: "Складной механизм у деки для хранения" },
      { zh: "加宽防滑踏板，图案可定制", en: "Wide anti-slip deck with custom print", ru: "Широкая нескользящая дека с индивидуальным принтом" },
      { zh: "白色三辐 PU 轮与后挡泥板脚刹", en: "White 3-spoke PU wheels & rear fender brake", ru: "Белые трёхспицевые колёса PU и ножной тормоз-крыло" }
    ],
    options: [
      { zh: "踏板图案替换为客户图稿", en: "Deck artwork replaced with customer design", ru: "Рисунок деки по макету заказчика" },
      { zh: "车架颜色与表面处理", en: "Frame colours & finish", ru: "Цвета рамы и покрытие" },
      { zh: "轮毂与把套配色", en: "Wheel & grip colour matching", ru: "Подбор цвета колёс и грипсов" },
      { zh: "彩盒与品牌包装", en: "Colour box & branded packing", ru: "Цветная коробка и брендированная упаковка" }
    ]
  },
  {
    id: "kr-wk01",
    code: "KR-WK01",
    category: "stroller",
    type: "stroller",
    featured: true,
    photo: "assets/img/kr-wk01-white.jpg",
    photoBg: "linear-gradient(to bottom, #ecebf5, #e6e4ef)",
    badge: { zh: "新款实拍", en: "New arrival", ru: "Новинка" },
    name: { zh: "四轮手推遛娃神器", en: "4-Wheel Push Trike", ru: "Четырёхколёсная прогулочная велоколяска" },
    tagline: { zh: "推得稳、坐得舒服，三色可选", en: "Stable to push, comfy to ride — three colours", ru: "Удобно толкать, мягко сидеть — три цвета" },
    summary: {
      zh: "四轮手推遛娃神器：T 型推把、五点式安全带、环形安全护栏与可拆卸餐盘，配脚踏和座下置物篮。前轮可万向转动，后轮加大并带脚刹，车架可折叠收纳。云朵白（无篷）、樱花粉（带遮阳篷）、松果绿（带遮阳篷）三款配色；照片中“Baby Qiao”为样机标识，量产可替换为客户品牌。",
      en: "A four-wheel push trike with a T-bar push handle, five-point harness, safety bar and removable front tray, plus footrest and under-seat basket. Swivel front wheels and larger rear wheels with a foot brake; the frame folds for storage. Three colourways — Cloud White (no canopy), Sakura Pink (with canopy) and Pine Green (with canopy). The Baby Qiao branding in the photos is the sample mark and can be replaced with your own.",
      ru: "Четырёхколёсная прогулочная велоколяска: Т-образная ручка для толкания, ремни безопасности на 5 точек, дуга безопасности и съёмный передний столик, а также подножка и корзина под сиденьем. Поворотные передние колёса и увеличенные задние колёса с ножным тормозом; рама складывается для хранения. Три расцветки: облачно-белая (без капюшона), «Розовый сакуры» (с капюшоном) и хвойно-зелёная (с капюшоном). Надпись Baby Qiao на фото — маркировка образца, её можно заменить на ваш бренд."
    },
    color: "#F2A7BC",
    colors: [
      { hex: "#E9DFD0", zh: "云朵白", en: "Cloud White", ru: "Облачно-белый", photo: "assets/img/kr-wk01-white.jpg" },
      { hex: "#F2A7BC", zh: "樱花粉", en: "Sakura Pink", ru: "Розовый сакуры", photo: "assets/img/kr-wk01-pink.jpg" },
      { hex: "#647A4E", zh: "松果绿", en: "Pine Green", ru: "Хвойно-зелёный", photo: "assets/img/kr-wk01-green.jpg" }
    ],
    wheel: "四轮（前 2 + 后 2）",
    frame: { zh: "可折叠车架", en: "Folding frame", ru: "Складная рама" },
    age: { zh: "9–36 个月", en: "9–36 months", ru: "9–36 мес." },
    height: { zh: "70–105 cm", en: "70–105 cm", ru: "70–105 см" },
    weight: "6.8 kg",
    load: "25 kg",
    brake: { zh: "后轮脚刹", en: "Rear wheel foot brake", ru: "Ножной тормоз на задних колёсах" },
    gearing: { zh: "手推", en: "Push handle", ru: "Ручное управление" },
    fork: { zh: "前轮万向转动", en: "Swivel front wheels", ru: "Поворотные передние колёса" },
    tire: { zh: "前轮小轮 + 加大后轮", en: "Small front wheels + larger rear wheels", ru: "Малые передние и увеличенные задние колёса" },
    carton: "62 × 49 × 34 cm",
    cbm: "0.103 m³",
    pcs40hq: { zh: "550 台", en: "550 pcs", ru: "550 шт." },
    moq: { zh: "50 台 / 款", en: "50 pcs / model", ru: "50 шт. / модель" },
    keyStats: [
      { value: { zh: "9–36 个月", en: "9–36 months", ru: "9–36 мес." }, label: { zh: "适用年龄", en: "Rider age", ru: "Возраст" } },
      { value: "6.8 kg", label: { zh: "整车重量", en: "Weight", ru: "Вес" } },
      { value: "25 kg", label: { zh: "最大承重", en: "Max load", ru: "Макс. нагрузка" } }
    ],
    stageMeta: { zh: "四轮手推 / 9–36 个月 / 可折叠车架", en: "4-wheel push trike / 9–36 months / folding frame", ru: "4-колёсная велоколяска / 9–36 мес. / складная рама" },
    tableSpec: { zh: "四轮手推 / 五点式安全带 / 6.8 kg", en: "4-wheel push / 5-point harness / 6.8 kg", ru: "4 колеса / ремни 5 точек / 6,8 кг" },
    caption: { zh: "样机实拍 · ", en: "Sample photo · ", ru: "Фото образца · " },
    views: [
      { label: { zh: "侧面", en: "Side", ru: "Сбоку" }, tf: "none" },
      { label: { zh: "遮阳篷与座椅", en: "Canopy & seat", ru: "Капюшон и сиденье" }, tf: "translate(0%, 26%) scale(1.8)" },
      { label: { zh: "车轮与置物篮", en: "Wheels & basket", ru: "Колёса и корзина" }, tf: "translate(0%, -28%) scale(1.8)" }
    ],
    specGroups: [
      {
        title: { zh: "尺寸与车架", en: "Size & frame", ru: "Размеры и рама" },
        rows: [
          { label: { zh: "展开尺寸", en: "Unfolded size", ru: "Размер в разложенном виде" }, value: { zh: "约 92 × 48 × 101 cm", en: "Approx. 92 × 48 × 101 cm", ru: "Ок. 92 × 48 × 101 см" } },
          { label: { zh: "折叠尺寸", en: "Folded size", ru: "Размер в сложенном виде" }, value: { zh: "约 60 × 46 × 31 cm", en: "Approx. 60 × 46 × 31 cm", ru: "Ок. 60 × 46 × 31 см" } },
          { label: { zh: "车架", en: "Frame", ru: "Рама" }, value: { zh: "可折叠车架", en: "Folding frame", ru: "Складная рама" } },
          { label: { zh: "适用年龄", en: "Rider age", ru: "Возраст райдера" }, value: { zh: "9–36 个月", en: "9–36 months", ru: "9–36 мес." } },
          { label: { zh: "整车重量", en: "Weight", ru: "Вес" }, value: "6.8 kg" },
          { label: { zh: "最大承重", en: "Max load", ru: "Макс. нагрузка" }, value: "25 kg" }
        ]
      },
      {
        title: { zh: "配置与颜色", en: "Equipment & colours", ru: "Оснащение и цвета" },
        rows: [
          { label: { zh: "安全防护", en: "Safety", ru: "Безопасность" }, value: { zh: "五点式安全带 + 环形安全护栏", en: "5-point harness + safety bar", ru: "Ремни на 5 точек + дуга безопасности" } },
          { label: { zh: "餐盘", en: "Tray", ru: "Столик" }, value: { zh: "可拆卸前餐盘", en: "Removable front tray", ru: "Съёмный передний столик" } },
          { label: { zh: "推把", en: "Push handle", ru: "Ручка для толкания" }, value: { zh: "T 型推把", en: "T-bar push handle", ru: "Т-образная ручка" } },
          { label: { zh: "车轮", en: "Wheels", ru: "Колёса" }, value: { zh: "前轮万向转动，后轮加大并带脚刹", en: "Swivel front wheels; larger rear wheels with foot brake", ru: "Поворотные передние колёса; увеличенные задние с ножным тормозом" } },
          { label: { zh: "收纳", en: "Storage", ru: "Хранение" }, value: { zh: "座下置物篮 + 脚踏", en: "Under-seat basket + footrest", ru: "Корзина под сиденьем + подножка" } },
          { label: { zh: "颜色", en: "Colours", ru: "Цвета" }, value: { zh: "云朵白（无篷）/ 樱花粉（带遮阳篷）/ 松果绿（带遮阳篷）", en: "Cloud White (no canopy) / Sakura Pink (with canopy) / Pine Green (with canopy)", ru: "Облачно-белый (без капюшона) / Розовый сакуры (с капюшоном) / Хвойно-зелёный (с капюшоном)" } }
        ]
      }
    ],
    logiRows: [
      { label: { zh: "外箱尺寸", en: "Carton size", ru: "Размер коробки" }, value: "62 × 49 × 34 cm" },
      { label: { zh: "单箱体积", en: "Carton volume", ru: "Объём коробки" }, value: "0.103 m³" },
      { label: { zh: "40HQ 装载", en: "Units per 40HQ", ru: "Штук в 40HQ" }, value: { zh: "550 台", en: "550 pcs", ru: "550 шт." }, pcs: true },
      { label: { zh: "起订量", en: "MOQ", ru: "MOQ" }, value: { zh: "50 台 / 款", en: "50 pcs / model", ru: "50 шт. / модель" } }
    ],
    features: [
      { zh: "T 型推把，推行省力", en: "T-bar push handle", ru: "Т-образная ручка для толкания" },
      { zh: "五点式安全带与环形安全护栏", en: "5-point harness & safety bar", ru: "Ремни на 5 точек и дуга безопасности" },
      { zh: "可拆卸前餐盘", en: "Removable front tray", ru: "Съёмный передний столик" },
      { zh: "前轮万向转动，后轮加大并带脚刹", en: "Swivel front wheels; larger rear wheels with foot brake", ru: "Поворотные передние колёса; увеличенные задние с ножным тормозом" },
      { zh: "座下置物篮与脚踏", en: "Under-seat basket & footrest", ru: "Корзина под сиденьем и подножка" },
      { zh: "车架可折叠，三色可选", en: "Folding frame, three colours", ru: "Складная рама, три цвета" }
    ],
    options: [
      { zh: "遮阳篷配置可选（云朵白样机无篷）", en: "Canopy optional (Cloud White sample has none)", ru: "Капюшон опционально (у облачно-белого образца его нет)" },
      { zh: "车架与布套配色定制", en: "Custom frame & fabric colours", ru: "Индивидуальные цвета рамы и ткани" },
      { zh: "替换样机“Baby Qiao”标识为客户品牌", en: "Replace sample Baby Qiao branding with your logo", ru: "Замена маркировки Baby Qiao на ваш логотип" },
      { zh: "彩盒与品牌包装", en: "Colour box & branded packing", ru: "Цветная коробка и брендированная упаковка" }
    ]
  },
  {
    id: "kr-lg01",
    code: "KR-LG01",
    category: "suitcase",
    type: "suitcase",
    featured: true,
    photo: "assets/img/kr-lg01-lime.jpg",
    photoBg: "#f9fdfc",
    badge: { zh: "新款实拍", en: "New arrival", ru: "Новинка" },
    name: { zh: "20 寸遛娃行李箱", en: "20-Inch Ride-On Suitcase", ru: "Детский чемодан-каталка 20 дюймов" },
    tagline: { zh: "能坐、能滑、能装的 20 寸行李箱", en: "A seat, a ride and a 20-inch suitcase in one", ru: "Сиденье, каталка и чемодан 20 дюймов в одном" },
    summary: {
      zh: "20 寸青柠绿与白色硬壳遛娃行李箱：箱顶配坐垫，孩子可跨坐滑行；银色多档伸缩 T 型拉杆、前部儿童扶手，底部 4 组万向轮（双排脚轮与带字母图案的大轮）。ABS 硬壳配样机线稿印花，“BABY QIAO”为样机图案，量产可换为客户品牌或图稿。适合 3–8 岁，承重 50 kg。",
      en: "A 20-inch lime-green and white hard-shell ride-on suitcase: top seat pad for kids to sit and scoot along, silver multi-stage telescopic T-handle, front child handrail, and four sets of spinner wheels (dual casters plus large logo-hub wheels). ABS shell with sample line-art print — the BABY QIAO artwork can be replaced with your own brand. For ages 3–8, 50 kg load.",
      ru: "Жёсткий детский чемодан-каталка 20 дюймов в лаймовом и белом цвете: подушка-сиденье сверху, чтобы ребёнок мог сидеть и ехать; серебристая телескопическая Т-ручка с несколькими фиксациями, передний детский поручень и 4 блока поворотных колёс (парные ролики и большие колёса с логотипом). Корпус ABS с принтом-лайн-артом образца — надпись BABY QIAO можно заменить на ваш бренд. Для детей 3–8 лет, нагрузка 50 кг."
    },
    color: "#C9DC32",
    colors: [
      { hex: "#C9DC32", zh: "青柠绿", en: "Lime Green", ru: "Лаймовый", photo: "assets/img/kr-lg01-lime.jpg" }
    ],
    wheel: "20 寸",
    frame: { zh: "ABS 硬壳", en: "ABS hard shell", ru: "Жёсткий корпус ABS" },
    age: { zh: "3–8 岁", en: "3–8 years", ru: "3–8 лет" },
    height: { zh: "95–135 cm", en: "95–135 cm", ru: "95–135 см" },
    weight: "4.6 kg",
    load: "50 kg",
    brake: { zh: "无（滑行/推行）", en: "None (ride-on / push)", ru: "Нет (катание / везение)" },
    gearing: { zh: "无", en: "N/A", ru: "Нет" },
    fork: { zh: "—", en: "—", ru: "—" },
    tire: { zh: "4 组万向轮（双排脚轮 + 大号轮毂）", en: "4 spinner wheel sets (dual casters + large hubs)", ru: "4 блока поворотных колёс (парные ролики + большие)" },
    carton: "46 × 29 × 60 cm",
    cbm: "0.080 m³",
    pcs40hq: { zh: "700 件", en: "700 pcs", ru: "700 шт." },
    moq: { zh: "100 件 / 款", en: "100 pcs / model", ru: "100 шт. / модель" },
    keyStats: [
      { value: { zh: "20 英寸", en: "20-inch", ru: "20 дюймов" }, label: { zh: "箱体尺寸", en: "Suitcase size", ru: "Размер чемодана" } },
      { value: "4.6 kg", label: { zh: "箱体重量", en: "Weight", ru: "Вес" } },
      { value: "50 kg", label: { zh: "最大承重", en: "Max load", ru: "Макс. нагрузка" } }
    ],
    stageMeta: { zh: "20 寸硬壳行李箱 / 3–8 岁 / 承重 50 kg", en: "20-inch hard-shell suitcase / ages 3–8 / 50 kg load", ru: "Жёсткий чемодан 20 дюймов / 3–8 лет / нагрузка 50 кг" },
    tableSpec: { zh: "20 寸 / 可坐滑行 / 4 组万向轮 / 4.6 kg", en: "20-inch / ride-on / 4 spinner sets / 4.6 kg", ru: "20 дюймов / каталка / 4 блока колёс / 4,6 кг" },
    caption: { zh: "样机实拍 · ", en: "Sample photo · ", ru: "Фото образца · " },
    views: [
      { label: { zh: "侧面", en: "Side", ru: "Сбоку" }, tf: "none" },
      { label: { zh: "拉杆与坐垫", en: "Handle & seat", ru: "Ручка и сиденье" }, tf: "translate(0%, 28%) scale(1.8)" },
      { label: { zh: "轮组", en: "Wheels", ru: "Колёса" }, tf: "translate(0%, -34%) scale(2)" }
    ],
    specGroups: [
      {
        title: { zh: "尺寸与箱体", en: "Size & shell", ru: "Размеры и корпус" },
        rows: [
          { label: { zh: "箱体尺寸", en: "Suitcase size", ru: "Размер чемодана" }, value: { zh: "20 英寸", en: "20-inch", ru: "20 дюймов" } },
          { label: { zh: "外壳", en: "Shell", ru: "Корпус" }, value: { zh: "ABS 硬壳（青柠绿 + 白色印花）", en: "ABS hard shell (lime green + white print)", ru: "Жёсткий корпус ABS (лаймовый + белый принт)" } },
          { label: { zh: "拉杆", en: "Pull handle", ru: "Телескопическая ручка" }, value: { zh: "银色多档伸缩 T 型拉杆", en: "Silver multi-stage telescopic T-handle", ru: "Серебристая телескопическая Т-ручка" } },
          { label: { zh: "适用年龄", en: "Rider age", ru: "Возраст райдера" }, value: { zh: "3–8 岁", en: "3–8 years", ru: "3–8 лет" } },
          { label: { zh: "箱体重量", en: "Weight", ru: "Вес" }, value: { zh: "约 4.6 kg", en: "Approx. 4.6 kg", ru: "Ок. 4,6 кг" } },
          { label: { zh: "最大承重", en: "Max load", ru: "Макс. нагрузка" }, value: "50 kg" }
        ]
      },
      {
        title: { zh: "配置", en: "Equipment", ru: "Оснащение" },
        rows: [
          { label: { zh: "坐垫", en: "Seat pad", ru: "Сиденье" }, value: { zh: "箱顶坐垫", en: "Top seat pad", ru: "Подушка-сиденье сверху" } },
          { label: { zh: "扶手", en: "Child handrail", ru: "Поручень" }, value: { zh: "前部儿童扶手", en: "Front child handrail", ru: "Передний детский поручень" } },
          { label: { zh: "轮组", en: "Wheels", ru: "Колёса" }, value: { zh: "4 组万向轮（双排脚轮 + 大号字母轮毂）", en: "4 spinner wheel sets (dual casters + large logo-hub wheels)", ru: "4 блока поворотных колёс (парные ролики + большие колёса с логотипом)" } },
          { label: { zh: "内衬", en: "Lining", ru: "Подкладка" }, value: { zh: "拉链内衬（颜色可定制）", en: "Zipped lining (colour customisable)", ru: "Подкладка на молнии (цвет на выбор)" } },
          { label: { zh: "印花", en: "Print", ru: "Принт" }, value: { zh: "样机线稿印花（可替换）", en: "Sample line-art print (replaceable)", ru: "Принт-лайн-арт образца (заменяемый)" } }
        ]
      }
    ],
    logiRows: [
      { label: { zh: "外箱尺寸", en: "Carton size", ru: "Размер коробки" }, value: "46 × 29 × 60 cm" },
      { label: { zh: "单箱体积", en: "Carton volume", ru: "Объём коробки" }, value: "0.080 m³" },
      { label: { zh: "40HQ 装载", en: "Units per 40HQ", ru: "Штук в 40HQ" }, value: { zh: "700 件", en: "700 pcs", ru: "700 шт." }, pcs: true },
      { label: { zh: "起订量", en: "MOQ", ru: "MOQ" }, value: { zh: "100 件 / 款", en: "100 pcs / model", ru: "100 шт. / модель" } }
    ],
    features: [
      { zh: "箱顶坐垫，可跨坐滑行", en: "Top seat pad for ride-on play", ru: "Подушка сверху — можно сидеть и ехать" },
      { zh: "银色多档伸缩 T 型拉杆", en: "Silver multi-stage telescopic T-handle", ru: "Серебристая телескопическая Т-ручка" },
      { zh: "前部儿童扶手，抓握更稳", en: "Front child handrail", ru: "Передний детский поручень" },
      { zh: "4 组万向轮，转向灵活", en: "4 sets of spinner wheels", ru: "4 блока поворотных колёс" },
      { zh: "ABS 硬壳，青柠绿撞色白色箱面", en: "ABS hard shell in lime green & white", ru: "Жёсткий корпус ABS: лаймовый и белый" },
      { zh: "样机线稿印花，可按品牌定制", en: "Sample line-art print, customisable", ru: "Принт образца — можно заменить на ваш" }
    ],
    options: [
      { zh: "外壳颜色与印花替换（含“BABY QIAO”样机图案）", en: "Custom shell colour & print (replaces sample BABY QIAO artwork)", ru: "Индивидуальный цвет и принт корпуса (вместо образца BABY QIAO)" },
      { zh: "内衬与拉链配色", en: "Lining & zipper colours", ru: "Цвета подкладки и молний" },
      { zh: "坐垫颜色", en: "Seat pad colour", ru: "Цвет подушки-сиденья" },
      { zh: "彩盒与防尘袋", en: "Colour box & dust bag", ru: "Цветная коробка и чехол от пыли" }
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
