/* =========================================================
   ВСЁ, ЧТО МАРГО МЕНЯЕТ САМА, — ЗДЕСЬ.
   Текст в кавычках можно править. Скобки и запятые не трогать.
   ru — русская версия сайта, en — английская.
   Цены пишутся в рублях: в русской версии они показываются в рублях,
   в английской сайт сам переводит их в евро по курсу ниже.
   ========================================================= */

// Сколько рублей в 1 евро. Обновляйте раз в месяц (курс ЦБ). 92 — примерный курс на ноябрь 2026.
var RUB_PER_EUR = 92;

window.SITE = {
  priceFromRub: 1500,          // самый простой браслет: на нити, 1–3 камня
  selectionRub: 800,           // подбор камней, засчитывается в цену браслета
  postRussiaRub: 500,          // Почта России

  // Контакты
  instagram: "https://www.instagram.com/mineral.margo/",
  telegram: "https://t.me/mineral_margo",
  telegramChannel: "https://t.me/mineralmargo",
  email: "mineral.margo@gmail.com",

  // Куда уходят заявки с формы. Пусто — заявка копируется, и человек отправляет её в Instagram/Telegram.
  formEndpoint: "",

  text: {
    ru: {
      leadTime: "1–2 дня",
      replyTime: "нескольких часов",
      shipping: "Отправка из Еревана. По России — Почтой России, {post}. В другие страны — подберём удобный вам способ, срок и цена зависят от перевозчика. Упаковка: коробочка, внутри мешочек с украшением и карточка по уходу.",
      payment: "Перевод на карту. Сначала оплачивается подбор камней ({sel}) — он засчитывается в стоимость браслета. Остальное — после того, как вы одобрите фото камней.",
    },
    en: {
      leadTime: "1–2 days",
      replyTime: "a few hours",
      shipping: "Sent from Yerevan, Armenia. To Russia: Russian Post, about {post}. Other countries: Margo will offer the options that suit you — delivery time and cost depend on the carrier you choose. Packed in a small box with a pouch and a care card.",
      payment: "Card transfer. First you pay for the stone selection ({sel}) — it is counted toward the bracelet price. You pay the rest after you approve the photo of your stones.",
    },
  },
};

/* Стили браслетов (каталог). Порядок здесь = порядок на сайте. Классический браслет на резинке — 2800 ₽. */
window.STYLES = [
  { id: "moss-agate-amethyst", rub: 2800, photo: "moss-agate-amethyst.jpg", name: { ru: "Моховой агат и аметист", en: "Moss agate & amethyst" }, mood: { ru: "мягкий зелёный · сиреневый", en: "soft green · lilac" } },
  { id: "citrine-sunstone",    rub: 2800, photo: "citrine-sunstone.jpg",    name: { ru: "Цитрин и солнечный камень", en: "Citrine & sunstone" }, mood: { ru: "тёплый · золотистый", en: "warm · golden" } },
  { id: "grey-agate",          rub: 2800, photo: "grey-agate.jpg",          name: { ru: "Серый агат", en: "Grey agate mix" }, mood: { ru: "спокойный · дымчатый", en: "calm · smoky" } },
  { id: "lava",                rub: 2800, photo: "lava.jpg",                name: { ru: "Лава", en: "Lava stone" }, mood: { ru: "чёрный · матовый", en: "black · matte" } },
  { id: "pastel",              rub: 2800, photo: "pastel.jpg",              name: { ru: "Пастельные камни", en: "Pastel stones" }, mood: { ru: "светлый · воздушный", en: "light · airy" } },
  { id: "rhodonite-jasper",    rub: 2800, photo: "rhodonite-jasper.jpg",    name: { ru: "Родонит и яшма", en: "Rhodonite & jasper" }, mood: { ru: "розовый · землистый", en: "pink · earthy" } },
  { id: "own-mix",             rub: 2800, photo: "own-mix.jpg",             name: { ru: "Ваш набор", en: "Your own mix" }, mood: { ru: "подбор по дате рождения и запросу", en: "picked for your date of birth and wish" } },
  { id: "not-sure",            rub: null, photo: "stones.jpg", consult: true, name: { ru: "Пока не знаете?", en: "Not sure yet?" }, mood: { ru: "Марго поможет выбрать", en: "Margo helps you choose" } },
];

/* Другие украшения из каталога (на сайте пока не выводятся, для справки), ₽:
   тросик с замочком от 3200 · удобный замочек 1800 · на нити 1–3 камня от 1500, полный от 3400 ·
   с бусиной дзи от 3200 (1–3 бусины 1500) · плетёный от 5000 · бракерье 4000 · чокер 2000 / от 3500 ·
   серьги 2400, пусеты от 1650 · брелоки от 1100 / от 2100 · пало санто 300 */

/* Готовые браслеты в наличии. Сейчас готовых нет — всё делается под заказ. */
window.IN_STOCK = [];

/* Отзывы. Только настоящие слова клиентов. */
window.REVIEWS = {
  photos: ["review-1.jpg", "rhodonite-jasper.jpg"],
  quote: {
    ru: "Получила замечательный браслетик, спасибо огромное! 2 дня носила не снимая, спала с ним под подушкой. Дни прошли очень легко.",
    en: "I got my wonderful bracelet — thank you so much! I wore it for two days without taking it off and even slept with it under my pillow. The days went by so easily.",
  },
  author: { ru: "Мария, Россия", en: "Maria, Russia (translated from Russian)" },
};
