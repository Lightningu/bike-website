/* ==========================================================================
   KIDRIDER — product catalogue page
   ========================================================================== */

(function () {
  const lang = () => window.KIDRIDER_LANG || "zh";
  const t = (zh, en) => (lang() === "zh" ? zh : en);
  let filter = "all";

  const grid = document.getElementById("archive-grid");
  const empty = document.getElementById("archive-empty");
  const filterBar = document.getElementById("filter-bar");
  const tbody = document.getElementById("catalogue-body");

  const count = (id) => PRODUCTS.filter((p) => p.category === id).length;

  function renderFilters() {
    if (!filterBar) return;
    const buttons = [
      `<button type="button" data-filter="all" class="${filter === "all" ? "is-on" : ""}">${t("全部", "All")} · ${PRODUCTS.length}</button>`,
      ...CATEGORIES.map((c) =>
        `<button type="button" data-filter="${c.id}" class="${filter === c.id ? "is-on" : ""}">${c[lang()]} · ${count(c.id)}</button>`
      )
    ];
    filterBar.innerHTML = buttons.join("");
    filterBar.querySelectorAll("[data-filter]").forEach((b) => {
      b.addEventListener("click", () => {
        filter = b.dataset.filter;
        history.replaceState(null, "", filter === "all" ? "products.html" : "products.html#" + filter);
        render();
      });
    });
  }

  function renderGrid() {
    if (!grid) return;
    const list = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);
    grid.innerHTML = list.map(modelCardHTML).join("");
    if (empty) empty.hidden = list.length > 0;
    observeReveals(list);
  }

  function renderTable() {
    if (!tbody) return;
    tbody.innerHTML = PRODUCTS.map((p) => `<tr>
      <td class="cat-code"><a href="product.html?id=${p.id}">${p.code}</a></td>
      <td class="cat-model">${p.name[lang()] || p.name.zh}</td>
      <td>${p.wheel}</td>
      <td>${p.gearing[lang()] || p.gearing.zh}</td>
      <td>${p.brake[lang()] || p.brake.zh}</td>
      <td>${p.age[lang()] || p.age.zh}</td>
      <td>${p.carton}</td>
      <td>${p.pcs40hq}</td>
      <td class="cat-cta"><a href="product.html?id=${p.id}">${t("查看", "View")}</a></td>
    </tr>`).join("");
  }

  let observer = null;
  function observeReveals(list) {
    if (!("IntersectionObserver" in window)) return;
    if (!observer) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            observer.unobserve(en.target);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    }
    grid.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }

  function applyHash() {
    const h = decodeURIComponent(location.hash.replace("#", ""));
    if (h && CATEGORY_BY_ID[h]) filter = h;
    else if (h === "catalogue") filter = "all";
    else filter = "all";
  }

  function render() {
    renderFilters();
    renderGrid();
    renderTable();
  }

  applyHash();
  render();
  window.addEventListener("hashchange", () => {
    applyHash();
    render();
  });
  document.addEventListener("kidrider:lang", render);
})();
