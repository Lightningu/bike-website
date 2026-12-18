# 棒仔 BANGZAI — 儿童自行车工厂官网

一个纯静态、三语（中文 / English / Русский）、可直接离线打开的外贸官网，用于展示儿童自行车、平衡车、儿童山地车，并收集 OEM / ODM 询盘。

- 参考风格：深色展厅式 B2B 产品目录
- 技术栈：原生 HTML + CSS + JavaScript，无需 Node、Python 或构建步骤
- 打开方式：双击 `index.html` 即可（也可部署到任意静态托管）

---

## 1. 目录结构

```
自行车工厂网站/
├─ index.html            首页：主视觉、三大产品线、主推车型、工厂优势、流程、询盘
├─ products.html         产品目录：筛选、15 款车型卡片、完整参数表
├─ product.html          车型详情：?id=kr-ch16 / ?id=kr-mt2（画廊、规格、配色、装箱、相关车型、询盘）
├─ why-us.html           为什么选棒仔：六大理由、对比表、质检流程
├─ about.html            关于我们：工厂故事、数据、标准、地址
├─ process.html          下单流程：四步、订单条件、报价所需信息
├─ contact.html          联系我们：联系方式、询盘表单、常见问题
├─ faq.html              常见问题（10 条）
├─ privacy.html          隐私政策（模板）
├─ terms.html            销售条款（模板）
├─ assets/
│  ├─ css/site.css       全部样式（设计系统、组件、响应式）
│  ├─ img/               实拍产品图 44 张（14 款车型 × 各量产色，jpg；其余 1 款 KR-B12 使用内置 SVG 插画）
│  └─ js/
│     ├─ data.js         公司信息、产品线（3 类）、15 款车型的全部文案与参数（zh / en / ru）
│     ├─ ru.js           俄文词典：按中文原文索引，集中管理全部俄文文案
│     ├─ bike-art.js     产品图选择（实拍图优先，失败回退内置 SVG 插画）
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
  brand: "BANGZAI",
  brandZh: "棒仔",
  company: { zh: "平乡县棒仔儿童玩具有限公司", en: "..." },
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
- `data.js` 中以下 14 款带实拍图车型的重量、承重、外箱尺寸、体积与 40HQ 装载量均为按对应轮径推算的**估算值**，正式报价前请替换为工厂实际数据：
  - `kr-ch16`（16/20 寸美式巡航童车）
  - `kr-k02` ~ `kr-k12`（12–20 寸系列，重量与外箱按 16 寸估算）
  - `kr-mt1`（16–22 寸，按 20 寸估算）、`kr-mt2`（18–26 寸，按 24 寸估算）
- 地图：联系页当前没有地图占位；如需地图，可直接加入高德 / Google Maps 的 `<iframe>` 嵌入代码

---

## 3. 修改产品

所有产品都在 `assets/js/data.js` 的 `PRODUCTS` 数组中，每款车型是一个对象：

```js
{
  id: "kr-mt2",                 // URL 使用：product.html?id=kr-mt2
  code: "KR-MT2",               // 展示型号
  category: "geared",           // 对应 CATEGORIES 里的 id：balance / kids / geared
  type: "mtb",                  // 插画类型：balance / kids / city / mtb
  featured: true,               // 是否出现在首页“主推车型”
  photo: "assets/img/kr-mt2-pinkgrey.jpg", // 实拍主图（可选）；没有则用内置 SVG 插画
  photoBg: "linear-gradient(to bottom, #111312 0%, #3a3b37 38%, #7e807b 72%, #8a8c87 100%)", // 可选：照片底色，与卡片 / 详情页背景融合
  badge: { zh: "新款实拍", en: "New arrival", ru: "Новинка" },
  name: { zh: "18–26 寸 7 速儿童山地车", en: '18–26" 7-Speed Kids Mountain Bike', ru: 'Детский горный велосипед 18–26", 7 скоростей' },
  tagline: { zh: "...", en: "...", ru: "..." },
  summary: { zh: "...", en: "...", ru: "..." },
  color: "#CF5A94",             // 默认展示色（SVG 车架颜色）
  colors: [                     // 量产颜色，详情页可切换
    { hex: "#CF5A94", zh: "粉灰色", en: "Pink Grey", ru: "Розово-серый", photo: "assets/img/kr-mt2-pinkgrey.jpg" }
  ],
  wheel: '18″–26″',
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
  features: [ { zh: "...", en: "...", ru: "..." } ],
  options:  [ { zh: "...", en: "...", ru: "..." } ]
}
```

- 多语字段统一用 `{ zh: "...", en: "...", ru: "..." }`；纯数字/尺寸可直接写字符串。
- `pcs40hq` 也做成了三语对象（中文带「台」、俄文带「шт.」），详情页会自动去掉单位后单独显示数字。
- 新增车型后，目录页、首页筛选与相关车型会自动出现，无需改 HTML；首页信任栏、产品线说明、关于页与目录页中的车型数（15 款 / 47 个配色与配置 / 三大产品线）是静态文案，新增或删除车型时请全局搜索「15 款」「47」「三大产品线」并同步 `data.js` 顶部的 `SITE.stats.models`。
- 当前产品线（`CATEGORIES`）：`balance` 平衡滑步车（1 款：KR-B12）、`kids` 儿童自行车（12 款：KR-CH16、KR-K02 ~ KR-K12）、`geared` 儿童山地车（2 款：KR-MT1 / KR-MT2）。原来的 `youth`（青少年山地车）、`folding`（折叠童车）分类，以及已下线的占位插画车型 KR-K14 / KR-K16 / KR-C16 / KR-M20 / KR-M24 均已删除。

---

## 4. 实拍产品图与备用插画

当前 **15 款车型中有 14 款使用实拍图**（共 44 张，均放在 `assets/img/`，文件名全部为 ASCII 的「型号-颜色」）：

- `kr-ch16` 美式巡航童车：橙 / 红 / 蓝 / 绿 4 色；
- `kr-k02` ~ `kr-k12` 11 款车篮 / 公主 / 复古 / 运动等 12–20 寸童车：按各车型量产色各 2–4 张；
- `kr-mt1` 16–22 寸 7 速儿童山地车：金属灰 / 玫瑰金 / 珍珠白 3 色；
- `kr-mt2` 18–26 寸 7 速儿童山地车：粉灰色 1 张。

其余 1 款（KR-B12 平衡滑步车）继续使用内置 SVG 插画（离线可用、无外部依赖）。原始照片文件夹 `images/` 只是素材来源，不参与网站运行，也不会上传到 GitHub。

两种图遵循同一套逻辑：

1. 实拍图放在 `assets/img/`，按「型号-颜色」命名，例如 `assets/img/kr-mt2-pinkgrey.jpg`（原图保持原始尺寸与比例，不做裁切）。
2. 在 `data.js` 对应产品里写 `photo: "assets/img/…"` 作为默认图，并在 `colors[]` 的每个颜色里写 `photo`；同时用 `photoBg` 写明照片底色（CSS 颜色或渐变），让其与深色卡片或白色舞台自然融合。默认给 `#ffffff`（白底棚拍）；深色棚拍、灰色地面或实拍房间背景按图设置，某个颜色底色不同时在该颜色的对象里单独写 `photoBg` 覆盖：

```js
photo: "assets/img/kr-mt2-pinkgrey.jpg",
photoBg: "linear-gradient(to bottom, #111312 0%, #3a3b37 38%, #7e807b 72%, #8a8c87 100%)",
colors: [
  { hex: "#CF5A94", zh: "粉灰色", en: "Pink Grey", ru: "Розово-серый", photo: "assets/img/kr-mt2-pinkgrey.jpg" },
  ...
]
```

3. `bike-art.js` 的 `bikePhoto(product, { color })` 会优先取当前色块对应的 `photo`，没有则用产品级 `photo`；两者都没有才回退到 SVG 插画。`bikePhotoBg(product, { color })` 按同样顺序取 `photoBg`（默认 `#ffffff`），通过 CSS 变量 `--photo-bg` 传给卡片、产品线封面、详情页舞台与缩略图。详情页切换颜色色块时实拍图、底色与比例会同步切换；某张图加载失败时 `site.js` 会自动回退到插画。
4. 带实拍图的容器会加 `has-photo` 类（卡片、相关车型、详情页舞台与缩略图）：`.imgwrap.has-photo` / `.stage-main.has-photo` / `.thumb.has-photo` 使用 `var(--photo-bg, #fff)` 作背景，图片 `object-fit: contain`，不会裁掉车头车尾。
5. 详情页舞台的宽高比由 `product.js` 的 `fitPhotoStage()` 按当前照片的实际像素比例动态设置，并限制在 `0.95 ~ 1.5` 之间（方形、4:3、宽幅与竖版照片都能很好地框住；超出范围的竖版或超宽图会按等比留白）。
6. 详情页的「侧面 / 传动 / 车头」三个视图对实拍图使用独立的放大裁切参数（`product.js` 的 `views()`，`transform` 加在 `.stage-art` / `.thumb-art` 上，底色不会被变换）；若某个视角要换成单独照片，可在 `product.js` 里扩展。

给其他车型换实拍图：把照片放进 `assets/img/`，在 `data.js` 加上 `photo`、`photoBg`（及需要的每色 `photo` / `photoBg`）即可，无需改 HTML / CSS。
> 注意：KR-K10 的实拍原图上带有中文装饰文字（随车贴纸 / 水印），这是原图自带内容，未做修改。

---

## 5. 三语（中文 / English / Русский）与语言记忆

- 页面文案通过 `data-zh` / `data-en`（以及 `data-zh-ph`、`data-zh-aria`）成对维护，俄文默认走 `assets/js/ru.js` 词典。
- 页头 `EN / 中文 / RU` 按钮切换语言，选择会写入 `localStorage`（键名 `bangzai-lang`）。
- 为兼容部分浏览器对 `file://` 本地存储的限制，语言也会写入 `window.name`，同一标签页内跳转不会丢失。
- 页面标题与描述由 `<body data-title-zh/en/ru>`、`data-desc-zh/en/ru` 控制；详情页由 `product.js` 动态生成。

### 俄文怎么维护

所有俄文集中在一个文件：`assets/js/ru.js`，以**中文原文为键**，因此不用去改 300 多处 HTML 属性：

```js
window.RU = {
  "获取报价": "Получить цену",
  "为什么选棒仔": "Почему BANGZAI",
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
L({ zh: "高碳钢避震车架", en: "High-carbon steel frame with suspension", ru: "Рама из высокоуглеродистой стали с амортизацией" });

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
- [ ] 核对 14 款实拍车型的重量、承重、外箱与 40HQ 装载估算值（见第 2 节）
- [ ] 其余 1 款车型（KR-B12）的插画可逐步替换为实拍图（可选，方法见第 4 节）
- [ ] 视需要补充公司实拍、资质证书、隐私政策与销售条款的法律审阅

---

## 8. 浏览器支持

面向现代浏览器（Chrome / Edge / Safari / Firefox 最近两个大版本）。使用 ES6、CSS Grid、`IntersectionObserver` 与内联 SVG；不支持 IE。已适配桌面、平板与手机，并遵循 `prefers-reduced-motion`。
