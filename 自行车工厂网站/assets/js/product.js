/* ==========================================================================
   BANGZAI — product detail page (product.html?id=kr-mt2)
   ========================================================================== */

(function () {
  const lang = () => window.BANGZAI_LANG || "zh";
  const t = (zh, en, ru) => (window.t ? window.t(zh, en, ru) : (lang() === "zh" ? zh : en));
  const params = new URLSearchParams(location.search);
  const product = PRODUCT_BY_ID[params.get("id")] || PRODUCT_BY_ID["kr-mt2"] || PRODUCTS[0];
  const cat = CATEGORY_BY_ID[product.category];

  let colorIndex = 0;
  let viewIndex = 0;

  const $ = (id) => document.getElementById(id);
  const L = (obj) => {
    if (typeof obj === "string") return obj;
    if (!obj) return "";
    if (obj[lang()] != null) return obj[lang()];
    if (lang() === "ru" && window.RU && window.RU[obj.zh] != null) return window.RU[obj.zh];
    return obj.zh || "";
  };

  function hasPhoto() {
    return !!(typeof bikePhoto === "function" ? bikePhoto(product, { color: color().hex }) : product.photo);
  }

  /* The stage follows each photo's own proportions (clamped to a comfortable
     range) so square, 4:3, wide and portrait photos are all framed well. */
  function fitPhotoStage() {
    const stage = $("pd-stage");
    const img = stage ? stage.querySelector("img") : null;
    if (!img) return;
    const apply = () => {
      if (!img.naturalWidth || !img.naturalHeight) return;
      const ratio = img.naturalWidth / img.naturalHeight;
      stage.style.aspectRatio = Math.max(0.65, Math.min(1.5, ratio)).toFixed(3);
    };
    if (img.complete && img.naturalWidth) apply();
    else img.addEventListener("load", apply);
  }

  function views() {
    // Products with non-bike framing (scooter, push trike, suitcase) bring
    // their own detail views in data.js.
    if (Array.isArray(product.views) && product.views.length) {
      return product.views.map((v) => ({ label: L(v.label), tf: v.tf || "none" }));
    }
    // Real photos are a single side view, so the detail views zoom into the
    // matching region of the photo instead of the SVG's illustration crops.
    if (hasPhoto()) {
      return [
        { label: t("侧面", "Side", "Сбоку"), tf: "none" },
        { label: t("传动", "Drivetrain", "Трансмиссия"), tf: "translate(8%, -42%) scale(2)" },
        { label: t("车头", "Front end", "Передняя часть"), tf: "translate(-37%, 20%) scale(1.7)" }
      ];
    }
    return [
      { label: t("侧面", "Side", "Сбоку"), tf: "none" },
      { label: t("传动", "Drivetrain", "Трансмиссия"), tf: "translate(-12%, 10%) scale(1.9)" },
      { label: t("车头", "Front end", "Передняя часть"), tf: "translate(16%, 4%) scale(1.7)" }
    ];
  }

  function color() {
    return product.colors[colorIndex] || product.colors[0];
  }

  function renderGallery() {
    const view = views()[viewIndex] || views()[0];
    const art = () => bikeArt(product, { lang: lang(), color: color().hex });
    const photo = hasPhoto();
    const bg = photo ? bikePhotoBg(product, { color: color().hex }) : "";

    const stage = $("pd-stage");
    stage.classList.toggle("has-photo", photo);
    if (photo) stage.style.setProperty("--photo-bg", bg);
    else stage.style.removeProperty("--photo-bg");
    stage.style.aspectRatio = "";
    stage.innerHTML = `<div class="stage-art" style="transform:${view.tf}">${art()}</div>`;
    if (photo) fitPhotoStage();
    $("pd-cap").textContent = (L(product.caption) || t("棚拍样车 · ", "Studio sample · ", "Студийный образец · ")) + view.label;
    $("pd-meta").textContent = L(product.stageMeta) || `${product.wheel} / ${L(product.gearing).toUpperCase()} / ${L(product.brake).toUpperCase()}`;

    const thumbs = $("pd-thumbs");
    thumbs.innerHTML = views().map((v, i) => `<button class="thumb${i === viewIndex ? " active" : ""}${photo ? " has-photo" : ""}" type="button" data-view="${i}" aria-pressed="${i === viewIndex}"${photo ? ` style="--photo-bg:${escapeAttr(bg)}"` : ""}>
      <div class="thumb-art" style="transform:${v.tf}">${art()}</div>
      <span>${v.label}</span>
    </button>`).join("");
    thumbs.querySelectorAll("[data-view]").forEach((b) => {
      b.addEventListener("click", () => {
        viewIndex = Number(b.dataset.view);
        renderGallery();
      });
    });
  }

  function renderInfo() {
    $("crumb-name").textContent = `${product.code} · ${L(product.name)}`;
    $("pd-code").textContent = product.code;
    $("pd-cat").textContent = cat ? L(cat) : "";
    $("pd-badge").textContent = L(product.badge);
    $("pd-badge").hidden = !product.badge;
    $("pd-name").textContent = L(product.name);
    $("pd-tagline").textContent = L(product.tagline);
    $("pd-summary").textContent = L(product.summary);

    const stats = Array.isArray(product.keyStats) && product.keyStats.length
      ? product.keyStats
      : [
          { value: product.wheel, label: SPEC_LABELS.wheel },
          { value: product.gearing, label: { zh: "变速", en: "Drivetrain", ru: "Трансмиссия" } },
          { value: product.weight, label: { zh: "整车重量", en: "Weight", ru: "Вес" } }
        ];
    $("pd-stats").innerHTML = stats.map((s) =>
      `<div><b>${L(s.value)}</b><span>${L(s.label)}</span></div>`).join("");

    $("pd-swatches").innerHTML = product.colors.map((c, i) =>
      `<button class="sw${i === colorIndex ? " active" : ""}" type="button" data-color="${i}" aria-pressed="${i === colorIndex}">
        <span class="dot" style="background:${c.hex}"></span><span>${L(c)}</span>
      </button>`
    ).join("");
    const nColors = product.colors.length;
    $("pd-color-status").textContent = t(
      `当前展示：${L(color())}。量产可选 ${nColors} 色，支持按单定制。`,
      nColors === 1
        ? `Showing ${L(color())}. 1 production colour; custom colours available.`
        : `Showing ${L(color())}. ${nColors} production colours; custom colours available.`,
      `Показан ${L(color())}. Серийных цветов: ${nColors}; возможна индивидуальная окраска.`
    );
    $("pd-swatches").querySelectorAll("[data-color]").forEach((b) => {
      b.addEventListener("click", () => {
        colorIndex = Number(b.dataset.color);
        renderGallery();
        renderInfo();
      });
    });

    const quoteHref = `contact.html?model=${encodeURIComponent(product.code)}`;
    $("pd-quote").href = quoteHref;
    if ($("pd-quote-2")) $("pd-quote-2").href = quoteHref;
    $("pd-wa").href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
      t(`你好棒仔，我想了解 ${product.code} ${L(product.name)} 的报价与装柜方案。`,
        `Hello BANGZAI, I'd like a quote and loading plan for ${product.code} ${L(product.name)}.`,
        `Здравствуйте, BANGZAI! Хочу узнать цену и схему загрузки для ${product.code} ${L(product.name)}.`)
    )}`;
    $("pd-mail").href = `mailto:${SITE.email}?subject=${encodeURIComponent(product.code + " inquiry")}`;
    const setNum = (id, text) => {
      const el = $(id);
      if (!el) return;
      const num = el.querySelector(".num");
      if (num) num.textContent = text;
    };
    if ($("pd-wa-1")) {
      $("pd-wa-1").href = `https://wa.me/${SITE.whatsapp}`;
      setNum("pd-wa-1", SITE.phone);
    }
    $("pd-phone").href = `tel:${SITE.phoneHref}`;
    setNum("pd-phone", SITE.phone);
    if ($("pd-phone2") && SITE.phone2) {
      if ($("pd-wa-2") && SITE.whatsapp2) {
        $("pd-wa-2").href = `https://wa.me/${SITE.whatsapp2}`;
        setNum("pd-wa-2", SITE.phone2);
      }
      $("pd-phone2").href = `tel:${SITE.phone2Href}`;
      setNum("pd-phone2", SITE.phone2);
    }

    $("pd-model-field").value = product.code;
    $("pd-model-chip").textContent = `${product.code} · ${L(product.name)}`;
  }

  function renderSpecs() {
    const rows = (keys) => keys.map((k) => `<div class="spec-row"><dt>${L(SPEC_LABELS[k])}</dt><dd>${L(product[k]) || product[k]}</dd></div>`).join("");
    if (Array.isArray(product.specGroups) && product.specGroups.length) {
      $("spec-grid").innerHTML = product.specGroups.map((g) =>
        `<div class="spec-group"><h4>${L(g.title)}</h4><dl class="spec-rows">${g.rows.map((r) =>
          `<div class="spec-row"><dt>${L(r.label)}</dt><dd>${L(r.value)}</dd></div>`).join("")}</dl></div>`).join("");
    } else {
      $("spec-grid").innerHTML = `
        <div class="spec-group"><h4>${t("尺寸与车架", "Size & frame", "Размеры и рама")}</h4><dl class="spec-rows">${rows(["wheel", "frame", "age", "height", "weight", "load"])}</dl></div>
        <div class="spec-group"><h4>${t("配置", "Equipment", "Оснащение")}</h4><dl class="spec-rows">${rows(["brake", "gearing", "fork", "tire"])}</dl></div>`;
    }

    $("pd-features").innerHTML = product.features.map((f) =>
      `<li><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg>${L(f)}</li>`).join("");
    $("pd-options").innerHTML = product.options.map((o) => `<span class="chip">${L(o)}</span>`).join("");

    const hasLogiRows = Array.isArray(product.logiRows) && product.logiRows.length;
    const logi = ["carton", "cbm", "pcs40hq", "moq"];
    $("pd-logi-rows").innerHTML = hasLogiRows
      ? product.logiRows.map((r) => `<div class="spec-row"><dt>${L(r.label)}</dt><dd>${L(r.value)}</dd></div>`).join("")
      : logi.map((k) => `<div class="spec-row"><dt>${L(SPEC_LABELS[k])}</dt><dd>${L(product[k]) || product[k]}</dd></div>`).join("");
    let pcsVal = String(L(product.pcs40hq) || product.pcs40hq || "");
    if (hasLogiRows) {
      const pcsRow = product.logiRows.find((r) => r.pcs) || product.logiRows.find((r) => L(r.label) === L(SPEC_LABELS.pcs40hq));
      if (pcsRow) pcsVal = String(L(pcsRow.value) || pcsRow.value || "");
    }
    $("pd-pcs").textContent = pcsVal.replace(/\s*(台|件|只|pcs|шт\.?)$/i, "").trim();
  }

  function cartonSVG(p) {
    const parts = String(p.carton).replace(/cm/i, "").split("×").map((s) => s.trim());
    const [l, w, h] = parts;
    return `<svg viewBox="0 0 560 360" role="img" aria-label="Export carton ${p.carton}">
      <defs>
        <linearGradient id="carton-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#222a39"/><stop offset="1" stop-color="#161c27"/>
        </linearGradient>
      </defs>
      <g stroke="#5d6574" stroke-width="2" fill="none">
        <polygon points="130,96 330,96 424,148 224,148" fill="url(#carton-top)"/>
        <polygon points="130,96 224,148 224,296 130,244" fill="#141a24"/>
        <polygon points="224,148 424,148 424,296 224,296" fill="#0f141d"/>
        <path d="M 130 96 L 224 148 L 424 148" />
        <path d="M 130 244 L 224 296 L 424 296" />
        <path d="M 224 148 L 224 296" />
        <path d="M 130 96 L 130 244" stroke-dasharray="5 6"/>
        <path d="M 424 148 L 424 296" stroke-dasharray="5 6"/>
      </g>
      <path d="M 224 148 L 224 296" stroke="#ffb020" stroke-width="4" opacity="0.55"/>
      <path d="M 130 96 L 224 148" stroke="#ffb020" stroke-width="2.5" opacity="0.45"/>
      <g fill="#8b8375" font-family="ui-monospace, monospace" font-size="12" letter-spacing="1">
        <text x="252" y="226" fill="#f2f1ea" font-size="14">BANGZAI</text>
        <text x="252" y="248">${p.code}</text>
        <text x="252" y="270">1 PCS / CTN</text>
      </g>
      <g stroke="#ffb020" stroke-width="1.5" fill="none" opacity="0.8">
        <path d="M 130 330 L 424 330"/>
        <path d="M 130 324 L 130 336 M 424 324 L 424 336"/>
        <path d="M 96 96 L 96 296"/>
        <path d="M 90 96 L 102 96 M 90 296 L 102 296"/>
        <path d="M 330 96 L 381 121" stroke-dasharray="4 4"/>
      </g>
      <g fill="#ffb020" font-family="ui-monospace, monospace" font-size="11" letter-spacing="1.5">
        <text x="250" y="350" text-anchor="middle">${l || ""} cm</text>
        <text x="80" y="200" text-anchor="middle" transform="rotate(-90 80 200)">${h || ""} cm</text>
        <text x="374" y="103">${w || ""} cm</text>
      </g>
    </svg>`;
  }

  function renderLogistics() {
    $("carton-drawing").innerHTML = cartonSVG(product);
  }

  function renderRelated() {
    const same = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id);
    const others = PRODUCTS.filter((p) => p.id !== product.id && p.featured && !same.includes(p));
    const list = [...same, ...others].slice(0, 3);
    $("related-grid").innerHTML = list.map(modelCardHTML).join("");
  }

  function renderMeta() {
    const zhTitle = `${product.code} ${product.name.zh} | 棒仔 BANGZAI`;
    const enTitle = `${product.code} ${product.name.en} | BANGZAI`;
    const ruTitle = `${product.code} ${product.name.ru || product.name.en} | BANGZAI`;
    document.body.dataset.titleZh = zhTitle;
    document.body.dataset.titleEn = enTitle;
    document.body.dataset.titleRu = ruTitle;
    document.body.dataset.descZh = `${product.code} ${product.name.zh}：${product.summary.zh}`;
    document.body.dataset.descEn = `${product.code} ${product.name.en}: ${product.summary.en}`;
    document.body.dataset.descRu = `${product.code} ${product.name.ru || product.name.en} — ${product.summary.ru || product.summary.en}`;
    const titles = { zh: zhTitle, en: enTitle, ru: ruTitle };
    const descs = {
      zh: document.body.dataset.descZh,
      en: document.body.dataset.descEn,
      ru: document.body.dataset.descRu
    };
    document.title = titles[lang()] || enTitle;
    const m = document.querySelector('meta[name="description"]');
    if (m) m.setAttribute("content", descs[lang()] || descs.en);
  }

  function renderAll() {
    renderMeta();
    renderGallery();
    renderInfo();
    renderSpecs();
    renderLogistics();
    renderRelated();
  }

  renderAll();
  document.addEventListener("bangzai:lang", renderAll);
})();
