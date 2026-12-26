/* Политика конфиденциальности: GDPR, CalOPPA, закон Армении. Правится здесь, затем node build.mjs.
   [нужно от клиента]: полное имя и почтовый адрес Марго (контролёра данных), подтвердить срок хранения переписки. */
window.PRIVACY = {
  ru: {
    title: "Политика конфиденциальности", date: "Действует с 27 декабря 2026 года",
    desc: "Какие данные получает Mineral Margo, зачем и какие у вас права.",
    body: (S) => `
<h2>Кто отвечает за данные</h2><p>Марго, мастерская Mineral Margo, Ереван, Армения. По любым вопросам о данных: <a href="mailto:${S.email}">${S.email}</a> или <a href="${S.telegram}">Telegram</a>.</p>
<h2>Какие данные и зачем</h2><p>Только то, что вы сами указали: имя, контакт в Instagram, Telegram или почту, дату рождения (если просите подбор камней), обхват запястья, пожелания, а для отправки — адрес доставки. Они нужны, чтобы подобрать камни, сделать и отправить браслет и ответить вам.</p>
<h2>Как заявка уходит с сайта</h2><p>Сайт не хранит и никуда не отправляет заявку. Форма собирает текст и копирует его, а вы сами отправляете его Марго в Instagram, Telegram или по почте.</p>
<h2>Правовое основание</h2><p>Ваше согласие и подготовка или исполнение заказа по вашей просьбе (GDPR, статья 6(1)(a) и (b); закон Армении «О защите персональных данных» ЗР-49-Н). Согласие можно отозвать в любой момент, это не отменяет того, что было сделано раньше.</p>
<h2>Кому передаются данные</h2><p>Почте или перевозчику — имя, адрес и контакт для доставки. Данные не продаются и не используются для рекламы.</p><p>Сайт размещён на GitHub Pages (США): GitHub получает IP-адреса посетителей в технических журналах. Если вы переходите в Instagram, Telegram или WhatsApp, данные обрабатывают эти сервисы по своим правилам, в том числе за пределами вашей страны.</p>
<h2>Cookie и отслеживание</h2><p>Сайт не использует cookie, счётчики и рекламные метки. В вашем браузере хранится только выбранный язык. Никто не отслеживает вас на этом сайте для рекламы, поэтому сигнал браузера Do Not Track ничего не меняет.</p>
<h2>Сколько хранятся</h2><p>Пока идёт переписка и выполняется заказ, а дальше — только если это нужно по закону или для вопросов по вашему заказу. По вашей просьбе данные удаляются раньше.</p>
<h2>Ваши права</h2><p>Вы можете получить копию своих данных, исправить или удалить их, ограничить обработку, возразить против неё, перенести данные и отозвать согласие. Напишите на <a href="mailto:${S.email}">${S.email}</a>, ответ придёт в течение месяца.</p><p>Жалобу можно подать в Агентство по защите персональных данных Министерства юстиции Армении или в надзорный орган вашей страны.</p>
<h2>Дети</h2><p>Сайт не предназначен для детей до 16 лет.</p>
<h2>Изменения</h2><p>Если политика изменится, новая версия и дата появятся на этой странице.</p>`,
  },
  en: {
    title: "Privacy Policy", date: "Effective date: December 27, 2026",
    desc: "What data Mineral Margo receives, why, and what rights you have.",
    body: (S) => `
<h2>Who is responsible</h2><p>Margo, Mineral Margo workshop, Yerevan, Armenia (the data controller). For any privacy request: <a href="mailto:${S.email}">${S.email}</a> or <a href="${S.telegram}">Telegram</a>.</p>
<h2>What data and why</h2><p>Only what you provide yourself: name, Instagram, Telegram or email contact, date of birth (if you ask for a stone selection), wrist size, wishes and, for shipping, a delivery address. It is used to pick the stones, make and ship the bracelet and reply to you.</p>
<h2>How a request leaves the site</h2><p>The site does not store or send your request. The form prepares a text and copies it, and you send it to Margo yourself via Instagram, Telegram or email.</p>
<h2>Legal basis</h2><p>Your consent, and steps taken at your request before or during an order (GDPR Article 6(1)(a) and (b); the Law of the Republic of Armenia on Protection of Personal Data, HO-49-N). You can withdraw consent at any time; this does not affect what was done before.</p>
<h2>Who receives the data</h2><p>The post office or carrier gets the name, address and contact needed for delivery. Data is never sold or used for advertising.</p><p>The site is hosted on GitHub Pages (USA): GitHub receives visitors’ IP addresses in its technical logs. If you go to Instagram, Telegram or WhatsApp, those services process your data under their own policies, including outside your country.</p>
<h2>Cookies and tracking</h2><p>The site uses no cookies, analytics or advertising trackers. Your browser stores only the language you chose. No third party tracks you across sites here, so the site does not change its behaviour when it receives a Do Not Track signal.</p>
<h2>How long data is kept</h2><p>While we are in touch and your order is being made, and after that only if the law requires it or for questions about your order. Data is deleted earlier if you ask.</p>
<h2>Your rights</h2><p>You can get a copy of your data, correct or delete it, restrict or object to its use, receive it in a portable form and withdraw consent. Write to <a href="mailto:${S.email}">${S.email}</a>; you will get a reply within one month.</p><p>You can complain to the Personal Data Protection Agency of the Ministry of Justice of Armenia or to the supervisory authority in your country.</p>
<h2>Children</h2><p>The site is not intended for children under 16.</p>
<h2>Changes</h2><p>If this policy changes, the new version and its date will be posted on this page.</p>`,
  },
};
