(function () {
  const S = window.SITE, $ = (s) => document.querySelector(s);
  const T = window.TEXTS, MM = window.MM;


  // Язык задаёт сама страница: /ru/ или /en/
  const lang = document.documentElement.lang === "en" ? "en" : "ru";
  try { localStorage.setItem("mm-lang", lang); } catch (_) {}

  // Ссылки
  document.querySelectorAll("[data-link]").forEach((el) => {
    const k = el.dataset.link;
    el.href = k === "email" ? "mailto:" + S.email : S[k];
  });

  const grid = $("#styles-grid"), select = $("#style-select");

  // Страница уже собрана (build.mjs). Здесь она обновляется по свежему data.js,
  // чтобы правка цены или контакта была видна сразу, даже без пересборки.
  const root = "../";
  document.querySelectorAll("[data-t]").forEach((el) => {
    const v = T[lang][el.dataset.t];
    if (typeof v === "string") el.innerHTML = MM.fill(v, lang);
  });
  $("#shipping").textContent = MM.shipping(lang);
  $("#payment").textContent = MM.payment(lang);
  grid.innerHTML = MM.grid(lang, root);
  select.innerHTML = MM.styleOptions(lang);
  $("#ready").hidden = !window.IN_STOCK.length;
  $("#ready-list").innerHTML = MM.ready(lang, root);
  $("#review-photos").innerHTML = MM.reviewPhotos(root);
  $("#review-quote").textContent = window.REVIEWS.quote[lang];
  $("#review-author").textContent = window.REVIEWS.author[lang];

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) select.value = card.dataset.style;
  });

  // Мобильное меню
  const btn = $(".menu-btn"), nav = $("#nav");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", (e) => { if (e.target.tagName === "A") nav.classList.remove("open"); });

  // Форма заявки
  const form = $("#order-form");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const t = T[lang];
    const d = Object.fromEntries(new FormData(form));
    const ok = d.style && d.wrist && d.name.trim() && d.contact.trim();
    $("#form-error").textContent = ok ? t.agree_err : t.form_err;
    $("#form-error").hidden = !!(ok && d.agree);
    if (!ok || !d.agree) return;
    const msg = t.msg(d);

    let sent = false;
    if (S.formEndpoint) {
      try {
        const r = await fetch(S.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
        sent = r.ok;
      } catch (_) { sent = false; }
    }
    if (!sent) { try { await navigator.clipboard.writeText(msg); } catch (_) {} }

    $("#done-text").textContent = sent ? t.sent(d.name, S.text[lang].replyTime) : t.copied;
    $("#done-msg").textContent = msg;
    $("#done-msg").hidden = sent;
    form.hidden = true;
    $("#form-done").hidden = false;
  });

  // Форма подбора по дате рождения
  const pform = $("#podbor-form");
  pform.addEventListener("submit", async (e) => {
    e.preventDefault();
    const t = T[lang];
    const d = Object.fromEntries(new FormData(pform));
    const ok = d.name.trim() && d.birth && d.contact.trim();
    $("#pod-error").textContent = ok ? t.agree_err : t.pod_err;
    $("#pod-error").hidden = !!(ok && d.agree);
    if (!ok || !d.agree) return;
    const msg = t.pod_msg(d);
    let sent = false;
    if (S.formEndpoint) {
      try {
        const r = await fetch(S.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(pform) });
        sent = r.ok;
      } catch (_) { sent = false; }
    }
    if (!sent) { try { await navigator.clipboard.writeText(msg); } catch (_) {} }
    $("#pod-done-text").textContent = sent ? t.sent(d.name, S.text[lang].replyTime) : t.copied;
    $("#pod-done-msg").textContent = msg;
    $("#pod-done-msg").hidden = sent;
    pform.hidden = true;
    $("#pod-done").hidden = false;
  });
})();
