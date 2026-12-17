(function () {
  const S = window.SITE, $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // Цены: в русской версии — рубли, в английской — евро по курсу из data.js
  const money = (rub, lang) => lang === "ru"
    ? rub.toLocaleString("ru-RU").replace(/\s/g, " ") + " ₽"
    : "€" + Math.ceil(rub / RUB_PER_EUR);

  // Тексты страницы на двух языках
  const T = {
    ru: {
      nav_podbor: "Подбор", nav_articles: "Статьи",
      pod_kicker: "Индивидуально", pod_h: "Подбор камней по дате рождения",
      pod_note: "Оставьте дату рождения и запрос — Марго подберёт камни, пришлёт фото и расскажет о каждом. Подбор стоит {sel} и засчитывается в цену браслета.",
      pod_birth: "Дата рождения", pod_wish: "Что для вас важно сейчас", pod_more: "Расскажите подробнее (по желанию)",
      pod_submit: "Хочу подбор", pod_err: "Заполните имя, дату рождения и контакт.",
      wishes: ["Спокойствие и гармония", "Защита", "Энергия и уверенность", "Любовь и отношения", "Деньги и дело", "Пока не знаю — помогите"],
      pod_msg: (d) => `Здравствуйте, Марго! Хочу подбор камней.\nИмя: ${d.name}\nДата рождения: ${d.birth}\nЗапрос: ${d.wish}\nКонтакт: ${d.contact}${d.more ? "\nПодробнее: " + d.more : ""}`,
      title: "Mineral Margo — браслеты из натуральных камней под заказ",
      topbar: "Каждый браслет — под заказ · готов за {lead} · доставка по миру",
      menu: "Меню", nav_styles: "Стили", nav_sizing: "Размер", nav_shipping: "Доставка и оплата", nav_reviews: "Отзывы",
      cta_order: "Заказать браслет", lang_btn: "EN",
      hero_kicker: "Под заказ · натуральные камни",
      hero_h1: "Браслеты,<br><em>созданные для вас</em>",
      hero_lead: "Выберите стиль или свои камни. Марго подберёт камни по дате рождения и вашему запросу, соберёт браслет по размеру и пришлёт фото до отправки.",
      f_price: "Цена", f_price_val: "от {from}", f_ready: "Срок", f_ready_val: "{lead}", f_delivery: "Доставка", f_delivery_val: "По всему миру",
      btn_order: "Заказать браслет", btn_styles: "Смотреть стили",
      step1: "Шаг 1", styles_h: "Выберите стиль",
      styles_note: "На фото — браслеты, сделанные для прошлых клиентов. Ваш соберут заново: у каждого камня свой рисунок.",
      how_h: "Как заказать",
      s1: "Выберите камни", s1d: "Стиль выше или свой набор.",
      s2: "Пришлите размер", s2d: "Обхват запястья в см — хватит нитки и линейки.",
      s3: "Одобрите фото", s3d: "Марго подбирает камни и показывает их до сборки.",
      s4: "Оплата и доставка", s4d: "Перевод на карту, отправка из Еревана.",
      step2: "Шаг 2", order_h: "Заявка на браслет",
      order_p: "Пока без оплаты — Марго ответит в течение {reply}: предложит камни и назовёт цену.",
      l_style: "Стиль или камни", l_wrist: "Обхват запястья, см", l_bead: "Размер бусин", l_for: "Для кого",
      o_notsure: "Не знаю", o_me: "Для себя", o_gift: "В подарок",
      l_name: "Ваше имя", l_contact: "Instagram, Telegram или email", l_wishes: "Пожелания",
      ph_wishes: "Цвета, повод, всё, что важно знать Марго…",
      submit: "Отправить заявку", form_err: "Заполните стиль, обхват запястья, имя и контакт.",
      done_h: "Почти готово", open_ig: "Открыть Instagram", open_tg: "Открыть Telegram",
      ready_title: "Готовые браслеты", prefer_chat: "Удобнее в чате?",
      reviews_kicker: "★★★★★ · отзывы клиентов в Instagram", all_reviews: "Все отзывы",
      i_size: "Размер", i_size_t: "Оберните нитку вокруг запястья, измерьте и пришлите число. Не уверены? Марго поможет.",
      i_care: "Уход", i_care_t: "Не храните под прямым солнцем, рядом с отоплением и во влажных местах. Снимайте в душе, бассейне, бане и при мытье посуды.",
      i_ship: "Доставка", i_pay: "Оплата",
      footer: "Создано руками Марго — специально для вас", tg_channel: "Telegram-канал",
      choose: "Выберите…", from: "от", consult: "Бесплатная консультация", order_style: "Заказать этот стиль →", ask: "Спросить Марго →",
      bracelet: "браслет", ready_line: "Готов · отправка за 1–2 дня",
      msg: (d) => `Здравствуйте, Марго! Хочу заказать браслет.\nСтиль: ${d.style}\nОбхват запястья: ${d.wrist} см · Бусины: ${d.bead}\nДля кого: ${d.for}\nИмя: ${d.name}\nКонтакт: ${d.contact}${d.wishes ? "\nПожелания: " + d.wishes : ""}`,
      sent: (n, r) => `Спасибо, ${n}! Марго ответит в течение ${r}.`,
      copied: "Заявка скопирована. Вставьте её в сообщение Марго в Instagram или Telegram:",
    },
    en: {
      nav_podbor: "Selection", nav_articles: "Journal",
      pod_kicker: "Personal", pod_h: "Stones picked for your date of birth",
      pod_note: "Leave your date of birth and what matters to you — Margo picks the stones, sends photos and tells you about each one. The selection costs {sel} and is counted toward the bracelet price.",
      pod_birth: "Date of birth", pod_wish: "What matters to you now", pod_more: "Tell a bit more (optional)",
      pod_submit: "Request a selection", pod_err: "Please fill in name, date of birth and contact.",
      wishes: ["Calm and balance", "Protection", "Energy and confidence", "Love and relationships", "Money and work", "Not sure — help me choose"],
      pod_msg: (d) => `Hello Margo! I'd like a stone selection.\nName: ${d.name}\nDate of birth: ${d.birth}\nWish: ${d.wish}\nContact: ${d.contact}${d.more ? "\nMore: " + d.more : ""}`,
      title: "Mineral Margo — natural stone bracelets, made to order",
      topbar: "Every bracelet is made to order · ready in {lead} · shipped worldwide",
      menu: "Menu", nav_styles: "Styles", nav_sizing: "Sizing", nav_shipping: "Shipping", nav_reviews: "Reviews",
      cta_order: "Order a bracelet", lang_btn: "RU",
      hero_kicker: "Made to order · natural stones",
      hero_h1: "Bracelets<br><em>made for you</em>",
      hero_lead: "Choose a style or your own stones. Margo picks stones for your date of birth and wish, makes the bracelet to your exact size and sends you a photo before it ships.",
      f_price: "Price", f_price_val: "from {from}", f_ready: "Ready in", f_ready_val: "{lead}", f_delivery: "Delivery", f_delivery_val: "Worldwide",
      btn_order: "Order your bracelet", btn_styles: "See styles",
      step1: "Step 1", styles_h: "Choose a style",
      styles_note: "Photos show bracelets made for past customers. Yours will be made fresh — every stone has its own pattern.",
      how_h: "How ordering works",
      s1: "Pick stones", s1d: "A style from above or your own mix.",
      s2: "Send your size", s2d: "Wrist in cm — a thread and a ruler is enough.",
      s3: "Approve the photo", s3d: "Margo picks the stones and shows you before stringing.",
      s4: "Pay & receive", s4d: "Card transfer, delivery from Yerevan.",
      step2: "Step 2", order_h: "Request your bracelet",
      order_p: "No payment yet — Margo replies within {reply} with a price and a stone suggestion.",
      l_style: "Style or stones", l_wrist: "Wrist size, cm", l_bead: "Bead size", l_for: "For",
      o_notsure: "Not sure", o_me: "Myself", o_gift: "A gift",
      l_name: "Your name", l_contact: "Instagram, Telegram or email", l_wishes: "Wishes",
      ph_wishes: "Colours, an occasion, anything Margo should know…",
      submit: "Send request", form_err: "Please fill in style, wrist size, name and contact.",
      done_h: "Almost there", open_ig: "Open Instagram", open_tg: "Open Telegram",
      ready_title: "Ready to ship", prefer_chat: "Prefer chat?",
      reviews_kicker: "★★★★★ · customer reviews on Instagram", all_reviews: "All reviews",
      i_size: "Sizing", i_size_t: "Wrap a thread around your wrist, measure it, send the number. Not sure? Margo will help.",
      i_care: "Care", i_care_t: "Keep away from direct sun, heaters and damp places. Take it off for the shower, pool, sauna and washing up.",
      i_ship: "Shipping", i_pay: "Payment",
      footer: "Handmade by Margo — especially for you", tg_channel: "Telegram channel",
      choose: "Choose…", from: "from", consult: "Free consultation", order_style: "Order this style →", ask: "Ask Margo →",
      bracelet: "bracelet", ready_line: "Ready · ships in 1–2 days",
      msg: (d) => `Hello Margo! I'd like to order a bracelet.\nStyle: ${d.style}\nWrist: ${d.wrist} cm · Beads: ${d.bead}\nFor: ${d.for}\nName: ${d.name}\nContact: ${d.contact}${d.wishes ? "\nWishes: " + d.wishes : ""}`,
      sent: (n, r) => `Thank you, ${n}! Margo will reply within ${r}.`,
      copied: "Your request is copied. Paste it into a message to Margo on Instagram or Telegram:",
    },
  };

  // Язык: сохранённый выбор, иначе по языку браузера
  let lang = "ru";
  try { lang = localStorage.getItem("mm-lang") || ((navigator.language || "").toLowerCase().startsWith("ru") ? "ru" : "en"); } catch (_) {}
  if (!T[lang]) lang = "ru";

  // Ссылки
  document.querySelectorAll("[data-link]").forEach((el) => {
    const k = el.dataset.link;
    el.href = k === "email" ? "mailto:" + S.email : S[k];
  });

  const grid = $("#styles-grid"), select = $("#style-select");

  function render() {
    const t = T[lang], st = S.text[lang];
    const fill = (s) => s.replace("{lead}", st.leadTime).replace("{reply}", st.replyTime).replace("{from}", money(S.priceFromRub, lang)).replace("{sel}", money(S.selectionRub, lang));
    document.documentElement.lang = lang;
    document.title = t.title;
    document.querySelectorAll("[data-t]").forEach((el) => {
      const v = t[el.dataset.t];
      if (typeof v === "string") el.innerHTML = fill(v);
    });
    $("#lang-btn").textContent = t.lang_btn;
    $("#wishes").placeholder = t.ph_wishes;
    $("#wish-select").innerHTML = t.wishes.map((w) => `<option>${esc(w)}</option>`).join("");
    $("#shipping").textContent = st.shipping.replace("{post}", money(S.postRussiaRub, lang));
    $("#payment").textContent = st.payment.replace("{sel}", money(S.selectionRub, lang));

    // Стили
    const keep = select.value;
    grid.innerHTML = window.STYLES.map((s) => `<a class="card" href="#order" data-style="${esc(s.name[lang])}">
        <div class="card__img"><img src="${esc(s.photo)}" alt="${esc(s.name[lang])} ${t.bracelet}" loading="lazy"></div>
        <div><span class="serif card__name">${esc(s.name[lang])}</span><br><span class="muted small">${esc(s.mood[lang])}</span></div>
        <span class="card__price">${s.consult ? t.consult : t.from + " " + esc(money(s.rub, lang))}</span>
        <span class="cap">${s.consult ? t.ask : t.order_style}</span>
      </a>`).join("");
    select.innerHTML = `<option value="">${t.choose}</option>` + window.STYLES.map((s) => `<option>${esc(s.name[lang])}</option>`).join("");
    const idx = window.STYLES.findIndex((s) => s.name.ru === keep || s.name.en === keep);
    if (idx >= 0) select.value = window.STYLES[idx].name[lang];

    // Готовые
    $("#ready").hidden = !window.IN_STOCK.length;
    $("#ready-list").innerHTML = window.IN_STOCK.map((it) => `<div class="ready__item"><div class="img"><img src="${esc(it.photo)}" alt="" loading="lazy"></div>
       <div><span class="serif">${esc(it.name)}</span><span class="muted small">${t.ready_line} · ${esc(it.size)}</span><br><strong>${esc(money(it.rub, lang))}</strong></div></div>`).join("");

    // Отзывы
    const R = window.REVIEWS;
    $("#review-photos").innerHTML = R.photos.map((p) => `<div><img src="${esc(p)}" alt="" loading="lazy"></div>`).join("");
    $("#review-quote").textContent = R.quote[lang];
    $("#review-author").textContent = R.author[lang];
  }

  render();

  $("#lang-btn").addEventListener("click", () => {
    lang = lang === "ru" ? "en" : "ru";
    try { localStorage.setItem("mm-lang", lang); } catch (_) {}
    render();
  });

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
    $("#form-error").hidden = !!ok;
    if (!ok) return;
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
    $("#pod-error").hidden = !!ok;
    if (!ok) return;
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
