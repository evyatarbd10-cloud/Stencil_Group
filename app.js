/* =========================================================
   הגדרות – לעדכן כאן מספר וואטסאפ, מחירים ומשלוח
   ========================================================= */
const { LEAGUES, TEAMS, FAN_DESIGNS, SIZES, DEFAULTS, ORDER_STATUSES } = CATALOG;

const CONFIG = {
  whatsapp: "972528232304", // מספר בפורמט בינלאומי, בלי + ובלי 0 בהתחלה
  // סרטוני AI לראש הדף – לשים את הקבצים בתיקיית assets
  heroVideos: ["assets/hero-1.mp4", "assets/hero-2.mp4", "assets/hero-3.mp4"],
  // מחירים ומשלוח – ברירת מחדל מ-catalog.js, ומתעדכנים מהשרת (עמוד המנהל)
  ...DEFAULTS,
  sizes: SIZES.map((s) => ({ ...s, price: DEFAULTS.price })),
};

/* =========================================================
   חיבור לשרת (כשהאתר רץ על Railway). בלי שרת – האתר עובד כרגיל עם הזמנה בוואטסאפ
   ========================================================= */
const SERVER = { on: false, settings: null, me: null };
async function api(path, { method = "GET", body } = {}) {
  const res = await fetch(path, {
    method, credentials: "same-origin",
    headers: body ? { "Content-Type": "application/json" } : {},
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => { throw new Error("השרת לא זמין"); });
  if (!res.ok) throw Object.assign(new Error(data.error || "שגיאה"), { status: res.status });
  return data;
}
const teamHidden = (t) => !!SERVER.settings?.hiddenTeams.includes(t.id);
const designHidden = (d) => !!SERVER.settings?.hiddenDesigns.includes(d);
const soldOut = (t, d) => !!SERVER.settings && (SERVER.settings.soldOut.includes(t.id) || SERVER.settings.soldOut.includes(`${t.id}:${d}`));
const tagOf = (t) => SERVER.settings ? SERVER.settings.tags[t.id] : t.tag;
/* אחוז הנחה לשבלונה ספציפית (נקבע בעמוד המנהל) */
const discountOf = (tid, d) => Number(SERVER.settings?.discounts?.[`${tid}:${d}`]) || 0;



/* =========================================================
   עיצוב שבלונה כ-SVG (עיצוב מקורי בצבעי הקבוצה)
   ========================================================= */
function shade(hex) {
  // רקע עדין מתוך הצבע הראשי
  const n = parseInt(hex.slice(1), 16);
  const mix = (c) => Math.round(c * 0.14 + 22);
  return `rgb(${mix(n >> 16)},${mix((n >> 8) & 255)},${mix(n & 255)})`;
}

function isLight(hex) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255];
  return (r * 299 + g * 587 + b * 114) / 1000 > 200;
}

function shapePath(shape) {
  switch (shape) {
    case "circle":  return '<circle cx="100" cy="100" r="78"/>';
    case "star":    return '<path d="M100 18l22 50 54 5-41 36 12 53-47-28-47 28 12-53-41-36 54-5z"/>';
    case "diamond": return '<path d="M100 16l84 84-84 84-84-84z"/>';
    default:        return '<path d="M100 16l72 22v58c0 46-32 74-72 88-40-14-72-42-72-88V38z"/>';
  }
}

function stencilSVG(team) {
  const [c1, c2] = team.colors;
  // הצבע של ה"צבע המרוסס" – אם הצבע הראשי בהיר מדי, משתמשים במשני
  const ink = c1; // רקע כהה – הצבע הראשי תמיד בולט
  const bg = shade(c1);
  const uid = team.id;
  const fs = { star: { size: 24, y: 116 }, diamond: { size: 34, y: 112 } }[team.shape] || { size: 40, y: 114 };
  // טקסט ארוך (עיצוב אישי) – נמתח לרוחב הצורה
  const fit = team.short.length > 3 ? `textLength="${team.shape === "star" ? 64 : 104}" lengthAdjust="spacingAndGlyphs"` : "";
  return `
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="שבלונה ${team.name}">
    <defs>
      <mask id="m-${uid}">
        <rect width="200" height="200" fill="#fff"/>
        <g fill="#000">${shapePath(team.shape).replace(/<(\w+)/, '<$1 transform="translate(100 100) scale(.78) translate(-100 -100)"')}</g>
        <text x="100" y="${fs.y}" text-anchor="middle" font-family="Heebo, Arial, sans-serif" font-weight="900" font-size="${fs.size}" fill="#fff" letter-spacing="1" ${fit}>${team.short}</text>
        <!-- גשרי שבלונה -->
        <g fill="#000">
          <rect x="98" y="0" width="4" height="42"/><rect x="98" y="158" width="4" height="42"/>
          <rect x="0" y="98" width="42" height="4"/><rect x="158" y="98" width="42" height="4"/>
        </g>
      </mask>
    </defs>
    <rect width="200" height="200" rx="22" fill="${bg}"/>
    <g fill="${ink}" mask="url(#m-${uid})">${shapePath(team.shape)}</g>
    <g fill="${ink}" opacity=".9">
      <circle cx="100" cy="150" r="4"/><circle cx="86" cy="150" r="2.5"/><circle cx="114" cy="150" r="2.5"/>
    </g>
  </svg>`;
}

/* =========================================================
   שבלונות ארגון האוהדים – עיצובים נוספים לכל קבוצה
   כדי להוסיף/לשנות: לערוך את FAN_DESIGNS
   ========================================================= */


function svgWrap(team, uid, label, maskInner, paint) {
  const ink = team.colors[0];
  return `
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
    <defs><mask id="m-${uid}"><rect width="200" height="200" fill="#fff"/>${maskInner}</mask></defs>
    <rect width="200" height="200" rx="22" fill="${shade(ink)}"/>
    <g fill="${ink}" mask="url(#m-${uid})">${paint}</g>
  </svg>`;
}

const TXT = 'text-anchor="middle" font-family="Heebo, Arial, sans-serif" font-weight="900"';

function fanSVG(team, design, uid = `${team.id}-${design}`) {
  const label = `שבלונה ${team.name} – ${(FAN_DESIGNS.find((d) => d.id === design) || {}).name}`;
  switch (design) {
    case "ultras":
      return svgWrap(team, uid, label, `
        <path d="M100 42l50 29v58l-50 29-50-29V71z" fill="#000"/>
        <text x="100" y="86" ${TXT} font-size="15" letter-spacing="3" fill="#fff">ULTRAS</text>
        <text x="100" y="128" ${TXT} font-size="34" fill="#fff">${team.short}</text>
        <rect x="98" y="0" width="4" height="30" fill="#000"/><rect x="98" y="170" width="4" height="30" fill="#000"/>`,
        `<path d="M100 22l70 40v76l-70 40-70-40V62z"/>`);
    case "flag":
      return svgWrap(team, uid, label, `
        <text x="112" y="104" ${TXT} font-size="30" fill="#000" transform="rotate(-6 112 100)">${team.short}</text>
        <rect x="40" y="96" width="4" height="8" fill="#000"/>`,
        `<rect x="34" y="30" width="8" height="150" rx="4"/>
         <path d="M42 36c30-14 55 14 85 0s40-6 50 0v80c-10-6-25-14-50 0s-55-14-85 0z"/>`);
    default: { // graffiti
      const len = team.name.length;
      return svgWrap(team, uid, label, `
        <rect x="0" y="94" width="200" height="2" fill="#000"/>`,
        `<text x="100" y="110" ${TXT} font-size="${len > 12 ? 30 : 40}" textLength="${Math.min(176, len * 18)}" lengthAdjust="spacingAndGlyphs">${team.name}</text>
         <path d="M38 104h10v24a5 5 0 0 1-10 0z"/><path d="M96 104h8v38a4 4 0 0 1-8 0z"/><path d="M148 104h9v16a4.5 4.5 0 0 1-9 0z"/>
         <rect x="14" y="150" width="172" height="5" rx="2.5" opacity=".6"/>
         <text x="100" y="62" ${TXT} font-size="16" letter-spacing="6" opacity=".7">${team.short}</text>`);
    }
  }
}

/* מוצר = קבוצה + עיצוב ("crest" הוא הסמל הראשי) */
const teamById = (id) => TEAMS.find((t) => t.id === id);
const designName = (design) => design === "crest" ? "סמל הקבוצה" : FAN_DESIGNS.find((d) => d.id === design).name;
const drawnSVG = (team, design, uid) =>
  design === "crest" ? stencilSVG({ ...team, id: uid || team.id }) : fanSVG(team, design, uid);

/* תמונות אמיתיות: אם קיים קובץ בתיקיית assets/stencils הוא מוצג במקום העיצוב המצויר.
   שמות קבצים: <מזהה קבוצה>.jpg לסמל (למשל mta.jpg), <מזהה>-<עיצוב>.jpg לאוהדים (mta-ultras.jpg, mta-flag.jpg, mta-graffiti.jpg).
   אפשר גם .png – האתר מנסה jpg ואחר כך png. */
const imageFile = (team, design) => `assets/stencils/${design === "crest" ? team.id : `${team.id}-${design}`}`;
window.photoFallback = (img) => {
  if (img.src.endsWith(".jpg")) img.src = img.src.replace(/\.jpg$/, ".png");
  else img.remove();
};
/* PHOTOS: null = עוד לא ידוע (לא טוענים), Map = רשימה מהשרת, "probe" = בלי שרת – מנסים לטעון */
let PHOTOS = null;
function photoTag(team, design) {
  const base = imageFile(team, design), alt = productName(team, design);
  if (PHOTOS === "probe")
    return `<img src="${base}.jpg" alt="${alt}" loading="lazy" onload="this.classList.add('is-loaded')" onerror="photoFallback(this)" />`;
  const file = PHOTOS && PHOTOS.get(base.split("/").pop());
  return file ? `<img src="assets/stencils/${file}" alt="${alt}" loading="lazy" onload="this.classList.add('is-loaded')" />` : "";
}
const productSVG = (team, design, uid) => `
  <span class="pimg">
    ${drawnSVG(team, design, uid)}
    ${photoTag(team, design)}
  </span>`;
const productName = (team, design) => design === "crest" ? team.name : `${team.name} – ${designName(design)}`;

/* =========================================================
   מצב (state) + שמירה מקומית
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = (n) => `₪${n.toLocaleString("he-IL")}`;
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const basePrice = (sizeId) => CONFIG.sizes.find((s) => s.id === sizeId).price;
/* מחיר לפריט אחרי הנחה (אם יש) – אותו חישוב כמו בשרת */
const priceOf = (sizeId, tid, d) => Math.round(basePrice(sizeId) * (100 - discountOf(tid, d)) / 100);
function priceHTML(t, design, sizeId = CONFIG.sizes[0].id) {
  const pct = discountOf(t.id, design);
  return pct ? `<s class="price__old">${money(basePrice(sizeId))}</s> ${money(priceOf(sizeId, t.id, design))}` : money(basePrice(sizeId));
}

let cart = [];
try { cart = JSON.parse(localStorage.getItem("stencil-cart")) || []; } catch { cart = []; }
cart = cart.filter((i) => teamById(i.id)).map((i) => ({ design: "crest", ...i }));
const saveCart = () => localStorage.setItem("stencil-cart", JSON.stringify(cart));

const filters = { league: "all", type: "all", q: "" };

/* =========================================================
   כרטיס מוצר (משמש גם בחנות וגם בדף קבוצה)
   ========================================================= */
function sizesHTML() {
  return `<div class="sizes" role="radiogroup" aria-label="בחירת גודל">
    ${CONFIG.sizes.map((s, j) => `
      <button class="size ${j === 0 ? "is-active" : ""}" data-size="${s.id}" role="radio" aria-checked="${j === 0}">
        ${s.label}<small>${s.dims}</small>
      </button>`).join("")}
  </div>`;
}

function cardHTML(t, design, i = 0, { showTeam = false } = {}) {
  const isCrest = design === "crest";
  const fan = FAN_DESIGNS.find((d) => d.id === design);
  return `
    <article class="card ${soldOut(t, design) ? "is-soldout" : ""}" data-id="${t.id}" data-design="${design}" style="animation-delay:${i * 40}ms">
      ${isCrest || showTeam ? `<a class="card__media" href="#team/${t.id}" aria-label="לכל השבלונות של ${t.name}">` : `<div class="card__media">`}
        ${soldOut(t, design) ? `<span class="card__tag card__tag--out">אזל מהמלאי</span>` : discountOf(t.id, design) ? `<span class="card__tag card__tag--sale">${discountOf(t.id, design)}%- הנחה</span>` : isCrest && tagOf(t) ? `<span class="card__tag">${tagOf(t)}</span>` : ""}
        ${productSVG(t, design)}
        ${isCrest || showTeam ? `<span class="card__more">לכל השבלונות ←</span>` : ""}
      ${isCrest || showTeam ? "</a>" : "</div>"}
      <div class="card__body">
        <div class="card__title ${isCrest || showTeam ? "" : "card__title--stack"}">
          ${isCrest || showTeam ? `<h3><a href="#team/${t.id}">${t.name}</a></h3>` : `<h3>${fan.name}</h3>`}
          <span class="card__city">${isCrest ? `${t.city} · ${LEAGUES[t.league]}` : showTeam ? `📣 ${fan.name}` : fan.desc}</span>
        </div>
        ${isCrest ? `<div class="colors" aria-label="צבעי הקבוצה">
          ${t.colors.map((c) => `<span style="background:${c}"></span>`).join("")}
        </div>` : ""}
        ${sizesHTML()}
        <div class="card__foot">
          <span class="price">${priceHTML(t, design)}</span>
          ${soldOut(t, design) ? `<button class="add-btn" disabled>אזל</button>` : `<button class="add-btn">הוספה לעגלה</button>`}
        </div>
      </div>
    </article>`;
}

/* =========================================================
   רינדור חנות
   ========================================================= */
function renderGrid() {
  const q = filters.q.trim().toLowerCase();
  const list = TEAMS.filter((t) => !teamHidden(t) &&
    (filters.league === "all" || t.league === filters.league) &&
    (!q || t.name.includes(q) || t.city.includes(q) || t.short.toLowerCase().includes(q))
  );

  // סדר התצוגה: לכל ליגה – סמלי קבוצות, ארגוני אוהדים, סמלי אוהדים
  const groups = [
    { id: "crest",   title: "סמלי הקבוצות",  designs: ["crest"] },
    { id: "orgs",    title: "ארגוני אוהדים", designs: FAN_DESIGNS.filter((d) => d.group === "orgs").map((d) => d.id) },
    { id: "symbols", title: "סמלי אוהדים",   designs: FAN_DESIGNS.filter((d) => d.group === "symbols").map((d) => d.id) },
  ].map((g) => ({ ...g, designs: g.designs.filter((d) => !designHidden(d)) }))
   .filter((g) => g.designs.length && (filters.type === "all" || filters.type === g.id));

  const custom = filters.type === "custom";
  $("#customPanel").hidden = !custom;
  $("#catalog").hidden = custom;
  if (custom) { $("#empty").hidden = true; return; }

  let total = 0;
  $("#catalog").innerHTML = Object.keys(LEAGUES).map((lg) => {
    const teams = list.filter((t) => t.league === lg);
    if (!teams.length) return "";
    const blocks = groups.map((g) => {
      // בכל קבוצת עיצובים: כל עיצוב לכל הקבוצות (כל הדגלים, אחר כך כל הגרפיטי)
      const items = g.designs.flatMap((d) => teams.map((t) => [t, d]));
      total += items.length;
      return `
        <div class="shop-group">
          <h4 class="shop-group__title">${g.title} <span>${items.length}</span></h4>
          <div class="grid">${items.map(([t, d], i) => cardHTML(t, d, Math.min(i, 8), { showTeam: true })).join("")}</div>
        </div>`;
    }).join("");
    return `<section class="league-block"><h3 class="league-block__title">${LEAGUES[lg]}</h3>${blocks}</section>`;
  }).join("");

  $("#empty").hidden = total > 0;
}

document.addEventListener("click", (e) => {
  const card = e.target.closest(".card[data-id]");
  if (!card) return;

  const sizeBtn = e.target.closest(".size");
  if (sizeBtn) {
    $$(".size", card).forEach((b) => {
      const on = b === sizeBtn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-checked", on);
    });
    $(".price", card).innerHTML = priceHTML(teamById(card.dataset.id), card.dataset.design, sizeBtn.dataset.size);
    return;
  }

  if (e.target.closest(".add-btn")) {
    const size = $(".size.is-active", card).dataset.size;
    addToCart(card.dataset.id, card.dataset.design, size);
  }
});

$$(".chips").forEach((group) => group.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  $$(".chip", group).forEach((c) => c.classList.toggle("is-active", c === chip));
  const key = group.dataset.filter;
  filters[key] = chip.dataset[key];
  renderGrid();
}));

$("#search").addEventListener("input", (e) => {
  filters.q = e.target.value;
  renderGrid();
});

/* =========================================================
   עיצוב אישי
   ========================================================= */
$("#customPrice").textContent = money(CONFIG.customPrice);
$("#customWa").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("מעוניין בעיצוב אישי")}`;

/* =========================================================
   עגלה
   ========================================================= */
function addToCart(id, design, size) {
  if (soldOut(teamById(id), design)) return toast("השבלונה הזו אזלה מהמלאי");
  const item = cart.find((i) => i.id === id && i.design === design && i.size === size);
  item ? item.qty++ : cart.push({ id, design, size, qty: 1 });
  saveCart();
  renderCart();
  toast(`✓ ${productName(teamById(id), design)} (${size}) נוספה לעגלה`);
  const badge = $("#cartCount");
  badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
}

function totals() {
  const subtotal = cart.reduce((s, i) => s + priceOf(i.size, i.id, i.design) * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const shipping = count === 0 || count >= CONFIG.freeShippingFromItems ? 0 : CONFIG.shippingCost;
  return { subtotal, shipping, total: subtotal + shipping, count };
}

function renderCart() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const badge = $("#cartCount");
  badge.textContent = count;
  badge.classList.toggle("is-visible", count > 0);

  const box = $("#cartItems");
  if (!cart.length) {
    box.innerHTML = `<div class="cart-empty"><div>🛒</div><p>העגלה עדיין ריקה</p><a href="#shop" class="btn btn--ghost" data-close>לחנות</a></div>`;
  } else {
    box.innerHTML = cart.map((i, idx) => {
      const t = teamById(i.id);
      return `
      <div class="line" data-idx="${idx}">
        <div class="line__img">${productSVG(t, i.design, `${t.id}-${i.design}-c${idx}`)}</div>
        <div>
          <div class="line__name">${productName(t, i.design)}</div>
          <div class="line__meta">גודל ${i.size} · ${money(priceOf(i.size, i.id, i.design))}${discountOf(i.id, i.design) ? ` (${discountOf(i.id, i.design)}%- הנחה)` : ""}</div>
          <div class="qty">
            <button data-act="inc" aria-label="הוסף">+</button>
            <span>${i.qty}</span>
            <button data-act="dec" aria-label="הפחת">−</button>
          </div>
        </div>
        <div class="line__side">
          <div class="line__price">${money(priceOf(i.size, i.id, i.design) * i.qty)}</div>
          <button class="line__remove" data-act="del">הסרה</button>
        </div>
      </div>`;
    }).join("");
  }

  const { subtotal, shipping, total } = totals();
  const need = CONFIG.freeShippingFromItems;
  const left = need - count;
  $("#shipText").textContent = count === 0
    ? `משלוח חינם בהזמנה של ${need} שבלונות ומעלה`
    : left > 0 ? `עוד ${left === 1 ? "שבלונה אחת" : `${left} שבלונות`} למשלוח חינם 🚚` : "מגיע לכם משלוח חינם! 🎉";
  $("#shipFill").style.width = `${Math.min(100, (count / need) * 100)}%`;
  $("#shipCost").textContent = shipping ? money(shipping) : "חינם";
  $("#cartTotal").textContent = money(total);
  $("#checkout").disabled = !cart.length;
  $("#checkout").style.opacity = cart.length ? 1 : 0.5;
}

$("#cartItems").addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) return closeCart();
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const idx = +btn.closest(".line").dataset.idx;
  const act = btn.dataset.act;
  if (act === "inc") cart[idx].qty++;
  if (act === "dec") cart[idx].qty--;
  if (act === "del" || cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
  renderCart();
});

/* פתיחה/סגירה של העגלה */
function openCart() {
  setDrawerView("cart");
  $("#drawer").classList.add("is-open");
  $("#drawer").setAttribute("aria-hidden", "false");
  $("#overlay").hidden = false;
  document.body.style.overflow = "hidden";
}
function closeCart() {
  $("#drawer").classList.remove("is-open");
  $("#drawer").setAttribute("aria-hidden", "true");
  $("#overlay").hidden = true;
  document.body.style.overflow = "";
}
$("#cartOpen").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => e.key === "Escape" && closeCart());

/* הזמנה: עם שרת – טופס הזמנה שנשמר במערכת; בלי שרת – הודעת וואטסאפ */
$("#checkout").addEventListener("click", () => {
  if (!cart.length) return;
  if (SERVER.on) return showCheckout();
  const { subtotal, shipping, total } = totals();
  const lines = cart.map((i) => {
    return `• ${productName(teamById(i.id), i.design)} – ${i.size} × ${i.qty} = ${money(priceOf(i.size, i.id, i.design) * i.qty)}`;
  });
  const msg = [
    "היי! אשמח להזמין שבלונות 🙌", "",
    ...lines, "",
    `סכום ביניים: ${money(subtotal)}`,
    `משלוח: ${shipping ? money(shipping) : "חינם"}`,
    `סה"כ לתשלום: ${money(total)}`, "",
    "שם מלא:", "כתובת למשלוח:",
  ].join("\n");
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
});

/* ---------- טופס הזמנה (מצב שרת) ---------- */
function setDrawerView(view) {
  $("#cartItems").hidden = view !== "cart";
  $(".drawer__foot").hidden = view !== "cart";
  $("#checkoutView").hidden = view === "cart";
  $(".drawer__head h3").textContent = { cart: "העגלה שלי", checkout: "פרטים להזמנה", done: "ההזמנה התקבלה" }[view];
}

function showCheckout() {
  const me = SERVER.me || {};
  const { subtotal, shipping, total, count } = totals();
  $("#checkoutView").innerHTML = `
    <form class="checkout" id="checkoutForm" novalidate>
      ${SERVER.me ? `<p class="checkout__hello">👋 היי ${esc(me.name)}, הפרטים שלך מולאו מהחשבון</p>`
        : `<div class="checkout__login">יש לך חשבון? <a href="account.html?next=checkout">התחברות</a> · או המשיכו כאורחים</div>`}
      <label class="field"><span>שם מלא</span><input name="name" autocomplete="name" required value="${esc(me.name || "")}" /></label>
      <label class="field"><span>טלפון</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required value="${esc(me.phone || "")}" /></label>
      <label class="field"><span>עיר</span><input name="city" autocomplete="address-level2" required value="${esc(me.city || "")}" /></label>
      <label class="field"><span>כתובת (רחוב, מספר, דירה)</span><input name="address" autocomplete="street-address" required value="${esc(me.address || "")}" /></label>
      <label class="field"><span>הערות (לא חובה)</span><textarea name="notes" rows="2"></textarea></label>
      <div class="checkout__summary">
        <div class="total-row"><span>${count} שבלונות</span><span>${money(subtotal)}</span></div>
        <div class="total-row"><span>משלוח</span><span>${shipping ? money(shipping) : "חינם"}</span></div>
        <div class="total-row total-row--big"><span>סה"כ</span><span>${money(total)}</span></div>
      </div>
      <p class="form-error" id="checkoutError" hidden></p>
      <button class="btn btn--primary btn--block" type="submit">אישור הזמנה</button>
      <button class="link-btn" type="button" id="backToCart">→ חזרה לעגלה</button>
    </form>`;
  setDrawerView("checkout");
  $("#backToCart").addEventListener("click", () => setDrawerView("cart"));
  $("#checkoutForm").addEventListener("submit", submitOrder);
}

async function submitOrder(e) {
  e.preventDefault();
  const form = e.target, btn = form.querySelector("[type=submit]");
  const data = Object.fromEntries(new FormData(form));
  btn.disabled = true; btn.textContent = "שולח...";
  try {
    const { order } = await api("/api/orders", {
      method: "POST",
      body: { ...data, items: cart.map((i) => ({ teamId: i.id, design: i.design, size: i.size, qty: i.qty })) },
    });
    cart = []; saveCart(); renderCart();
    showOrderDone(order);
  } catch (err) {
    $("#checkoutError").textContent = err.message;
    $("#checkoutError").hidden = false;
    btn.disabled = false; btn.textContent = "אישור הזמנה";
  }
}

function showOrderDone(order) {
  const msg = [
    `היי! ביצעתי הזמנה באתר 🙌`, `מספר הזמנה: #${order.number}`, "",
    ...order.items.map((i) => `• ${i.name} – ${i.size} × ${i.qty}`), "",
    `סה"כ לתשלום: ${money(order.total)}`,
  ].join("\n");
  $("#checkoutView").innerHTML = `
    <div class="order-done">
      <div class="order-done__icon">✓</div>
      <h3>תודה, ${esc(order.name)}!</h3>
      <p>מספר ההזמנה שלך</p>
      <div class="order-done__num">#${order.number}</div>
      <p class="muted">סה"כ ${money(order.total)} · נחזור אליך בוואטסאפ לתיאום תשלום ומשלוח.</p>
      <a class="btn btn--whatsapp btn--block" target="_blank" rel="noopener"
         href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}">💬 שליחת ההזמנה בוואטסאפ</a>
      ${SERVER.me ? `<a class="btn btn--ghost btn--block" href="account.html">להזמנות שלי</a>`
        : `<a class="btn btn--ghost btn--block" href="account.html?register=1&phone=${encodeURIComponent(order.phone)}">פתיחת חשבון למעקב אחרי ההזמנה</a>`}
    </div>`;
  setDrawerView("done");
}

/* =========================================================
   כללי
   ========================================================= */
let toastTimer;
function toast(text, ms = 2200) {
  const el = $("#toast");
  el.textContent = text;
  el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), ms);
}

/* תפריט מובייל */
const menuBtn = $("#menuBtn");
menuBtn.addEventListener("click", () => {
  const open = menuBtn.getAttribute("aria-expanded") !== "true";
  menuBtn.setAttribute("aria-expanded", open);
  $("#nav").classList.toggle("is-open", open);
});
$$("#nav a").forEach((a) => a.addEventListener("click", () => {
  menuBtn.setAttribute("aria-expanded", "false");
  $("#nav").classList.remove("is-open");
}));

/* =========================================================
   דף קבוצה  (#team/<id>)
   ========================================================= */
function renderTeamPage(t) {
  const others = TEAMS.filter((x) => x.league === t.league && x.id !== t.id && !teamHidden(x));
  $("#teamPage").innerHTML = `
    <div class="container">
      <a href="#shop" class="back-link">→ חזרה לכל הקבוצות</a>

      <div class="team-hero">
        <div class="team-hero__art">${productSVG(t, "crest", t.id + "-big")}</div>
        <div class="team-hero__info card" data-id="${t.id}" data-design="crest">
          <span class="pill">${LEAGUES[t.league]} · ${t.city}</span>
          <h1>${t.name}</h1>
          <p class="muted">שבלונת סמל הקבוצה, חתוכה בלייזר מפוליפרופילן עמיד – לקיר, לחולצה, לדגל או לכרזה.</p>
          <div class="colors" aria-label="צבעי הקבוצה">
            ${t.colors.map((c) => `<span style="background:${c}"></span>`).join("")}
          </div>
          ${sizesHTML()}
          <div class="card__foot">
            <span class="price">${priceHTML(t, "crest")}</span>
            <button class="add-btn">הוספה לעגלה</button>
          </div>
        </div>
      </div>

      <section class="fan-section">
        <div class="section__head">
          <span class="pill">📣 ארגון האוהדים</span>
          <h2>עוד שבלונות של ארגון האוהדים</h2>
          <p>עיצובים ליציע, לכרזות ולקירות – בצבעים של ${t.name}.</p>
        </div>
        <div class="grid">${FAN_DESIGNS.filter((d) => !designHidden(d.id)).map((d, i) => cardHTML(t, d.id, i)).join("")}</div>
        <div class="custom-cta">
          <div>
            <h3>רוצים עיצוב מיוחד לארגון?</h3>
            <p class="muted">שם הארגון, שיר יציע או תאריך היסטורי – נכין שבלונה בהתאמה אישית.</p>
          </div>
          <a class="btn btn--primary" href="#custom/${t.id}">✏️ לעיצוב אישי</a>
        </div>
      </section>

      <section class="fan-section">
        <div class="section__head"><h2>קבוצות נוספות ב${LEAGUES[t.league]}</h2></div>
        <div class="team-strip">
          ${others.map((o) => `<a href="#team/${o.id}" class="team-strip__item">${productSVG(o, "crest", o.id + "-strip")}<span>${o.name}</span></a>`).join("")}
        </div>
      </section>
    </div>`;
  document.title = `${t.name} | שבלונות זהב`;
}

const HOME_TITLE = document.title;
function route() {
  const m = location.hash.match(/^#team\/(\w+)/);
  const team = m && teamById(m[1]) && !teamHidden(teamById(m[1])) ? teamById(m[1]) : null;
  $("#home").hidden = !!team;
  $("#teamPage").hidden = !team;
  closeCart();
  if (team) {
    renderTeamPage(team);
    window.scrollTo(0, 0);
  } else {
    document.title = HOME_TITLE;
    const custom = location.hash.match(/^#custom(?:\/(\w+))?/);
    if (custom) return openCustom(custom[1]);
    const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
}
window.addEventListener("hashchange", route);

/* פתיחת חלונית העיצוב האישי בדף הבית (#custom או #custom/<קבוצה>) */
function openCustom(teamId) {
  const chip = $('.chip[data-type="custom"]');
  $$(".chip", chip.parentElement).forEach((c) => c.classList.toggle("is-active", c === chip));
  filters.type = "custom";
  renderGrid();
  $("#shop").scrollIntoView();
}

/* סרטוני AI בראש הדף – מתנגנים אחד אחרי השני בלולאה.
   קבצים שלא קיימים מדולגים; אם אין אף אחד – מוצג מקום שמור */
function playlist(video, box, files) {
  let i = 0, fails = 0;
  const load = () => { video.src = files[i]; };
  video.addEventListener("error", () => {
    if (++fails >= files.length) return video.removeAttribute("src");
    i = (i + 1) % files.length; load();
  });
  video.addEventListener("loadeddata", () => {
    fails = 0;
    box.classList.add("has-video");
    video.play().catch(() => {});
  });
  video.addEventListener("ended", () => { i = (i + 1) % files.length; load(); });
  if (files.length) load();
}
playlist($("#heroVideo"), $("#heroVideoBox"), CONFIG.heroVideos);

/* סרטון – מוצג רק אם הקובץ קיים */
const promo = $("#promoVideo");
promo.addEventListener("loadeddata", () => $("#videoBox").classList.add("has-video"));
promo.addEventListener("error", () => promo.removeAttribute("src"));

$("#waContact").href = `https://wa.me/${CONFIG.whatsapp}`;
$("#year").textContent = new Date().getFullYear();

renderGrid();
renderCart();
route();

/* טעינת הגדרות מהשרת (מחירים, מלאי) ומצב התחברות */
async function connectServer() {
  try {
    const settings = await api("/api/settings");
    SERVER.on = true;
    SERVER.settings = settings;
    CONFIG.sizes.forEach((s) => (s.price = settings.price));
    Object.assign(CONFIG, {
      customPrice: settings.customPrice, shippingCost: settings.shippingCost,
      freeShippingFromItems: settings.freeShippingFromItems,
    });
    try { SERVER.me = (await api("/api/me")).customer; } catch { SERVER.me = null; }
    const { files } = await api("/api/photos");
    PHOTOS = new Map(files.map((f) => [f.replace(/\.\w+$/, ""), f]));
  } catch {
    // אין שרת (למשל GitHub Pages) – ממשיכים במצב וואטסאפ, ותמונות נטענות בניסיון
    PHOTOS = "probe";
    renderGrid(); renderCart(); route();
    return;
  }
  // הסרת פריטים שכבר לא זמינים מהעגלה
  cart = cart.filter((i) => { const t = teamById(i.id); return !teamHidden(t) && !designHidden(i.design) && !soldOut(t, i.design); });
  saveCart();
  const acc = $("#accountLink");
  acc.hidden = false;
  if (SERVER.me) { acc.classList.add("is-in"); acc.title = `מחובר/ת: ${SERVER.me.name}`; }
  $("#customPrice").textContent = money(CONFIG.customPrice);
  $$(".hero__perks li")[0].textContent = `🚚 משלוח חינם מ-${CONFIG.freeShippingFromItems} שבלונות`;
  renderGrid(); renderCart(); route();
  if (new URLSearchParams(location.search).get("checkout") && cart.length) { openCart(); showCheckout(); }
}
connectServer();
