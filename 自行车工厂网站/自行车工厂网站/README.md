# 小骑士 KIDRIDER — 儿童自行车工厂官网

一个纯静态、三语（中文 / English / Русский）、可直接离线打开的外贸官网，用于展示儿童自行车、平衡车与儿童变速车，并收集 OEM / ODM 询盘。

- 参考风格：深色展厅式 B2B 产品目录
- 技术栈：原生 HTML + CSS + JavaScript，无需 Node、Python 或构建步骤
- 打开方式：双击 `index.html` 即可（也可部署到任意静态托管）

---

## 1. 目录结构

```
自行车工厂网站/
├─ index.html            首页：主视觉、产品线、主推车型、工厂优势、流程、询盘
├─ products.html         产品目录：筛选、8 款车型卡片、完整参数表
├─ product.html          车型详情：?id=kr-m20（画廊、规格、配色、装箱、相关车型、询盘）
├─ why-us.html           为什么选小骑士：六大理由、对比表、质检流程
├─ about.html            关于我们：工厂故事、数据、标准、地址
├─ process.html          下单流程：四步、订单条件、报价所需信息
├─ contact.html          联系我们：联系方式、询盘表单、常见问题
├─ faq.html              常见问题（10 条）
├─ privacy.html          隐私政策（模板）
├─ terms.html            销售条款（模板）
├─ assets/
│  ├─ css/site.css       全部样式（设计系统、组件、响应式）
│  └─ js/
│     ├─ data.js         公司信息、产品线、8 款车型的全部文案与参数（zh / en / ru）
│     ├─ ru.js           俄文词典：按中文原文索引，集中管理全部俄文文案
│     ├─ bike-art.js     内置 SVG 自行车插画（按车型 / 颜色生成）
│     ├─ site.js         页头页脚注入、语言切换、表单、动效
│     ├─ home.js         首页渲染
│     ├─ products.js     目录页筛选与表格
│     ├─ product.js      详情页渲染
│     └─ contact.js      联系页车型下拉与预选
└─ README.md
```

> 所有页面共用 `site.js` 注入的页头与页脚，页面 HTML 里只写 `<main>` 内容，修改导航只需改一处。

---

## 2. 修改品牌与联系方式

### 一键修改（推荐）

打开 `assets/js/data.js`，顶部的 `SITE` 对象集中管理：

```js
const SITE = {
  brand: "KIDRIDER",
  brandZh: "小骑士",
  company: { zh: "河北小骑士童车制造有限公司", en: "..." },
  email: "sales@kidrider.cn",
  phone: "+86 138 0000 0000",
  phoneHref: "+8613800000000",
  whatsapp: "8613800000000",
  address: { zh: "河北省邢台市平乡县童车产业园 3 号车间", en: "..." },
  ...
};
```

页脚、WhatsApp 悬浮按钮等会自动跟随 `SITE` 更新。

### 仍需手动替换的地方

以下页面里还写有占位联系方式，正式上线前请全文搜索并替换：

- `sales@kidrider.cn`
- `+86 138 0000 0000`
- `8613800000000`（WhatsApp，国际格式，不含 `+` 与空格）
- `河北省邢台市平乡县童车产业园 3 号车间`

涉及页面：`index.html`、`product.html`、`about.html`、`contact.html`、`privacy.html`、`terms.html`。
建议用编辑器的“在文件中替换”功能一次处理整个项目。

其他需要核对的内容：

- `about.html` 中的工厂数据（2009、2,000 m²、2 条线、8,000 台/月、20+ 市场）
- `why-us.html` 与 `process.html` 中的起订量、交期、付款方式、港口
- `faq.html` 中的认证、质保与备件比例
- 地图：`contact.html` 中的地图为占位，可替换为高德 / Google Maps 的 `<iframe>` 嵌入代码

---

## 3. 修改产品

所有产品都在 `assets/js/data.js` 的 `PRODUCTS` 数组中，每款车型是一个对象：

```js
{
  id: "kr-m20",                 // URL 使用：product.html?id=kr-m20
  code: "KR-M20",               // 展示型号
  category: "geared",           // 对应 CATEGORIES 里的 id
  type: "mtb",                  // 插画类型：balance/kids/city/mtb/youth/folding
  featured: true,               // 是否出现在首页“主推车型”
  badge: { zh: "旗舰", en: "Flagship", ru: "Флагман" },
  name: { zh: "20 寸 6 速儿童山地车", en: '20" 6-Speed Kids MTB', ru: 'Детский горный велосипед 20", 6 скоростей' },
  tagline: { zh: "...", en: "...", ru: "..." },
  summary: { zh: "...", en: "...", ru: "..." },
  color: "#F26A21",             // 默认展示色（SVG 车架颜色）
  colors: [                     // 量产颜色，详情页可切换
    { hex: "#F26A21", zh: "活力橙", en: "Vivid Orange", ru: "Оранжевый" }
  ],
  wheel: '20″',
  frame: { zh: "6061 铝合金", en: "6061 aluminum", ru: "6061 алюминий" },
  age: { zh: "6–12 岁", en: "6–12 years", ru: "6–12 лет" },
  height: { zh: "120–145 cm", en: "120–145 cm", ru: "120–145 см" },
  weight: "11.5 kg",
  load: "60 kg",
  brake: { zh: "前后机械碟刹", en: "Mechanical disc", ru: "Механические дисковые" },
  gearing: { zh: "Shimano 6 速", en: "Shimano 6-speed", ru: "Shimano, 6 скоростей" },
  fork: { zh: "80 mm 避震", en: "80 mm suspension", ru: "Амортизационная вилка 80 мм" },
  tire: { zh: "20 × 2.125", en: "20 × 2.125", ru: "20 × 2.125" },
  carton: "118 × 20 × 58 cm",
  cbm: "0.137 m³",
  pcs40hq: { zh: "420 台", en: "420 pcs", ru: "420 шт." },
  moq: { zh: "50 台 / 款", en: "50 pcs / model", ru: "50 шт. / модель" },
  features: [ { zh: "...", en: "...", ru: "..." } ],
  options:  [ { zh: "...", en: "...", ru: "..." } ]
}
```

- 多语字段统一用 `{ zh: "...", en: "...", ru: "..." }`；纯数字/尺寸可直接写字符串。
- `pcs40hq` 也做成了三语对象（中文带「台」、俄文带「шт.」），详情页会自动去掉单位后单独显示数字。
- 新增车型后，目录页、首页、相关车型会自动出现，无需改 HTML。
- 产品线（平衡车 / 儿童车 / 儿童变速车 / 青少年山地车 / 折叠车）在 `CATEGORIES` 中维护。

---

## 4. 用真实照片替换内置插画

目前产品图是内置 SVG 插画（AI 生图服务不可用时的兜底方案），风格统一、离线可用。拿到实拍图后可按以下步骤替换：

1. 把照片放进 `assets/img/`，建议命名与型号一致，例如 `assets/img/kr-m20.jpg`。
2. 建议尺寸 1600 × 1000 px 左右，JPG / WebP，背景干净、侧面 3/4 视角、统一光位。
3. 在 `data.js` 对应产品中加一行：

```js
photo: "assets/img/kr-m20.jpg",
```

保存刷新即可。`bike-art.js` 会自动优先使用照片；照片加载失败时会自动回退到 SVG 插画。

> 详情页的“传动 / 车头”裁切视图是基于同一张图做缩放，若希望每个视角都用独立照片，可在 `assets/js/product.js` 的 `views()` 中扩展。

---

## 5. 三语（中文 / English / Русский）与语言记忆

- 页面文案通过 `data-zh` / `data-en`（以及 `data-zh-ph`、`data-zh-aria`）成对维护，俄文默认走 `assets/js/ru.js` 词典。
- 页头 `EN / 中文 / RU` 按钮切换语言，选择会写入 `localStorage`（键名 `kidrider-lang`）。
- 为兼容部分浏览器对 `file://` 本地存储的限制，语言也会写入 `window.name`，同一标签页内跳转不会丢失。
- 页面标题与描述由 `<body data-title-zh/en/ru>`、`data-desc-zh/en/ru` 控制；详情页由 `product.js` 动态生成。

### 俄文怎么维护

所有俄文集中在一个文件：`assets/js/ru.js`，以**中文原文为键**，因此不用去改 300 多处 HTML 属性：

```js
window.RU = {
  "获取报价": "Получить цену",
  "为什么选小骑士": "Почему KIDRIDER",
  ...
};
```

切换顺序为：元素上的 `data-ru` / `data-ru-ph` / `data-ru-aria` → `ru.js` 词典（按 `data-zh` 原文查）→ 回退到英文。

- 想给**某一处**单独改俄文（不影响全站同句）：在该元素上加 `data-ru="…"` 即可。
- 改**全站同句**：改 `ru.js` 里对应的键。
- 新增文案时：写好中英文，再在 `ru.js` 里补一条俄文；漏了也不会空白，会自动显示英文。
- 产品名、规格、配色在 `data.js` 里，每款车型的字段都带 `ru`（例如 `name: { zh, en, ru }`），新增车型时补上即可。

### 脚本里怎么取当前语言

`site.js` 暴露了两个全局函数，页面脚本（`home.js`、`products.js`、`product.js`、`contact.js`）都用它们取文案：

```js
// 三段式：内联俄文 → ru.js 词典 → 英文
t("全部车型", "All models", "Все модели");

// 三语对象（data.js 里的字段）：obj[lang] → ru.js 词典 → obj.zh
L({ zh: "6061 铝合金", en: "6061 aluminum", ru: "6061 алюминий" });

// 可能是三语对象、也可能只是字符串
bikeword(product.pcs40hq);   // bike-art.js，用于 pcs40hq 这类混合字段
```

新增页面脚本时请用 `t()` / `L()`，不要直接读 `data-en` 属性，否则俄文会漏。

> 俄文单词较长，`site.css` 已为 `html[lang="ru"]` 开启自动断词（`hyphens`），并单独收紧了导航间距；改动导航文案后请顺便在 1024–1440px 宽度下看一眼是否换行。

---

## 6. 询盘表单

表单通过 **Web3Forms** 直接提交，无需后端服务器：

- 接口：`https://api.web3forms.com/submit`（POST）
- Access Key：`eb8bc2f9-6132-4e51-b93f-ea2328b0faec`
- 必填：姓名 `name`、邮箱 `email`、留言 `message`
- 可选：`whatsapp`、`country`、`model`、`quantity`
- 附带字段：`subject`（自动按国家 / 车型生成）、`from_name`、`replyto`（访客邮箱）、`source`（来源页面）、`botcheck`（隐藏反垃圾字段）

提交逻辑在 `assets/js/site.js` 的「inquiry forms (Web3Forms)」段落；`access_key` 同时以隐藏字段写在 `index.html`、`contact.html`、`product.html` 的每个表单里。

页面会显示「发送中…」状态，成功 / 失败 / 网络错误均有中、英、俄三语提示，失败时给出邮箱与 WhatsApp 备用联系方式。产品页提交成功后会保留当前车型。

更换收件邮箱或改用其他表单服务时：

1. 在 Web3Forms 后台把 Access Key 换成新的；
2. 或修改三个页面表单的 `action` 与 `assets/js/site.js` 中的 `FORM_ENDPOINT` / `FORM_ACCESS_KEY`。

> 注意：Access Key 是公开可提交的（会出现在前端源码里），只用于接收表单，不要在其中放任何敏感信息。若收到垃圾询盘，可在 Web3Forms 后台开启 hCaptcha 或域名白名单。

WhatsApp 直达链接作为备用渠道始终显示在表单与页脚。

---

## 7. 部署

纯静态站点，任选其一：

- 直接双击 `index.html` 本地打开；
- 上传整个文件夹到 Nginx / Apache / 虚拟主机；
- 放到 Netlify、Vercel、Cloudflare Pages、GitHub Pages 等静态托管（无构建命令，发布目录选根目录即可）。

部署前建议：

- [ ] 替换全部占位联系方式
- [ ] 核对关于页的工厂数据
- [ ] 核对起订量、交期、付款与港口
- [ ] 用真实产品照片替换插画（可选）
- [ ] 视需要补充公司实拍、资质证书、隐私政策与销售条款的法律审阅

---

## 8. 浏览器支持

面向现代浏览器（Chrome / Edge / Safari / Firefox 最近两个大版本）。使用 ES6、CSS Grid、`IntersectionObserver` 与内联 SVG；不支持 IE。已适配桌面、平板与手机，并遵循 `prefers-reduced-motion`。
