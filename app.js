/* =========================================================
   הגדרות – לעדכן כאן מספר וואטסאפ, מחירים ומשלוח
   ========================================================= */
const CONFIG = {
  whatsapp: "972500000000", // מספר בפורמט בינלאומי, בלי + ובלי 0 בהתחלה
  freeShippingFromItems: 3, // משלוח חינם מכמות זו של שבלונות
  customPrice: 110, // מחיר עיצוב אישי
  // סרטוני AI לראש הדף – לשים את הקבצים בתיקיית assets
  heroVideos: ["assets/hero-1.mp4", "assets/hero-2.mp4", "assets/hero-3.mp4"],
  shippingCost: 40,
  sizes: [
    { id: "A4", label: "A4", dims: "21×30 ס\"מ", price: 90 },
    { id: "A3", label: "A3", dims: "30×42 ס\"מ", price: 90 },
    { id: "A2", label: "A2", dims: "42×60 ס\"מ", price: 90 },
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
const FAN_DESIGNS = [
  { id: "ultras", group: "orgs", name: "סמל ארגון האוהדים", desc: "מגן משושה עם כיתוב ULTRAS – קלאסיקה ליציע." },
  { id: "flag",   group: "symbols", name: "דגל אוהדים",          desc: "דגל מתנופף עם קיצור הקבוצה – לקיר או לחולצה." },
  { id: "graffiti", group: "symbols", name: "גרפיטי שם הקבוצה",   desc: "שם הקבוצה בכתב רחוב עם טפטופי צבע." },
];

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
const productSVG = (team, design, uid) => `
  <span class="pimg">
    ${drawnSVG(team, design, uid)}
    <img src="${imageFile(team, design)}.jpg" alt="${productName(team, design)}" loading="lazy"
         onload="this.classList.add('is-loaded')" onerror="photoFallback(this)" />
  </span>`;
const productName = (team, design) => design === "crest" ? team.name : `${team.name} – ${designName(design)}`;

/* =========================================================
   מצב (state) + שמירה מקומית
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = (n) => `₪${n.toLocaleString("he-IL")}`;
const priceOf = (sizeId) => CONFIG.sizes.find((s) => s.id === sizeId).price;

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
    <article class="card" data-id="${t.id}" data-design="${design}" style="animation-delay:${i * 40}ms">
      ${isCrest || showTeam ? `<a class="card__media" href="#team/${t.id}" aria-label="לכל השבלונות של ${t.name}">` : `<div class="card__media">`}
        ${isCrest && t.tag ? `<span class="card__tag">${t.tag}</span>` : ""}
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
          <span class="price">${money(CONFIG.sizes[0].price)}</span>
          <button class="add-btn">הוספה לעגלה</button>
        </div>
      </div>
    </article>`;
}

/* =========================================================
   רינדור חנות
   ========================================================= */
function renderGrid() {
  const q = filters.q.trim().toLowerCase();
  const list = TEAMS.filter((t) =>
    (filters.league === "all" || t.league === filters.league) &&
    (!q || t.name.includes(q) || t.city.includes(q) || t.short.toLowerCase().includes(q))
  );

  // סדר התצוגה: לכל ליגה – סמלי קבוצות, ארגוני אוהדים, סמלי אוהדים
  const groups = [
    { id: "crest",   title: "סמלי הקבוצות",  designs: ["crest"] },
    { id: "orgs",    title: "ארגוני אוהדים", designs: FAN_DESIGNS.filter((d) => d.group === "orgs").map((d) => d.id) },
    { id: "symbols", title: "סמלי אוהדים",   designs: FAN_DESIGNS.filter((d) => d.group === "symbols").map((d) => d.id) },
  ].filter((g) => filters.type === "all" || filters.type === g.id);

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
    $(".price", card).textContent = money(priceOf(sizeBtn.dataset.size));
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
const customState = { size: CONFIG.sizes[0].id, file: null, team: null };

$("#cSize").innerHTML = CONFIG.sizes.map((s, j) =>
  `<button type="button" class="size ${j === 0 ? "is-active" : ""}" data-size="${s.id}">${s.label}<small>${s.dims}</small></button>`).join("");
$("#cSize").addEventListener("click", (e) => {
  const b = e.target.closest(".size"); if (!b) return;
  $$("#cSize .size").forEach((x) => x.classList.toggle("is-active", x === b));
  customState.size = b.dataset.size;
});

/* צירוף תמונה */
function setCustomFile(file) {
  if (file && !file.type.startsWith("image/")) return toast("אפשר לצרף רק קובץ תמונה");
  customState.file = file || null;
  const img = $("#cPreviewImg");
  if (img.src) URL.revokeObjectURL(img.src);
  if (file) img.src = URL.createObjectURL(file); else img.removeAttribute("src");
  img.hidden = !file;
  $("#uploadEmpty").hidden = !!file;
  $("#cClearImg").hidden = !file;
  $("#uploadBox").classList.toggle("has-file", !!file);
  $("#cFileName").textContent = file ? file.name : "בחירת תמונה";
}
$("#cFile").addEventListener("change", (e) => setCustomFile(e.target.files[0]));
$("#cClearImg").addEventListener("click", () => { $("#cFile").value = ""; setCustomFile(null); });
const uploadBox = $("#uploadBox");
["dragenter", "dragover"].forEach((ev) => uploadBox.addEventListener(ev, (e) => { e.preventDefault(); uploadBox.classList.add("is-drag"); }));
["dragleave", "drop"].forEach((ev) => uploadBox.addEventListener(ev, () => uploadBox.classList.remove("is-drag")));
uploadBox.addEventListener("drop", (e) => { e.preventDefault(); setCustomFile(e.dataTransfer.files[0]); });

/* שליחה: בטלפון – שיתוף ישיר לוואטסאפ עם התמונה; במחשב – פתיחת וואטסאפ והתמונה מצורפת ידנית */
$("#customForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const { file, size, team } = customState;
  if (!file) { toast("צרפו תמונה לעיצוב 📷"); return uploadBox.scrollIntoView({ block: "center" }); }
  const notes = $("#cNotes").value.trim();
  const msg = [
    "היי! אשמח להזמין שבלונה בעיצוב אישי ✏️", "",
    team ? `קבוצה: ${team.name}` : null,
    `גודל: ${size}`,
    `מחיר: ${money(CONFIG.customPrice)}`,
    notes ? `הערות: ${notes}` : null,
    "", "📷 התמונה מצורפת",
  ].filter((line) => line !== null).join("\n");

  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], text: msg }); return; }
    catch (err) { if (err.name === "AbortError") return; }
  }
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
  toast("נפתח וואטסאפ – צרפו שם את התמונה 📎");
});
$("#customPrice").textContent = money(CONFIG.customPrice);

/* =========================================================
   עגלה
   ========================================================= */
function addToCart(id, design, size) {
  const item = cart.find((i) => i.id === id && i.design === design && i.size === size);
  item ? item.qty++ : cart.push({ id, design, size, qty: 1 });
  saveCart();
  renderCart();
  toast(`✓ ${productName(teamById(id), design)} (${size}) נוספה לעגלה`);
  const badge = $("#cartCount");
  badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
}

function totals() {
  const subtotal = cart.reduce((s, i) => s + priceOf(i.size) * i.qty, 0);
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
    return `• ${productName(teamById(i.id), i.design)} – ${i.size} × ${i.qty} = ${money(priceOf(i.size) * i.qty)}`;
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

/* =========================================================
   דף קבוצה  (#team/<id>)
   ========================================================= */
function renderTeamPage(t) {
  const others = TEAMS.filter((x) => x.league === t.league && x.id !== t.id);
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
            <span class="price">${money(CONFIG.sizes[0].price)}</span>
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
        <div class="grid">${FAN_DESIGNS.map((d, i) => cardHTML(t, d.id, i)).join("")}</div>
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
  const team = m && teamById(m[1]);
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
  customState.team = teamById(teamId) || null;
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
