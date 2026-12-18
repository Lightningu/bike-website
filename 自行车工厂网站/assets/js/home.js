/* ==========================================================================
   BANGZAI — home page
   ========================================================================== */

(function () {
  const lang = () => window.BANGZAI_LANG || "zh";
  // Delegates to the shared three-way translator in site.js (which also
  // falls back to the RU dictionary for strings that are not passed inline).
  const t = (zh, en, ru) => (window.t ? window.t(zh, en, ru) : (lang() === "zh" ? zh : en));

  const catName = (id) => {
    const c = CATEGORY_BY_ID[id];
    return c ? c[lang()] || c.zh : "";
  };

  /* ---------------- hero ---------------- */
  function renderHero() {
    document.querySelectorAll("[data-hero-bike]").forEach((el) => {
      const p = PRODUCT_BY_ID[el.dataset.heroBike];
      if (p) mountBikeArt(el, p, { lang: lang() });
    });
  }

  /* ---------------- category cards ---------------- */
  function renderCategories() {
    const wrap = document.getElementById("category-grid");
    if (!wrap) return;
    wrap.innerHTML = CATEGORIES.map((c) => {
      const items = PRODUCTS.filter((p) => p.category === c.id);
      const cover = items.find((p) => p.featured) || items[0];
      const coverPhoto = cover && (typeof bikePhoto === "function" ? bikePhoto(cover) : cover.photo);
      const coverBg = coverPhoto && typeof bikePhotoBg === "function" ? bikePhotoBg(cover) : "";
      const cls = c.lead ? "line-card is-lead reveal" : "line-card reveal";
      return `<a class="${cls}" href="products.html#${c.id}">
        <div class="imgwrap${coverPhoto ? " has-photo" : ""}"${coverPhoto ? ` style="--photo-bg:${escapeAttr(coverBg)}"` : ""}>${cover ? bikeArt(cover, { lang: lang() }) : ""}<span class="floor"></span></div>
        <div class="line-meta">
          <h3>${c[lang()] || c.zh}</h3>
          <span class="spec">${c.spec[lang()] || c.spec.zh}</span>
          <span class="count"><span>${items.length} ${t("款", "models")}</span><svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></span>
        </div>
      </a>`;
    }).join("");
    observeReveals(wrap);
  }

  /* ---------------- featured cards ---------------- */
  function renderFeatured() {
    const wrap = document.getElementById("featured-grid");
    if (!wrap) return;
    wrap.innerHTML = PRODUCTS.filter((p) => p.featured).map(modelCardHTML).join("");
    observeReveals(wrap);
  }

  /* ---------------- flagship stage ---------------- */
  // The showcase model is a real-photo bike (KR-MT2), so the stage mirrors
  // the product detail page: natural photo proportions, colour backdrop and
  // zoomed detail views.
  const focusProduct = PRODUCT_BY_ID["kr-mt2"] || PRODUCTS.find((p) => p.photo) || PRODUCTS[0];
  let colorIndex = 0;
  let viewIndex = 0;

  function focusColor() {
    return focusProduct.colors[colorIndex] || focusProduct.colors[0];
  }

  function focusPhoto() {
    return !!(typeof bikePhoto === "function" ? bikePhoto(focusProduct, { color: focusColor().hex }) : focusProduct.photo);
  }

  function focusViews() {
    // Real photos are a single side view, so the detail views zoom into the
    // matching region of the photo instead of the SVG's illustration crops.
    if (focusPhoto()) {
      return [
        { label: t("侧面", "Side"), tf: "none" },
        { label: t("传动", "Drivetrain"), tf: "translate(8%, -42%) scale(2)" },
        { label: t("车头", "Front end"), tf: "translate(-37%, 20%) scale(1.7)" }
      ];
    }
    return [
      { label: t("侧面", "Side"), tf: "none" },
      { label: t("传动", "Drivetrain"), tf: "translate(-12%, 10%) scale(1.9)" },
      { label: t("车头", "Front end"), tf: "translate(16%, 4%) scale(1.7)" }
    ];
  }

  /* Follow each photo's own proportions (clamped to a comfortable range),
     exactly like fitPhotoStage() on the product page. */
  function fitFocusStage() {
    const stage = document.getElementById("focus-stage");
    const img = stage ? stage.querySelector("img") : null;
    if (!img) return;
    const apply = () => {
      if (!img.naturalWidth || !img.naturalHeight) return;
      const ratio = img.naturalWidth / img.naturalHeight;
      stage.style.aspectRatio = Math.max(0.95, Math.min(1.5, ratio)).toFixed(3);
    };
    if (img.complete && img.naturalWidth) apply();
    else img.addEventListener("load", apply);
  }

  function renderFocus() {
    const stage = document.getElementById("focus-stage");
    if (!stage) return;
    const view = focusViews()[viewIndex] || focusViews()[0];
    const photo = focusPhoto();
    const colorHex = focusColor().hex;
    const bg = photo ? bikePhotoBg(focusProduct, { color: colorHex }) : "";

    stage.classList.toggle("has-photo", photo);
    if (photo) stage.style.setProperty("--photo-bg", bg);
    else stage.style.removeProperty("--photo-bg");
    stage.style.aspectRatio = "";
    stage.innerHTML = `<div class="stage-art" style="transform:${view.tf}">${bikeArt(focusProduct, { lang: lang(), color: colorHex })}</div>`;
    if (photo) fitFocusStage();

    const cap = document.getElementById("focus-cap");
    if (cap) cap.textContent = t("棚拍样车 · ", "Studio sample · ") + view.label;

    const meta = document.getElementById("focus-meta");
    if (meta) meta.textContent = `${focusProduct.wheel} / ${L(focusProduct.gearing).toUpperCase()} / ${L(focusProduct.brake).toUpperCase()}`;

    const thumbs = document.getElementById("focus-thumbs");
    if (thumbs) {
      thumbs.innerHTML = focusViews().map((v, i) => `<button class="thumb${i === viewIndex ? " active" : ""}${photo ? " has-photo" : ""}" type="button" data-view="${i}" aria-pressed="${i === viewIndex}"${photo ? ` style="--photo-bg:${escapeAttr(bg)}"` : ""}>
        <div class="thumb-art" style="transform:${v.tf}">${bikeArt(focusProduct, { lang: lang(), color: colorHex })}</div>
        <span>${v.label}</span>
      </button>`).join("");
      thumbs.querySelectorAll("[data-view]").forEach((b) => {
        b.addEventListener("click", () => {
          viewIndex = Number(b.dataset.view);
          renderFocus();
        });
      });
    }

    const dots = document.getElementById("focus-dots");
    if (dots) {
      dots.innerHTML = focusProduct.colors.map((c, i) =>
        `<button class="dot swatch-dot${i === colorIndex ? " active" : ""}" type="button" data-color="${i}" aria-label="${L(c)}" aria-pressed="${i === colorIndex}" style="background:${c.hex};width:20px;height:20px;border-radius:50%;border:2px solid ${i === colorIndex ? "#f2f1ea" : "rgba(242,241,234,.3)"}"></button>`
      ).join("");
      dots.querySelectorAll("[data-color]").forEach((b) => {
        b.addEventListener("click", () => {
          colorIndex = Number(b.dataset.color);
          renderFocus();
        });
      });
    }

    const names = document.getElementById("focus-names");
    if (names) names.textContent = focusProduct.colors.map((c) => L(c)).join(" · ");
  }

  /* ---------------- reveal observer for injected nodes ---------------- */
  let observer = null;
  function observeReveals(root) {
    if (!("IntersectionObserver" in window)) {
      root.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            observer.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    root.querySelectorAll(".reveal").forEach((el) => {
      el.classList.remove("in");
      observer.observe(el);
    });
  }

  function renderAll() {
    renderHero();
    renderCategories();
    renderFeatured();
    renderFocus();
  }

  renderAll();
  document.addEventListener("bangzai:lang", renderAll);
})();
