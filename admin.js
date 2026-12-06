/* =========================================================
   לוח ניהול – דשבורד, הזמנות, לקוחות, מוצרים ומחירים
   ========================================================= */
const { ORDER_STATUSES, TEAMS, FAN_DESIGNS, LEAGUES } = CATALOG;
const DESIGNS = [{ id: "crest", name: "סמל הקבוצה" }, ...FAN_DESIGNS];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = (n) => `₪${Number(n).toLocaleString("he-IL")}`;
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtDate = (iso) => iso ? new Date(iso).toLocaleDateString("he-IL", { day: "numeric", month: "numeric", year: "2-digit" }) : "—";
const fmtDateTime = (iso) => new Date(iso).toLocaleString("he-IL", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" });
const waLink = (phone, text = "") => `https://wa.me/972${String(phone).replace(/^0/, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

async function api(path, { method = "GET", body } = {}) {
  const res = await fetch(path, {
    method, credentials: "same-origin",
    headers: body ? { "Content-Type": "application/json" } : {},
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => { throw new Error("השרת לא זמין – עמוד המנהל עובד רק על Railway"); });
  if (res.status === 401 && !path.endsWith("/login")) { showLogin(); throw new Error("נדרשת התחברות"); }
  if (!res.ok) throw new Error(data.error || "שגיאה");
  return data;
}

let toastTimer;
function toast(text) {
  const el = $("#toast");
  el.textContent = text; el.classList.add("is-show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("is-show"), 2500);
}

/* ---------- כניסה ---------- */
function showLogin() { $("#adminApp").hidden = true; $("#adminLogin").hidden = false; }
function showApp() { $("#adminLogin").hidden = true; $("#adminApp").hidden = false; }

$("#adminLoginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const err = $(".form-error", e.target);
  err.hidden = true;
  try {
    await api("/api/admin/login", { method: "POST", body: { password: e.target.elements.password.value } });
    e.target.reset(); showApp(); openView("dashboard");
  } catch (ex) { err.textContent = ex.message; err.hidden = false; }
});
$("#adminLogout").addEventListener("click", async () => {
  await api("/api/admin/logout", { method: "POST" }).catch(() => {});
  showLogin();
});

/* ---------- ניווט ---------- */
let currentView = "dashboard";
const loaders = { dashboard: loadDashboard, orders: loadOrders, customers: loadCustomers, products: loadSettings };
function openView(view) {
  currentView = view;
  $$("#adminNav button").forEach((b) => b.classList.toggle("is-active", b.dataset.view === view));
  $$("[data-panel]").forEach((p) => (p.hidden = p.dataset.panel !== view));
  history.replaceState(null, "", "#" + view);
  loaders[view]().catch((e) => toast(e.message));
}
$("#adminNav").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) openView(b.dataset.view); });
$$("[data-refresh]").forEach((b) => b.addEventListener("click", () => openView(currentView)));

/* ---------- דשבורד ---------- */
const CHART = "#ca8a04"; // זהב – נבדק מול רקע כהה

function hbars(rows, fmt = (v) => v) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return rows.length ? `<ul class="hbars">${rows.map((r) => `
    <li><span class="hbars__label">${esc(r.label)}</span>
      <span class="hbars__track"><span class="hbars__fill" style="width:${(r.value / max) * 100}%;background:${CHART}"></span></span>
      <span class="hbars__val">${fmt(r.value)}</span></li>`).join("")}</ul>`
    : `<p class="muted">אין עדיין נתונים</p>`;
}

async function loadDashboard() {
  const s = await api("/api/admin/stats");
  setOpenBadge(s.openOrders);
  const kpi = (label, value, sub = "") => `<div class="kpi"><span>${label}</span><strong>${value}</strong>${sub ? `<em>${sub}</em>` : ""}</div>`;
  $("#kpis").innerHTML = [
    kpi("הכנסות (סה\"כ)", money(s.revenue), `${s.orders} הזמנות`),
    kpi("החודש", money(s.monthRevenue), `${s.monthOrders} הזמנות`),
    kpi("ממוצע להזמנה", money(s.avgOrder)),
    kpi("הזמנות פתוחות", s.openOrders, "ממתינות לטיפול"),
    kpi("שבלונות שנמכרו", s.stencilsSold),
    kpi("לקוחות רשומים", s.customers),
  ].join("");

  // עמודות יומיות + tooltip
  const max = Math.max(1, ...s.days.map((d) => d.revenue));
  const dayLabel = (iso) => new Date(iso).toLocaleDateString("he-IL", { day: "numeric", month: "numeric" });
  $("#dayChart").innerHTML = `
    <div class="bars__plot">
      ${s.days.map((d) => `<div class="bars__col" data-tip="${dayLabel(d.date)} · ${money(d.revenue)} · ${d.orders} הזמנות">
        <span class="bars__bar" style="height:${(d.revenue / max) * 100}%;background:${CHART}"></span></div>`).join("")}
    </div>
    <div class="bars__axis"><span>${dayLabel(s.days[0].date)}</span><span>${dayLabel(s.days[14].date)}</span><span>היום</span></div>
    <div class="bars__max muted">מקסימום יומי: ${money(max === 1 && !s.days.some((d) => d.revenue) ? 0 : max)}</div>`;
  $("#dayTable").innerHTML = `<table class="table"><thead><tr><th>תאריך</th><th>הזמנות</th><th>הכנסות</th></tr></thead><tbody>
    ${s.days.filter((d) => d.orders).reverse().map((d) => `<tr><td>${dayLabel(d.date)}</td><td>${d.orders}</td><td>${money(d.revenue)}</td></tr>`).join("") || `<tr><td colspan="3" class="muted">אין הזמנות ב-30 הימים האחרונים</td></tr>`}
  </tbody></table>`;

  $("#topTeams").innerHTML = hbars(s.topTeams.map((t) => ({ label: t.name, value: t.qty })), (v) => `${v} יח'`);
  $("#statusList").innerHTML = hbars(Object.entries(ORDER_STATUSES).map(([k, label]) => ({ label, value: s.byStatus[k] || 0 })));
  $("#designList").innerHTML = hbars(DESIGNS.map((d) => ({ label: d.name, value: s.designCount[d.id] || 0 })), (v) => `${v} יח'`);
  $("#sizeList").innerHTML = hbars(CATALOG.SIZES.map((z) => ({ label: z.label, value: s.sizeCount[z.id] || 0 })), (v) => `${v} יח'`);
}

// tooltip לעמודות
const tip = $("#chartTip");
document.addEventListener("pointermove", (e) => {
  const col = e.target.closest("[data-tip]");
  if (!col) return (tip.hidden = true);
  tip.textContent = col.dataset.tip; tip.hidden = false;
  tip.style.left = `${Math.min(e.clientX, innerWidth - tip.offsetWidth - 8)}px`;
  tip.style.top = `${e.clientY - 44}px`;
});

function setOpenBadge(n) { const b = $("#openBadge"); b.textContent = n; b.hidden = !n; }

/* ---------- הזמנות ---------- */
let orders = [];
const orderFilter = { status: "open", q: "" };
const OPEN = ["new", "paid", "in_progress"];

$("#statusFilter").innerHTML = [["open", "פתוחות"], ["all", "הכל"], ...Object.entries(ORDER_STATUSES)]
  .map(([k, l], i) => `<button class="chip ${i === 0 ? "is-active" : ""}" data-status="${k}">${l}</button>`).join("");
$("#statusFilter").addEventListener("click", (e) => {
  const b = e.target.closest(".chip"); if (!b) return;
  $$("#statusFilter .chip").forEach((x) => x.classList.toggle("is-active", x === b));
  orderFilter.status = b.dataset.status; renderOrders();
});
$("#orderSearch").addEventListener("input", (e) => { orderFilter.q = e.target.value.trim(); renderOrders(); });

async function loadOrders() {
  ({ orders } = await api("/api/admin/orders"));
  setOpenBadge(orders.filter((o) => OPEN.includes(o.status)).length);
  renderOrders();
}

function renderOrders() {
  const q = orderFilter.q.replace(/^#/, "");
  const list = orders.filter((o) =>
    (orderFilter.status === "all" || (orderFilter.status === "open" ? OPEN.includes(o.status) : o.status === orderFilter.status)) &&
    (!q || String(o.number).includes(q) || o.name.includes(q) || o.phone.includes(q.replace(/\D/g, "") || "~"))
  );
  $("#ordersList").innerHTML = list.length ? list.map((o) => `
    <details class="aorder" data-id="${o.id}">
      <summary>
        <strong>#${o.number}</strong>
        <span>${esc(o.name)}</span>
        <span class="muted">${fmtDateTime(o.createdAt)}</span>
        <span>${o.count} יח'</span>
        <strong>${money(o.total)}</strong>
        <span class="status status--${o.status}">${ORDER_STATUSES[o.status]}</span>
      </summary>
      <div class="aorder__body">
        <div class="aorder__cols">
          <div>
            <h4>לקוח</h4>
            <p>${esc(o.name)}${o.customerId ? ` <span class="pill-mini">רשום</span>` : ` <span class="pill-mini pill-mini--muted">אורח</span>`}</p>
            <p><a href="tel:${esc(o.phone)}">${esc(o.phone)}</a> · <a target="_blank" rel="noopener" href="${waLink(o.phone, `היי ${o.name}, לגבי הזמנה #${o.number} באתר שבלונות זהב`)}">💬 וואטסאפ</a></p>
            <p>${esc(o.city)}, ${esc(o.address)}</p>
            ${o.notes ? `<p class="aorder__notes">📝 ${esc(o.notes)}</p>` : ""}
          </div>
          <div>
            <h4>פריטים</h4>
            <ul class="order__items">${o.items.map((i) => `<li><span>${esc(i.name)} · ${i.size} × ${i.qty}</span><span>${money(i.unitPrice * i.qty)}</span></li>`).join("")}</ul>
            <div class="total-row"><span>משלוח</span><span>${o.shipping ? money(o.shipping) : "חינם"}</span></div>
            <div class="total-row total-row--big"><span>סה"כ</span><span>${money(o.total)}</span></div>
          </div>
        </div>
        <div class="aorder__actions">
          <label class="field"><span>סטטוס</span>
            <select data-field="status">${Object.entries(ORDER_STATUSES).map(([k, l]) => `<option value="${k}" ${k === o.status ? "selected" : ""}>${l}</option>`).join("")}</select>
          </label>
          <label class="field aorder__note"><span>הערה פנימית (רק למנהל)</span><textarea data-field="adminNote" rows="2">${esc(o.adminNote)}</textarea></label>
          <button class="btn btn--primary btn--sm" data-save>שמירה</button>
        </div>
        <p class="muted small">היסטוריה: ${o.history.map((h) => `${ORDER_STATUSES[h.status]} (${fmtDateTime(h.at)})`).join(" ← ")}</p>
      </div>
    </details>`).join("") : `<div class="empty-state"><div>📭</div><p>אין הזמנות להצגה</p></div>`;
}

$("#ordersList").addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-save]"); if (!btn) return;
  const box = btn.closest(".aorder");
  btn.disabled = true;
  try {
    const { order } = await api(`/api/admin/orders/${box.dataset.id}`, {
      method: "PATCH",
      body: { status: $("[data-field=status]", box).value, adminNote: $("[data-field=adminNote]", box).value },
    });
    orders = orders.map((o) => (o.id === order.id ? order : o));
    setOpenBadge(orders.filter((o) => OPEN.includes(o.status)).length);
    toast(`הזמנה #${order.number} עודכנה ✓`);
    const wasOpen = box.open; renderOrders();
    const again = $(`.aorder[data-id="${order.id}"]`); if (again && wasOpen) again.open = true;
  } catch (ex) { toast(ex.message); }
  finally { btn.disabled = false; }
});

/* ---------- לקוחות ---------- */
let customers = [];
async function loadCustomers() {
  ({ customers } = await api("/api/admin/customers"));
  renderCustomers();
}
$("#customerSearch").addEventListener("input", renderCustomers);
function renderCustomers() {
  const q = $("#customerSearch").value.trim();
  const list = customers.filter((c) => !q || c.name.includes(q) || c.phone.includes(q) || (c.city || "").includes(q))
    .sort((a, b) => b.spent - a.spent);
  $("#customersTable").innerHTML = list.length ? `
    <table class="table">
      <thead><tr><th>שם</th><th>טלפון</th><th>עיר</th><th>הזמנות</th><th>סה"כ קניות</th><th>הזמנה אחרונה</th><th>הצטרפות</th><th></th></tr></thead>
      <tbody>${list.map((c) => `
        <tr>
          <td>${esc(c.name)} ${c.guest ? `<span class="pill-mini pill-mini--muted">אורח</span>` : ""}</td>
          <td><a href="tel:${esc(c.phone)}">${esc(c.phone)}</a></td>
          <td>${esc(c.city || "—")}</td>
          <td>${c.orders}</td>
          <td><strong>${money(c.spent)}</strong></td>
          <td>${fmtDate(c.lastOrder)}</td>
          <td>${fmtDate(c.createdAt)}</td>
          <td><a target="_blank" rel="noopener" href="${waLink(c.phone)}" title="וואטסאפ">💬</a></td>
        </tr>`).join("")}
      </tbody>
    </table>
    <p class="muted small">${list.length} לקוחות · ${list.filter((c) => c.guest).length} מתוכם אורחים (הזמינו בלי חשבון)</p>`
    : `<div class="empty-state"><div>👥</div><p>אין לקוחות עדיין</p></div>`;
}

/* ---------- מוצרים ומחירים ---------- */
let settings = null;
async function loadSettings() {
  settings = await api("/api/admin/settings");
  const f = $("#settingsForm");
  for (const k of ["price", "customPrice", "shippingCost", "freeShippingFromItems"]) f.elements[k].value = settings[k];

  $("#designToggles").innerHTML = FAN_DESIGNS.map((d) => `
    <label class="switch"><input type="checkbox" data-design-visible="${d.id}" ${settings.hiddenDesigns.includes(d.id) ? "" : "checked"} /><span></span>${d.name}</label>`).join("");

  $("#teamsTable").innerHTML = `
    <table class="table table--teams">
      <thead><tr><th>קבוצה</th><th>מוצג</th>${DESIGNS.map((d) => `<th>${d.name}<small>הנחה % · אזל</small></th>`).join("")}<th>תגית</th></tr></thead>
      <tbody>${Object.entries(LEAGUES).map(([lg, lname]) => `
        <tr class="table__group"><td colspan="${DESIGNS.length + 3}">${lname}</td></tr>
        ${TEAMS.filter((t) => t.league === lg).map((t) => `
          <tr data-team="${t.id}">
            <td><span class="dot" style="background:${t.colors[0]}"></span>${esc(t.name)}</td>
            <td><label class="switch"><input type="checkbox" data-visible ${settings.hiddenTeams.includes(t.id) ? "" : "checked"} /><span></span></label></td>
            ${DESIGNS.map((d) => `<td><div class="cell-pair">
              <label class="pct"><input class="pct-input" type="number" min="0" max="90" inputmode="numeric" data-discount="${d.id}" value="${settings.discounts?.[`${t.id}:${d.id}`] || ""}" placeholder="0" aria-label="אחוז הנחה ${d.name}" /><span>%</span></label>
              <input type="checkbox" class="check" data-soldout="${d.id}" ${settings.soldOut.includes(`${t.id}:${d.id}`) || settings.soldOut.includes(t.id) ? "checked" : ""} aria-label="אזל ${d.name}" /></div></td>`).join("")}
            <td><input class="tag-input" data-tag maxlength="20" value="${esc(settings.tags[t.id] || "")}" placeholder="—" list="tagSuggestions" /></td>
          </tr>`).join("")}`).join("")}
      </tbody>
    </table>
    <datalist id="tagSuggestions"><option value="רב מכר"><option value="חדש"><option value="עלתה ליגה"><option value="ירדה ליגה"><option value="מבצע"></datalist>`;
}

$("#settingsForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target, err = $(".save-bar .form-error"), btn = $("[type=submit]", f);
  err.hidden = true; btn.disabled = true;
  const body = {
    price: f.elements.price.value, customPrice: f.elements.customPrice.value,
    shippingCost: f.elements.shippingCost.value, freeShippingFromItems: f.elements.freeShippingFromItems.value,
    hiddenDesigns: $$("[data-design-visible]").filter((x) => !x.checked).map((x) => x.dataset.designVisible),
    hiddenTeams: [], soldOut: [], tags: {}, discounts: {},
  };
  for (const row of $$("#teamsTable tr[data-team]")) {
    const id = row.dataset.team;
    if (!$("[data-visible]", row).checked) body.hiddenTeams.push(id);
    for (const c of $$("[data-soldout]", row)) if (c.checked) body.soldOut.push(`${id}:${c.dataset.soldout}`);
    const tag = $("[data-tag]", row).value.trim(); if (tag) body.tags[id] = tag;
    for (const x of $$("[data-discount]", row)) if (Number(x.value) > 0) body.discounts[`${id}:${x.dataset.discount}`] = x.value;
  }
  try {
    settings = await api("/api/admin/settings", { method: "PUT", body });
    toast("השינויים נשמרו ויופיעו באתר מיד ✓");
  } catch (ex) { err.textContent = ex.message; err.hidden = false; }
  finally { btn.disabled = false; }
});

/* ---------- טעינה ---------- */
(async () => {
  try {
    await api("/api/admin/me");
    showApp();
    const v = location.hash.slice(1);
    openView(loaders[v] ? v : "dashboard");
  } catch (e) {
    showLogin();
    if (e.message.startsWith("השרת")) { const err = $("#adminLoginForm .form-error"); err.textContent = e.message; err.hidden = false; }
  }
})();
