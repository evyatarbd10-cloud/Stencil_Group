/* =========================================================
   אזור לקוחות – התחברות, הרשמה, הזמנות ופרטים אישיים
   ========================================================= */
const WHATSAPP = "972528232304";
const { ORDER_STATUSES, TEAMS } = CATALOG;

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = (n) => `₪${Number(n).toLocaleString("he-IL")}`;
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtDate = (iso) => new Date(iso).toLocaleDateString("he-IL", { day: "numeric", month: "numeric", year: "numeric" });
const params = new URLSearchParams(location.search);

async function api(path, { method = "GET", body } = {}) {
  const res = await fetch(path, {
    method, credentials: "same-origin",
    headers: body ? { "Content-Type": "application/json" } : {},
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => { throw Object.assign(new Error("השרת לא זמין"), { offline: true }); });
  if (!res.ok) throw Object.assign(new Error(data.error || "שגיאה"), { status: res.status });
  return data;
}

let toastTimer;
function toast(text) {
  const el = $("#toast");
  el.textContent = text; el.classList.add("is-show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("is-show"), 2500);
}

function showError(form, msg) {
  const el = $(".form-error", form);
  el.textContent = msg || ""; el.hidden = !msg;
}

function tabs(root, onChange) {
  root.addEventListener("click", (e) => {
    const b = e.target.closest(".tab"); if (!b) return;
    $$(".tab", root).forEach((x) => x.classList.toggle("is-active", x === b));
    onChange(b.dataset.tab);
  });
}

async function submitForm(form, fn) {
  const btn = $("[type=submit]", form), label = btn.textContent;
  showError(form, ""); btn.disabled = true; btn.textContent = "רגע...";
  try { await fn(Object.fromEntries(new FormData(form))); }
  catch (err) { showError(form, err.message); }
  finally { btn.disabled = false; btn.textContent = label; }
}

/* ---------- כניסה / הרשמה ---------- */
function afterLogin() {
  if (params.get("next") === "checkout") location.href = "index.html?checkout=1";
  else load();
}

tabs($("#authView .tabs"), (tab) => {
  $("#loginForm").hidden = tab !== "login";
  $("#registerForm").hidden = tab !== "register";
});

$("#loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  submitForm(e.target, async (d) => { await api("/api/login", { method: "POST", body: d }); afterLogin(); });
});
$("#registerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  submitForm(e.target, async (d) => { await api("/api/register", { method: "POST", body: d }); toast("החשבון נוצר בהצלחה 🎉"); afterLogin(); });
});
$(".wa-help").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("היי, שכחתי את הסיסמה לחשבון באתר")}`;

/* ---------- הזמנות ---------- */
const STEPS = ["new", "paid", "in_progress", "shipped"];

function orderHTML(o) {
  const cancelled = o.status === "cancelled";
  const stepIdx = o.status === "done" ? STEPS.length : STEPS.indexOf(o.status);
  return `
    <article class="order">
      <div class="order__head">
        <div>
          <strong class="order__num">הזמנה #${o.number}</strong>
          <span class="muted">${fmtDate(o.createdAt)}</span>
        </div>
        <span class="status status--${o.status}">${ORDER_STATUSES[o.status]}</span>
      </div>
      ${cancelled ? "" : `
      <ol class="steps-bar">
        ${STEPS.map((s, i) => `<li class="${i <= stepIdx ? "is-done" : ""}"><span></span>${ORDER_STATUSES[s]}</li>`).join("")}
      </ol>`}
      <ul class="order__items">
        ${o.items.map((i) => `<li><span>${esc(i.name)} · ${i.size} × ${i.qty}</span><span>${money(i.unitPrice * i.qty)}</span></li>`).join("")}
      </ul>
      <div class="order__foot">
        <span class="muted">משלוח ${o.shipping ? money(o.shipping) : "חינם"} · ${esc(o.city)}, ${esc(o.address)}</span>
        <strong>סה"כ ${money(o.total)}</strong>
      </div>
      <a class="link-btn" target="_blank" rel="noopener"
         href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`היי, יש לי שאלה לגבי הזמנה #${o.number}`)}">💬 שאלה על ההזמנה</a>
    </article>`;
}

function renderOrders(orders) {
  $("#ordersTab").innerHTML = orders.length
    ? `<div class="orders">${orders.map(orderHTML).join("")}</div>`
    : `<div class="empty-state"><div>📦</div><p>עדיין אין הזמנות</p><a class="btn btn--primary" href="index.html#shop">לחנות</a></div>`;
}

/* ---------- פרופיל ---------- */
function fillProfile(c) {
  $("#helloName").textContent = `שלום, ${c.name} 👋`;
  $("#helloPhone").textContent = c.phone;
  const f = $("#profileForm");
  for (const k of ["name", "phone", "email", "city", "address"]) f.elements[k].value = c[k] || "";
}

tabs($("#accountView .tabs"), (tab) => {
  $("#ordersTab").hidden = tab !== "orders";
  $("#profileTab").hidden = tab !== "profile";
});

$("#profileForm").addEventListener("submit", (e) => {
  e.preventDefault();
  submitForm(e.target, async ({ phone, ...d }) => {
    const { customer } = await api("/api/me", { method: "PUT", body: d });
    fillProfile(customer); toast("הפרטים נשמרו ✓");
  });
});
$("#passwordForm").addEventListener("submit", (e) => {
  e.preventDefault();
  submitForm(e.target, async (d) => {
    await api("/api/me", { method: "PUT", body: d });
    e.target.reset(); toast("הסיסמה עודכנה ✓");
  });
});

$("#logoutBtn").addEventListener("click", async () => {
  await api("/api/logout", { method: "POST" }).catch(() => {});
  location.href = "index.html";
});

/* ---------- טעינה ---------- */
function show(view) {
  $("#loading").hidden = true;
  for (const v of ["authView", "accountView", "offlineView"]) $("#" + v).hidden = v !== view;
}

async function load() {
  try {
    const { customer, orders } = await api("/api/me");
    fillProfile(customer); renderOrders(orders);
    show("accountView");
  } catch (err) {
    if (err.offline) return show("offlineView");
    show("authView");
    if (params.get("register")) $('#authView .tab[data-tab="register"]').click();
    if (params.get("phone")) for (const f of ["loginForm", "registerForm"]) $("#" + f).elements.phone.value = params.get("phone");
  }
}
load();
