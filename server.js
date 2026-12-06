/* =========================================================
   שרת שבלונות זהב – ללא תלויות חיצוניות (Node 20+)
   - מגיש את קבצי האתר
   - API ללקוחות: הרשמה, התחברות, פרופיל, הזמנות
   - API למנהל: הזמנות, לקוחות, סטטיסטיקות, מחירים ומוצרים

   משתני סביבה:
   PORT            – פורט (Railway מגדיר לבד)
   ADMIN_PASSWORD  – סיסמת עמוד המנהל (חובה כדי להיכנס למנהל)
   DATA_DIR        – תיקייה לשמירת הנתונים (ב-Railway: נתיב ה-Volume, למשל /data)
   ========================================================= */
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const CATALOG = require("./catalog.js");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const DATA_DIR = process.env.DATA_DIR || process.env.RAILWAY_VOLUME_MOUNT_PATH || path.join(ROOT, "data");
const DB_FILE = path.join(DATA_DIR, "db.json");
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";
const SESSION_DAYS = 30;

/* ---------------- מסד נתונים (קובץ JSON) ---------------- */
const EMPTY_DB = () => ({
  seq: 1000,
  customers: [],
  sessions: [],
  orders: [],
  settings: {
    ...CATALOG.DEFAULTS,
    hiddenTeams: [],   // קבוצות שלא מוצגות באתר
    soldOut: [],       // "teamId" (כל השבלונות של הקבוצה) או "teamId:design"
    hiddenDesigns: [], // עיצובי אוהדים שלא מוצגים
    tags: {},          // teamId -> תגית ("רב מכר", "חדש"...)
    discounts: {},     // "teamId:design" -> אחוז הנחה (1-90)
  },
});

fs.mkdirSync(DATA_DIR, { recursive: true });
let db;
try {
  db = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  const fresh = EMPTY_DB();
  for (const k of Object.keys(fresh)) if (db[k] === undefined) db[k] = fresh[k];
  db.settings = { ...fresh.settings, ...db.settings };
} catch {
  db = EMPTY_DB();
  // תגיות התחלתיות מהקטלוג
  for (const t of CATALOG.TEAMS) if (t.tag) db.settings.tags[t.id] = t.tag;
}

let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const tmp = DB_FILE + ".tmp";
    fs.writeFileSync(tmp, JSON.stringify(db, null, 1));
    fs.renameSync(tmp, DB_FILE);
  }, 50);
}
save();

/* ---------------- עזרים ---------------- */
const now = () => new Date().toISOString();
const newId = () => crypto.randomBytes(9).toString("base64url");
const teamById = (id) => CATALOG.TEAMS.find((t) => t.id === id);

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return { salt, hash };
}
function checkPassword(password, salt, hash) {
  const test = crypto.scryptSync(password, salt, 64);
  return crypto.timingSafeEqual(test, Buffer.from(hash, "hex"));
}
function safeEqual(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

// טלפון ישראלי: ספרות בלבד, 972 -> 0
function normPhone(p) {
  let d = String(p || "").replace(/\D/g, "");
  if (d.startsWith("972")) d = "0" + d.slice(3);
  return d;
}
const validPhone = (p) => /^0\d{8,9}$/.test(p);
const str = (v, max = 200) => String(v ?? "").trim().slice(0, max);

function publicCustomer(c) {
  const { passHash, salt, ...rest } = c;
  return rest;
}

/* ---------------- הגבלת ניסיונות התחברות ---------------- */
const attempts = new Map(); // key -> {n, until}
function tooMany(key) {
  const a = attempts.get(key);
  return a && a.n >= 8 && a.until > Date.now();
}
function failed(key) {
  const a = attempts.get(key) || { n: 0, until: 0 };
  a.n++; a.until = Date.now() + 15 * 60 * 1000;
  attempts.set(key, a);
}

/* ---------------- סשנים (עוגיות) ---------------- */
function parseCookies(req) {
  const out = {};
  for (const part of (req.headers.cookie || "").split(";")) {
    const i = part.indexOf("=");
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}
function isHttps(req) {
  return req.headers["x-forwarded-proto"] === "https" || req.socket.encrypted;
}
function setCookie(req, res, name, value, maxAgeSec) {
  const parts = [`${name}=${encodeURIComponent(value)}`, "Path=/", "HttpOnly", "SameSite=Lax", `Max-Age=${maxAgeSec}`];
  if (isHttps(req)) parts.push("Secure");
  const prev = res.getHeader("Set-Cookie") || [];
  res.setHeader("Set-Cookie", [...prev, parts.join("; ")]);
}
function createSession(req, res, type, customerId = null) {
  const token = crypto.randomBytes(32).toString("hex");
  db.sessions.push({ token, type, customerId, expires: Date.now() + SESSION_DAYS * 864e5 });
  save();
  setCookie(req, res, type === "admin" ? "admin_session" : "session", token, SESSION_DAYS * 86400);
}
function getSession(req, type) {
  const token = parseCookies(req)[type === "admin" ? "admin_session" : "session"];
  if (!token) return null;
  const s = db.sessions.find((x) => x.token === token && x.type === type);
  if (!s || s.expires < Date.now()) return null;
  return s;
}
function endSession(req, res, type) {
  const name = type === "admin" ? "admin_session" : "session";
  const token = parseCookies(req)[name];
  db.sessions = db.sessions.filter((x) => x.token !== token && x.expires > Date.now());
  save();
  setCookie(req, res, name, "", 0);
}
const currentCustomer = (req) => {
  const s = getSession(req, "customer");
  return s && db.customers.find((c) => c.id === s.customerId);
};

/* ---------------- תגובות ---------------- */
function json(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(body);
}
const fail = (res, status, error) => json(res, status, { error });

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > 200_000) { reject(new Error("too large")); req.destroy(); }
      else chunks.push(c);
    });
    req.on("end", () => {
      try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString("utf8")) : {}); }
      catch { reject(new Error("bad json")); }
    });
    req.on("error", reject);
  });
}

/* ---------------- לוגיקת הזמנה ---------------- */
function publicSettings() {
  const s = db.settings;
  return {
    price: s.price, customPrice: s.customPrice, shippingCost: s.shippingCost,
    freeShippingFromItems: s.freeShippingFromItems,
    hiddenTeams: s.hiddenTeams, soldOut: s.soldOut, hiddenDesigns: s.hiddenDesigns, tags: s.tags, discounts: s.discounts,
  };
}
function isAvailable(teamId, design) {
  const s = db.settings;
  return !s.hiddenTeams.includes(teamId) && !s.hiddenDesigns.includes(design)
    && !s.soldOut.includes(teamId) && !s.soldOut.includes(`${teamId}:${design}`);
}
function discountOf(teamId, design) { return Number(db.settings.discounts[`${teamId}:${design}`]) || 0; }
function unitPrice(teamId, design) { return Math.round(db.settings.price * (100 - discountOf(teamId, design)) / 100); }
function productName(team, design) {
  if (design === "crest") return team.name;
  const d = CATALOG.FAN_DESIGNS.find((x) => x.id === design);
  return `${team.name} – ${d.name}`;
}

function buildOrder(body, customer) {
  const items = [];
  for (const raw of Array.isArray(body.items) ? body.items.slice(0, 50) : []) {
    const team = teamById(raw.teamId);
    const qty = Math.floor(Number(raw.qty));
    if (!team || !CATALOG.DESIGN_IDS.includes(raw.design) || !CATALOG.SIZES.some((s) => s.id === raw.size)) continue;
    if (!(qty >= 1 && qty <= 99)) continue;
    if (!isAvailable(team.id, raw.design)) return { error: `${productName(team, raw.design)} אזלה מהמלאי` };
    items.push({ teamId: team.id, design: raw.design, size: raw.size, qty, unitPrice: unitPrice(team.id, raw.design), discount: discountOf(team.id, raw.design), name: productName(team, raw.design) });
  }
  if (!items.length) return { error: "העגלה ריקה" };

  const name = str(body.name, 80), phone = normPhone(body.phone), city = str(body.city, 60), address = str(body.address, 160);
  if (!name) return { error: "נא למלא שם מלא" };
  if (!validPhone(phone)) return { error: "מספר טלפון לא תקין" };
  if (!city || !address) return { error: "נא למלא כתובת למשלוח" };

  const count = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((n, i) => n + i.unitPrice * i.qty, 0);
  const shipping = count >= db.settings.freeShippingFromItems ? 0 : db.settings.shippingCost;
  db.seq += 1;
  return {
    order: {
      id: newId(), number: db.seq, customerId: customer ? customer.id : null,
      name, phone, city, address, notes: str(body.notes, 500),
      items, count, subtotal, shipping, total: subtotal + shipping,
      status: "new", adminNote: "", history: [{ status: "new", at: now() }],
      createdAt: now(), updatedAt: now(),
    },
  };
}

/* ---------------- סטטיסטיקות למנהל ---------------- */
function stats() {
  const active = db.orders.filter((o) => o.status !== "cancelled");
  const sum = (arr) => arr.reduce((n, o) => n + o.total, 0);
  const monthStart = new Date(); monthStart.setDate(1); monthStart.setHours(0, 0, 0, 0);
  const thisMonth = active.filter((o) => new Date(o.createdAt) >= monthStart);

  const byStatus = Object.fromEntries(Object.keys(CATALOG.ORDER_STATUSES).map((k) => [k, 0]));
  for (const o of db.orders) byStatus[o.status] = (byStatus[o.status] || 0) + 1;

  const teamCount = {}, designCount = {}, sizeCount = {};
  for (const o of active) for (const i of o.items) {
    teamCount[i.teamId] = (teamCount[i.teamId] || 0) + i.qty;
    designCount[i.design] = (designCount[i.design] || 0) + i.qty;
    sizeCount[i.size] = (sizeCount[i.size] || 0) + i.qty;
  }
  const topTeams = Object.entries(teamCount).sort((a, b) => b[1] - a[1]).slice(0, 8)
    .map(([id, qty]) => ({ id, name: teamById(id)?.name || id, qty }));

  // 30 ימים אחרונים
  const days = [];
  for (let d = 29; d >= 0; d--) {
    const day = new Date(); day.setHours(0, 0, 0, 0); day.setDate(day.getDate() - d);
    const next = new Date(day); next.setDate(day.getDate() + 1);
    const list = active.filter((o) => { const t = new Date(o.createdAt); return t >= day && t < next; });
    days.push({ date: day.toISOString().slice(0, 10), orders: list.length, revenue: sum(list) });
  }

  return {
    revenue: sum(active), orders: active.length, avgOrder: active.length ? Math.round(sum(active) / active.length) : 0,
    monthRevenue: sum(thisMonth), monthOrders: thisMonth.length,
    customers: db.customers.length, openOrders: byStatus.new + byStatus.paid + byStatus.in_progress,
    stencilsSold: active.reduce((n, o) => n + o.count, 0),
    byStatus, topTeams, designCount, sizeCount, days,
  };
}

/* ---------------- ניתוב API ---------------- */
async function api(req, res, url) {
  const p = url.pathname, m = req.method;
  const ip = req.headers["x-forwarded-for"]?.split(",")[0].trim() || req.socket.remoteAddress;

  if (p === "/api/health") return json(res, 200, { ok: true });
  if (p === "/api/settings" && m === "GET") return json(res, 200, publicSettings());
  // רשימת תמונות שבלונות קיימות (כדי שהאתר לא ינסה לטעון תמונות שלא קיימות)
  if (p === "/api/photos" && m === "GET") {
    let files = [];
    try { files = fs.readdirSync(path.join(ROOT, "assets", "stencils")).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)); } catch {}
    return json(res, 200, { files });
  }

  /* ---- לקוחות ---- */
  if (p === "/api/register" && m === "POST") {
    const b = await readBody(req);
    const name = str(b.name, 80), phone = normPhone(b.phone), email = str(b.email, 120), password = String(b.password || "");
    if (!name) return fail(res, 400, "נא למלא שם");
    if (!validPhone(phone)) return fail(res, 400, "מספר טלפון לא תקין");
    if (password.length < 6) return fail(res, 400, "הסיסמה צריכה להכיל לפחות 6 תווים");
    if (db.customers.some((c) => c.phone === phone)) return fail(res, 409, "כבר קיים חשבון עם מספר הטלפון הזה – נסו להתחבר");
    const { salt, hash } = hashPassword(password);
    const customer = { id: newId(), name, phone, email, city: "", address: "", salt, passHash: hash, createdAt: now() };
    db.customers.push(customer);
    // חיבור הזמנות קודמות שבוצעו כאורח עם אותו טלפון
    for (const o of db.orders) if (!o.customerId && o.phone === phone) o.customerId = customer.id;
    save();
    createSession(req, res, "customer", customer.id);
    return json(res, 200, { customer: publicCustomer(customer) });
  }

  if (p === "/api/login" && m === "POST") {
    const b = await readBody(req);
    const phone = normPhone(b.phone);
    if (tooMany(ip)) return fail(res, 429, "יותר מדי ניסיונות – נסו שוב בעוד כמה דקות");
    const c = db.customers.find((x) => x.phone === phone);
    if (!c || !checkPassword(String(b.password || ""), c.salt, c.passHash)) { failed(ip); return fail(res, 401, "טלפון או סיסמה שגויים"); }
    attempts.delete(ip);
    createSession(req, res, "customer", c.id);
    return json(res, 200, { customer: publicCustomer(c) });
  }

  if (p === "/api/logout" && m === "POST") { endSession(req, res, "customer"); return json(res, 200, { ok: true }); }

  if (p === "/api/me") {
    const c = currentCustomer(req);
    if (!c) return fail(res, 401, "לא מחובר");
    if (m === "GET") {
      const orders = db.orders.filter((o) => o.customerId === c.id).sort((a, b) => b.number - a.number)
        .map(({ adminNote, ...o }) => o);
      return json(res, 200, { customer: publicCustomer(c), orders });
    }
    if (m === "PUT") {
      const b = await readBody(req);
      if (b.name !== undefined) { const n = str(b.name, 80); if (!n) return fail(res, 400, "נא למלא שם"); c.name = n; }
      if (b.email !== undefined) c.email = str(b.email, 120);
      if (b.city !== undefined) c.city = str(b.city, 60);
      if (b.address !== undefined) c.address = str(b.address, 160);
      if (b.newPassword) {
        if (!checkPassword(String(b.currentPassword || ""), c.salt, c.passHash)) return fail(res, 400, "הסיסמה הנוכחית שגויה");
        if (String(b.newPassword).length < 6) return fail(res, 400, "הסיסמה החדשה צריכה להכיל לפחות 6 תווים");
        const { salt, hash } = hashPassword(String(b.newPassword));
        c.salt = salt; c.passHash = hash;
      }
      save();
      return json(res, 200, { customer: publicCustomer(c) });
    }
  }

  if (p === "/api/orders" && m === "POST") {
    const b = await readBody(req);
    const customer = currentCustomer(req);
    const { order, error } = buildOrder(b, customer);
    if (error) return fail(res, 400, error);
    db.orders.push(order);
    // שמירת כתובת בפרופיל אם חסרה
    if (customer && !customer.address) { customer.city = order.city; customer.address = order.address; }
    save();
    const { adminNote, ...pub } = order;
    return json(res, 200, { order: pub });
  }

  /* ---- מנהל ---- */
  if (p === "/api/admin/login" && m === "POST") {
    if (!ADMIN_PASSWORD) return fail(res, 503, "לא הוגדרה סיסמת מנהל בשרת (ADMIN_PASSWORD)");
    if (tooMany("admin:" + ip)) return fail(res, 429, "יותר מדי ניסיונות – נסו שוב בעוד כמה דקות");
    const b = await readBody(req);
    if (!safeEqual(b.password || "", ADMIN_PASSWORD)) { failed("admin:" + ip); return fail(res, 401, "סיסמה שגויה"); }
    attempts.delete("admin:" + ip);
    createSession(req, res, "admin");
    return json(res, 200, { ok: true });
  }
  if (p.startsWith("/api/admin/")) {
    if (p === "/api/admin/logout" && m === "POST") { endSession(req, res, "admin"); return json(res, 200, { ok: true }); }
    if (!getSession(req, "admin")) return fail(res, 401, "נדרשת התחברות מנהל");

    if (p === "/api/admin/me") return json(res, 200, { ok: true });
    if (p === "/api/admin/stats") return json(res, 200, stats());

    if (p === "/api/admin/orders" && m === "GET") {
      return json(res, 200, { orders: [...db.orders].sort((a, b) => b.number - a.number), statuses: CATALOG.ORDER_STATUSES });
    }
    const om = p.match(/^\/api\/admin\/orders\/([\w-]+)$/);
    if (om && m === "PATCH") {
      const o = db.orders.find((x) => x.id === om[1]);
      if (!o) return fail(res, 404, "הזמנה לא נמצאה");
      const b = await readBody(req);
      if (b.status !== undefined) {
        if (!CATALOG.ORDER_STATUSES[b.status]) return fail(res, 400, "סטטוס לא תקין");
        if (b.status !== o.status) { o.status = b.status; o.history.push({ status: b.status, at: now() }); }
      }
      if (b.adminNote !== undefined) o.adminNote = str(b.adminNote, 1000);
      o.updatedAt = now();
      save();
      return json(res, 200, { order: o });
    }

    if (p === "/api/admin/customers" && m === "GET") {
      const list = db.customers.map((c) => {
        const orders = db.orders.filter((o) => o.customerId === c.id && o.status !== "cancelled");
        return { ...publicCustomer(c), orders: orders.length, spent: orders.reduce((n, o) => n + o.total, 0),
          lastOrder: orders.map((o) => o.createdAt).sort().pop() || null };
      });
      // לקוחות אורחים (הזמינו בלי חשבון) – לפי טלפון
      const guests = {};
      for (const o of db.orders) if (!o.customerId && o.status !== "cancelled") {
        const g = guests[o.phone] ||= { id: "guest-" + o.phone, name: o.name, phone: o.phone, email: "", city: o.city, address: o.address, guest: true, orders: 0, spent: 0, lastOrder: null, createdAt: o.createdAt };
        g.orders++; g.spent += o.total; if (!g.lastOrder || o.createdAt > g.lastOrder) g.lastOrder = o.createdAt;
      }
      return json(res, 200, { customers: [...list, ...Object.values(guests)] });
    }

    if (p === "/api/admin/settings") {
      if (m === "GET") return json(res, 200, db.settings);
      if (m === "PUT") {
        const b = await readBody(req), s = db.settings;
        const num = (v, min, max) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n >= min && n <= max ? n : null; };
        for (const [k, min, max] of [["price", 0, 10000], ["customPrice", 0, 10000], ["shippingCost", 0, 1000], ["freeShippingFromItems", 1, 100]]) {
          if (b[k] !== undefined) { const n = num(b[k], min, max); if (n === null) return fail(res, 400, `ערך לא תקין: ${k}`); s[k] = n; }
        }
        const teamIds = new Set(CATALOG.TEAMS.map((t) => t.id));
        if (Array.isArray(b.hiddenTeams)) s.hiddenTeams = b.hiddenTeams.filter((id) => teamIds.has(id));
        if (Array.isArray(b.hiddenDesigns)) s.hiddenDesigns = b.hiddenDesigns.filter((d) => CATALOG.DESIGN_IDS.includes(d) && d !== "crest");
        if (Array.isArray(b.soldOut)) s.soldOut = b.soldOut.filter((k) => { const [t, d] = String(k).split(":"); return teamIds.has(t) && (!d || CATALOG.DESIGN_IDS.includes(d)); });
        if (b.tags && typeof b.tags === "object") {
          s.tags = {};
          for (const [id, tag] of Object.entries(b.tags)) if (teamIds.has(id) && str(tag, 20)) s.tags[id] = str(tag, 20);
        }
        if (b.discounts && typeof b.discounts === "object") {
          s.discounts = {};
          for (const [k, v] of Object.entries(b.discounts)) {
            const [t, d] = String(k).split(":"), n = num(v, 0, 90);
            if (!teamIds.has(t) || !CATALOG.DESIGN_IDS.includes(d)) continue;
            if (n === null) return fail(res, 400, "אחוז הנחה חייב להיות בין 0 ל-90");
            if (n > 0) s.discounts[`${t}:${d}`] = n;
          }
        }
        save();
        return json(res, 200, s);
      }
    }
  }

  return fail(res, 404, "לא נמצא");
}

/* ---------------- קבצים סטטיים ---------------- */
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml",
  ".mp4": "video/mp4", ".webm": "video/webm", ".ico": "image/x-icon",
};
// רק קבצים אלה נחשפים לדפדפן (לא server.js, לא הנתונים)
const PUBLIC_FILES = new Set(["index.html", "account.html", "admin.html", "styles.css", "app.js", "catalog.js", "account.js", "admin.js"]);

function serveStatic(req, res, url) {
  let rel = decodeURIComponent(url.pathname).replace(/^\/+/, "");
  if (rel === "") rel = "index.html";
  if (rel === "admin") rel = "admin.html";
  if (rel === "account") rel = "account.html";
  const allowed = PUBLIC_FILES.has(rel) || (rel.startsWith("assets/") && !rel.includes(".."));
  const file = path.join(ROOT, rel);
  if (!allowed || !file.startsWith(ROOT + path.sep) || !TYPES[path.extname(file).toLowerCase()]) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Not found");
  }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end("Not found"); }
    const type = TYPES[path.extname(file).toLowerCase()];
    const headers = { "Content-Type": type, "X-Content-Type-Options": "nosniff" };
    headers["Cache-Control"] = rel.startsWith("assets/") ? "public, max-age=86400" : "no-cache";
    if (rel === "admin.html") headers["X-Robots-Tag"] = "noindex";

    // תמיכה בגלילה בסרטונים (Range)
    const range = req.headers.range && /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
    if (range && type.startsWith("video/")) {
      const start = range[1] ? +range[1] : 0, end = range[2] ? +range[2] : st.size - 1;
      if (start >= st.size || end >= st.size || start > end) { res.writeHead(416, { "Content-Range": `bytes */${st.size}` }); return res.end(); }
      res.writeHead(206, { ...headers, "Content-Range": `bytes ${start}-${end}/${st.size}`, "Accept-Ranges": "bytes", "Content-Length": end - start + 1 });
      return fs.createReadStream(file, { start, end }).pipe(res);
    }
    res.writeHead(200, { ...headers, "Content-Length": st.size });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(file).pipe(res);
  });
}

/* ---------------- שרת ---------------- */
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  try {
    if (url.pathname.startsWith("/api/")) {
      // הגנת CSRF בסיסית: בקשות שמשנות נתונים חייבות להגיע מאותו אתר
      if (req.method !== "GET" && req.method !== "HEAD") {
        const origin = req.headers.origin;
        if (origin && new URL(origin).host !== req.headers.host) return fail(res, 403, "בקשה לא מורשית");
      }
      return await api(req, res, url);
    }
    if (req.method !== "GET" && req.method !== "HEAD") return fail(res, 405, "Method not allowed");
    serveStatic(req, res, url);
  } catch (err) {
    console.error(err);
    if (!res.headersSent) fail(res, err.message === "bad json" ? 400 : 500, "שגיאת שרת");
  }
});

server.listen(PORT, () => {
  console.log(`שבלונות זהב פועל על פורט ${PORT} | נתונים: ${DB_FILE}`);
  if (!ADMIN_PASSWORD) console.warn("אזהרה: ADMIN_PASSWORD לא הוגדר – עמוד המנהל לא יאפשר כניסה");
});
