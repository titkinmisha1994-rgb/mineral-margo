// Сборка сайта: node build.mjs
// Свой домен:   node build.mjs --domain mineralmargo.com   (создаст CNAME и перепишет все адреса)
import fs from "node:fs";
import vm from "node:vm";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
const write = (f, s) => { const u = new URL(f, import.meta.url); fs.mkdirSync(new URL(".", u), { recursive: true }); fs.writeFileSync(u, s); };

const i = process.argv.indexOf("--domain");
if (i > 0) {
  const d = process.argv[i + 1];
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(d || "")) throw new Error("Укажите домен, например: --domain mineralmargo.com");
  write("CNAME", d + "\n");
}
const BASE = fs.existsSync(new URL("CNAME", import.meta.url))
  ? `https://${read("CNAME").trim()}/` : "https://titkinmisha1994-rgb.github.io/mineral-margo/";

const w = {}; w.window = w; vm.createContext(w);
for (const f of ["data.js", "articles.js", "texts.js", "render.js", "privacy.js"]) vm.runInContext(read(f), w);
const { TEXTS: T, MM, SITE, ARTICLES, REVIEWS } = w, { esc } = MM;

const META = {
  ru: {
    locale: "ru_RU", other: "en", nav: "Меню сайта", hero: "Браслет из мохового агата и аметиста на деревянном спиле",
    desc: "Браслеты из натуральных камней под заказ: подбор по дате рождения, сборка по размеру запястья в Ереване, доставка по миру.",
    jTitle: "Статьи о камнях — Mineral Margo", jDesc: "Как отличить натуральный камень, откуда он берётся и как его носить.",
    kicker: "Журнал", h: "Статьи о камнях", sample: "Это примеры статей — чтобы показать формат.", read: "Читать →", back: "← Все статьи", acta: "Подобрать камни для себя",
  },
  en: {
    locale: "en_US", other: "ru", nav: "Main menu", hero: "Moss agate and amethyst bracelet on a wooden slice",
    desc: "Natural stone bracelets made to order: stones picked for your date of birth, made to your wrist size in Yerevan, shipped worldwide.",
    jTitle: "Journal: stories about stones — Mineral Margo", jDesc: "How to tell a natural stone, where it comes from and how to wear it.",
    kicker: "Journal", h: "Stories about stones", sample: "These are sample articles to show the format.", read: "Read →", back: "← All articles", acta: "Get stones picked for you",
  },
};
const jpgSize = (f) => { // ширина и высота для og:image
  const b = fs.readFileSync(new URL(f, import.meta.url));
  for (let p = 2; p < b.length;) { const m = b[p + 1], l = b.readUInt16BE(p + 2); if (m >= 0xc0 && m <= 0xc3) return [b.readUInt16BE(p + 7), b.readUInt16BE(p + 5)]; p += 2 + l; }
  return [0, 0];
};
const alternates = (path) => ["ru", "en"].map((l) => `<link rel="alternate" hreflang="${l}" href="${BASE}${l}/${path}">`).join("\n") +
  `\n<link rel="alternate" hreflang="x-default" href="${BASE}${path ? "en/" + path : ""}">`;

function page({ lang, path, title, desc, photo, type = "website", head = "", body, scripts = "" }) {
  const root = "../".repeat(1 + path.split("/").length - 1), [iw, ih] = jpgSize(photo);
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${BASE}${lang}/${path}">
${alternates(path)}
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Mineral Margo">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${BASE}${lang}/${path}">
<meta property="og:image" content="${BASE}${photo}">
<meta property="og:image:width" content="${iw}">
<meta property="og:image:height" content="${ih}">
<meta property="og:locale" content="${META[lang].locale}">
<meta property="og:locale:alternate" content="${META[META[lang].other].locale}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1D7C77">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${root}style.css">
${head}</head>
<body>
${body}${scripts}</body>
</html>
`;
}
const langLink = (lang, href) => { const o = META[lang].other; return `<a class="lang cap" href="${href}" hreflang="${o}" lang="${o}" aria-label="${o === "en" ? "English version" : "Русская версия"}" onclick="try{localStorage.setItem('mm-lang','${o}')}catch(e){}">${o.toUpperCase()}</a>`; };

for (const lang of ["ru", "en"]) {
  const t = T[lang], m = META[lang];
  // Главная
  const slots = {
    LANG_LINK: langLink(lang, `../${m.other}/`),
    HERO: MM.img("hero.jpg", "../", m.hero, 'fetchpriority="high"'),
    GRID: MM.grid(lang, "../"), STYLE_OPTIONS: MM.styleOptions(lang), WISH_OPTIONS: t.wishes.map((x) => `<option>${esc(x)}</option>`).join(""),
    READY: MM.ready(lang, "../"), REVIEW_PHOTOS: MM.reviewPhotos("../"), QUOTE: esc(REVIEWS.quote[lang]), AUTHOR: esc(REVIEWS.author[lang]),
    SHIPPING: esc(MM.shipping(lang)), PAYMENT: esc(MM.payment(lang)), PH_WISHES: esc(t.ph_wishes), NAV_LABEL: m.nav,
  };
  let body = read("templates/home.html")
    .replace(/(<(\w+)[^>]*\bdata-t="(\w+)"[^>]*>)(?=<\/\2>)/g, (_, tag, __, k) => { if (typeof t[k] !== "string") throw new Error("Нет текста: " + k); return tag + MM.fill(t[k], lang); })
    .replace(/\bdata-link="(\w+)"/g, (a, k) => `${a} href="${k === "email" ? "mailto:" + SITE.email : SITE[k]}"`)
    .replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in slots)) throw new Error("Нет вставки: " + k); return slots[k]; });
  if (!w.IN_STOCK.length) body = body.replace('<aside id="ready" class="ready">', '<aside id="ready" class="ready" hidden>');
  const ld = { "@context": "https://schema.org", "@type": "Organization", name: "Mineral Margo", url: `${BASE}${lang}/`, logo: `${BASE}logo.svg`, image: `${BASE}hero.jpg`, description: m.desc, email: SITE.email, sameAs: [SITE.instagram, SITE.telegramChannel] };
  write(`${lang}/index.html`, page({ lang, path: "", title: t.title, desc: m.desc, photo: "hero.jpg", body,
    head: `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n`,
    scripts: ["data", "texts", "render", "main"].map((f) => `<script src="../${f}.js"></script>\n`).join("") }));

  // Статьи: список и отдельные страницы
  const frame = (up, langHref, inner) => `<header class="header">
  <a class="cap" href="${up}">←<span class="wide"> Mineral Margo</span></a>
  <a class="logo" href="${up}"><img src="${up}../logo.svg" alt="Mineral Margo" width="195" height="30"></a>
  <div class="header-right">
    ${langLink(lang, langHref)}
    <a class="btn btn--small cap header-cta" href="${up}#order">${t.cta_order}</a>
  </div>
</header>
<main>
${inner}
</main>
<footer class="footer">
  <span class="small">${t.footer}</span>
  <span class="cap small"><a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a> · <a href="${SITE.telegramChannel}" target="_blank" rel="noopener">Telegram</a> · <a href="${up}privacy/">${t.privacy}</a></span>
</footer>
`;
  write(`${lang}/articles/index.html`, page({ lang, path: "articles/", title: m.jTitle, desc: m.jDesc, photo: "stones.jpg",
    body: frame("../", `../../${m.other}/articles/`, `<section class="section">
  <div class="section__head">
    <div><p class="cap accent">${m.kicker}</p><h1 class="serif h2">${m.h}</h1></div>
    <p class="muted small">${m.jDesc}</p>
  </div>
  <p class="sample">${m.sample}</p>
  <div class="grid">${ARTICLES.map((a) => `<a class="card" href="${a.id}/">
      <div class="card__img">${MM.img(a.photo, "../../", "")}</div>
      <div><span class="cap">${esc(a.tag[lang])}</span><br><span class="serif card__name">${esc(a.title[lang])}</span><br><span class="muted small">${esc(a.lead[lang])}</span></div>
      <span class="cap">${m.read}</span></a>`).join("")}</div>
</section>`) }));
  // Политика конфиденциальности
  const pv = w.PRIVACY[lang];
  write(`${lang}/privacy/index.html`, page({ lang, path: "privacy/", title: `${pv.title} — Mineral Margo`, desc: pv.desc, photo: "hero.jpg",
    body: frame("../", `../../${m.other}/privacy/`, `<section class="section">\n  <article class="article policy">\n    <h1 class="serif">${pv.title}</h1>\n    <p class="muted small">${pv.date}</p>\n    ${pv.body(SITE)}\n  </article>\n</section>`) }));
  for (const a of ARTICLES) write(`${lang}/articles/${a.id}/index.html`, page({ lang, path: `articles/${a.id}/`, type: "article",
    title: `${a.title[lang]} — Mineral Margo`, desc: a.lead[lang], photo: a.photo,
    body: frame("../../", `../../../${m.other}/articles/${a.id}/`, `<section class="section">
  <article class="article">
    <p class="cap accent">${esc(a.tag[lang])}</p>
    <h1 class="serif">${esc(a.title[lang])}</h1>
    <p class="lead">${esc(a.lead[lang])}</p>
    <div class="article__img">${MM.img(a.photo, "../../../", "", 'fetchpriority="high"')}</div>
    ${a.body[lang].map((p) => `<p>${esc(p)}</p>`).join("\n    ")}
    <a class="btn cap" href="../../#podbor">${m.acta}</a>
    <br><a class="u cap back" href="../">${m.back}</a>
  </article>
</section>`) }));
}

// Корень сайта: отправляет на нужный язык. Старые ссылки (/#order, /articles.html#lava) продолжают работать.
const redirect = (target, links, title) => `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${META.ru.desc}">
${links}
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">
<script>
(function () {
  var l = ""; try { l = localStorage.getItem("mm-lang"); } catch (e) {}
  if (l !== "ru" && l !== "en") l = (navigator.language || "").toLowerCase().indexOf("ru") === 0 ? "ru" : "en";
  ${target}
})();
</script>
</head>
<body>
<main class="choose">
  <img src="logo.svg" alt="Mineral Margo" width="260" height="40">
  <p><a class="btn cap" href="ru/" lang="ru">Русская версия</a> <a class="btn btn--ghost cap" href="en/" lang="en">English</a></p>
</main>
</body>
</html>
`;
write("index.html", redirect(`location.replace(l + "/" + location.search + location.hash);`,
  `<link rel="canonical" href="${BASE}">\n${alternates("")}\n<meta property="og:title" content="Mineral Margo">\n<meta property="og:description" content="${esc(META.en.desc)}">\n<meta property="og:image" content="${BASE}hero.jpg">\n<meta property="og:url" content="${BASE}">`, "Mineral Margo"));
write("articles.html", redirect(`var ids = ${JSON.stringify(ARTICLES.map((a) => a.id))}, h = location.hash.slice(1);
  location.replace(l + "/articles/" + (ids.indexOf(h) >= 0 ? h + "/" : ""));`, `<meta name="robots" content="noindex">`, "Mineral Margo"));

// sitemap.xml и robots.txt
const today = new Date().toISOString().slice(0, 10);
const paths = ["", "articles/", "privacy/", ...ARTICLES.map((a) => `articles/${a.id}/`)];
const alt = (p) => ["ru", "en"].map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${BASE}${l}/${p}"/>`).join("");
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${paths.flatMap((p) => ["ru", "en"].map((l) => `<url><loc>${BASE}${l}/${p}</loc><lastmod>${today}</lastmod>${alt(p)}</url>`)).join("\n")}
</urlset>
`);
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`);
console.log("Собрано для", BASE);
