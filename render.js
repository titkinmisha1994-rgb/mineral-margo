/* Общие функции вывода: ими пользуются и сборка (build.mjs), и страница в браузере (main.js). */
window.MM = (function () {
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const S = () => window.SITE;
  // Цены: в русской версии — рубли, в английской — евро по курсу из data.js
  const money = (rub, lang) => lang === "ru"
    ? String(rub).replace(/\B(?=(\d{3})+$)/g, "\u00a0") + " ₽"
    : "€" + Math.ceil(rub / RUB_PER_EUR);
  const fill = (s, lang) => {
    const st = S().text[lang];
    return s.replace("{lead}", st.leadTime).replace("{reply}", st.replyTime)
      .replace("{from}", money(S().priceFromRub, lang)).replace("{sel}", money(S().selectionRub, lang));
  };
  // Фото: лёгкая копия .webp, а если её ещё нет — обычный .jpg из data.js
  const img = (file, root, alt, attrs = 'loading="lazy"') => {
    const webp = file.replace(/\.(jpe?g|png)$/i, ".webp");
    const back = webp === file ? "" : ` onerror="this.onerror=null;this.src='${root}${esc(file)}'"`;
    return `<img src="${root}${esc(webp)}" alt="${esc(alt)}" ${attrs}${back}>`;
  };
  return {
    esc, money, fill, img,
    shipping: (lang) => S().text[lang].shipping.replace("{post}", money(S().postRussiaRub, lang)),
    payment: (lang) => S().text[lang].payment.replace("{sel}", money(S().selectionRub, lang)),
    grid: (lang, root) => {
      const t = window.TEXTS[lang];
      return window.STYLES.map((s) => `<a class="card" href="#order" data-style="${esc(s.name[lang])}">
        <div class="card__img">${img(s.photo, root, s.name[lang] + " — " + t.bracelet)}</div>
        <div><span class="serif card__name">${esc(s.name[lang])}</span><br><span class="muted small">${esc(s.mood[lang])}</span></div>
        <span class="card__price">${s.consult ? t.consult : t.from + " " + esc(money(s.rub, lang))}</span>
        <span class="cap">${s.consult ? t.ask : t.order_style}</span>
      </a>`).join("");
    },
    styleOptions: (lang) => `<option value="">${window.TEXTS[lang].choose}</option>` + window.STYLES.map((s) => `<option>${esc(s.name[lang])}</option>`).join(""),
    ready: (lang, root) => window.IN_STOCK.map((it) => `<div class="ready__item"><div class="img">${img(it.photo, root, "")}</div>
       <div><span class="serif">${esc(it.name)}</span><span class="muted small">${window.TEXTS[lang].ready_line} · ${esc(it.size)}</span><br><strong>${esc(money(it.rub, lang))}</strong></div></div>`).join(""),
    reviewPhotos: (root) => window.REVIEWS.photos.map((p) => `<div>${img(p, root, "")}</div>`).join(""),
  };
})();
