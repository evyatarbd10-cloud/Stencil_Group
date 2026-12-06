/* =========================================================
   הגדרות – לעדכן כאן מספר וואטסאפ, מחירים ומשלוח
   ========================================================= */
const CONFIG = {
  whatsapp: "972500000000", // מספר בפורמט בינלאומי, בלי + ובלי 0 בהתחלה
  freeShippingFrom: 199,
  shippingCost: 25,
  sizes: [
    { id: "A4", label: "A4", dims: "21×30 ס\"מ", price: 39 },
    { id: "A3", label: "A3", dims: "30×42 ס\"מ", price: 59 },
    { id: "A2", label: "A2", dims: "42×60 ס\"מ", price: 89 },
  ],
};

const LEAGUES = { premier: "ליגת העל", leumit: "ליגה לאומית" };

/* shape: shield | circle | star | diamond — לגיוון העיצובים */
const TEAMS = [
  // ליגת העל 2026/27
  { id: "mta", name: "מכבי תל אביב", short: "MTA", city: "תל אביב", region: "center", league: "premier", colors: ["#f5c400", "#1d3a8a"], shape: "shield", tag: "רב מכר" },
  { id: "hta", name: "הפועל תל אביב", short: "HTA", city: "תל אביב", region: "center", league: "premier", colors: ["#e30613", "#ffffff"], shape: "circle", tag: "רב מכר" },
  { id: "mhf", name: "מכבי חיפה", short: "MHF", city: "חיפה", region: "north", league: "premier", colors: ["#00843d", "#ffffff"], shape: "star" },
  { id: "hbs", name: "הפועל באר שבע", short: "HBS", city: "באר שבע", region: "south", league: "premier", colors: ["#d71920", "#ffffff"], shape: "diamond", tag: "רב מכר" },
  { id: "bjr", name: "בית\"ר ירושלים", short: "BJR", city: "ירושלים", region: "jerusalem", league: "premier", colors: ["#f6d000", "#111111"], shape: "shield" },
  { id: "hhf", name: "הפועל חיפה", short: "HHF", city: "חיפה", region: "north", league: "premier", colors: ["#e2231a", "#0b2545"], shape: "circle" },
  { id: "mnt", name: "מכבי נתניה", short: "MNT", city: "נתניה", region: "center", league: "premier", colors: ["#ffd200", "#000000"], shape: "star" },
  { id: "bsk", name: "בני סכנין", short: "BSK", city: "סכנין", region: "north", league: "premier", colors: ["#c8102e", "#ffffff"], shape: "diamond" },
  { id: "hjr", name: "הפועל ירושלים", short: "HJR", city: "ירושלים", region: "jerusalem", league: "premier", colors: ["#d0021b", "#1a1a1a"], shape: "shield" },
  { id: "iks", name: "עירוני קריית שמונה", short: "IKS", city: "קריית שמונה", region: "north", league: "premier", colors: ["#1565c0", "#ffffff"], shape: "circle" },
  { id: "hpt", name: "הפועל פתח תקווה", short: "HPT", city: "פתח תקווה", region: "center", league: "premier", colors: ["#0047ab", "#ffffff"], shape: "star" },
  { id: "mpt", name: "מכבי פתח תקווה", short: "MPT", city: "פתח תקווה", region: "center", league: "premier", colors: ["#1e88e5", "#ffffff"], shape: "diamond", tag: "עלתה ליגה" },
  { id: "hrg", name: "הפועל רמת גן", short: "HRG", city: "רמת גן", region: "center", league: "premier", colors: ["#e53935", "#ffffff"], shape: "shield", tag: "עלתה ליגה" },
  { id: "itb", name: "עירוני טבריה", short: "ITB", city: "טבריה", region: "north", league: "premier", colors: ["#0096d6", "#ffffff"], shape: "circle" },
  // ליגה לאומית 2026/27
  { id: "bny", name: "בני יהודה תל אביב", short: "BNY", city: "תל אביב", region: "center", league: "leumit", colors: ["#f57c00", "#000000"], shape: "circle" },
  { id: "fca", name: "מ.ס. אשדוד", short: "FCA", city: "אשדוד", region: "south", league: "leumit", colors: ["#ffcc00", "#c8102e"], shape: "star" },
  { id: "kfq", name: "כפר קאסם", short: "KFQ", city: "כפר קאסם", region: "center", league: "leumit", colors: ["#2e7d32", "#ffffff"], shape: "diamond" },
  { id: "kym", name: "קריית ים", short: "KYM", city: "קריית ים", region: "north", league: "leumit", colors: ["#00897b", "#ffffff"], shape: "shield" },
  { id: "hac", name: "הפועל עכו", short: "HAC", city: "עכו", region: "north", league: "leumit", colors: ["#e53935", "#ffffff"], shape: "circle" },
  { id: "haf", name: "הפועל עפולה", short: "HAF", city: "עפולה", region: "north", league: "leumit", colors: ["#d32f2f", "#ffffff"], shape: "star" },
  { id: "hks", name: "הפועל כפר סבא", short: "HKS", city: "כפר סבא", region: "center", league: "leumit", colors: ["#43a047", "#ffffff"], shape: "diamond" },
  { id: "hkh", name: "הפועל כפר שלם", short: "HKH", city: "תל אביב", region: "center", league: "leumit", colors: ["#c62828", "#ffffff"], shape: "shield" },
  { id: "hra", name: "הפועל רעננה", short: "HRA", city: "רעננה", region: "center", league: "leumit", colors: ["#e53935", "#ffffff"], shape: "circle" },
  { id: "hrl", name: "הפועל ראשון לציון", short: "HRL", city: "ראשון לציון", region: "center", league: "leumit", colors: ["#ef5350", "#ffffff"], shape: "star" },
  { id: "imd", name: "עירוני מודיעין", short: "IMD", city: "מודיעין", region: "center", league: "leumit", colors: ["#29b6f6", "#ffffff"], shape: "diamond" },
  { id: "man", name: "מכבי אחי נצרת", short: "MAN", city: "נצרת", region: "north", league: "leumit", colors: ["#1e88e5", "#ffffff"], shape: "shield" },
  { id: "mbr", name: "מכבי בני ריינה", short: "MBR", city: "ריינה", region: "north", league: "leumit", colors: ["#0b8f5f", "#f5c400"], shape: "circle", tag: "ירדה ליגה" },
  { id: "mhz", name: "מכבי הרצליה", short: "MHZ", city: "הרצליה", region: "center", league: "leumit", colors: ["#fdd835", "#1565c0"], shape: "star" },
  { id: "mkg", name: "מכבי קריית גת", short: "MKG", city: "קריית גת", region: "south", league: "leumit", colors: ["#fbc02d", "#1565c0"], shape: "diamond" },
  { id: "mjf", name: "מכבי יפו", short: "MJF", city: "יפו", region: "center", league: "leumit", colors: ["#1976d2", "#ffffff"], shape: "shield" },
];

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
  return `
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="שבלונה ${team.name}">
    <defs>
      <mask id="m-${uid}">
        <rect width="200" height="200" fill="#fff"/>
        <g fill="#000">${shapePath(team.shape).replace(/<(\w+)/, '<$1 transform="translate(100 100) scale(.78) translate(-100 -100)"')}</g>
        <text x="100" y="${fs.y}" text-anchor="middle" font-family="Heebo, Arial, sans-serif" font-weight="900" font-size="${fs.size}" fill="#fff" letter-spacing="1">${team.short}</text>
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
   מצב (state) + שמירה מקומית
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = (n) => `₪${n.toLocaleString("he-IL")}`;
const priceOf = (sizeId) => CONFIG.sizes.find((s) => s.id === sizeId).price;

let cart = [];
try { cart = JSON.parse(localStorage.getItem("stencil-cart")) || []; } catch { cart = []; }
const saveCart = () => localStorage.setItem("stencil-cart", JSON.stringify(cart));

const filters = { league: "all", region: "all", q: "" };

/* =========================================================
   רינדור חנות
   ========================================================= */
function renderGrid() {
  const q = filters.q.trim().toLowerCase();
  const list = TEAMS.filter((t) =>
    (filters.league === "all" || t.league === filters.league) &&
    (filters.region === "all" || t.region === filters.region) &&
    (!q || t.name.includes(q) || t.city.includes(q) || t.short.toLowerCase().includes(q))
  );

  $("#grid").innerHTML = list.map((t, i) => `
    <article class="card" data-id="${t.id}" style="animation-delay:${i * 40}ms">
      <div class="card__media">
        ${t.tag ? `<span class="card__tag">${t.tag}</span>` : ""}
        ${stencilSVG(t)}
      </div>
      <div class="card__body">
        <div class="card__title">
          <h3>${t.name}</h3>
          <span class="card__city">${t.city} · ${LEAGUES[t.league]}</span>
        </div>
        <div class="colors" aria-label="צבעי הקבוצה">
          ${t.colors.map((c) => `<span style="background:${c}"></span>`).join("")}
        </div>
        <div class="sizes" role="radiogroup" aria-label="בחירת גודל">
          ${CONFIG.sizes.map((s, j) => `
            <button class="size ${j === 0 ? "is-active" : ""}" data-size="${s.id}" role="radio" aria-checked="${j === 0}">
              ${s.label}<small>${s.dims}</small>
            </button>`).join("")}
        </div>
        <div class="card__foot">
          <span class="price">${money(CONFIG.sizes[0].price)}</span>
          <button class="add-btn">הוספה לעגלה</button>
        </div>
      </div>
    </article>`).join("");

  $("#empty").hidden = list.length > 0;
}

$("#grid").addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;

  const sizeBtn = e.target.closest(".size");
  if (sizeBtn) {
    $$(".size", card).forEach((b) => {
      const on = b === sizeBtn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-checked", on);
    });
    $(".price", card).textContent = money(priceOf(sizeBtn.dataset.size));
    return;
  }

  if (e.target.closest(".add-btn")) {
    const size = $(".size.is-active", card).dataset.size;
    addToCart(card.dataset.id, size);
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
   עגלה
   ========================================================= */
function addToCart(id, size) {
  const item = cart.find((i) => i.id === id && i.size === size);
  item ? item.qty++ : cart.push({ id, size, qty: 1 });
  saveCart();
  renderCart();
  const team = TEAMS.find((t) => t.id === id);
  toast(`✓ ${team.name} (${size}) נוספה לעגלה`);
  const badge = $("#cartCount");
  badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
}

function totals() {
  const subtotal = cart.reduce((s, i) => s + priceOf(i.size) * i.qty, 0);
  const shipping = subtotal === 0 || subtotal >= CONFIG.freeShippingFrom ? 0 : CONFIG.shippingCost;
  return { subtotal, shipping, total: subtotal + shipping };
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
      const t = TEAMS.find((x) => x.id === i.id);
      return `
      <div class="line" data-idx="${idx}">
        <div class="line__img">${stencilSVG({ ...t, id: t.id + "-c" + idx })}</div>
        <div>
          <div class="line__name">${t.name}</div>
          <div class="line__meta">גודל ${i.size} · ${money(priceOf(i.size))}</div>
          <div class="qty">
            <button data-act="inc" aria-label="הוסף">+</button>
            <span>${i.qty}</span>
            <button data-act="dec" aria-label="הפחת">−</button>
          </div>
        </div>
        <div class="line__side">
          <div class="line__price">${money(priceOf(i.size) * i.qty)}</div>
          <button class="line__remove" data-act="del">הסרה</button>
        </div>
      </div>`;
    }).join("");
  }

  const { subtotal, shipping, total } = totals();
  const left = CONFIG.freeShippingFrom - subtotal;
  $("#shipText").textContent = subtotal === 0
    ? `משלוח חינם בהזמנה מעל ${money(CONFIG.freeShippingFrom)}`
    : left > 0 ? `עוד ${money(left)} למשלוח חינם 🚚` : "מגיע לכם משלוח חינם! 🎉";
  $("#shipFill").style.width = `${Math.min(100, (subtotal / CONFIG.freeShippingFrom) * 100)}%`;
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

/* הזמנה בוואטסאפ */
$("#checkout").addEventListener("click", () => {
  if (!cart.length) return;
  const { subtotal, shipping, total } = totals();
  const lines = cart.map((i) => {
    const t = TEAMS.find((x) => x.id === i.id);
    return `• ${t.name} – ${i.size} × ${i.qty} = ${money(priceOf(i.size) * i.qty)}`;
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

/* =========================================================
   כללי
   ========================================================= */
let toastTimer;
function toast(text) {
  const el = $("#toast");
  el.textContent = text;
  el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 2200);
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

/* כרטיסי ה-Hero */
["mta", "hbs", "mhf"].forEach((id, i) => {
  const t = TEAMS.find((x) => x.id === id);
  $(`#heroCard${i + 1}`).innerHTML = stencilSVG({ ...t, id: t.id + "-hero" });
});

/* סרטון – מוצג רק אם הקובץ קיים */
const promo = $("#promoVideo");
promo.addEventListener("loadeddata", () => $("#videoBox").classList.add("has-video"));
promo.addEventListener("error", () => promo.removeAttribute("src"));

$("#waContact").href = `https://wa.me/${CONFIG.whatsapp}`;
$("#year").textContent = new Date().getFullYear();

renderGrid();
renderCart();
