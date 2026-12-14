/* ==========================================================================
   KIDRIDER — contact page
   ========================================================================== */

(function () {
  const lang = () => window.KIDRIDER_LANG || "zh";
  const t = (zh, en, ru) => (window.t ? window.t(zh, en, ru) : (lang() === "zh" ? zh : en));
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
      `<option value="">${t("多款车型 / 尚未确定", "Multiple models / not sure", "Несколько моделей")}</option>` +
      PRODUCTS.map((p) => `<option value="${p.code}">${p.code} — ${p.name[lang()] || p.name.zh}</option>`).join("");
    sel.value = value;
  }

  render();
  document.addEventListener("kidrider:lang", render);

  function inquiryNote() {
    return t(
      `正在咨询：${matched.code} ${matched.name.zh}。填写数量与目的港即可获取报价。`,
      `Inquiring about ${matched.code} ${matched.name.en}. Add quantity and destination for a quote.`,
      `Запрос по модели ${matched.code} ${matched.name.ru || matched.name.en}. Укажите количество и порт — пришлём цену.`
    );
  }

  // If a model was requested, make it obvious at the top of the form.
  if (matched) {
    const note = document.querySelector("#contact-form .form-status");
    if (note) {
      note.classList.add("show");
      note.textContent = inquiryNote();
      document.addEventListener("kidrider:lang", () => {
        note.textContent = inquiryNote();
      });
    }
  }
})();
