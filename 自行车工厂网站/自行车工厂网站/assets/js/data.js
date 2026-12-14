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
    en: "Hebei KIDRIDER Children's Bicycle Co., Ltd.",
    ru: "Hebei KIDRIDER Children's Bicycle Co., Ltd."
  },
  city: {
    zh: "中国 · 河北 · 邢台平乡",
    en: "Pingxiang, Xingtai, Hebei, China",
    ru: "Пинсян, Синтай, Хэбэй, Китай"
  },
  address: {
    zh: "河北省邢台市平乡县童车产业园 3 号车间",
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
    ru: "Беговелы",
    spec: {
      zh: "12 寸 / 2.8 kg / 2–5 岁",
      en: '12" / 2.8 kg / ages 2–5',
      ru: '12" / 2,8 кг / 2–5 лет'
    },
    lead: true
  },
  {
    id: "kids",
    zh: "儿童自行车",
    en: "Kids Bikes",
    ru: "Детские велосипеды",
    spec: {
      zh: "14–16 寸 / 辅助轮 / 3–8 岁",
      en: '14–16" / training wheels / ages 3–8',
      ru: '14–16" / дополнительные колёса / 3–8 лет'
    },
    lead: false
  },
  {
    id: "geared",
    zh: "儿童变速车",
    en: "Kids Geared Bikes",
    ru: "Детские велосипеды с передачами",
    spec: {
      zh: "20–24 寸 / 6–21 速 / 碟刹",
      en: '20–24" / 6–21 speed / disc brakes',
      ru: '20–24" / 6–21 скорость / дисковые тормоза'
    },
    lead: false
  },
  {
    id: "youth",
    zh: "青少年山地车",
    en: "Youth Mountain Bikes",
    ru: "Подростковые горные велосипеды",
    spec: {
      zh: "26 寸 / 21 速 / 12 岁+",
      en: '26" / 21-speed / ages 12+',
      ru: '26" / 21 скорость / от 12 лет'
    },
    lead: false
  },
  {
    id: "folding",
    zh: "折叠童车",
    en: "Folding Bikes",
    ru: "Складные велосипеды",
    spec: {
      zh: "16 寸 / 折叠车架 / 5–9 岁",
      en: '16" / folding frame / ages 5–9',
      ru: '16" / складная рама / 5–9 лет'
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
    id: "kr-k14",
    code: "KR-K14",
    category: "kids",
    type: "kids",
    featured: true,
    badge: { zh: "热卖", en: "Hot seller", ru: "Хит продаж" },
    name: { zh: "14 寸儿童自行车（带辅助轮）", en: '14" Kids Bike with Training Wheels', ru: 'Детский велосипед 14" с дополнительными колёсами' },
    tagline: { zh: "从辅助轮到独立骑行的第一步", en: "The first step to riding solo", ru: "Первый шаг к самостоятельной езде" },
    summary: {
      zh: "经典 14 寸童车，配可拆卸辅助轮与前车篮。全包链罩保护小手小脚，前钳刹 + 后倒刹组合，适合 3–6 岁孩子日常练习。",
      en: "A classic 14-inch kids bike with removable training wheels and a front basket. The full chain guard protects little hands and feet, while the front caliper and rear coaster brake suit everyday practice for ages 3–6.",
      ru: "Классический 14-дюймовый велосипед со съёмными дополнительными колёсами и передней корзиной. Полный кожух цепи защищает руки и ноги, передний ободной и задний ножной тормоз подходят для ежедневных тренировок детей 3–6 лет."
    },
    color: "#E23B32",
    colors: [
      { hex: "#E23B32", zh: "中国红", en: "Red", ru: "Красный" },
      { hex: "#2F6FD0", zh: "宝石蓝", en: "Blue", ru: "Синий" },
      { hex: "#F19AB8", zh: "樱花粉", en: "Pink", ru: "Розовый" },
      { hex: "#4FAE7A", zh: "草地绿", en: "Green", ru: "Зелёный" }
    ],
    wheel: '14″',
    frame: { zh: "高碳钢低跨点车架", en: "High-carbon steel, low standover", ru: "Высокоуглеродистая сталь, низкая посадка" },
    age: { zh: "3–6 岁", en: "3–6 years", ru: "3–6 лет" },
    height: { zh: "95–115 cm", en: "95–115 cm", ru: "95–115 см" },
    weight: "3.8 kg",
    load: "40 kg",
    brake: { zh: "前钳刹 + 后倒刹", en: "Front caliper + rear coaster", ru: "Передний ободной + задний ножной" },
    gearing: { zh: "单速", en: "Single speed", ru: "Одна скорость" },
    fork: { zh: "钢制前叉", en: "Steel fork", ru: "Стальная вилка" },
    tire: { zh: "14 × 1.75 充气胎", en: "14 × 1.75 pneumatic", ru: "14 × 1.75, пневматические" },
    carton: "86 × 18 × 40 cm",
    cbm: "0.062 m³",
    pcs40hq: { zh: "800 台", en: "800 pcs", ru: "800 шт." },
    moq: { zh: "100 台 / 款", en: "100 pcs / model", ru: "100 шт. / модель" },
    features: [
      { zh: "可拆卸辅助轮", en: "Removable training wheels", ru: "Съёмные дополнительные колёса" },
      { zh: "全包链罩", en: "Full chain guard", ru: "Полный кожух цепи" },
      { zh: "前置车篮", en: "Front basket", ru: "Передняя корзина" },
      { zh: "可调鞍座与车把", en: "Adjustable seat & bars", ru: "Регулируемые седло и руль" }
    ],
    options: [
      { zh: "车篮 / 车铃 / 水壶架", en: "Basket, bell, bottle cage", ru: "Корзина / звонок / держатель бутылки" },
      { zh: "辅助轮颜色", en: "Training-wheel colors", ru: "Цвет дополнительных колёс" },
      { zh: "定制彩盒", en: "Custom color box", ru: "Индивидуальная коробка" }
    ]
  },
  {
    id: "kr-k16",
    code: "KR-K16",
    category: "kids",
    type: "kids",
    featured: true,
    badge: { zh: "经销商常订", en: "Dealer favorite", ru: "Выбор дилеров" },
    name: { zh: "16 寸儿童自行车", en: '16" Kids Bike', ru: 'Детский велосипед 16"' },
    tagline: { zh: "陪孩子骑过整个童年", en: "Grows with the first years", ru: "Растёт вместе с первыми годами" },
    summary: {
      zh: "面向 4–8 岁的主力 16 寸车型，V 刹制动灵敏，车把与鞍座均可调。支持辅助轮、车篮、挡泥板整包选配，适合零售与礼品渠道。",
      en: "The 16-inch workhorse for ages 4–8, with responsive V-brakes and a fully adjustable seat and handlebar. Training wheels, basket and mudguards can be bundled for retail and gift channels.",
      ru: "Основная 16-дюймовая модель для детей 4–8 лет: отзывчивые V-тормоза, регулируемые руль и седло. Дополнительные колёса, корзину и крылья можно включить в комплект для розницы и подарочных каналов."
    },
    color: "#2F6FD0",
    colors: [
      { hex: "#2F6FD0", zh: "宝石蓝", en: "Blue", ru: "Синий" },
      { hex: "#E23B32", zh: "中国红", en: "Red", ru: "Красный" },
      { hex: "#F2C230", zh: "阳光黄", en: "Sunshine Yellow", ru: "Солнечно-жёлтый" },
      { hex: "#F19AB8", zh: "樱花粉", en: "Pink", ru: "Розовый" }
    ],
    wheel: '16″',
    frame: { zh: "高碳钢低跨点车架", en: "High-carbon steel, low standover", ru: "Высокоуглеродистая сталь, низкая посадка" },
    age: { zh: "4–8 岁", en: "4–8 years", ru: "4–8 лет" },
    height: { zh: "105–125 cm", en: "105–125 cm", ru: "105–125 см" },
    weight: "4.6 kg",
    load: "45 kg",
    brake: { zh: "前后 V 刹", en: "Front & rear V-brakes", ru: "Передний и задний V-тормоза" },
    gearing: { zh: "单速", en: "Single speed", ru: "Одна скорость" },
    fork: { zh: "钢制前叉", en: "Steel fork", ru: "Стальная вилка" },
    tire: { zh: "16 × 1.75 充气胎", en: "16 × 1.75 pneumatic", ru: "16 × 1.75, пневматические" },
    carton: "96 × 19 × 44 cm",
    cbm: "0.080 m³",
    pcs40hq: { zh: "680 台", en: "680 pcs", ru: "680 шт." },
    moq: { zh: "100 台 / 款", en: "100 pcs / model", ru: "100 шт. / модель" },
    features: [
      { zh: "前后 V 刹", en: "Front & rear V-brakes", ru: "Передний и задний V-тормоза" },
      { zh: "可拆卸辅助轮", en: "Removable training wheels", ru: "Съёмные дополнительные колёса" },
      { zh: "加厚坐垫", en: "Padded saddle", ru: "Утолщённое седло" },
      { zh: "防滑把套", en: "Non-slip grips", ru: "Нескользящие грипсы" }
    ],
    options: [
      { zh: "前车篮 / 后货架", en: "Front basket / rear rack", ru: "Передняя корзина / задний багажник" },
      { zh: "挡泥板套装", en: "Mudguard set", ru: "Комплект крыльев" },
      { zh: "车铃与反光片", en: "Bell & reflectors", ru: "Звонок и отражатели" }
    ]
  },
  {
    id: "kr-c16",
    code: "KR-C16",
    category: "kids",
    type: "city",
    featured: true,
    badge: { zh: "女孩款", en: "Girls' style", ru: "Для девочек" },
    name: { zh: "16 寸低跨点城市童车", en: '16" Step-Through City Bike', ru: 'Городской велосипед 16" с низкой рамой' },
    tagline: { zh: "公主车也可以很轻巧", en: "A city bike made for little riders", ru: "Городской велосипед для маленьких райдеров" },
    summary: {
      zh: "低跨点弧形车架搭配藤编前篮与白色轮胎，穿裙子也能轻松上下车。适合城市零售、母婴与礼品渠道的橱窗款。",
      en: "A curved step-through frame with a woven front basket and white tires — easy to mount even in a dress. A window piece for city retail, baby and gift channels.",
      ru: "Изогнутая низкая рама, плетёная передняя корзина и белые шины — легко садиться даже в платье. Витринная модель для городской розницы, детских и подарочных магазинов."
    },
    color: "#F4A6C0",
    colors: [
      { hex: "#F4A6C0", zh: "樱花粉", en: "Blush Pink", ru: "Нежно-розовый" },
      { hex: "#EFE7D7", zh: "奶油白", en: "Cream", ru: "Кремовый" },
      { hex: "#9FD8C4", zh: "薄荷绿", en: "Mint", ru: "Мятный" }
    ],
    wheel: '16″',
    frame: { zh: "高碳钢弧形低跨点车架", en: "Curved high-carbon steel step-through", ru: "Изогнутая высокоуглеродистая сталь, низкая посадка" },
    age: { zh: "4–8 岁", en: "4–8 years", ru: "4–8 лет" },
    height: { zh: "105–125 cm", en: "105–125 cm", ru: "105–125 см" },
    weight: "5.2 kg",
    load: "45 kg",
    brake: { zh: "前钳刹 + 后倒刹", en: "Front caliper + rear coaster", ru: "Передний ободной + задний ножной" },
    gearing: { zh: "单速", en: "Single speed", ru: "Одна скорость" },
    fork: { zh: "钢制前叉", en: "Steel fork", ru: "Стальная вилка" },
    tire: { zh: "16 × 1.75 白边胎", en: "16 × 1.75 whitewall", ru: "16 × 1.75, с белой боковиной" },
    carton: "98 × 20 × 46 cm",
    cbm: "0.090 m³",
    pcs40hq: { zh: "620 台", en: "620 pcs", ru: "620 шт." },
    moq: { zh: "100 台 / 款", en: "100 pcs / model", ru: "100 шт. / модель" },
    features: [
      { zh: "藤编前车篮", en: "Woven front basket", ru: "Плетёная передняя корзина" },
      { zh: "低跨点车架", en: "Step-through frame", ru: "Низкая рама" },
      { zh: "白边复古轮胎", en: "Whitewall tires", ru: "Шины с белой боковиной" },
      { zh: "镀铬车把与泥瓦", en: "Chrome bars & fenders", ru: "Хромированные руль и крылья" }
    ],
    options: [
      { zh: "车篮样式定制", en: "Custom basket style", ru: "Индивидуальный стиль корзины" },
      { zh: "流苏把套", en: "Tassel grips", ru: "Грипсы с бахромой" },
      { zh: "礼盒包装", en: "Gift-box packing", ru: "Подарочная упаковка" }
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
    badge: { zh: "主推车型", en: "Flagship", ru: "Флагман" },
    name: { zh: "20 寸 6 速儿童山地车", en: '20" 6-Speed Kids Mountain Bike', ru: 'Детский горный велосипед 20", 6 скоростей' },
    tagline: { zh: "第一台真正的变速车", en: "Their first real geared bike", ru: "Их первый настоящий велосипед с передачами" },
    summary: {
      zh: "小骑士主推的 20 寸变速童车：铝合金车架、Shimano 6 速后拨、前避震前叉与机械碟刹。为孩子第一次上山、第一次换挡准备的一台车。",
      en: "Our flagship 20-inch geared kids bike: an aluminum frame, Shimano 6-speed rear derailleur, suspension fork and mechanical disc brakes. Built for their first hill and their first shift.",
      ru: "Флагманский 20-дюймовый велосипед с передачами: алюминиевая рама, задний переключатель Shimano на 6 скоростей, амортизационная вилка и механические дисковые тормоза. Создан для первого подъёма и первого переключения."
    },
    color: "#F26A21",
    colors: [
      { hex: "#F26A21", zh: "活力橙", en: "Blaze Orange", ru: "Оранжевый" },
      { hex: "#2FA9A0", zh: "湖水青", en: "Teal", ru: "Бирюзовый" },
      { hex: "#23252B", zh: "曜石黑", en: "Matte Black", ru: "Матовый чёрный" },
      { hex: "#2F6FD0", zh: "宝石蓝", en: "Blue", ru: "Синий" }
    ],
    wheel: '20″',
    frame: { zh: "6061 铝合金硬尾", en: "6061 aluminum hardtail", ru: "6061 алюминий, хардтейл" },
    age: { zh: "6–12 岁", en: "6–12 years", ru: "6–12 лет" },
    height: { zh: "120–150 cm", en: "120–150 cm", ru: "120–150 см" },
    weight: "11.5 kg",
    load: "80 kg",
    brake: { zh: "前后机械碟刹", en: "Front & rear mechanical disc", ru: "Передние и задние механические дисковые" },
    gearing: { zh: "Shimano 6 速", en: "Shimano 6-speed", ru: "Shimano, 6 скоростей" },
    fork: { zh: "80 mm 避震前叉", en: "80 mm suspension fork", ru: "Амортизационная вилка 80 мм" },
    tire: { zh: "20 × 2.125 越野胎", en: "20 × 2.125 knobby", ru: "20 × 2.125, внедорожные" },
    carton: "118 × 20 × 58 cm",
    cbm: "0.137 m³",
    pcs40hq: { zh: "420 台", en: "420 pcs", ru: "420 шт." },
    moq: { zh: "50 台 / 款", en: "50 pcs / model", ru: "50 шт. / модель" },
    features: [
      { zh: "Shimano 6 速后拨", en: "Shimano 6-speed derailleur", ru: "Задний переключатель Shimano 6 скоростей" },
      { zh: "机械碟刹", en: "Mechanical disc brakes", ru: "Механические дисковые тормоза" },
      { zh: "80 mm 避震前叉", en: "80 mm suspension fork", ru: "Амортизационная вилка 80 мм" },
      { zh: "铝合金车架", en: "Aluminum frame", ru: "Алюминиевая рама" },
      { zh: "防滑宽胎", en: "Wide knobby tires", ru: "Широкие внедорожные шины" },
      { zh: "可锁快拆座管夹", en: "Quick-release seat clamp", ru: "Быстросъёмный зажим подседельного штыря" }
    ],
    options: [
      { zh: "7 速升级", en: "7-speed upgrade", ru: "Апгрейд до 7 скоростей" },
      { zh: "液压碟刹", en: "Hydraulic disc brakes", ru: "Гидравлические дисковые тормоза" },
      { zh: "挡泥板 / 后货架", en: "Mudguards / rear rack", ru: "Крылья / задний багажник" },
      { zh: "定制涂装与贴花", en: "Custom paint & decals", ru: "Индивидуальная окраска и наклейки" }
    ]
  },
  {
    id: "kr-m24",
    code: "KR-M24",
    category: "geared",
    type: "mtb",
    featured: true,
    badge: { zh: "进阶款", en: "Step-up", ru: "Следующий уровень" },
    name: { zh: "24 寸 21 速儿童山地车", en: '24" 21-Speed Kids Mountain Bike', ru: 'Детский горный велосипед 24", 21 скорость' },
    tagline: { zh: "从小区骑到山道", en: "From the block to the trail", ru: "От двора до трассы" },
    summary: {
      zh: "24 寸铝合金山地车，Shimano 21 速传动搭配机械碟刹与可锁避震前叉。适合 9–14 岁青少年，是门店升级销售的主力车型。",
      en: "A 24-inch aluminum MTB with a Shimano 21-speed drivetrain, mechanical disc brakes and a lockout suspension fork. Built for ages 9–14 and a strong trade-up model for bike shops.",
      ru: "24-дюймовый алюминиевый MTB с трансмиссией Shimano на 21 скорость, механическими дисковыми тормозами и амортизационной вилкой с блокировкой. Для 9–14 лет — сильная модель для апгрейда в магазинах."
    },
    color: "#2FA9A0",
    colors: [
      { hex: "#2FA9A0", zh: "湖水青", en: "Teal", ru: "Бирюзовый" },
      { hex: "#F26A21", zh: "活力橙", en: "Blaze Orange", ru: "Оранжевый" },
      { hex: "#23252B", zh: "曜石黑", en: "Matte Black", ru: "Матовый чёрный" }
    ],
    wheel: '24″',
    frame: { zh: "6061 铝合金硬尾", en: "6061 aluminum hardtail", ru: "6061 алюминий, хардтейл" },
    age: { zh: "9–14 岁", en: "9–14 years", ru: "9–14 лет" },
    height: { zh: "135–165 cm", en: "135–165 cm", ru: "135–165 см" },
    weight: "13.2 kg",
    load: "90 kg",
    brake: { zh: "前后机械碟刹", en: "Front & rear mechanical disc", ru: "Передние и задние механические дисковые" },
    gearing: { zh: "Shimano 21 速", en: "Shimano 21-speed", ru: "Shimano, 21 скорость" },
    fork: { zh: "100 mm 可锁避震前叉", en: "100 mm lockout suspension fork", ru: "Амортизационная вилка 100 мм с блокировкой" },
    tire: { zh: "24 × 2.10 越野胎", en: "24 × 2.10 knobby", ru: "24 × 2.10, внедорожные" },
    carton: "132 × 21 × 66 cm",
    cbm: "0.183 m³",
    pcs40hq: { zh: "330 台", en: "330 pcs", ru: "330 шт." },
    moq: { zh: "50 台 / 款", en: "50 pcs / model", ru: "50 шт. / модель" },
    features: [
      { zh: "Shimano 21 速", en: "Shimano 21-speed", ru: "Shimano, 21 скорость" },
      { zh: "可锁避震前叉", en: "Lockout suspension fork", ru: "Вилка с блокировкой" },
      { zh: "机械碟刹", en: "Mechanical disc brakes", ru: "Механические дисковые тормоза" },
      { zh: "双层铝合金轮圈", en: "Double-wall alloy rims", ru: "Двухстенные алюминиевые обода" },
      { zh: "内走线设计", en: "Internal cable routing", ru: "Внутренняя прокладка тросов" },
      { zh: "快拆前后轮", en: "Quick-release wheels", ru: "Быстросъёмные колёса" }
    ],
    options: [
      { zh: "油压碟刹", en: "Hydraulic disc brakes", ru: "Гидравлические дисковые тормоза" },
      { zh: "27 速升级", en: "27-speed upgrade", ru: "Апгрейд до 27 скоростей" },
      { zh: "后货架 / 挡泥板", en: "Rear rack / mudguards", ru: "Задний багажник / крылья" },
      { zh: "品牌定制涂装", en: "Custom paint", ru: "Индивидуальная окраска" }
    ]
  },
  {
    id: "kr-y26",
    code: "KR-Y26",
    category: "youth",
    type: "youth",
    featured: true,
    badge: { zh: "青少年", en: "Youth", ru: "Подросткам" },
    name: { zh: "26 寸 21 速青少年山地车", en: '26" 21-Speed Youth Mountain Bike', ru: 'Подростковый горный велосипед 26", 21 скорость' },
    tagline: { zh: "成人规格，青少年几何", en: "Adult hardware, youth geometry", ru: "Взрослое железо, подростковая геометрия" },
    summary: {
      zh: "为 12 岁以上青少年准备的 26 寸山地车：21 速传动、油压碟刹、可锁避震前叉与内走线车架，整柜出口与自有品牌项目均可承接。",
      en: "A 26-inch MTB for riders 12 and up: 21-speed drivetrain, hydraulic disc brakes, lockout fork and internal routing. Available for container programs and private-label projects.",
      ru: "26-дюймовый MTB для райдеров от 12 лет: трансмиссия на 21 скорость, гидравлические дисковые тормоза, вилка с блокировкой и рама со скрытой проводкой. Доступен для контейнерных программ и проектов под частной маркой."
    },
    color: "#23252B",
    colors: [
      { hex: "#23252B", zh: "曜石黑 / 橙", en: "Black / Orange", ru: "Чёрный / оранжевый" },
      { hex: "#8E95A3", zh: "钛灰", en: "Titanium Grey", ru: "Титановый серый" },
      { hex: "#2F6FD0", zh: "宝石蓝", en: "Blue", ru: "Синий" }
    ],
    wheel: '26″',
    frame: { zh: "6061 铝合金内走线硬尾", en: "6061 aluminum, internal routing", ru: "6061 алюминий, скрытая проводка" },
    age: { zh: "12 岁以上", en: "12+ years", ru: "от 12 лет" },
    height: { zh: "150–175 cm", en: "150–175 cm", ru: "150–175 см" },
    weight: "14.5 kg",
    load: "100 kg",
    brake: { zh: "前后油压碟刹", en: "Front & rear hydraulic disc", ru: "Передние и задние гидравлические дисковые" },
    gearing: { zh: "Shimano 21 速", en: "Shimano 21-speed", ru: "Shimano, 21 скорость" },
    fork: { zh: "100 mm 气压避震前叉", en: "100 mm air suspension fork", ru: "Воздушная вилка 100 мм" },
    tire: { zh: "26 × 2.10 越野胎", en: "26 × 2.10 knobby", ru: "26 × 2.10, внедорожные" },
    carton: "140 × 22 × 74 cm",
    cbm: "0.228 m³",
    pcs40hq: { zh: "280 台", en: "280 pcs", ru: "280 шт." },
    moq: { zh: "50 台 / 款", en: "50 pcs / model", ru: "50 шт. / модель" },
    features: [
      { zh: "Shimano 21 速", en: "Shimano 21-speed", ru: "Shimano, 21 скорость" },
      { zh: "油压碟刹", en: "Hydraulic disc brakes", ru: "Гидравлические дисковые тормоза" },
      { zh: "气压避震前叉", en: "Air suspension fork", ru: "Воздушная амортизационная вилка" },
      { zh: "内走线车架", en: "Internal cable routing", ru: "Рама со скрытой проводкой" },
      { zh: "双层轮圈", en: "Double-wall rims", ru: "Двухстенные обода" },
      { zh: "铝合金把组", en: "Alloy cockpit", ru: "Алюминиевый кокпит" }
    ],
    options: [
      { zh: "27.5 寸轮组", en: "27.5″ wheelset", ru: "Колёса 27.5″" },
      { zh: "12 速单盘系统", en: "1×12 drivetrain", ru: "Трансмиссия 1×12" },
      { zh: "升降座管", en: "Dropper post", ru: "Телескопический подседельный штырь" },
      { zh: "自有品牌整车项目", en: "Private-label program", ru: "Проект под частной маркой" }
    ]
  },
  {
    id: "kr-f16",
    code: "KR-F16",
    category: "folding",
    type: "folding",
    featured: false,
    badge: { zh: "便携", en: "Compact", ru: "Компактный" },
    name: { zh: "16 寸折叠儿童自行车", en: '16" Folding Kids Bike', ru: 'Складной детский велосипед 16"' },
    tagline: { zh: "收起一辆车，腾出一整个后备箱", en: "Fold it flat, pack the car", ru: "Сложите — и весь багажник свободен" },
    summary: {
      zh: "16 寸折叠车架，10 秒收折，适合公寓家庭与自驾出行。单速传动配前后 V 刹，整车 9.8 kg，可选配折叠脚踏与收纳包。",
      en: "A 16-inch folding frame that packs in ten seconds — made for apartment families and road trips. Single-speed with front and rear V-brakes, 9.8 kg, with optional folding pedals and a carry bag.",
      ru: "16-дюймовая складная рама складывается за десять секунд — для семей в квартирах и поездок на машине. Одна скорость, передний и задний V-тормоза, вес 9,8 кг; опционально складные педали и чехол."
    },
    color: "#F2C230",
    colors: [
      { hex: "#F2C230", zh: "阳光黄", en: "Sunshine Yellow", ru: "Солнечно-жёлтый" },
      { hex: "#2FA9A0", zh: "湖水青", en: "Teal", ru: "Бирюзовый" },
      { hex: "#E23B32", zh: "中国红", en: "Red", ru: "Красный" }
    ],
    wheel: '16″',
    frame: { zh: "高碳钢折叠车架", en: "High-carbon steel folding frame", ru: "Высокоуглеродистая сталь, складная" },
    age: { zh: "5–9 岁", en: "5–9 years", ru: "5–9 лет" },
    height: { zh: "110–135 cm", en: "110–135 cm", ru: "110–135 см" },
    weight: "9.8 kg",
    load: "60 kg",
    brake: { zh: "前后 V 刹", en: "Front & rear V-brakes", ru: "Передний и задний V-тормоза" },
    gearing: { zh: "单速", en: "Single speed", ru: "Одна скорость" },
    fork: { zh: "钢制前叉", en: "Steel fork", ru: "Стальная вилка" },
    tire: { zh: "16 × 1.75 充气胎", en: "16 × 1.75 pneumatic", ru: "16 × 1.75, пневматические" },
    carton: "78 × 26 × 56 cm",
    cbm: "0.114 m³",
    pcs40hq: { zh: "520 台", en: "520 pcs", ru: "520 шт." },
    moq: { zh: "100 台 / 款", en: "100 pcs / model", ru: "100 шт. / модель" },
    features: [
      { zh: "10 秒快速折叠", en: "10-second fold", ru: "Складывается за 10 секунд" },
      { zh: "折叠脚踏（选配）", en: "Folding pedals (optional)", ru: "Складные педали (опция)" },
      { zh: "铝合金折叠扣", en: "Alloy folding latch", ru: "Алюминиевый складной замок" },
      { zh: "收纳提手", en: "Carry handle", ru: "Ручка для переноски" }
    ],
    options: [
      { zh: "专用收纳包", en: "Carry bag", ru: "Чехол для переноски" },
      { zh: "内三速升级", en: "3-speed hub upgrade", ru: "Апгрейд до 3 скоростей" },
      { zh: "定制颜色", en: "Custom colors", ru: "Индивидуальные цвета" }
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
