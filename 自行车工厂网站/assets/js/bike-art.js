/* ==========================================================================
   BANGZAI — vector bicycle illustrations
   --------------------------------------------------------------------------
   Draws a clean side-view bicycle as inline SVG. Colours and frame style come
   from the product data, so every card and the product page stay consistent
   and completely offline. Replace with real photos by setting `photo` in
   data.js — the photo is used automatically when present.
   ========================================================================== */

let __bikeUid = 0;

function bikeShade(hex, percent) {
  const n = parseInt(hex.replace("#", ""), 16);
  const amt = Math.round(2.55 * percent);
  const r = Math.max(0, Math.min(255, (n >> 16) + amt));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 0x00ff) + amt));
  const b = Math.max(0, Math.min(255, (n & 0x0000ff) + amt));
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function bikeWheel(cx, cy, r, uid, light) {
  let spokes = "";
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI * 2 * i) / 12;
    spokes += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(a) * (r - 14)).toFixed(1)}" y2="${(cy + Math.sin(a) * (r - 14)).toFixed(1)}"/>`;
  }
  return `
    <g class="wheel">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#12151b" stroke-width="26"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2b313d" stroke-width="6" stroke-dasharray="3 11"/>
      <circle cx="${cx}" cy="${cy}" r="${r - 15}" fill="none" stroke="${light ? "#e4dfd1" : "#c9c4b6"}" stroke-width="6"/>
      <g stroke="#767d8b" stroke-width="1.8" opacity="0.85">${spokes}</g>
      <circle cx="${cx}" cy="${cy}" r="11" fill="${light ? "#e4dfd1" : "#c9c4b6"}"/>
      <circle cx="${cx}" cy="${cy}" r="4" fill="#1b1f27"/>
    </g>`;
}

function bikeFender(cx, cy, uid) {
  return `<path d="M ${cx - 103} ${cy - 38} A 110 110 0 0 1 ${cx + 103} ${cy - 38}"
    fill="none" stroke="#d6d0bf" stroke-width="9" stroke-linecap="round" opacity="0.9"/>`;
}

function bikeDisc(cx, cy) {
  return `<circle cx="${cx}" cy="${cy}" r="27" fill="none" stroke="#aab1be" stroke-width="3.5" opacity="0.9"/>
          <circle cx="${cx}" cy="${cy}" r="27" fill="none" stroke="#5c6474" stroke-width="1" stroke-dasharray="4 6"/>`;
}

/* Photo for a product — a colour-specific photo when one is set on the
   swatch matching opts.color, otherwise the product-level photo. */
function bikePhoto(product, opts = {}) {
  if (!product) return "";
  const hex = opts.color ? String(opts.color).toUpperCase() : "";
  if (hex && Array.isArray(product.colors)) {
    const match = product.colors.find((c) => c.photo && String(c.hex).toUpperCase() === hex);
    if (match) return match.photo;
  }
  return product.photo || "";
}

function bikeArt(product, opts = {}) {
  if (!product) return "";
  const photo = bikePhoto(product, opts);
  if (photo) {
    return `<img src="${photo}" alt="${escapeAttr(product.name[opts.lang || "zh"] || product.code)}" data-bike-id="${product.id}" loading="lazy">`;
  }
  const type = opts.type || product.type || "kids";
  const color = opts.color || product.color || "#F26A21";
  const lang = opts.lang || "zh";
  const uid = "bk" + (++__bikeUid);
  const light = ["#EFE7D7", "#F2C230", "#F4A6C0", "#9FD8C4", "#8FD3B6"].includes(color.toUpperCase()) ||
    ["#efe7d7", "#f2c230", "#f4a6c0", "#9fd8c4", "#8fd3b6"].includes(color.toLowerCase());
  const label = (product.name && product.name[lang]) || product.code || "BANGZAI bicycle";
  const frameGrad = `${uid}-frame`;
  const lighter = bikeShade(color, 9);
  const darker = bikeShade(color, -10);

  const defs = `<defs>
    <linearGradient id="${frameGrad}" x1="0" y1="0" x2="0.35" y2="1">
      <stop offset="0" stop-color="${lighter}"/>
      <stop offset="0.55" stop-color="${color}"/>
      <stop offset="1" stop-color="${darker}"/>
    </linearGradient>
  </defs>`;

  const frame = `stroke="url(#${frameGrad})" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"`;

  const isMtB = type === "mtb" || type === "youth";
  const isKids = type === "kids";
  const isCity = type === "city";
  const isFolding = type === "folding";
  const isBalance = type === "balance";

  let geometry = "";
  let extras = "";
  let drivetrain = "";

  if (isMtB) {
    const R = { x: 255, y: 425 }, F = { x: 745, y: 425 };
    geometry = `
      <path d="M ${R.x} ${R.y} L 455 425" ${frame}/>
      <path d="M ${R.x} ${R.y} L 410 255" ${frame}/>
      <path d="M 455 425 L 410 255" ${frame}/>
      <path d="M 455 425 L 680 320" ${frame}/>
      <path d="M 410 255 L 660 255" ${frame}/>
      <path d="M 655 248 L 675 320" ${frame}/>
      <path d="M 675 320 L 700 382" fill="none" stroke="#8f97a6" stroke-width="13" stroke-linecap="round"/>
      <path d="M 698 376 L 745 425" fill="none" stroke="#2b303b" stroke-width="19" stroke-linecap="round"/>
      <path d="M 745 425 L 700 382" fill="none" stroke="#4a5263" stroke-width="6" stroke-linecap="round"/>
      <path d="M 410 255 L 400 224" fill="none" stroke="#9aa2b1" stroke-width="8" stroke-linecap="round"/>
      <rect x="352" y="207" width="88" height="17" rx="8.5" fill="#1b1f27"/>
      <path d="M 359 207 L 433 207" stroke="${color}" stroke-width="3" opacity="0.55"/>
      <path d="M 660 255 L 650 220" fill="none" stroke="#9aa2b1" stroke-width="9" stroke-linecap="round"/>
      <path d="M 606 224 C 628 211, 668 210, 692 219" fill="none" stroke="#2a2f3a" stroke-width="11" stroke-linecap="round"/>
      <path d="M 602 225 L 620 224" fill="none" stroke="#12151b" stroke-width="17" stroke-linecap="round"/>
      <path d="M 680 220 L 698 220" fill="none" stroke="#12151b" stroke-width="17" stroke-linecap="round"/>`;

    drivetrain = `
      ${bikeDisc(F.x, F.y)}
      ${bikeDisc(255, 425)}
      <circle cx="455" cy="425" r="31" fill="none" stroke="#c9c4b6" stroke-width="5"/>
      <circle cx="455" cy="425" r="9" fill="#c9c4b6"/>
      <path d="M 455 394 L 255 402" stroke="#8d93a0" stroke-width="4"/>
      <path d="M 455 456 L 255 448" stroke="#8d93a0" stroke-width="4"/>
      <circle cx="255" cy="425" r="25" fill="none" stroke="#aab1be" stroke-width="6"/>
      <circle cx="255" cy="425" r="14" fill="#2b303b"/>
      <rect x="225" y="448" width="46" height="26" rx="6" fill="#2b303b" stroke="#596172" stroke-width="2"/>
      <path d="M 455 425 L 428 470" stroke="#2b303b" stroke-width="10" stroke-linecap="round"/>
      <rect x="404" y="463" width="40" height="13" rx="4" fill="#12151b" stroke="#596172" stroke-width="2"/>
      <rect x="722" y="396" width="16" height="34" rx="4" fill="#2b303b"/>`;
  } else if (isKids) {
    const R = { x: 255, y: 425 }, F = { x: 745, y: 425 };
    geometry = `
      <path d="M ${R.x} ${R.y} L 455 425" ${frame}/>
      <path d="M ${R.x} ${R.y} L 398 272" ${frame}/>
      <path d="M 455 425 L 398 272" ${frame}/>
      <path d="M 455 425 L 675 338" ${frame}/>
      <path d="M 398 272 L 660 285" ${frame}/>
      <path d="M 660 285 L 675 338" ${frame}/>
      <path d="M 675 338 L 745 425" fill="none" stroke="#2b303b" stroke-width="17" stroke-linecap="round"/>
      <path d="M 402 268 L 392 238" fill="none" stroke="#9aa2b1" stroke-width="8" stroke-linecap="round"/>
      <rect x="344" y="222" width="88" height="17" rx="8.5" fill="#1b1f27"/>
      <path d="M 351 222 L 425 222" stroke="${color}" stroke-width="3" opacity="0.5"/>
      <path d="M 654 242 L 646 208" fill="none" stroke="#9aa2b1" stroke-width="9" stroke-linecap="round"/>
      <path d="M 600 212 C 622 198, 664 198, 690 208" fill="none" stroke="#2a2f3a" stroke-width="11" stroke-linecap="round"/>
      <path d="M 596 213 L 614 212" fill="none" stroke="#12151b" stroke-width="17" stroke-linecap="round"/>
      <path d="M 678 209 L 696 209" fill="none" stroke="#12151b" stroke-width="17" stroke-linecap="round"/>`;

    drivetrain = `
      <circle cx="455" cy="425" r="56" fill="url(#${frameGrad})" opacity="0.96"/>
      <circle cx="455" cy="425" r="23" fill="#14171d"/>
      <circle cx="455" cy="425" r="9" fill="#c9c4b6"/>
      <path d="M 455 425 L 430 469" stroke="#2b303b" stroke-width="10" stroke-linecap="round"/>
      <rect x="406" y="462" width="40" height="13" rx="4" fill="#12151b" stroke="#596172" stroke-width="2"/>
      <circle cx="255" cy="425" r="24" fill="none" stroke="#aab1be" stroke-width="5"/>
      <path d="M 455 398 L 255 406" stroke="#8d93a0" stroke-width="4" opacity="0.7"/>`;

    extras = `
      ${bikeFender(F.x, F.y)}
      ${bikeFender(255, 425)}
      <g transform="translate(700 238)">
        <rect x="0" y="0" width="96" height="74" rx="8" fill="none" stroke="#b9b3a4" stroke-width="5"/>
        <path d="M 8 22 H 88 M 8 44 H 88 M 8 66 H 88 M 26 6 V 70 M 52 6 V 70 M 76 6 V 70" stroke="#b9b3a4" stroke-width="2" opacity="0.55"/>
        <path d="M 6 74 L 20 96 M 90 74 L 78 96" stroke="#8f97a6" stroke-width="4"/>
      </g>
      <g>
        <path d="M 255 425 L 195 505" stroke="#8f97a6" stroke-width="6"/>
        <path d="M 255 425 L 318 505" stroke="#8f97a6" stroke-width="6"/>
        <circle cx="195" cy="512" r="24" fill="#15181f" stroke="#3d4452" stroke-width="9"/>
        <circle cx="318" cy="512" r="24" fill="#15181f" stroke="#3d4452" stroke-width="9"/>
        <circle cx="195" cy="512" r="6" fill="#c9c4b6"/>
        <circle cx="318" cy="512" r="6" fill="#c9c4b6"/>
      </g>
      <path d="M 300 452 L 292 505" stroke="#596172" stroke-width="5" stroke-linecap="round"/>`;
  } else if (isCity) {
    const R = { x: 255, y: 425 }, F = { x: 745, y: 425 };
    geometry = `
      <path d="M ${R.x} ${R.y} L 455 425" ${frame}/>
      <path d="M ${R.x} ${R.y} L 398 272" ${frame}/>
      <path d="M 455 425 L 398 272" ${frame}/>
      <path d="M 455 425 C 540 350, 620 356, 675 330" ${frame}/>
      <path d="M 398 272 C 500 292, 590 300, 660 285" ${frame}/>
      <path d="M 660 285 L 675 338" ${frame}/>
      <path d="M 675 338 L 745 425" fill="none" stroke="#2b303b" stroke-width="17" stroke-linecap="round"/>
      <path d="M 402 268 L 392 238" fill="none" stroke="#9aa2b1" stroke-width="8" stroke-linecap="round"/>
      <rect x="344" y="222" width="88" height="17" rx="8.5" fill="#1b1f27"/>
      <path d="M 351 222 L 425 222" stroke="${color}" stroke-width="3" opacity="0.5"/>
      <path d="M 654 242 L 646 208" fill="none" stroke="#9aa2b1" stroke-width="9" stroke-linecap="round"/>
      <path d="M 600 212 C 622 198, 664 198, 690 208" fill="none" stroke="#2a2f3a" stroke-width="11" stroke-linecap="round"/>
      <path d="M 596 213 L 614 212" fill="none" stroke="#12151b" stroke-width="17" stroke-linecap="round"/>
      <path d="M 678 209 L 696 209" fill="none" stroke="#12151b" stroke-width="17" stroke-linecap="round"/>`;

    drivetrain = `
      <circle cx="455" cy="425" r="56" fill="url(#${frameGrad})" opacity="0.96"/>
      <circle cx="455" cy="425" r="23" fill="#14171d"/>
      <circle cx="455" cy="425" r="9" fill="#c9c4b6"/>
      <path d="M 455 425 L 430 469" stroke="#2b303b" stroke-width="10" stroke-linecap="round"/>
      <rect x="406" y="462" width="40" height="13" rx="4" fill="#12151b" stroke="#596172" stroke-width="2"/>
      <circle cx="255" cy="425" r="24" fill="none" stroke="#aab1be" stroke-width="5"/>`;

    extras = `
      ${bikeFender(F.x, F.y)}
      ${bikeFender(255, 425)}
      <g transform="translate(702 236)">
        <path d="M 2 4 H 94 L 84 78 H 12 Z" fill="#2a2118" stroke="#b9a67e" stroke-width="4"/>
        <path d="M 8 24 H 88 M 10 46 H 86 M 12 66 H 84 M 24 6 V 76 M 48 6 V 76 M 72 6 V 76" stroke="#b9a67e" stroke-width="2" opacity="0.6"/>
        <path d="M 4 78 L 18 100 M 92 78 L 80 100" stroke="#8f97a6" stroke-width="4"/>
      </g>
      <g>
        <path d="M 255 425 L 195 505 M 255 425 L 318 505" stroke="#8f97a6" stroke-width="6"/>
        <circle cx="195" cy="512" r="24" fill="#15181f" stroke="#3d4452" stroke-width="9"/>
        <circle cx="318" cy="512" r="24" fill="#15181f" stroke="#3d4452" stroke-width="9"/>
        <circle cx="195" cy="512" r="6" fill="#c9c4b6"/>
        <circle cx="318" cy="512" r="6" fill="#c9c4b6"/>
      </g>
      <path d="M 255 425 L 255 300" stroke="#8f97a6" stroke-width="6" opacity="0.7"/>
      <path d="M 228 300 L 300 300" stroke="#8f97a6" stroke-width="8" stroke-linecap="round"/>`;
  } else if (isFolding) {
    const R = { x: 275, y: 445 }, F = { x: 725, y: 445 };
    geometry = `
      <path d="M ${R.x} ${R.y} L 465 445" ${frame}/>
      <path d="M ${R.x} ${R.y} L 418 292" ${frame}/>
      <path d="M 465 445 L 418 292" ${frame}/>
      <path d="M 465 445 L 660 350" ${frame}/>
      <path d="M 418 292 L 640 302" ${frame}/>
      <path d="M 640 302 L 660 350" ${frame}/>
      <path d="M 660 350 L 725 445" fill="none" stroke="#2b303b" stroke-width="17" stroke-linecap="round"/>
      <circle cx="530" cy="297" r="15" fill="#9aa2b1" stroke="#5c6474" stroke-width="4"/>
      <circle cx="530" cy="297" r="5" fill="#12151b"/>
      <path d="M 420 288 L 412 250" fill="none" stroke="#9aa2b1" stroke-width="8" stroke-linecap="round"/>
      <rect x="364" y="234" width="88" height="17" rx="8.5" fill="#1b1f27"/>
      <path d="M 640 302 L 648 246" fill="none" stroke="#9aa2b1" stroke-width="9" stroke-linecap="round"/>
      <path d="M 612 240 C 632 228, 664 228, 684 238" fill="none" stroke="#2a2f3a" stroke-width="11" stroke-linecap="round"/>
      <path d="M 608 241 L 624 240" fill="none" stroke="#12151b" stroke-width="17" stroke-linecap="round"/>
      <path d="M 673 238 L 690 239" fill="none" stroke="#12151b" stroke-width="17" stroke-linecap="round"/>`;

    drivetrain = `
      <circle cx="465" cy="445" r="26" fill="none" stroke="#c9c4b6" stroke-width="5"/>
      <circle cx="465" cy="445" r="8" fill="#c9c4b6"/>
      <path d="M 465 445 L 443 485" stroke="#2b303b" stroke-width="10" stroke-linecap="round"/>
      <rect x="420" y="478" width="38" height="13" rx="4" fill="#12151b" stroke="#596172" stroke-width="2"/>
      <circle cx="275" cy="445" r="22" fill="none" stroke="#aab1be" stroke-width="5"/>`;

    extras = `
      <path d="M 275 445 L 250 505" stroke="#596172" stroke-width="5" stroke-linecap="round"/>
      ${bikeFender(275, 445)}
      ${bikeFender(725, 445)}`;
  } else if (isBalance) {
    const R = { x: 290, y: 445 }, F = { x: 710, y: 445 };
    geometry = `
      <path d="M ${R.x} ${R.y} L 440 420" ${frame}/>
      <path d="M ${R.x} ${R.y} L 400 300" ${frame}/>
      <path d="M 440 420 L 400 300" ${frame}/>
      <path d="M 440 420 L 665 370" ${frame}/>
      <path d="M 400 300 L 650 320" ${frame}/>
      <path d="M 650 320 L 665 370" ${frame}/>
      <path d="M 665 370 L 710 445" fill="none" stroke="#2b303b" stroke-width="17" stroke-linecap="round"/>
      <path d="M 402 296 L 396 270" fill="none" stroke="#9aa2b1" stroke-width="8" stroke-linecap="round"/>
      <rect x="346" y="254" width="92" height="17" rx="8.5" fill="#1b1f27"/>
      <path d="M 354 254 L 430 254" stroke="${color}" stroke-width="3" opacity="0.5"/>
      <path d="M 646 288 L 640 264" fill="none" stroke="#9aa2b1" stroke-width="9" stroke-linecap="round"/>
      <path d="M 600 268 C 622 254, 664 254, 686 264" fill="none" stroke="#2a2f3a" stroke-width="11" stroke-linecap="round"/>
      <path d="M 596 269 L 612 268" fill="none" stroke="#12151b" stroke-width="17" stroke-linecap="round"/>
      <path d="M 674 265 L 692 265" fill="none" stroke="#12151b" stroke-width="17" stroke-linecap="round"/>
      <path d="M 432 420 L 468 420" stroke="#2b303b" stroke-width="12" stroke-linecap="round"/>`;
    extras = ``;
  }

  return `<svg viewBox="0 0 1000 600" class="bike-svg" role="img" aria-label="${escapeAttr(label)}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
    ${defs}
    <ellipse cx="500" cy="543" rx="365" ry="24" fill="rgba(0,0,0,0.42)"/>
    ${bikeWheel(isFolding || isBalance ? 275 : 255, isFolding || isBalance ? 445 : 425, isFolding || isBalance ? 82 : 96, uid, light)}
    ${bikeWheel(isFolding || isBalance ? 725 : 745, isFolding || isBalance ? 445 : 425, isFolding || isBalance ? 82 : 96, uid, light)}
    ${geometry}
    ${drivetrain}
    ${extras}
  </svg>`;
}

/* Shared model card used on the home and catalogue pages. */
function modelCardHTML(p) {
  const lang = window.BANGZAI_LANG || "zh";
  const cat = (typeof CATEGORY_BY_ID !== "undefined" && CATEGORY_BY_ID[p.category]) || null;
  const dots = p.colors.map((c) => `<span class="dot" style="background:${c.hex}"></span>`).join("");
  const nColors = p.colors.length;
  const colourWord = lang === "zh" ? "色"
    : (lang === "ru"
      ? (nColors % 10 === 1 && nColors % 100 !== 11 ? "цвет" : (nColors % 10 >= 2 && nColors % 10 <= 4 && (nColors % 100 < 12 || nColors % 100 > 14) ? "цвета" : "цветов"))
      : (nColors === 1 ? "colour" : "colours"));
  const hasPhoto = !!bikePhoto(p);
  const bg = hasPhoto ? bikePhotoBg(p) : "";
  return `<a class="model-card reveal" href="product.html?id=${p.id}">
    <div class="imgwrap${hasPhoto ? " has-photo" : ""}"${hasPhoto ? ` style="--photo-bg:${escapeAttr(bg)}"` : ""}>${bikeArt(p, { lang })}<span class="floor"></span></div>
    <div class="model-body">
      <span class="model-code"><b>${p.code}</b> <span>/ ${cat ? cat[lang] || cat.zh : ""}</span></span>
      <h3>${p.name[lang] || p.name.zh}</h3>
      <span class="model-spec">${p.wheel} / ${p.gearing[lang] || p.gearing.zh} / ${p.weight}</span>
      <div class="model-colors">
        <span class="dots" aria-hidden="true">${dots}</span>
        <span class="finishes">${p.colors.length} ${colourWord}</span>
      </div>
    </div>
  </a>`;
}

/* Background for the photo tile — matches the studio / room backdrop so the
   contained photo blends into the card and stage around it. */
function bikePhotoBg(product, opts = {}) {
  if (!product) return "#ffffff";
  const hex = opts.color ? String(opts.color).toUpperCase() : "";
  if (hex && Array.isArray(product.colors)) {
    const match = product.colors.find((c) => c.photo && String(c.hex).toUpperCase() === hex);
    if (match && match.photoBg) return match.photoBg;
  }
  return product.photoBg || "#ffffff";
}

/* Localised value of a product field that may be a string or {zh,en,ru}. */
function bikeword(obj) {
  if (obj == null) return "";
  if (typeof obj === "string") return obj;
  const lang = window.BANGZAI_LANG || "zh";
  if (obj[lang] != null) return obj[lang];
  if (lang === "ru" && window.RU && window.RU[obj.zh] != null) return window.RU[obj.zh];
  return obj.zh || "";
}

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/* Render the bike art into a container, replacing any previous content. */
function mountBikeArt(el, product, opts = {}) {
  if (!el) return;
  const lang = (window.BANGZAI_LANG || "zh");
  el.innerHTML = bikeArt(product, Object.assign({ lang }, opts));
}

/* Photo if available, otherwise the vector illustration. */
function mediaMarkup(product, opts = {}) {
  const photo = bikePhoto(product, opts);
  if (photo) {
    return `<img src="${photo}" alt="${escapeAttr(product.name[opts.lang || "zh"] || product.code)}" data-bike-id="${product.id}" loading="lazy">`;
  }
  return bikeArt(product, opts);
}
