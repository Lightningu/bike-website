# 棒仔 BANGZAI — 儿童自行车与童车出行工厂官网

一个纯静态、三语（中文 / English / Русский）、可直接离线打开的外贸官网，用于展示 5 条产品线、17 款主推车型——儿童自行车、儿童山地车、儿童滑板车、遛娃神器与遛娃行李箱——并收集 OEM / ODM 询盘。

- 参考风格：深色展厅式 B2B 产品目录
- 技术栈：原生 HTML + CSS + JavaScript，无需 Node、Python 或构建步骤
- 打开方式：双击 `index.html` 即可（也可部署到任意静态托管；线上域名 `bangzaibike.com`）

---

## 1. 目录结构

```
自行车工厂网站/
├─ index.html            首页：主视觉、5 条产品线、6 款主推车型、工厂优势、流程、询盘
├─ products.html         产品目录：按产品线筛选、17 款车型卡片、8 列完整参数表
├─ product.html          车型详情：?id=kr-ch16 / ?id=kr-wk01（画廊、规格、配色、装箱、相关车型、询盘）
├─ why-us.html           为什么选棒仔：六大理由、对比表、四步质检
├─ about.html            关于我们：工厂故事、数据、标准、地址
├─ process.html          下单流程：四步、订单条件、报价所需信息
├─ contact.html          联系我们：联系方式、询盘表单、常见问题
├─ faq.html              常见问题（10 条）
├─ privacy.html          隐私政策（模板）
├─ terms.html            销售条款（模板）
├─ assets/
│  ├─ css/site.css       全部样式（设计系统、组件、响应式）
│  ├─ img/               实拍产品图 49 张（17 款车型全部有实拍图，jpg，ASCII 命名）
│  └─ js/
│     ├─ data.js         公司信息、产品线（5 类）、17 款车型的全部文案与参数（zh / en / ru）
│     ├─ ru.js           俄文词典：按中文原文索引，集中管理全部俄文文案
│     ├─ bike-art.js     产品图选择（实拍图优先，失败回退内置 SVG 插画 / 新品类示意图）
│     ├─ site.js         页头页脚注入、语言切换、表单、动效
│     ├─ home.js         首页渲染
│     ├─ products.js     目录页筛选与表格
│     ├─ product.js      详情页渲染
│     └─ contact.js      联系页车型下拉与预选
├─ README.md
└─ images/               素材来源原图：不参与网站运行，也不上传 GitHub
```

> 所有页面共用 `site.js` 注入的页头与页脚，页面 HTML 里只写 `<main>` 内容，修改导航只需改一处。

---

## 2. 修改品牌与联系方式

### 一键修改（推荐）

打开 `assets/js/data.js`，顶部的 `SITE` 对象集中管理：

```js
const SITE = {
  brand: "BANGZAI",
  brandZh: "棒仔",
  company: { zh: "平乡县棒仔儿童玩具有限公司", en: "Pingxiang County Bangzai Children's Toys Co., Ltd.", ... },
  email: "sales@bangzaibike.com",
  phone: "+86 134 0015 7377",
  phoneHref: "+8613400157377",
  whatsapp: "8613400157377",
  address: { zh: "中国河北省邢台市平乡县", ... },
  stats: { models: 17, sizeRange: "12–26″", monthly: "8,000" },
  ...
};
```

页脚、WhatsApp 悬浮按钮等会自动跟随 `SITE` 更新。

### 联系信息现状

域名 `bangzaibike.com` 已绑定 Cloudflare，邮箱 `sales@bangzaibike.com` 通过 Cloudflare Email Routing 转发到 `1107838928@qq.com`（已验证并生效）。

询盘表单（Web3Forms）的收件邮箱与 Access Key 绑定，当前 Access Key `6da1b0cc-341b-4956-ac97-e4b971960c2a` 对应的收件邮箱同样为 `1107838928@qq.com`；收件邮箱在 Web3Forms 后台设置，网站代码中不存储收件邮箱。

> 网站两条收信路径（表单询盘与 `sales@` 来信）现统一汇总到 `1107838928@qq.com`；旧地址 `3887851541@qq.com`、`2814140276@qq.com` 已不再使用。

- 唯一对外手机号 / WhatsApp：`+86 134 0015 7377`（拨号 `tel:+8613400157377`，WhatsApp `wa.me/8613400157377`）。原号码 `17731937636` 已从网站全部移除。
- 全站页脚、首页、关于页、产品页联系块依次显示「公司邮箱 / 手机号 / WhatsApp」，联系页以「WhatsApp / 手机号 / 公司邮箱」分行标注。
- 所有 WhatsApp 入口（右下角悬浮按钮、详情页询盘按钮、提交成功提示中的 WhatsApp 链接、联系页 WhatsApp 行）均跳转该号码的 `wa.me/8613400157377`。
- 标注文案已内置三语：中文「公司邮箱 / 手机号 / WhatsApp」，英文「Company email / Mobile / WhatsApp」，俄文「Корпоративная почта / Мобильный / WhatsApp」；联系页栏目标题走 `ru.js` 的「公司邮箱」「手机号」两条词条。
- 地址统一写到县级：`中国河北省邢台市平乡县`（英 `Pingxiang County, Xingtai, Hebei, China`，俄 `уезд Пинсян, Синтай, Хэбэй, Китай`）
- 手机号、WhatsApp、邮箱、地址写入 `assets/js/data.js` 的 `SITE`（`phone` / `phoneHref` / `whatsapp` / `email`），并同步出现在 `index.html`、`product.html`、`about.html`、`contact.html`；`assets/js/site.js` 的页脚与悬浮 WhatsApp 按钮、`assets/js/product.js` 的详情页联系块会读取 `SITE` 自动填充。以后改号码请全站搜索 `+86 134 0015 7377`、`+8613400157377`、`8613400157377` 三种写法。首页表单 WhatsApp 输入框示例为通用格式 `+86 138 0000 0000`，与真实号码无关。

其他需要核对的内容：

- Web3Forms 收件邮箱：确认提交测试询盘确实送达 `1107838928@qq.com`（与当前 Access Key 绑定）
- `about.html` 中的工厂数据（2009、2,000 m²、2 条线、8,000 件/月产能、20+ 市场）
- `why-us.html` 与 `process.html` 中的起订量（按产品线）、交期、付款方式、港口
- `faq.html` 中的认证、质保与备件比例
- `data.js` 中带实拍图车型的重量、承重、外箱尺寸、体积与 40HQ 装载量均为**估算值**，正式报价前请替换为工厂实际数据：
  - 自行车 14 款（`kr-ch16`、`kr-k02` ~ `kr-k12`、`kr-mt1`、`kr-mt2`）：重量与外箱按对应轮径估算
  - 新品类 3 款（`kr-sc01` 儿童滑板车、`kr-wk01` 遛娃神器、`kr-lg01` 遛娃行李箱）：工厂尚未提供参数表，按样机照片与同类产品估算，包括车把高度、重量、承重、展开 / 折叠尺寸、外箱、CBM、40HQ 装载量与起订量；文件内已用注释标明
  - 样机照片上的 “SCOOTER”“Baby Qiao”“BABY QIAO” 等标识为样品图案，量产可替换为客户品牌
- 地图：联系页当前没有地图占位；如需地图，可直接加入高德 / Google Maps 的 `<iframe>` 嵌入代码

---

## 3. 修改产品

所有产品都在 `assets/js/data.js` 的 `PRODUCTS` 数组中，每款车型是一个对象。当前结构：**5 条产品线、17 款车型、49 个配色与配置**。

### 产品线（`CATEGORIES`）

| id | 中文 | 车型数 | 型号 |
|---|---|---|---|
| `kids` | 儿童自行车 | 12 | `kr-ch16`、`kr-k02` ~ `kr-k12` |
| `geared` | 儿童山地车 | 2 | `kr-mt1`、`kr-mt2` |
| `scooter` | 儿童滑板车 | 1 | `kr-sc01` |
| `stroller` | 遛娃神器 | 1 | `kr-wk01` |
| `suitcase` | 遛娃行李箱 | 1 | `kr-lg01` |

原来的平衡车分类 `balance` 与车型 `kr-b12` 已删除；`youth`、`folding` 等早期占位分类与车型也已删除。

### 自行车车型字段（既有格式）

```js
{
  id: "kr-mt2",                 // URL 使用：product.html?id=kr-mt2
  code: "KR-MT2",               // 展示型号
  category: "geared",           // 对应 CATEGORIES 里的 id
  type: "mtb",                  // 插画类型：kids / city / mtb 等
  featured: true,               // 是否出现在首页“主推车型”（当前 6 款：kr-ch16 / kr-k02 / kr-mt2 / kr-sc01 / kr-wk01 / kr-lg01）
  photo: "assets/img/kr-mt2-pinkgrey.jpg", // 实拍主图（可选）；没有则用内置 SVG 插画
  photoBg: "linear-gradient(to bottom, #111312 0%, #3a3b37 38%, #7e807b 72%, #8a8c87 100%)", // 照片底色
  badge: { zh: "新款实拍", en: "New arrival", ru: "Новинка" },
  name: { zh: "18–26 寸 7 速儿童山地车", en: '18–26" 7-Speed Kids Mountain Bike', ru: 'Детский горный велосипед 18–26", 7 скоростей' },
  tagline: { zh: "...", en: "...", ru: "..." },
  summary: { zh: "...", en: "...", ru: "..." },
  color: "#CF5A94",             // 默认展示色
  colors: [                     // 量产颜色，详情页可切换
    { hex: "#CF5A94", zh: "粉灰色", en: "Pink Grey", ru: "Розово-серый", photo: "assets/img/kr-mt2-pinkgrey.jpg" }
  ],
  wheel: '18″–26″',
  frame: { zh: "...", en: "...", ru: "..." },
  age: { zh: "7–14 岁", en: "7–14 years", ru: "7–14 лет" },
  height: { zh: "120–165 cm", en: "120–165 cm", ru: "120–165 см" },
  weight: "14.5 kg",
  load: "90 kg",
  brake: { zh: "...", en: "...", ru: "..." },
  gearing: { zh: "...", en: "...", ru: "..." },
  fork: { zh: "...", en: "...", ru: "..." },
  tire: { zh: "...", en: "...", ru: "..." },
  carton: "132 × 22 × 68 cm",
  cbm: "0.197 m³",
  pcs40hq: { zh: "300 台", en: "300 pcs", ru: "300 шт." },
  moq: { zh: "50 台 / 款", en: "50 pcs / model", ru: "50 шт. / модель" },
  features: [ { zh: "...", en: "...", ru: "..." } ],
  options:  [ { zh: "...", en: "...", ru: "..." } ]
}
```

### 新品类可选字段（滑板车 / 遛娃神器 / 遛娃行李箱）

`kr-sc01`、`kr-wk01`、`kr-lg01` 在保留上面基础字段的同时，使用以下可选字段（`product.js` / `products.js` / `bike-art.js` 自动读取；自行车没有这些字段时走原来的默认逻辑）：

```js
keyStats: [                    // 详情页顶部 3 个核心数据
  { value: "70–100 cm", label: { zh: "车把高度", en: "Handlebar height", ru: "Высота руля" } }
],
stageMeta: { zh: "...", en: "...", ru: "..." },   // 详情页主图下方参数摘要
tableSpec: { zh: "...", en: "...", ru: "..." },   // 卡片与目录表“核心规格”摘要
caption: { zh: "样机实拍 · ", en: "Sample photo · ", ru: "Фото образца · " }, // 主图说明前缀
views: [                       // 细节视图：标签 + CSS transform（作用于 .stage-art / .thumb-art）
  { label: { zh: "车把与立杆", en: "Bars & stem", ru: "Руль и стойка" }, tf: "translate(0%, 34%) scale(1.9)" }
],
specGroups: [                  // 自定义规格分组
  { title: { zh: "尺寸与车架", en: "Size & frame", ru: "Размеры и рама" },
    rows: [ { label: { zh: "...", en: "...", ru: "..." }, value: { zh: "...", en: "...", ru: "..." } } ] }
],
logiRows: [                    // 自定义包装与装柜行；pcs: true 的行会驱动“每 40HQ 件数”图示
  { label: { zh: "40HQ 装载", en: "Units per 40HQ", ru: "Штук в 40HQ" }, value: { zh: "1,700 台", en: "1,700 pcs", ru: "1 700 шт." }, pcs: true }
]
```

- 多语字段统一用 `{ zh: "...", en: "...", ru: "..." }`；纯数字/尺寸可直接写字符串。
- `pcs40hq` 也做成了三语对象（中文带「台 / 件」、俄文带「шт.」），详情页会自动去掉单位后单独显示数字；`logiRows` 中 `pcs: true` 的行同理。
- 新增车型后，目录页、首页筛选、主推车型与相关车型会自动出现，无需改 HTML。
- 首页信任栏、产品线说明、关于页、目录页、FAQ 等处有静态数字与文案，新增或删除车型时请全局搜索并同步：`17 款`、`49`、`五条产品线` / `5 条产品线`、`SITE.stats.models`，以及各产品的 MOQ 描述。

---

## 4. 实拍产品图与备用插画

当前 **17 款车型全部使用实拍图，共 49 张**，均放在 `assets/img/`，文件名全部为 ASCII 的「型号-颜色」：

- `kr-ch16` 美式巡航童车：橙 / 红 / 蓝 / 绿 4 色；
- `kr-k02` ~ `kr-k12` 11 款车篮 / 公主 / 复古 / 运动等 12–20 寸童车：按各车型量产色各 2–4 张；
- `kr-mt1` 16–22 寸 7 速儿童山地车：金属灰 / 玫瑰金 / 珍珠白 3 色；
- `kr-mt2` 18–26 寸 7 速儿童山地车：粉灰色 1 张；
- `kr-sc01` 两轮儿童滑板车：梅子紫 1 张（`kr-sc01-purple.jpg`，1280×1280）；
- `kr-wk01` 四轮手推遛娃神器：云朵白 / 樱花粉 / 松果绿 3 张（`kr-wk01-white.jpg`、`kr-wk01-pink.jpg`、`kr-wk01-green.jpg`）；
- `kr-lg01` 20 寸遛娃行李箱：青柠绿 1 张（`kr-lg01-lime.jpg`，1280×1280）。

新品类 5 张照片由 `images/` 里的原图裁切掉多余背景空白后放入 `assets/img/`，原图仍完整保留在 `images/`。原始照片文件夹 `images/` 只是素材来源，不参与网站运行，也不会上传到 GitHub。

`bike-art.js` 仍保留自行车矢量插画，以及滑板车 / 遛娃神器 / 遛娃行李箱的示意 SVG，作为图片加载失败时的兜底（离线可用、无外部依赖）。

图片规则：

1. 实拍图放在 `assets/img/`，按「型号-颜色」命名，例如 `assets/img/kr-mt2-pinkgrey.jpg`（自行车为原始实拍图，新品类为去掉多余空白的裁切图）。
2. 在 `data.js` 对应产品里写 `photo: "assets/img/…"` 作为默认图，并在 `colors[]` 的每个颜色里写 `photo`；同时用 `photoBg` 写明照片底色（CSS 颜色或渐变），让其与深色卡片或白色舞台自然融合。默认给 `#ffffff`（白底棚拍）；深色棚拍、灰色地面或实拍房间背景按图设置，某个颜色底色不同时在该颜色的对象里单独写 `photoBg` 覆盖：

```js
photo: "assets/img/kr-sc01-purple.jpg",
photoBg: "linear-gradient(to bottom, #d9bb8d 0%, #cbab7c 58%, #a59e9d 74%, #999a9e 100%)",
colors: [
  { hex: "#5E3048", zh: "梅子紫", en: "Plum Purple", ru: "Сливовый", photo: "assets/img/kr-sc01-purple.jpg" }
]
```

3. `bike-art.js` 的 `bikePhoto(product, { color })` 会优先取当前色块对应的 `photo`，没有则用产品级 `photo`；两者都没有才回退到 SVG 插画。`bikePhotoBg(product, { color })` 按同样顺序取 `photoBg`（默认 `#ffffff`），通过 CSS 变量 `--photo-bg` 传给卡片、产品线封面、详情页舞台与缩略图。详情页切换颜色色块时实拍图、底色与比例会同步切换；某张图加载失败时 `site.js` 会自动按产品类型回退到插画 / 示意图。
4. 带实拍图的容器会加 `has-photo` 类（卡片、相关车型、详情页舞台与缩略图）：`.imgwrap.has-photo` / `.stage-main.has-photo` / `.thumb.has-photo` 使用 `var(--photo-bg, #fff)` 作背景，图片 `object-fit: contain`，不会裁掉车头车尾。
5. 详情页舞台的宽高比由 `product.js` 的 `fitPhotoStage()` 按当前照片的实际像素比例动态设置，并限制在 `0.65 ~ 1.5` 之间（方形、4:3、宽幅、竖版与微竖版照片都能很好地框住；超出范围的竖版或超宽图会按等比留白）。
6. 详情页细节视图：新品类优先读取产品自己的 `views`（标签三语 + 各自适配的 `transform`，如滑板车的「车把与立杆 / 踏板与轮组」、遛娃神器的「遮阳篷与座椅 / 车轮与置物篮」、行李箱的「拉杆与坐垫 / 轮组」）；自行车没有 `views` 时沿用默认的「侧面 / 传动 / 车头」三个放大裁切参数（`product.js` 的 `views()`，`transform` 加在 `.stage-art` / `.thumb-art` 上，底色不会被变换）。

给其他车型换实拍图：把照片放进 `assets/img/`，在 `data.js` 加上 `photo`、`photoBg`（及需要的每色 `photo` / `photoBg`）即可，无需改 HTML / CSS。
> 注意：KR-K10 的实拍原图上带有中文装饰文字（随车贴纸 / 水印），这是原图自带内容，未做修改；新品类样机上的 “SCOOTER”“Baby Qiao”“BABY QIAO” 为样品标识，已在产品摘要、配置与可选项里说明可替换。

---

## 5. 三语（中文 / English / Русский）与语言记忆

- 页面文案通过 `data-zh` / `data-en`（以及 `data-zh-ph`、`data-zh-aria`、`data-title-zh`、`data-desc-zh`）成对维护，俄文默认走 `assets/js/ru.js` 词典。
- 页头 `EN / 中文 / RU` 按钮切换语言，选择会写入 `localStorage`（键名 `bangzai-lang`）。
- 为兼容部分浏览器对 `file://` 本地存储的限制，语言也会写入 `window.name`，同一标签页内跳转不会丢失。
- 页面标题与描述由 `<body data-title-zh/en/ru>`、`data-desc-zh/en/ru` 控制；详情页由 `product.js` 动态生成。
- 产品名、摘要、规格、颜色、卖点、新品类扩展字段在 `data.js` 里都带 `ru`，卡片、目录表与详情页直接按当前语言取值。

### 俄文怎么维护

所有俄文集中在一个文件：`assets/js/ru.js`，以**中文原文为键**，因此不用去改几百处 HTML 属性：

```js
window.RU = {
  "获取报价": "Получить цену",
  "五条产品线，一张订单": "Пять линеек — один заказ",
  ...
};
```

切换顺序为：元素上的 `data-ru` / `data-ru-ph` / `data-ru-aria` / `data-title-ru` / `data-desc-ru` → `ru.js` 词典（按 `data-zh` 原文查）→ 回退到英文。

- 想给**某一处**单独改俄文（不影响全站同句）：在该元素上加 `data-ru="…"` 即可。
- 改**全站同句**：改 `ru.js` 里对应的键。
- 新增文案时：写好中英文，再在 `ru.js` 里补一条俄文；漏了也不会空白，会自动显示英文。**注意键必须与 `data-zh` 原文逐字一致**，改了中文原文就要同步改 `ru.js` 的键。
- 页面脚本里用 `t("中文", "English")` 且不传第三个参数的文案（如 `t("款", "models")`、`t("侧面", "Side")`、`t("传动", "Drivetrain")`、`t("车头", "Front end")`、`t("棚拍样车 · ", "Studio sample · ")`、`t("全部", "All")`）同样依赖 `ru.js` 中对应的中文键；新代码建议直接传三段式 `t(zh, en, ru)`。

### 脚本里怎么取当前语言

`site.js` 暴露了两个全局函数，页面脚本（`home.js`、`products.js`、`product.js`、`contact.js`）都用它们取文案：

```js
// 三段式：内联俄文 → ru.js 词典 → 英文
t("全部车型", "All models", "Все модели");

// 三语对象（data.js 里的字段）：obj[lang] → ru.js 词典 → obj.zh
L({ zh: "高碳钢避震车架", en: "High-carbon steel frame with suspension", ru: "Рама из высокоуглеродистой стали с амортизацией" });

// 可能是三语对象、也可能只是字符串
bikeword(product.pcs40hq);   // bike-art.js，用于 pcs40hq 这类混合字段
```

新增页面脚本时请用 `t()` / `L()`，不要直接读 `data-en` 属性，否则俄文会漏。

> 俄文单词较长，`site.css` 已为 `html[lang="ru"]` 开启自动断词（`hyphens`），并单独收紧了导航、目录表与产品线卡片在俄文下的字号 / 间距；改动导航或表格文案后请顺便在 1024–1440px 宽度下看一眼是否换行或溢出。

---

## 6. 询盘表单

表单通过 **Web3Forms** 直接提交，无需后端服务器：

- 接口：`https://api.web3forms.com/submit`（POST）
- Access Key：`6da1b0cc-341b-4956-ac97-e4b971960c2a`
- 收件邮箱：`1107838928@qq.com`（在 Web3Forms 后台随账号 / Access Key 绑定，前端代码中不出现）
- 必填：姓名 `name`、邮箱 `email`、留言 `message`
- 可选：`whatsapp`、`country`、`model`、`quantity`
- 附带字段：`subject`（自动按国家 / 车型生成）、`from_name`、`replyto`（访客邮箱）、`source`（来源页面）、`botcheck`（隐藏反垃圾字段）

提交逻辑在 `assets/js/site.js` 的「inquiry forms (Web3Forms)」段落；`access_key` 同时以隐藏字段写在 `index.html`、`contact.html`、`product.html` 的每个表单里。

页面会显示「发送中…」状态，成功 / 失败 / 网络错误均有中、英、俄三语提示，失败时给出邮箱与 WhatsApp 备用联系方式。产品页提交成功后会保留当前车型。

更换收件邮箱或改用其他表单服务时：

1. 在 Web3Forms 后台确认 / 更换收件邮箱与 Access Key；
2. 或修改三个页面表单的 `action` 与 `assets/js/site.js` 中的 `FORM_ENDPOINT` / `FORM_ACCESS_KEY`。

> 注意：Access Key 是公开可提交的（会出现在前端源码里），只用于接收表单，不要在其中放任何敏感信息。若收到垃圾询盘，可在 Web3Forms 后台开启 hCaptcha 或域名白名单。

WhatsApp 直达链接作为备用渠道始终显示在表单与页脚。

---

## 7. 部署

纯静态站点，当前线上流程：

- GitHub 仓库：`https://github.com/Lightningu/bike-website`（`main` 分支）
- 上传方式：打开 `https://github.com/Lightningu/bike-website/upload/main`，把 `自行车工厂网站/` 文件夹里的站点文件拖进去（**不要上传 `images/` 原图素材文件夹**，也不要多套一层外层目录）
- Cloudflare 从 `main` 自动部署，绑定 `bangzaibike.com` 与 `www.bangzaibike.com`（强制 HTTPS）

其他方式同样可行：直接双击 `index.html` 本地打开；或上传整个站点文件夹到 Nginx / Apache / 虚拟主机 / Netlify / Vercel / Cloudflare Pages 等（无构建命令，发布目录选根目录即可）。

部署前建议：

- [ ] 替换全部占位联系方式（电话 / WhatsApp / 地址）
- [ ] 提交一次测试询盘，确认 Web3Forms 收件邮箱正常收到
- [ ] 核对关于页的工厂数据
- [ ] 核对起订量（按产品线）、交期、付款与港口
- [ ] 核对 14 款自行车与 3 款新品类（KR-SC01 / KR-WK01 / KR-LG01）的重量、承重、尺寸、外箱与 40HQ 装载估算值（见第 2 节）
- [ ] 确认新品类样机照片上的样品标识（SCOOTER / Baby Qiao / BABY QIAO）说明可被客户接受
- [ ] 上传时确认没有包含 `images/` 素材原图文件夹
- [ ] 视需要补充公司实拍、资质证书、隐私政策与销售条款的法律审阅

---

## 8. 浏览器支持

面向现代浏览器（Chrome / Edge / Safari / Firefox 最近两个大版本）。使用 ES6、CSS Grid、`IntersectionObserver` 与内联 SVG；不支持 IE。已适配桌面、平板与手机，并遵循 `prefers-reduced-motion`。
