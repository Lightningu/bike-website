/* ==========================================================================
   KIDRIDER — contact page
   ========================================================================== */

(function () {
  const lang = () => window.KIDRIDER_LANG || "zh";
  const t = (zh, en) => (lang() === "zh" ? zh : en);
  const sel = document.getElementById("c-model");
  if (!sel) return;

  const params = new URLSearchParams(location.search);
  const requested = params.get("model") || params.get("id") || "";
  const matched = PRODUCTS.find((p) => p.code === requested || p.id === requested);
  let value = matched ? matched.code : "";

  function render() {
    if (value && PRODUCTS.some((p) => p.code === value)) {
      // keep
    } else if (sel.value && PRODUCTS.some((p) => p.code === sel.value)) {
      value = sel.value;
    }
    sel.innerHTML =
      `<option value="">${t("多款车型 / 尚未确定", "Multiple models / not sure")}</option>` +
      PRODUCTS.map((p) => `<option value="${p.code}">${p.code} — ${p.name[lang()] || p.name.zh}</option>`).join("");
    sel.value = value;
  }

  render();
  document.addEventListener("kidrider:lang", render);

  // If a model was requested, make it obvious at the top of the form.
  if (matched) {
    const note = document.querySelector("#contact-form .form-status");
    if (note) {
      note.classList.add("show");
      note.textContent = t(
        `正在咨询：${matched.code} ${matched.name.zh}。填写数量与目的港即可获取报价。`,
        `Inquiring about ${matched.code} ${matched.name.en}. Add quantity and destination for a quote.`
      );
      document.addEventListener("kidrider:lang", () => {
        note.textContent = t(
          `正在咨询：${matched.code} ${matched.name.zh}。填写数量与目的港即可获取报价。`,
          `Inquiring about ${matched.code} ${matched.name.en}. Add quantity and destination for a quote.`
        );
      });
    }
  }
})();
