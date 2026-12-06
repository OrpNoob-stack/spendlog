"use strict";
const paths = {
  wallet:
    '<rect x="3" y="6" width="18" height="15" rx="3"/><path d="M3 9V6a3 3 0 0 1 3-3h12M16 14h5M16 14h.01"/>',
  "layout-dashboard":
    '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  "receipt-text":
    '<path d="M4 3h16v18l-4-2-4 2-4-2-4 2z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  "chart-column":
    '<path d="M3 3v18h18"/><rect x="6" y="12" width="3" height="6" rx=".5"/><rect x="11" y="8" width="3" height="10" rx=".5"/><rect x="16" y="5" width="3" height="13" rx=".5"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 11v5M12 7h.01"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  moon: '<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
  "chart-pie":
    '<path d="M21 12A9 9 0 1 1 12 3v9h9Z"/><path d="M15 3a6 6 0 0 1 6 6h-6z"/>',
  lightbulb:
    '<path d="M9 18h6m-5 4h4M9 15c-2-1.5-3-3-3-5a6 6 0 0 1 12 0c0 2-1 3.5-3 5v2H9z"/>',
  "trending-down": '<path d="m22 17-8-8-4 4-6-6M16 17h6v-6"/>',
  utensils: '<path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M17 21V3c-4 2-5 6-5 10h5"/>',
  "bus-front":
    '<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 10h14M8 18v3m8-3v3M8 14h.01M16 14h.01"/>',
  "graduation-cap":
    '<path d="m2 10 10-5 10 5-10 5-10-5Z"/><path d="M6 12v5c4 3 8 3 12 0v-5M22 10v7"/>',
  receipt:
    '<path d="M4 3h16v18l-4-2-4 2-4-2-4 2z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  "shopping-bag": '<path d="M4 8h16l-1 13H5L4 8ZM9 9V6a3 3 0 0 1 6 0v3"/>',
  "heart-pulse":
    '<path d="M20.5 8c0-3-3.5-5-6-3L12 7l-2.5-2c-3-2-6.5 0-6.5 4 0 5 9 11 9 11s9-6 9-11"/><path d="M3 12h5l2-3 3 6 2-3h6"/>',
  clapperboard:
    '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 8 5 3h16l-2 5M8 3l-2 5m9-5-2 5M10 12l5 2.5-5 2.5z"/>',
  ellipsis:
    '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="M12 20h9M4 16l-1 5 5-1L20 8l-4-4L4 16ZM14 6l4 4"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2m3 0-1 15H6L5 6M10 10v7m4-7v7"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  "rotate-ccw": '<path d="M3 11a9 9 0 1 1 2.6 6.4M3 3v8h8"/>',
  "book-open":
    '<path d="M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14"/>',
  code: '<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14"/>',
  users:
    '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M17 5a3 3 0 0 1 0 6m2 9h3v-2a6 6 0 0 0-4-5"/>',
  shield:
    '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  "chevron-down": '<path d="m6 9 6 6 6-6"/>',
  pencil: '<path d="M12 20h9M4 16l-1 5 5-1L20 8l-4-4L4 16ZM14 6l4 4"/>',
  "trash-2": '<path d="M3 6h18M8 6V4h8v2m3 0-1 15H6L5 6M10 10v7m4-7v7"/>',
};
function icon(n) {
  return (
    '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (paths[n] || paths.ellipsis) +
    "</svg>"
  );
}
document
  .querySelectorAll("[data-icon]")
  .forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
const CATS = [
  { id: "food", label: "Food & Drinks", ico: "utensils", color: "#119b82" },
  {
    id: "transport",
    label: "Transportation",
    ico: "bus-front",
    color: "#519de8",
  },
  {
    id: "education",
    label: "Education",
    ico: "graduation-cap",
    color: "#9981df",
  },
  { id: "bills", label: "Bills & Utilities", ico: "receipt", color: "#f8bf66" },
  { id: "shopping", label: "Shopping", ico: "shopping-bag", color: "#ed79a8" },
  { id: "health", label: "Health", ico: "heart-pulse", color: "#e96f7b" },
  {
    id: "entertainment",
    label: "Entertainment",
    ico: "clapperboard",
    color: "#a77bdd",
  },
  { id: "others", label: "Others", ico: "ellipsis", color: "#8291a2" },
];
const $ = (id) => document.getElementById(id);
const cat = (id) => CATS.find((x) => x.id === id) || CATS[CATS.length - 1];
const money = (n) =>
  "₱" +
  (n / 100).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
const compact = (n) =>
  "₱" + (n / 100).toLocaleString("en-PH", { maximumFractionDigits: 0 });
const escapeText = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (x) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        x
      ],
  );
const fmt = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};
const today = () => {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Manila",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
      .formatToParts(new Date())
      .map((x) => [x.type, x.value]),
  );
  return p.year + "-" + p.month + "-" + p.day;
};
const monthStart = (d) => d.slice(0, 7) + "-01";
const shiftMonth = (d, n) => {
  const [y, m] = d.split("-").map(Number);
  const a = new Date(Date.UTC(y, m - 1 + n, 1));
  return a.toISOString().slice(0, 7) + "-01";
};
const monthEnd = (d) => {
  const [y, m] = d.split("-").map(Number);
  return new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
};
const dayShift = (d, n) => {
  const [y, m, day] = d.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, day + n)).toISOString().slice(0, 10);
};
const dayCount = (start, end) =>
  Math.max(
    1,
    Math.round(
      (Date.parse(end + "T00:00:00Z") - Date.parse(start + "T00:00:00Z")) /
        86400000,
    ) + 1,
  );
let activePage = "dashboard",
  activeReport = "category",
  editId = null,
  deleteId = null,
  reportBounds = [monthStart(today()), today()];
// Report selections are UI-only and scoped to this browser tab.
const REPORT_STORAGE_KEY = "spendlog-report-selection-v1";
let activePreset = "this";
function isValidDateValue(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false;
  const parsed = new Date(value + "T00:00:00Z");
  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value
  );
}
function saveReportSelection() {
  try {
    sessionStorage.setItem(
      REPORT_STORAGE_KEY,
      JSON.stringify({
        report: activeReport,
        bounds: reportBounds,
        preset: activePreset,
      }),
    );
  } catch {
    /* Private browsing may disallow storage; reports still work. */
  }
}
function restoreReportSelection() {
  try {
    const saved = JSON.parse(
      sessionStorage.getItem(REPORT_STORAGE_KEY) || "null",
    );
    if (!saved || !["category", "daily", "monthly"].includes(saved.report))
      return;
    if (!Array.isArray(saved.bounds) || saved.bounds.length !== 2) return;
    const [start, end] = saved.bounds;
    const bothBlank = start === "" && end === "";
    if (
      !bothBlank &&
      (!isValidDateValue(start) || !isValidDateValue(end) || start > end)
    )
      return;
    if (!["this", "last", "seven", "all", "custom"].includes(saved.preset))
      return;
    activeReport = saved.report;
    reportBounds = [start, end];
    activePreset = saved.preset;
  } catch {
    /* Invalid or unavailable storage: use defaults. */
  }
}
restoreReportSelection();
function readUrlPage(param) {
  const raw = new URLSearchParams(window.location.search).get(param);
  const parsed = Number(raw);
  return Number.isSafeInteger(parsed) && parsed >= 1 && parsed <= 100000
    ? parsed
    : 1;
}
function syncUrlParams(updates) {
  const url = new URL(window.location.href);
  for (const [key, val] of Object.entries(updates)) {
    if (val === null || val === undefined || val === "") {
      url.searchParams.delete(key);
    } else {
      url.searchParams.set(key, String(val));
    }
  }
  const next = url.pathname + url.search + url.hash;
  if (
    next !==
    window.location.pathname + window.location.search + window.location.hash
  ) {
    history.replaceState(null, "", next);
  }
}

let expensePage = readUrlPage("page"),
  reportPage = readUrlPage("reportPage"),
  currentExpenses = [],
  totalExpenses = 0,
  currentReport = null,
  busy = false,
  refreshVersion = 0;
const query = (obj) =>
  Object.entries(obj)
    .filter(([k, v]) => v !== undefined && v !== null && v !== "")
    .map(([k, v]) => encodeURIComponent(k) + "=" + encodeURIComponent(v))
    .join("&");
async function api(path, options = {}) {
  let response;
  try {
    response = await fetch("/api/v1" + path, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });
  } catch (e) {
    throw Error(
      "Could not reach the server. Check your connection and try again.",
    );
  }
  if (response.status === 204) return null;
  let body;
  try {
    body = await response.json();
  } catch {
    throw Error("The server returned an invalid response.");
  }
  if (!response.ok) throw Error(body?.error?.message || "Request failed.");
  return body;
}
function notify(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => el.classList.remove("show"), 3500);
}
function setLoading(show) {
  busy = show;
  document
    .querySelectorAll("#expenseForm button[type=submit],#deleteConfirm")
    .forEach((b) => (b.disabled = show));
}
function failMessage(msg, id = "modalError") {
  const el = $(id);
  el.textContent = msg;
  el.classList.add("visible");
}
function clearMessage(id) {
  const el = $(id);
  el.classList.remove("visible");
  el.textContent = "";
}
function inRange(e, a, b) {
  return (!a || e.date >= a) && (!b || e.date <= b);
}
function sum(list) {
  return list.reduce((s, e) => s + e.amount, 0);
}
function group(list, key) {
  let m = new Map();
  for (const e of list) {
    const k = key(e);
    m.set(k, (m.get(k) || 0) + e.amount);
  }
  return [...m];
}
function badge(c) {
  return (
    '<span class="badge ' +
    c.id +
    '">' +
    icon(c.ico) +
    " " +
    escapeText(c.label) +
    "</span>"
  );
}
function iconSquare(c) {
  return '<span class="category-icon ' + c.id + '">' + icon(c.ico) + "</span>";
}
function donut(el, groups, total) {
  if (!total) {
    el.style.background = "conic-gradient(var(--soft) 0% 100%)";
    return;
  }
  let at = 0;
  const parts = groups.map(([id, cents]) => {
    const end = at + (cents / total) * 100;
    const segment = cat(id).color + " " + at + "% " + end + "%";
    at = end;
    return segment;
  });
  el.style.background = "conic-gradient(" + parts.join(",") + ")";
}
let sessionReady = false;
function go(page) {
  activePage = page;
  document.querySelectorAll(".page").forEach((el) => {
    const selected = el.id === page;
    el.classList.toggle("active", selected);
    // Keep the API-backed pages covered until their first response is ready.
    if (selected && (page === "dashboard" || page === "reports")) {
      el.classList.add("data-loading");
      el.classList.remove("data-error");
    }
  });
  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.classList.toggle("active", el.dataset.nav === page);
    el.setAttribute("aria-current", el.dataset.nav === page ? "page" : "false");
  });
  $("sidebar").classList.remove("open");
  $("screenOverlay").classList.remove("show");
  $("mobileMenu").setAttribute("aria-expanded", "false");
  window.scrollTo(0, 0);
  if (sessionReady) {
    if (page === "expenses") loadExpenses();
    if (page === "reports") loadReport();
    if (page === "dashboard") loadDashboard();
  }
}
// Keep SPA navigation in the URL so refresh and Back/Forward restore the page.
const VALID_PAGES = new Set(["dashboard", "expenses", "reports", "about"]);
function pageFromHash() {
  let candidate;
  try {
    candidate = decodeURIComponent(window.location.hash.slice(1)).toLowerCase();
  } catch {
    return "dashboard";
  }
  return VALID_PAGES.has(candidate) ? candidate : "dashboard";
}
function navigate(page) {
  if (!VALID_PAGES.has(page)) return;
  const url = new URL(window.location.href);
  if (page !== "expenses") url.searchParams.delete("page");
  else url.searchParams.set("page", String(expensePage));
  if (page !== "reports") url.searchParams.delete("reportPage");
  else url.searchParams.set("reportPage", String(reportPage));
  url.hash = "#" + page;
  history.pushState(null, "", url.pathname + url.search + url.hash);
  go(page);
}
window.addEventListener("hashchange", () => {
  expensePage = readUrlPage("page");
  reportPage = readUrlPage("reportPage");
  go(pageFromHash());
});
window.addEventListener("popstate", () => {
  expensePage = readUrlPage("page");
  reportPage = readUrlPage("reportPage");
  go(pageFromHash());
});
document
  .querySelectorAll("[data-nav],[data-go]")
  .forEach((el) =>
    el.addEventListener("click", () =>
      navigate(el.dataset.nav || el.dataset.go),
    ),
  );
$("mobileMenu").onclick = () => {
  $("sidebar").classList.add("open");
  $("screenOverlay").classList.add("show");
  $("mobileMenu").setAttribute("aria-expanded", "true");
};
$("screenOverlay").onclick = () => {
  $("sidebar").classList.remove("open");
  $("screenOverlay").classList.remove("show");
  $("mobileMenu").setAttribute("aria-expanded", "false");
};
// Mobile smart sticky header: one scroll controller, no new frontend assets.
// Show while at the top, scrolling up, using the drawer, or focusing the header.
const mobileHeader = document.querySelector(".main > .topbar");
const mobileHeaderMedia = window.matchMedia("(max-width: 800px)");
let lastHeaderScroll = Math.max(0, window.scrollY);
let headerFramePending = false;
function showMobileHeader() {
  mobileHeader?.classList.remove("smart-header-hidden");
}
function updateMobileHeader() {
  headerFramePending = false;
  if (!mobileHeader) return;
  const position = Math.max(0, window.scrollY);
  const drawerOpen =
    $("sidebar").classList.contains("open") ||
    $("mobileMenu").getAttribute("aria-expanded") === "true";
  const focusInside = mobileHeader.contains(document.activeElement);
  const modalOpen = Boolean(document.querySelector(".modal-overlay.open"));
  if (
    !mobileHeaderMedia.matches ||
    position <= 96 ||
    drawerOpen ||
    focusInside ||
    modalOpen
  ) {
    showMobileHeader();
    lastHeaderScroll = position;
    return;
  }
  const movement = position - lastHeaderScroll;
  if (movement > 12) {
    mobileHeader.classList.add("smart-header-hidden");
    lastHeaderScroll = position;
  } else if (movement < -12) {
    showMobileHeader();
    lastHeaderScroll = position;
  }
}
window.addEventListener(
  "scroll",
  () => {
    if (headerFramePending) return;
    headerFramePending = true;
    requestAnimationFrame(updateMobileHeader);
  },
  { passive: true },
);
$("mobileMenu").addEventListener("click", showMobileHeader);
$("screenOverlay").addEventListener("click", showMobileHeader);
mobileHeader?.addEventListener("focusin", showMobileHeader);
$("sidebar").addEventListener("focusin", showMobileHeader);
window.addEventListener("hashchange", showMobileHeader);
window.addEventListener(
  "resize",
  () => {
    lastHeaderScroll = Math.max(0, window.scrollY);
    showMobileHeader();
  },
  { passive: true },
);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) showMobileHeader();
});
const savedTheme = localStorage.getItem("spendlog-option-c-theme");
if (savedTheme === "light") document.body.classList.remove("dark");
else document.body.classList.add("dark");
function themeIcon() {
  $("themeToggle").innerHTML = icon(
    document.body.classList.contains("dark") ? "sun" : "moon",
  );
}
$("themeToggle").onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "spendlog-option-c-theme",
    document.body.classList.contains("dark") ? "dark" : "light",
  );
  themeIcon();
};
themeIcon();
CATS.forEach((c) => {
  $("expenseCategory").add(new Option(c.label, c.id));
  $("modalCategory").add(new Option(c.label, c.id));
});
const hour = new Date().getHours();
$("greeting").textContent =
  hour < 12 ? "Good morning!" : hour < 18 ? "Good afternoon!" : "Good evening!";
async function getAll(startDate, endDate) {
  // bounded batches, enough for classroom-scale reports and dashboard
  const result = await api("/reports?" + query({ startDate, endDate }));
  return result.data;
}
async function loadDashboard() {
  const revision = ++refreshVersion;
  $("dashboard").classList.add("data-loading");
  $("dashboard").classList.remove("data-error");
  const mode = $("dashboardPeriod").value;
  const now = today();
  let from = "",
    end = "";
  if (mode === "this") {
    from = monthStart(now);
    end = now;
  } else if (mode === "last") {
    from = shiftMonth(now, -1);
    end = monthEnd(from);
  }
  try {
    const [data, recent] = await Promise.all([
      getAll(from, end),
      api("/expenses?" + query({ page: 1, limit: 5, sort: "newest" })),
    ]);
    if (revision !== refreshVersion || activePage !== "dashboard") return;
    const spent = data.total,
      groups = data.category.map((c) => [c.name, c.amount]);
    $("dashSpent").textContent = money(spent);
    $("dashCount").textContent = data.transactionCount;
    const days =
      mode === "this"
        ? dayCount(from, now)
        : mode === "last"
          ? dayCount(from, end)
          : data.daily.length
            ? dayCount(
                data.daily[0].date,
                data.daily[data.daily.length - 1].date,
              )
            : 0;
    $("dashAverage").textContent = money(days ? Math.round(spent / days) : 0);
    $("dashSpentMeta").textContent =
      mode === "all" ? "All recorded dates" : fmt(from) + " – " + fmt(end);
    $("dashboardDonutSum").textContent = compact(spent);
    donut($("dashboardDonut"), groups, spent);
    $("dashboardDonut").classList.toggle("zero-donut", !spent);
    document
      .querySelector(".spend-area")
      .classList.toggle("has-no-data", !spent);
    $("dashboardLegend").innerHTML =
      data.category
        .map(
          (c) =>
            '<div class="legend-entry"><span class="dot" style="background:' +
            cat(c.name).color +
            '"></span><span>' +
            escapeText(cat(c.name).label) +
            "</span><strong>" +
            (spent ? Math.round((c.amount / spent) * 100) : 0) +
            "%</strong></div>",
        )
        .join("") ||
      '<div class="chart-empty">' +
        icon("chart-pie") +
        "<strong>No spending data yet</strong><p>Add an expense to see where your money goes.</p></div>";
    $("insightText").textContent = spent
      ? cat(data.category[0].name).label +
        " is your largest spending category, accounting for " +
        ((data.category[0].amount / spent) * 100).toFixed(1) +
        "% of spending in this period."
      : "No expenses in this period yet. Use Add Expense to get started.";
    const cv = $("compareValue");
    cv.classList.remove("negative", "positive");
    if (mode === "all") {
      cv.textContent = "Not applicable";
      $("compareNote").textContent =
        "All Time has no equivalent previous period.";
    } else {
      let prevStart = shiftMonth(from, -1),
        prevEnd =
          mode === "this"
            ? dayShift(prevStart, dayCount(from, end) - 1) > monthEnd(prevStart)
              ? monthEnd(prevStart)
              : dayShift(prevStart, dayCount(from, end) - 1)
            : monthEnd(prevStart);
      const previous = await getAll(prevStart, prevEnd);
      if (revision !== refreshVersion) return;
      const difference = spent - previous.total;
      if (previous.total === 0) {
        cv.textContent = "No comparison";
        $("compareNote").textContent =
          "No spending recorded in the previous equivalent period.";
      } else {
        const change = Math.abs((difference / previous.total) * 100).toFixed(1);
        cv.textContent =
          change +
          "% " +
          (difference > 0 ? "more" : difference < 0 ? "less" : "change");
        cv.classList.add(difference > 0 ? "negative" : "positive");
        $("compareNote").textContent =
          money(spent) +
          " vs " +
          money(previous.total) +
          " (" +
          fmt(prevStart) +
          " – " +
          fmt(prevEnd) +
          ")";
      }
    }
    $("recentList").innerHTML = recent.data.length
      ? recent.data
          .map(
            (e) =>
              '<div class="recent-item">' +
              iconSquare(cat(e.category)) +
              '<div class="details"><strong>' +
              escapeText(e.description) +
              "</strong><span>" +
              fmt(e.date) +
              " · " +
              escapeText(cat(e.category).label) +
              '</span></div><span class="price">' +
              money(e.amount) +
              "</span></div>",
          )
          .join("")
      : '<div class="empty-state recent-empty">' +
        icon("receipt-text") +
        '<strong>No expenses recorded yet</strong><p>Record an expense to see your latest activity here.</p><button class="button secondary" data-empty-add>Add first expense</button></div>';
    if (!recent.data.length)
      $("recentList").querySelector("[data-empty-add]").onclick = () =>
        openExpense();
    if (revision === refreshVersion && activePage === "dashboard") {
      $("dashboard").classList.remove("data-loading", "data-error");
    }
  } catch (e) {
    if (revision === refreshVersion && activePage === "dashboard") {
      $("dashboard").classList.remove("data-loading");
      $("dashboard").classList.add("data-error");
      notify(e.message);
    }
  }
}
$("dashboardPeriod").onchange = loadDashboard;
let typingTimer;
function buildPageWindow(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current, current - 1, current + 1]);
  const sorted = [...pages]
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b);
  const result = [];
  for (let i = 0; i < sorted.length; i++) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) result.push("...");
    result.push(sorted[i]);
  }
  return result;
}

$("expenseSearch").addEventListener("input", () => {
  clearTimeout(typingTimer);
  typingTimer = setTimeout(() => {
    expensePage = 1;
    syncUrlParams({ page: 1 });
    loadExpenses();
  }, 220);
});
$("expenseCategory").onchange = $("expenseSort").onchange = () => {
  expensePage = 1;
  syncUrlParams({ page: 1 });
  loadExpenses();
};
let expenseRevision = 0;
async function loadExpenses() {
  const revision = ++expenseRevision;
  const params = query({
    page: expensePage,
    limit: 10,
    search: $("expenseSearch").value.trim(),
    category:
      $("expenseCategory").value === "all" ? "" : $("expenseCategory").value,
    sort: $("expenseSort").value,
  });
  if (activePage === "expenses") {
    $("recordCount").textContent = "Loading…";
    $("expenseRows").innerHTML =
      '<tr><td colspan="5"><div class="expense-loading" role="status" aria-live="polite"><span class="expense-spinner" aria-hidden="true"></span> Loading your expenses…</div></td></tr>';
  }
  try {
    const body = await api("/expenses?" + params);
    if (body.pagination.pages > 0 && expensePage > body.pagination.pages) {
      expensePage = body.pagination.pages;
      syncUrlParams({ page: expensePage });
      return loadExpenses();
    }
    if (body.pagination.pages === 0 && expensePage !== 1) {
      expensePage = 1;
      syncUrlParams({ page: 1 });
    } else if (activePage === "expenses") {
      syncUrlParams({ page: expensePage });
    }

    if (revision !== expenseRevision || activePage !== "expenses") return;
    currentExpenses = body.data;
    totalExpenses = body.pagination.total;
    $("recordCount").textContent =
      body.data.length + " shown · " + totalExpenses + " total";
    $("expenseRows").innerHTML = body.data.length
      ? body.data
          .map(
            (e) =>
              "<tr><td>" +
              fmt(e.date) +
              "</td><td>" +
              escapeText(e.description) +
              "</td><td>" +
              badge(cat(e.category)) +
              '</td><td class="amount">' +
              money(e.amount) +
              '</td><td class="actions"><button class="action" data-edit="' +
              e.id +
              '" aria-label="Edit ' +
              escapeText(e.description) +
              '" title="Edit">' +
              icon("pencil") +
              '</button><button class="action delete" data-delete="' +
              e.id +
              '" aria-label="Delete ' +
              escapeText(e.description) +
              '" title="Delete">' +
              icon("trash-2") +
              "</button></td></tr>",
          )
          .join("")
      : '<tr><td colspan="5"><div class="empty-state table-empty">' +
        icon(
          totalExpenses === 0 &&
            !$("expenseSearch").value.trim() &&
            $("expenseCategory").value === "all"
            ? "receipt-text"
            : "search",
        ) +
        "<strong>" +
        (totalExpenses === 0 &&
        !$("expenseSearch").value.trim() &&
        $("expenseCategory").value === "all"
          ? "No expenses recorded yet"
          : "No matching expenses") +
        "</strong><p>" +
        (totalExpenses === 0 &&
        !$("expenseSearch").value.trim() &&
        $("expenseCategory").value === "all"
          ? "Start tracking your spending with your first expense."
          : "Try changing your search or category filter.") +
        "</p>" +
        (totalExpenses === 0 &&
        !$("expenseSearch").value.trim() &&
        $("expenseCategory").value === "all"
          ? '<button class="button" data-empty-add>Add First Expense</button>'
          : "") +
        "</div></td></tr>";
    const addFromEmpty = $("expenseRows").querySelector("[data-empty-add]");
    if (addFromEmpty) addFromEmpty.onclick = () => openExpense();
    $("expenseRows")
      .querySelectorAll("[data-edit]")
      .forEach((b) => (b.onclick = () => openExpense(b.dataset.edit)));
    $("expenseRows")
      .querySelectorAll("[data-delete]")
      .forEach((b) => (b.onclick = () => openDelete(b.dataset.delete)));
    renderPager(body.pagination);
  } catch (e) {
    if (revision !== expenseRevision || activePage !== "expenses") return;
    $("recordCount").textContent = "Unable to load";
    $("expenseRows").innerHTML =
      '<tr><td colspan="5"><div class="empty-state table-empty" role="alert"><strong>Could not load expenses</strong><p>Your records were not deleted. Check your connection and retry.</p><button type="button" class="button secondary" id="retryExpenses">Try Again</button></div></td></tr>';
    $("retryExpenses").onclick = loadExpenses;
    notify(e.message);
  }
}
function renderPager(p) {
  const footer = document.querySelector(".table-footer");
  footer.innerHTML = "";
  const txt = document.createElement("span");
  txt.textContent =
    "Your browser’s records · " +
    p.total +
    " total expenses" +
    (p.pages > 0 ? " (Page " + p.page + " of " + p.pages + ")" : "");
  footer.append(txt);

  if (p.pages > 1) {
    const nav = document.createElement("div");
    nav.className = "pager-controls";

    const prev = document.createElement("button");
    prev.type = "button";
    prev.textContent = "Previous";
    prev.className = "pager-btn";
    prev.disabled = p.page <= 1;
    prev.onclick = () => {
      expensePage = Math.max(1, expensePage - 1);
      syncUrlParams({ page: expensePage });
      loadExpenses();
    };
    nav.append(prev);

    for (const item of buildPageWindow(p.page, p.pages)) {
      if (item === "...") {
        const dots = document.createElement("span");
        dots.className = "pager-ellipsis";
        dots.textContent = "…";
        nav.append(dots);
      } else {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = String(item);
        btn.className = "pager-btn" + (item === p.page ? " active" : "");
        btn.setAttribute("aria-current", item === p.page ? "page" : "false");
        btn.onclick = () => {
          if (item === expensePage) return;
          expensePage = item;
          syncUrlParams({ page: expensePage });
          loadExpenses();
        };
        nav.append(btn);
      }
    }

    const next = document.createElement("button");
    next.type = "button";
    next.textContent = "Next";
    next.className = "pager-btn";
    next.disabled = p.page >= p.pages;
    next.onclick = () => {
      expensePage = Math.min(p.pages, expensePage + 1);
      syncUrlParams({ page: expensePage });
      loadExpenses();
    };
    nav.append(next);

    footer.append(nav);
  }
}

// Presentation-only labels; report amounts and grouping remain API-owned.
function reportPeriodLabel(key, kind) {
  if (kind === "daily") return fmt(key);
  if (kind === "monthly" && /^\d{4}-(0[1-9]|1[0-2])$/.test(key)) {
    const [year, month] = key.split("-").map(Number);
    return new Intl.DateTimeFormat("en-US", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(year, month - 1, 1)));
  }
  return key;
}

// Consistent column chart for sparse and multi-period reports.
// Values and report grouping remain generated by the existing API.
function barChart(groups, kind) {
  if (!groups.length)
    return '<div class="empty">No expenses for this date range.</div>';
  const limited = groups.slice(-31);
  const max = Math.max(1, ...limited.map((entry) => entry[1]));
  const countClass = limited.length <= 2 ? " report-chart-sparse" : "";
  return (
    '<div class="report-chart' +
    countClass +
    '" role="list" aria-label="Spending by ' +
    kind +
    '">' +
    limited
      .map(([key, value]) => {
        const label = reportPeriodLabel(key, kind);
        const axisLabel =
          kind === "monthly" && /^\d{4}-\d{2}$/.test(key)
            ? new Intl.DateTimeFormat("en-US", {
                month: "short",
                year: "numeric",
                timeZone: "UTC",
              }).format(
                new Date(
                  Date.UTC(
                    Number(key.slice(0, 4)),
                    Number(key.slice(5, 7)) - 1,
                    1,
                  ),
                ),
              )
            : kind === "daily"
              ? key.slice(5)
              : key;
        return (
          '<div class="bar-col" role="listitem" aria-label="' +
          escapeText(label) +
          ": " +
          escapeText(money(value)) +
          '">' +
          '<span class="bar-value">' +
          escapeText(compact(value)) +
          "</span>" +
          '<div class="bar" style="height:' +
          Math.max(5, (135 * value) / max).toFixed(1) +
          'px"></div>' +
          '<span class="bar-date" title="' +
          escapeText(label) +
          '">' +
          escapeText(axisLabel) +
          "</span></div>"
        );
      })
      .join("") +
    "</div>"
  );
}
const REPORT_PAGE_SIZE = 10;

function syncReportDateConstraints() {
  const maxDate = today();
  const startEl = $("reportStart");
  const endEl = $("reportEnd");
  if (!startEl || !endEl) return;
  startEl.max = maxDate;
  endEl.max = maxDate;
  if (startEl.value && isValidDateValue(startEl.value)) {
    endEl.min = startEl.value;
    if (endEl.value && endEl.value < startEl.value) {
      endEl.value = startEl.value;
    }
  } else {
    endEl.removeAttribute("min");
  }
}

function setReportPartialLoading(loading) {
  const body = document.querySelector("#reports .report-body");
  if (!body) return;
  body.classList.toggle("is-updating", loading);
  let banner = $("reportLoadingBanner");
  if (loading) {
    if (!banner) {
      banner = document.createElement("div");
      banner.id = "reportLoadingBanner";
      banner.className = "report-loading-banner";
      banner.setAttribute("role", "status");
      banner.innerHTML =
        '<span class="expense-spinner" aria-hidden="true"></span> Updating report data…';
      body.prepend(banner);
    }
  } else if (banner) {
    banner.remove();
  }
}

function renderReportPager(totalRows, totalPages) {
  const pager = $("reportPager");
  if (!pager) return;
  pager.innerHTML = "";
  if (totalRows === 0 || totalPages <= 1) {
    pager.hidden = true;
    return;
  }
  pager.hidden = false;

  const info = document.createElement("span");
  info.className = "small muted";
  info.textContent =
    "Showing page " +
    reportPage +
    " of " +
    totalPages +
    " (" +
    totalRows +
    " rows)";
  pager.append(info);

  const nav = document.createElement("div");
  nav.className = "pager-controls";

  const prev = document.createElement("button");
  prev.type = "button";
  prev.textContent = "Previous";
  prev.className = "pager-btn";
  prev.disabled = reportPage <= 1;
  prev.onclick = () => {
    reportPage = Math.max(1, reportPage - 1);
    syncUrlParams({ reportPage });
    renderReportView();
  };
  nav.append(prev);

  for (const item of buildPageWindow(reportPage, totalPages)) {
    if (item === "...") {
      const dots = document.createElement("span");
      dots.className = "pager-ellipsis";
      dots.textContent = "…";
      nav.append(dots);
    } else {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = String(item);
      btn.className = "pager-btn" + (item === reportPage ? " active" : "");
      btn.setAttribute("aria-current", item === reportPage ? "page" : "false");
      btn.onclick = () => {
        if (item === reportPage) return;
        reportPage = item;
        syncUrlParams({ reportPage });
        renderReportView();
      };
      nav.append(btn);
    }
  }

  const next = document.createElement("button");
  next.type = "button";
  next.textContent = "Next";
  next.className = "pager-btn";
  next.disabled = reportPage >= totalPages;
  next.onclick = () => {
    reportPage = Math.min(totalPages, reportPage + 1);
    syncUrlParams({ reportPage });
    renderReportView();
  };
  nav.append(next);

  pager.append(nav);
}

const collapsedDailyMonths = new Set();

function toggleDailyMonth(monthKey) {
  if (collapsedDailyMonths.has(monthKey)) {
    collapsedDailyMonths.delete(monthKey);
  } else {
    collapsedDailyMonths.add(monthKey);
  }
  renderReportView();
}

function groupDailyByMonth(dailyItems) {
  const map = new Map();
  for (const item of dailyItems) {
    const monthKey = item.date.slice(0, 7);
    if (!map.has(monthKey)) {
      map.set(monthKey, { month: monthKey, amount: 0, days: [] });
    }
    const entry = map.get(monthKey);
    entry.amount += item.amount;
    entry.days.push(item);
  }
  return [...map.values()];
}

function renderReportView() {
  const d = currentReport;
  if (!d) return;
  const kind = activeReport;
  const chosen = [...reportBounds];

  $("reportHeading").textContent =
    kind === "category"
      ? "Spending by Category"
      : kind === "daily"
        ? "Daily Spending"
        : "Monthly Spending";
  $("reportDescription").textContent =
    kind === "category"
      ? "Categories and their share of spending."
      : kind === "daily"
        ? "Daily spending grouped under collapsible month headers."
        : "Spending totals for each calendar month.";

  // Always compute summary totals, percentages, and charts from the COMPLETE filtered dataset
  $("reportCount").textContent = d.transactionCount + " expenses";
  $("reportSummaryTotal").textContent = money(d.total);
  $("reportTotal").textContent = money(d.total);
  $("reportPeriod").textContent =
    chosen[0] && chosen[1]
      ? fmt(chosen[0]) + " – " + fmt(chosen[1])
      : "All recorded dates";

  if (kind === "daily") {
    const groupedMonths = groupDailyByMonth(d.daily);
    const totalPages = Math.max(
      1,
      Math.ceil(groupedMonths.length / REPORT_PAGE_SIZE),
    );
    if (reportPage > totalPages) reportPage = totalPages;
    if (reportPage < 1) reportPage = 1;
    if (activePage === "reports") {
      syncUrlParams({ reportPage });
    }

    const startIdx = (reportPage - 1) * REPORT_PAGE_SIZE;
    const pageMonths = groupedMonths.slice(
      startIdx,
      startIdx + REPORT_PAGE_SIZE,
    );

    $("reportTableHead").innerHTML =
      '<tr><th>Month / Date</th><th class="amount">Total Amount</th></tr>';

    if (!pageMonths.length) {
      $("reportTableBody").innerHTML =
        '<tr><td colspan="2" class="empty">No expenses in the selected period.</td></tr>';
    } else {
      const rowsHtml = [];
      for (const m of pageMonths) {
        const isOpen = !collapsedDailyMonths.has(m.month);
        rowsHtml.push(
          '<tr class="month-group-row' +
            (isOpen ? "" : " is-collapsed") +
            '" data-month-toggle="' +
            escapeText(m.month) +
            '" aria-expanded="' +
            String(isOpen) +
            '">' +
            '<td><button type="button" class="month-toggle-btn">' +
            '<span class="month-caret">' +
            '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>' +
            "</span>" +
            "<span>" +
            escapeText(reportPeriodLabel(m.month, "monthly")) +
            "</span>" +
            "</button></td>" +
            '<td class="amount">' +
            money(m.amount) +
            "</td></tr>",
        );
        if (isOpen) {
          for (const dayItem of m.days) {
            rowsHtml.push(
              '<tr class="month-child-row"><td>' +
                escapeText(reportPeriodLabel(dayItem.date, "daily")) +
                '</td><td class="amount">' +
                money(dayItem.amount) +
                "</td></tr>",
            );
          }
        }
      }
      $("reportTableBody").innerHTML = rowsHtml.join("");
      $("reportTableBody")
        .querySelectorAll("[data-month-toggle]")
        .forEach((tr) => {
          tr.onclick = () => toggleDailyMonth(tr.dataset.monthToggle);
        });
    }

    const reportVisual = document.querySelector(".report-visual");
    const allDailyGroups = d.daily.map((x) => [x.date, x.amount]);
    reportVisual.classList.toggle("is-period", allDailyGroups.length > 0);
    if (!d.transactionCount) {
      reportVisual.classList.add("report-is-empty");
      $("reportVisualization").innerHTML =
        '<div class="empty-state report-empty">' +
        icon("chart-pie") +
        "<strong>No expenses in the selected period</strong><p>Change the date range or record an expense to generate this report.</p></div>";
      document.querySelector(".report-visual .table-scroller").hidden = true;
      renderReportPager(0, 0);
    } else {
      reportVisual.classList.remove("report-is-empty");
      document.querySelector(".report-visual .table-scroller").hidden = false;
      $("reportVisualization").innerHTML = barChart(allDailyGroups, "daily");
      renderReportPager(groupedMonths.length, totalPages);
    }
    return;
  }

  // Standard Category and untouched Monthly views
  const fullGroups =
    kind === "category"
      ? d.category.map((x) => [x.name, x.amount])
      : d.monthly.map((x) => [x.month, x.amount]);

  const totalPages = Math.max(
    1,
    Math.ceil(fullGroups.length / REPORT_PAGE_SIZE),
  );
  if (reportPage > totalPages) reportPage = totalPages;
  if (reportPage < 1) reportPage = 1;
  if (activePage === "reports") {
    syncUrlParams({ reportPage });
  }

  const startIdx = (reportPage - 1) * REPORT_PAGE_SIZE;
  const pageGroups = fullGroups.slice(startIdx, startIdx + REPORT_PAGE_SIZE);

  $("reportTableHead").innerHTML =
    kind === "category"
      ? '<tr><th>Category</th><th class="amount">Amount</th><th class="amount">Share</th></tr>'
      : '<tr><th>Month</th><th class="amount">Total Amount</th></tr>';

  $("reportTableBody").innerHTML = pageGroups.length
    ? pageGroups
        .map(
          ([key, value]) =>
            "<tr><td>" +
            (kind === "category"
              ? badge(cat(key))
              : escapeText(reportPeriodLabel(key, kind))) +
            '</td><td class="amount">' +
            money(value) +
            "</td>" +
            (kind === "category"
              ? '<td class="amount">' +
                (d.total ? ((value / d.total) * 100).toFixed(1) : "0.0") +
                "%</td>"
              : "") +
            "</tr>",
        )
        .join("")
    : '<tr><td colspan="3" class="empty">No expenses in the selected period.</td></tr>';

  const reportVisual = document.querySelector(".report-visual");
  reportVisual.classList.toggle(
    "is-period",
    kind !== "category" && fullGroups.length > 0,
  );
  if (!d.transactionCount) {
    reportVisual.classList.add("report-is-empty");
    $("reportVisualization").innerHTML =
      '<div class="empty-state report-empty">' +
      icon("chart-pie") +
      "<strong>No expenses in the selected period</strong><p>Change the date range or record an expense to generate this report.</p></div>";
    document.querySelector(".report-visual .table-scroller").hidden = true;
    renderReportPager(0, 0);
  } else {
    reportVisual.classList.remove("report-is-empty");
    document.querySelector(".report-visual .table-scroller").hidden = false;
    if (kind === "category") {
      $("reportVisualization").innerHTML =
        '<div id="reportDonut" class="donut"><div class="center"><strong>' +
        compact(d.total) +
        "</strong><span>Total spending</span></div></div>";
      donut($("reportDonut"), fullGroups, d.total);
    } else {
      $("reportVisualization").innerHTML = barChart(fullGroups, kind);
    }
    renderReportPager(fullGroups.length, totalPages);
  }
}

let reportRevision = 0;
async function loadReport() {
  const revision = ++reportRevision;
  // Clear full-page cover immediately so filters/tabs remain interactive during partial refresh
  $("reports").classList.remove("data-loading", "data-error");
  setReportPartialLoading(true);
  const chosen = [...reportBounds];
  try {
    const d = await getAll(...chosen);
    if (
      activePage !== "reports" ||
      revision !== reportRevision ||
      chosen.join() !== reportBounds.join()
    )
      return;
    currentReport = d;
    setReportPartialLoading(false);
    renderReportView();
  } catch (e) {
    if (revision === reportRevision && activePage === "reports") {
      setReportPartialLoading(false);
      notify(e.message);
    }
  }
}

function setPreset(which) {
  const now = today();
  let from = "",
    to = "";
  if (which === "this") {
    from = monthStart(now);
    to = now;
  } else if (which === "last") {
    from = shiftMonth(now, -1);
    to = monthEnd(from);
  } else if (which === "seven") {
    from = dayShift(now, -6);
    to = now;
  }
  reportBounds = [from, to];
  activePreset = which;
  reportPage = 1;
  syncUrlParams({ reportPage: 1 });
  saveReportSelection();
  $("reportStart").value = from;
  $("reportEnd").value = to;
  syncReportDateConstraints();
  document
    .querySelectorAll("[data-preset]")
    .forEach((b) => b.classList.toggle("active", b.dataset.preset === which));
  clearMessage("dateError");
  loadReport();
}

document
  .querySelectorAll("[data-preset]")
  .forEach((b) => (b.onclick = () => setPreset(b.dataset.preset)));

document.querySelectorAll("[data-report]").forEach(
  (b) =>
    (b.onclick = () => {
      activeReport = b.dataset.report;
      reportPage = 1;
      syncUrlParams({ reportPage: 1 });
      saveReportSelection();
      document.querySelectorAll("[data-report]").forEach((x) => {
        x.classList.toggle("active", x === b);
        x.setAttribute("aria-selected", String(x === b));
      });
      if (currentReport) renderReportView();
      else loadReport();
    }),
);

$("reportStart").addEventListener("change", () => {
  syncReportDateConstraints();
  clearMessage("dateError");
});
$("reportEnd").addEventListener("change", () => {
  syncReportDateConstraints();
  clearMessage("dateError");
});

$("applyDates").onclick = () => {
  const s = $("reportStart").value,
    e = $("reportEnd").value,
    maxDate = today();
  if (!s || !e || !isValidDateValue(s) || !isValidDateValue(e))
    return failMessage(
      "Please choose a valid start and end date.",
      "dateError",
    );
  if (s > maxDate || e > maxDate)
    return failMessage("Report dates cannot be in the future.", "dateError");
  if (s > e)
    return failMessage("Start date cannot be after end date.", "dateError");
  clearMessage("dateError");
  reportBounds = [s, e];
  activePreset = "custom";
  reportPage = 1;
  syncUrlParams({ reportPage: 1 });
  saveReportSelection();
  document
    .querySelectorAll("[data-preset]")
    .forEach((b) => b.classList.remove("active"));
  loadReport();
};
$("resetDates").onclick = () => setPreset("all");
function showModal(id) {
  $(id).classList.add("open");
  document.body.style.overflow = "hidden";
}
function hideModal(id) {
  $(id).classList.remove("open");
  document.body.style.overflow = "";
}
$("modalAmount").addEventListener("keydown", (ev) => {
  if (["-", "+", ".", ",", "e", "E"].includes(ev.key)) {
    ev.preventDefault();
  }
});
$("modalAmount").addEventListener("input", () => {
  $("modalAmount").value = $("modalAmount").value.replace(/[^\d]/g, "");
});

function openExpense(id = null) {
  const e = currentExpenses.find((x) => x.id === id);
  if (id && !e) {
    notify("Expense not found in this page. Refresh the list.");
    return;
  }
  editId = id;
  $("expenseForm").reset();
  clearMessage("modalError");
  const maxDate = today();
  $("modalHeading").textContent = e ? "Edit Expense" : "Add Expense";
  $("modalSubmitLabel").textContent = e ? "Save Changes" : "Save Expense";
  $("modalDate").max = maxDate;
  $("modalDate").value = e?.date || maxDate;
  $("modalCategory").value = e?.category || "food";
  $("modalDesc").value = e?.description || "";
  $("modalAmount").value = e ? String(Math.round(e.amount / 100)) : "";
  showModal("expenseModal");
  $("modalDesc").focus();
}
function closeExpense() {
  if (busy) return;
  hideModal("expenseModal");
  editId = null;
}
document
  .querySelectorAll("[data-add]")
  .forEach((b) => (b.onclick = () => openExpense()));
$("closeModal").onclick = $("cancelModal").onclick = closeExpense;
$("expenseModal").onclick = (e) => {
  if (e.target === $("expenseModal")) closeExpense();
};
$("expenseForm").onsubmit = async (ev) => {
  ev.preventDefault();
  if (busy) return;
  const amount = $("modalAmount").value.trim();
  if (!/^[1-9]\d*$/.test(amount))
    return failMessage(
      "Enter a positive whole peso amount (no decimals or minus signs).",
    );
  const pesos = Number(amount);
  const cents = pesos * 100;
  if (!Number.isSafeInteger(cents) || cents > 9999999900)
    return failMessage("Amount is too large.");
  const payload = {
    date: $("modalDate").value,
    description: $("modalDesc").value.trim(),
    category: $("modalCategory").value,
    amount: cents,
  };
  if (!payload.date || !payload.description)
    return failMessage("Please fill in all fields.");
  if (payload.date > today())
    return failMessage("Expense date cannot be in the future.");
  clearMessage("modalError");
  setLoading(true);
  try {
    await api(editId ? "/expenses/" + editId : "/expenses", {
      method: editId ? "PATCH" : "POST",
      body: JSON.stringify(payload),
    });
    hideModal("expenseModal");
    notify(editId ? "Expense updated." : "Expense added.");
    editId = null;
    refreshVersion++;
    await refreshVisible();
  } catch (e) {
    failMessage(e.message);
  } finally {
    setLoading(false);
  }
};
function openDelete(id) {
  deleteId = id;
  const e = currentExpenses.find((x) => x.id === id);
  if (!e) return;
  $("deleteText").textContent =
    "Permanently delete “" +
    e.description +
    "” (" +
    money(e.amount) +
    ") dated " +
    fmt(e.date) +
    "?";
  showModal("deleteModal");
}
function closeDelete() {
  if (busy) return;
  deleteId = null;
  hideModal("deleteModal");
}
$("deleteClose").onclick = $("deleteCancel").onclick = closeDelete;
$("deleteModal").onclick = (e) => {
  if (e.target === $("deleteModal")) closeDelete();
};
$("deleteConfirm").onclick = async () => {
  if (!deleteId || busy) return;
  setLoading(true);
  try {
    await api("/expenses/" + deleteId, { method: "DELETE" });
    hideModal("deleteModal");
    deleteId = null;
    notify("Expense permanently deleted.");
    await refreshVisible();
  } catch (e) {
    notify(e.message);
  } finally {
    setLoading(false);
  }
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if ($("sidebar").classList.contains("open")) {
      $("screenOverlay").click();
      $("mobileMenu").focus();
      return;
    }
    if ($("expenseModal").classList.contains("open")) closeExpense();
    else if ($("deleteModal").classList.contains("open")) closeDelete();
  }
});
async function refreshVisible() {
  if (activePage === "dashboard") await loadDashboard();
  if (activePage === "expenses") await loadExpenses();
  if (activePage === "reports") await loadReport();
}
// Ensure the initial browser cookie exists BEFORE concurrent expense/report requests.
$("reportStart").value = reportBounds[0];
$("reportEnd").value = reportBounds[1];
syncReportDateConstraints();
document.querySelectorAll("[data-preset]").forEach((button) => {
  button.classList.toggle("active", button.dataset.preset === activePreset);
});
document.querySelectorAll("[data-report]").forEach((button) => {
  const selected = button.dataset.report === activeReport;
  button.classList.toggle("active", selected);
  button.setAttribute("aria-selected", String(selected));
});
// Restore the selected screen immediately, even while session initialization runs.
// Data requests must wait for the browser's anonymous session to be established.
go(pageFromHash());
if (activePage === "expenses") {
  $("recordCount").textContent = "Loading…";
  $("expenseRows").innerHTML =
    '<tr><td colspan="5"><div class="expense-loading" role="status">Preparing your expense space…</div></td></tr>';
}
// Initial content is now the intended URL page; reveal it without Dashboard flash.
document.documentElement.classList.remove("spa-booting");
(async () => {
  try {
    await api("/session");
    sessionReady = true;
    // The user may have navigated while initialization was in progress.
    await refreshVisible();
  } catch (e) {
    if (activePage === "dashboard" || activePage === "reports") {
      $(activePage).classList.remove("data-loading");
      $(activePage).classList.add("data-error");
    }
    if (activePage === "expenses") {
      $("recordCount").textContent = "Connection error";
      $("expenseRows").innerHTML =
        '<tr><td colspan="5"><div class="empty-state table-empty" role="alert"><strong>Could not connect</strong><p>Your saved expenses were not changed. Reload to try again.</p></div></td></tr>';
    }
    notify("Could not initialize this browser’s expense space: " + e.message);
  }
})();
