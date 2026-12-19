/* ==========================================================================
   BANGZAI — shared site behaviour
   • injects the header / footer / icon sprite
   • trilingual switch (中文 / EN / RU) with localStorage memory
   • mobile menu, scroll reveals, inquiry form, photo fallbacks
   ========================================================================== */

(function () {
  const STORE_KEY = "bangzai-lang";
  const page = document.body.dataset.page || "";

  function readStoredLang() {
    try {
      const saved = localStorage.getItem(STORE_KEY);
      if (saved === "zh" || saved === "en" || saved === "ru") return saved;
    } catch (e) { /* storage may be blocked */ }
    // window.name survives same-tab navigation even when file:// origins are isolated
    const m = /(?:^|;)bangzai-lang=(zh|en|ru)(?:;|$)/.exec(window.name || "");
    return m ? m[1] : null;
  }

  let lang = readStoredLang();
  if (!lang) {
    const nav = (navigator.language || "zh").toLowerCase();
    lang = nav.startsWith("zh") ? "zh" : (nav.startsWith("ru") ? "ru" : "en");
  }
  window.BANGZAI_LANG = lang;

  /* ---------------- icons ---------------- */
  const SPRITE = `
  <svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
    <defs>
      <symbol id="i-wheel" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><path d="M12 3v6.8M12 14.2V21M3 12h6.8M14.2 12H21M5.6 5.6l4.8 4.8M13.6 13.6l4.8 4.8M18.4 5.6l-4.8 4.8M10.4 13.6l-4.8 4.8"/></symbol>
      <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4.5 12h14"/><path d="m13.5 6.5 5.5 5.5-5.5 5.5"/></symbol>
      <symbol id="i-down" viewBox="0 0 24 24"><path d="m6 9.5 6 6 6-6"/></symbol>
      <symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></symbol>
      <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
      <symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
      <symbol id="i-wa" viewBox="0 0 24 24"><path d="M12 3.6a8.4 8.4 0 0 1 7.3 12.6l1.5 5-5.1-1.6A8.4 8.4 0 1 1 12 3.6Z"/><path d="M9.3 8.9c-.5.6-.4 1.6.2 2.6a7.8 7.8 0 0 0 3.1 3c1 .5 2 .6 2.6.1l.4-1-1.9-.9-.7.6a6.3 6.3 0 0 1-1.9-1.9l.6-.7-.9-1.9z"/></symbol>
      <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="1.5"/><path d="m4 7 8 6 8-6"/></symbol>
      <symbol id="i-phone" viewBox="0 0 24 24"><path d="M7 3.8 9.4 7l-1.6 2.3a12 12 0 0 0 6.9 6.9L17 14.6l3.2 2.4v2.6c0 .8-.7 1.5-1.5 1.4A16 16 0 0 1 3.6 5.9c-.1-.8.6-1.5 1.4-1.5z"/></symbol>
      <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></symbol>
      <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3.5 5.2 6v5.1c0 4.2 2.8 7.3 6.8 9.2 4-1.9 6.8-5 6.8-9.2V6z"/><path d="m9 11.7 2.1 2.1 4-4.3"/></symbol>
      <symbol id="i-factory" viewBox="0 0 24 24"><path d="M3.5 20V10l5 3V9l5 3V4.5h4V20z"/><path d="M3.5 20h17M7 16.5h2M12 16.5h2M17 16.5h1.5M7 13.5h2M12 13.5h2"/></symbol>
      <symbol id="i-truck" viewBox="0 0 24 24"><path d="M3.5 6.5h10v11h-10zM13.5 10h3.8l3.2 3.4v4.1h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></symbol>
      <symbol id="i-box" viewBox="0 0 24 24"><path d="M12 3.4 20 7.7v8.6L12 20.6 4 16.3V7.7z"/><path d="M4 7.7l8 4.3 8-4.3M12 12v8.6M8 5.5l8 4.3"/></symbol>
      <symbol id="i-cog" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2"/><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2.1 2.1M15.9 15.9 18 18M18 6l-2.1 2.1M8.1 15.9 6 18"/></symbol>
      <symbol id="i-spark" viewBox="0 0 24 24"><path d="M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.2 3.2M15.2 15.2l3.2 3.2M18.4 5.6l-3.2 3.2M8.8 15.2l-3.2 3.2"/></symbol>
      <symbol id="i-ruler" viewBox="0 0 24 24"><rect x="3.5" y="8" width="17" height="8" rx="1"/><path d="M7 8v3M10.5 8v4M14 8v3M17.5 8v4"/></symbol>
    </defs>
  </svg>`;

  /* ---------------- header ---------------- */
  const NAV = [
    ["products.html", "products", "产品", "Products", "Продукция"],
    ["why-us.html", "why", "为什么选棒仔", "Why BANGZAI", "Почему BANGZAI"],
    ["about.html", "about", "关于我们", "About", "О нас"],
    ["process.html", "process", "下单流程", "How to order", "Как заказать"],
    ["contact.html", "contact", "联系我们", "Contact", "Контакты"]
  ];

  const linksHtml = NAV.map(([href, key, zh, en, ru]) => {
    const cur = page === key || (key === "products" && page === "product");
    return `<a href="${href}" data-zh="${zh}" data-en="${en}" data-ru="${ru}"${cur ? ' aria-current="page"' : ""}>${zh}</a>`;
  }).join("");

  const langSwitch = `
          <button type="button" data-lang="en" aria-label="English">EN</button>
          <span class="sep" aria-hidden="true">/</span>
          <button type="button" data-lang="zh" aria-label="中文">中文</button>
          <span class="sep" aria-hidden="true">/</span>
          <button type="button" data-lang="ru" aria-label="Русский">RU</button>`;

  const header = `
  <header class="nav">
    <div class="nav-inner">
      <a class="brand" href="index.html" aria-label="BANGZAI 棒仔童车"
         data-zh-aria="BANGZAI 棒仔童车" data-en-aria="BANGZAI kids' bikes and ride-on gear" data-ru-aria="BANGZAI — детские велосипеды и товары для прогулок">
        <svg class="icon" aria-hidden="true"><use href="#i-wheel"/></svg>
        <span class="brand-word">BANGZAI</span>
        <span class="brand-cn" data-zh="棒仔" data-en="KIDS &amp; RIDE-ON" data-ru="ДЕТСКИЕ ТОВАРЫ">棒仔</span>
      </a>
      <nav class="nav-links" aria-label="主导航" data-zh-aria="主导航" data-en-aria="Main navigation" data-ru-aria="Основная навигация">${linksHtml}</nav>
      <div class="lang" aria-label="Language" data-zh-aria="语言" data-en-aria="Language" data-ru-aria="Язык">${langSwitch}
      </div>
      <a class="btn btn-primary" href="contact.html" data-zh="获取报价" data-en="Get a quote" data-ru="Получить цену">获取报价</a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu">
        <svg class="icon" aria-hidden="true"><use href="#i-menu"/></svg>
        <span class="visually-hidden" data-zh="菜单" data-en="Menu" data-ru="Меню">菜单</span>
      </button>
    </div>
    <div class="nav-menu" id="nav-menu">
      <ul>
        ${NAV.map(([href, key, zh, en, ru]) => {
          const cur = page === key || (key === "products" && page === "product");
          return `<li><a href="${href}" data-zh="${zh}" data-en="${en}" data-ru="${ru}"${cur ? ' aria-current="page"' : ""}>${zh}</a></li>`;
        }).join("")}
        <li class="menu-lang">
          <div class="lang">${langSwitch}
          </div>
        </li>
        <li class="menu-cta"><a class="btn btn-primary" href="contact.html" data-zh="获取报价" data-en="Get a quote" data-ru="Получить цену">获取报价</a></li>
      </ul>
    </div>
  </header>`;

  /* ---------------- footer ---------------- */
  const footerLinks = [
    ["about.html", "关于棒仔", "About BANGZAI", "О BANGZAI"],
    ["why-us.html", "为什么选我们", "Why choose us", "Почему мы"],
    ["process.html", "下单流程", "How to order", "Как заказать"],
    ["products.html#catalogue", "产品目录", "Catalogue", "Каталог"],
    ["faq.html", "常见问题", "FAQ", "Частые вопросы"],
    ["contact.html", "获取报价", "Get a quote", "Получить предложение"]
  ];

  const footer = `
  <footer class="pagefoot" id="footer">
    <div class="container">
      <div class="foot-top">
        <div class="foot-brand">
          <a class="brand" href="index.html">
            <svg class="icon" aria-hidden="true"><use href="#i-wheel"/></svg>
            <span class="brand-word">BANGZAI</span>
          </a>
          <p class="plate-cap" data-zh="12–26 英寸儿童自行车与山地车、儿童滑板车、遛娃神器与遛娃行李箱制造。河北平乡工厂直供，支持 OEM / ODM 与混装拼柜。"
             data-en="Kids' bikes and mountain bikes from 12 to 26 inches, kids' scooters, push trikes and ride-on suitcases. Factory-direct from Pingxiang, Hebei, with OEM / ODM and mixed-container programs."
             data-ru="Детские и горные велосипеды 12–26 дюймов, детские самокаты, прогулочные велоколяски и чемоданы-каталки. Напрямую с фабрики в Пинсяне, Хэбэй; OEM / ODM и сборные контейнеры.">12–26 英寸儿童自行车与山地车、儿童滑板车、遛娃神器与遛娃行李箱制造。河北平乡工厂直供，支持 OEM / ODM 与混装拼柜。</p>
        </div>
        <div class="foot-cols">
          <div class="foot-col">
            <h4 data-zh="产品线" data-en="Product lines" data-ru="Линейки продукции">产品线</h4>
            <ul>
              ${CATEGORIES.map((c) => `<li><a href="products.html#${c.id}" data-zh="${c.zh}" data-en="${c.en}" data-ru="${c.ru}">${c.zh}</a></li>`).join("")}
              <li><a href="products.html" data-zh="完整目录" data-en="Full range" data-ru="Полный каталог">完整目录</a></li>
            </ul>
          </div>
          <div class="foot-col">
            <h4 data-zh="网站" data-en="Company" data-ru="Компания">网站</h4>
            <ul>
              ${footerLinks.map(([href, zh, en, ru]) => `<li><a href="${href}" data-zh="${zh}" data-en="${en}" data-ru="${ru}">${zh}</a></li>`).join("")}
            </ul>
          </div>
          <div class="foot-col">
            <h4 data-zh="联系方式" data-en="Contact" data-ru="Контакты">联系方式</h4>
            <ul>
              <li><span data-zh="${SITE.company.zh}" data-en="${SITE.company.en}" data-ru="${SITE.company.ru}">${SITE.company.zh}</span></li>
              <li><span data-zh="${SITE.address.zh}" data-en="${SITE.address.en}" data-ru="${SITE.address.ru}">${SITE.address.zh}</span></li>
              <li><span data-zh="公司邮箱：" data-en="Company email: " data-ru="Корпоративная почта: ">公司邮箱：</span><a href="mailto:${SITE.email}">${SITE.email}</a></li>
              <li><span data-zh="手机号 1：" data-en="Mobile 1: " data-ru="Мобильный 1: ">手机号 1：</span><a href="tel:${SITE.phoneHref}">${SITE.phone}</a></li>
              <li><span data-zh="WhatsApp 1：" data-en="WhatsApp 1: " data-ru="WhatsApp 1: ">WhatsApp 1：</span><a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">${SITE.phone}</a></li>
              <li><span data-zh="手机号 2：" data-en="Mobile 2: " data-ru="Мобильный 2: ">手机号 2：</span><a href="tel:${SITE.phone2Href}">${SITE.phone2}</a></li>
              <li><span data-zh="WhatsApp 2：" data-en="WhatsApp 2: " data-ru="WhatsApp 2: ">WhatsApp 2：</span><a href="https://wa.me/${SITE.whatsapp2}" target="_blank" rel="noopener">${SITE.phone2}</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="foot-legal">
        <span class="plate-cap">© <span data-zh="${SITE.company.zh}" data-en="${SITE.company.en}" data-ru="${SITE.company.ru}">${SITE.company.zh}</span></span>
        <span class="plate-cap"><a href="privacy.html" data-zh="隐私政策" data-en="Privacy" data-ru="Конфиденциальность">隐私政策</a> · <a href="terms.html" data-zh="销售条款" data-en="Terms of sale" data-ru="Условия продажи">销售条款</a></span>
      </div>
    </div>
  </footer>
  <a class="wa-float" href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">
    <svg class="icon" aria-hidden="true"><use href="#i-wa"/></svg>
    <span data-zh="WhatsApp 咨询" data-en="WhatsApp" data-ru="Написать в WhatsApp">WhatsApp 咨询</span>
  </a>`;

  /* ---------------- language ---------------- */
  const LANGS = ["zh", "en", "ru"];
  const HTML_LANG = { zh: "zh-CN", en: "en", ru: "ru" };
  const TITLE_CAP = { zh: "Zh", en: "En", ru: "Ru" };
  const RU = () => window.RU || {};

  // data-ru / data-ru-ph / data-ru-aria win; otherwise use the shared RU
  // dictionary keyed by the Chinese source string; otherwise fall back to EN.
  function localized(el, base, zh, lang, fallbackAttr) {
    if (lang === "ru") {
      const direct = el.getAttribute(base + "ru" + (fallbackAttr || ""));
      if (direct != null) return direct;
      const dict = RU();
      if (dict[zh] != null) return dict[zh];
      return el.getAttribute(base + "en" + (fallbackAttr || ""));
    }
    return el.getAttribute(base + lang + (fallbackAttr || ""));
  }

  function setLang(next, silent) {
    lang = LANGS.indexOf(next) !== -1 ? next : "zh";
    window.BANGZAI_LANG = lang;
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* ignore */ }
    window.name = "bangzai-lang=" + lang;
    document.documentElement.lang = HTML_LANG[lang];

    document.querySelectorAll("[data-zh]").forEach((el) => {
      const zh = el.getAttribute("data-zh");
      const val = localized(el, "data-", zh, lang, "");
      if (val != null) el.innerHTML = val;
    });
    document.querySelectorAll("[data-zh-ph]").forEach((el) => {
      const zh = el.getAttribute("data-zh-ph");
      const val = localized(el, "data-", zh, lang, "-ph");
      if (val != null) el.setAttribute("placeholder", val);
    });
    document.querySelectorAll("[data-zh-aria]").forEach((el) => {
      const zh = el.getAttribute("data-zh-aria");
      const val = localized(el, "data-", zh, lang, "-aria");
      if (val != null) el.setAttribute("aria-label", val);
    });
    document.querySelectorAll(".lang button[data-lang]").forEach((b) => {
      b.classList.toggle("is-on", b.dataset.lang === lang);
    });

    const cap = TITLE_CAP[lang];
    let title = document.body.dataset["title" + cap];
    if (lang === "ru" && !title) title = RU()[document.body.dataset.titleZh];
    if (title) document.title = title;
    let desc = document.body.dataset["desc" + cap];
    if (lang === "ru" && !desc) desc = RU()[document.body.dataset.descZh];
    if (desc) {
      let m = document.querySelector('meta[name="description"]');
      if (m) m.setAttribute("content", desc);
    }
    if (!silent) document.dispatchEvent(new CustomEvent("bangzai:lang", { detail: { lang } }));
  }
  window.setLang = setLang;
  window.t = (zh, en, ru) => {
    const l = window.BANGZAI_LANG;
    if (l === "zh") return zh;
    if (l === "ru") {
      if (ru != null) return ru;
      const dict = window.RU || {};
      return dict[zh] != null ? dict[zh] : en;
    }
    return en;
  };
  window.L = (obj) => {
    if (typeof obj === "string" || obj == null) return obj == null ? "" : obj;
    const l = window.BANGZAI_LANG;
    if (obj[l] != null) return obj[l];
    if (l === "ru" && window.RU && window.RU[obj.zh] != null) return window.RU[obj.zh];
    return obj.zh || "";
  };

  /* ---------------- mount ---------------- */
  document.body.insertAdjacentHTML("afterbegin", SPRITE);
  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".lang button[data-lang]");
    if (btn) setLang(btn.dataset.lang);
  });

  // mobile menu
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.querySelector("use").setAttribute("href", open ? "#i-x" : "#i-menu");
    });
  }

  /* ---------------- photo fallback ---------------- */
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (!img || img.tagName !== "IMG" || !img.dataset.bikeId) return;
    const product = (window.PRODUCT_BY_ID || {})[img.dataset.bikeId];
    if (!product) return;
    const holder = img.parentNode;
    const frame = img.closest(".imgwrap, .stage-main, .thumb");
    if (frame) frame.classList.remove("has-photo");
    holder.innerHTML = bikeArt(Object.assign({}, product, { photo: "" }), { lang: window.BANGZAI_LANG });
  }, true);

  // images without bike id (hero decorations) fall back to a bike silhouette
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (!img || img.tagName !== "IMG" || img.dataset.bikeId) return;
    if (img.closest(".hero")) return;
    img.style.display = "none";
  }, true);

  /* ---------------- reveals ---------------- */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
  }

  /* ---------------- inquiry forms (Web3Forms) ---------------- */
  const FORM_ENDPOINT = "https://api.web3forms.com/submit";
  const FORM_ACCESS_KEY = "5ecfb5ee-8256-4426-9413-4a8804188a34";

  function setFormStatus(status, html, kind) {
    if (!status) return;
    status.classList.add("show");
    status.classList.toggle("is-error", kind === "error");
    status.classList.toggle("is-success", kind === "success");
    status.innerHTML = html;
  }

  function formFallbackLink() {
    return `<a href="mailto:${SITE.email}">${SITE.email}</a> · <a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>`;
  }

  document.querySelectorAll("form.form-inquiry").forEach((form) => {
    const endpoint = form.getAttribute("action") || FORM_ENDPOINT;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const status = form.querySelector(".form-status");
      const button = form.querySelector('button[type="submit"]');
      const get = (n) => form.querySelector(`[name="${n}"]`);
      const name = get("name");
      const email = get("email");
      const message = get("message");
      let ok = true;
      let firstBad = null;

      [name, email, message].forEach((el) => {
        if (!el) return;
        const value = el.value.trim();
        const bad = !value || (el.type === "email" && !/^\S+@\S+\.\S+$/.test(value));
        el.style.borderColor = bad ? "#d9534f" : "";
        if (bad) { ok = false; firstBad = firstBad || el; }
      });

      if (!ok) {
        setFormStatus(status, t(
          "请填写姓名、有效邮箱和留言内容。",
          "Please add your name, a valid email address and a message.",
          "Укажите имя, корректный email и сообщение."
        ), "error");
        if (firstBad) firstBad.focus();
        return;
      }

      // Let the subject reflect what the visitor is asking about.
      const subject = get("subject");
      if (subject) {
        const country = (get("country") || {}).value || "";
        const model = (get("model") || {}).value || "";
        subject.value = `[BANGZAI] ${country || "Website"} inquiry — ${model || "catalogue"}`;
      }

      const data = new FormData(form);
      if (!data.get("access_key")) data.append("access_key", FORM_ACCESS_KEY);
      if (!data.get("from_name")) data.append("from_name", "BANGZAI Website");
      data.set("replyto", email.value.trim());
      data.append("source", (location.pathname.split("/").pop() || "index.html") + (location.search || ""));

      const original = button ? button.innerHTML : "";
      if (button) {
        button.disabled = true;
        button.setAttribute("aria-busy", "true");
        button.textContent = t("发送中…", "Sending…", "Отправка…");
      }

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" }
        });
        const json = await res.json().catch(() => ({}));

        if (res.ok && (json.success === true || json.success === "true")) {
          setFormStatus(status, t(
            `询盘已发送，我们会在 24 小时内回复。如需更快，可直接 <a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">WhatsApp 联系我们</a>。`,
            `Your inquiry has been sent — we'll reply within 24 hours. For a faster answer, <a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">message us on WhatsApp</a>.`,
            `Запрос отправлен — ответим в течение 24 часов. Для более быстрого ответа <a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">напишите нам в WhatsApp</a>.`
          ), "success");

          // Keep the model on the product page (hidden field) after a reset.
          const modelField = get("model");
          const keepModel = modelField && modelField.type === "hidden" ? modelField.value : "";
          form.reset();
          if (modelField && keepModel) modelField.value = keepModel;
          form.querySelectorAll(".input, .textarea, .select").forEach((el) => { el.style.borderColor = ""; });
        } else {
          setFormStatus(status, t(
            `发送失败（${(json && json.message) || res.status}）。请稍后重试，或直接联系 ${formFallbackLink()}。`,
            `Sending failed (${(json && json.message) || res.status}). Please try again, or contact us at ${formFallbackLink()}.`,
            `Отправка не удалась (${(json && json.message) || res.status}). Попробуйте ещё раз или свяжитесь с нами: ${formFallbackLink()}.`
          ), "error");
        }
      } catch (err) {
        setFormStatus(status, t(
          `网络错误，未能发送。请检查网络后重试，或直接联系 ${formFallbackLink()}。`,
          `Network error — the message was not sent. Please check your connection and try again, or contact us at ${formFallbackLink()}.`,
          `Ошибка сети — сообщение не отправлено. Проверьте соединение и попробуйте ещё раз, или свяжитесь с нами: ${formFallbackLink()}.`
        ), "error");
      } finally {
        if (button) {
          button.disabled = false;
          button.removeAttribute("aria-busy");
          // Restore the label in whichever language is active now.
          if (button.dataset.zh != null) {
            button.textContent = t(button.dataset.zh, button.dataset.en || button.dataset.zh, button.dataset.ru);
          } else {
            button.innerHTML = original;
          }
        }
      }
    });
  });

  /* ---------------- boot ---------------- */
  setLang(lang, true);
})();
