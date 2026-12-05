(() => {
  "use strict";

  const GAS_URL = String(window.GAS_URL || "").trim();
  const PREVIEW = !GAS_URL;
  const API_ACTIONS = Object.freeze({
    publicInit: "publicInit",
    loginGoogle: "auth.loginGoogle",
    me: "auth.me",
    logout: "auth.logout",
    bookingCreate: "public.bookingCreate",
    customerPortal: "public.customerPortal",
    dashboard: "staff.dashboard",
    reservations: "staff.reservations/list",
    reservationUpdate: "staff.reservations/update",
    workOrders: "staff.workOrders/list",
    workOrderGet: "staff.workOrders/get",
    workOrderCreate: "staff.workOrders/create",
    workOrderUpdate: "staff.workOrders/update",
    workOrderItemAdd: "staff.workOrders/items/add",
    customers: "staff.customers/list",
    customerSave: "staff.customers/save",
    crmContacts: "staff.crm/list",
    crmOptOut: "staff.crm/optout",
    inventory: "staff.inventory/list",
    inventoryMove: "staff.inventory/move",
    inventoryPartSave: "staff.inventory/part/save",
    services: "staff.services/list",
    serviceSave: "staff.services/save",
    users: "staff.users/list",
    userSave: "staff.users/save",
    vehicleSave: "staff.vehicles/save",
    paymentRecord: "staff.payments/record",
    reportSummary: "staff.reports/summary",
    settingsGet: "staff.settings/get",
    settingsSave: "staff.settings/save"
  });

  const DEMO = {
    appName: "Bengkel UIM Online",
    googleClientId: "",
    settings: { phone: "021 555 0188", address: "Jl. Pendidikan No. 12, Jakarta", openingHours: "Senin–Sabtu, 08.00–17.00" },
    services: [
      { serviceId: "SRV-01", name: "Servis berkala", description: "Pemeriksaan dan perawatan rutin untuk performa motor.", price: 85000, hargaDasar: 85000, duration: 60 },
      { serviceId: "SRV-02", name: "Ganti oli", description: "Penggantian oli mesin dan pemeriksaan dasar.", price: 25000, hargaDasar: 25000, duration: 30 },
      { serviceId: "SRV-03", name: "Tune up", description: "Setel mesin, cek busi, filter udara, dan sistem bahan bakar.", price: 120000, hargaDasar: 120000, duration: 90 },
      { serviceId: "SRV-04", name: "Perbaikan rem", description: "Pemeriksaan kampas, minyak rem, dan penyetelan.", price: 65000, hargaDasar: 65000, duration: 60 }
    ],
    dashboard: {
      todayReservations: 12, activeWorkOrders: 8, completedToday: 6, revenueToday: 2450000,
      queue: [
        { workOrderId: "WO-24051", customerName: "Rina Amelia", vehicle: "Honda Vario 160", plate: "B 2841 UIM", mechanic: "Dimas", status: "Dikerjakan", progress: 68 },
        { workOrderId: "WO-24050", customerName: "Budi Santoso", vehicle: "Yamaha NMAX", plate: "B 3920 KLM", mechanic: "Andi", status: "Menunggu Diagnosis", progress: 24 },
        { workOrderId: "WO-24048", customerName: "Siti Rahma", vehicle: "Honda Beat", plate: "B 1982 PQR", mechanic: "Rizky", status: "Menunggu Suku Cadang", progress: 52 }
      ],
      lowStock: [{ name: "Oli Mesin 10W-40", quantity: 3, unit: "botol" }, { name: "Kampas Rem Depan", quantity: 2, unit: "set" }],
      recentActivity: [{ title: "WO-24051 mulai dikerjakan", detail: "Dimas · 10 menit lalu" }, { title: "Reservasi baru", detail: "Budi Santoso · 32 menit lalu" }]
    },
    reservations: [
      { appointmentId: "RSV-24061", bookingRef: "UIM-8KQ42", customerName: "Rina Amelia", phone: "0812-3456-7890", vehicle: "Honda Vario 160", plate: "B 2841 UIM", serviceName: "Servis berkala", schedule: "2026-12-05 10:30", status: "Menunggu Konfirmasi" },
      { appointmentId: "RSV-24060", bookingRef: "UIM-6TX19", customerName: "Budi Santoso", phone: "0813-2233-4455", vehicle: "Yamaha NMAX", plate: "B 3920 KLM", serviceName: "Ganti oli", schedule: "2026-12-05 11:00", status: "Dikonfirmasi" },
      { appointmentId: "RSV-24059", bookingRef: "UIM-4JP82", customerName: "Siti Rahma", phone: "0857-7788-9911", vehicle: "Honda Beat", plate: "B 1982 PQR", serviceName: "Tune up", schedule: "2026-12-05 13:00", status: "Check-in" }
    ],
    workOrders: [
      { workOrderId: "WO-24051", customerName: "Rina Amelia", vehicle: "Honda Vario 160", plate: "B 2841 UIM", mechanic: "Dimas", status: "Dikerjakan", total: 265000, updatedAt: "10:42" },
      { workOrderId: "WO-24050", customerName: "Budi Santoso", vehicle: "Yamaha NMAX", plate: "B 3920 KLM", mechanic: "Andi", status: "Menunggu Diagnosis", total: 0, updatedAt: "10:18" },
      { workOrderId: "WO-24048", customerName: "Siti Rahma", vehicle: "Honda Beat", plate: "B 1982 PQR", mechanic: "Rizky", status: "Menunggu Suku Cadang", total: 180000, updatedAt: "09:56" }
    ],
    customers: [
      { customerId: "CUS-1205", name: "Rina Amelia", phone: "0812-3456-7890", email: "rina@example.com", vehicles: "Honda Vario 160 · B 2841 UIM", visits: 8 },
      { customerId: "CUS-1204", name: "Budi Santoso", phone: "0813-2233-4455", email: "budi@example.com", vehicles: "Yamaha NMAX · B 3920 KLM", visits: 3 },
      { customerId: "CUS-1203", name: "Siti Rahma", phone: "0857-7788-9911", email: "siti@example.com", vehicles: "Honda Beat · B 1982 PQR", visits: 5 }
    ],
    crmContacts: [
      { contactId: "CRM-0142", name: "Rina Amelia", phone: "0812-3456-7890", email: "rina@example.com", optOut: false, source: "Reservasi" },
      { contactId: "CRM-0138", name: "Budi Santoso", phone: "0813-2233-4455", email: "budi@example.com", optOut: true, source: "Loket" },
      { contactId: "CRM-0132", name: "Siti Rahma", phone: "0857-7788-9911", email: "siti@example.com", optOut: false, source: "Portal pelanggan" }
    ],
    users: [
      { userId: "USR-001", nama: "Nadia Putri", email: "nadia@example.com", peran: "Admin", statusAktif: true },
      { userId: "USR-002", nama: "Dimas Pratama", email: "dimas@example.com", peran: "Mekanik", statusAktif: true }
    ],
    vehicles: [
      { vehicleId: "VEH-521", customerId: "CUS-1205", nomorPolisi: "B 2841 UIM", merek: "Honda", model: "Vario 160", tahun: 2024 },
      { vehicleId: "VEH-520", customerId: "CUS-1204", nomorPolisi: "B 3920 KLM", merek: "Yamaha", model: "NMAX", tahun: 2023 }
    ],
    inventory: [
      { partId: "PRT-102", sku: "OLI-1040", name: "Oli Mesin 10W-40", stock: 3, minimum: 8, unit: "botol", price: 68000 },
      { partId: "PRT-098", sku: "KPD-001", name: "Kampas Rem Depan", stock: 2, minimum: 5, unit: "set", price: 95000 },
      { partId: "PRT-084", sku: "BJS-009", name: "Busi NGK CPR8EA", stock: 14, minimum: 6, unit: "pcs", price: 24000 }
    ],
    portal: {
      bookingRef: "UIM-8KQ42", customerName: "Rina Amelia", vehicle: "Honda Vario 160", plate: "B 2841 UIM", status: "Dikerjakan",
      serviceName: "Servis berkala", schedule: "5 Desember 2026 · 10.30",
      timeline: [
        { title: "Reservasi diterima", date: "5 Des, 09.12", done: true },
        { title: "Kendaraan check-in", date: "5 Des, 10.26", done: true },
        { title: "Pemeriksaan dan servis", date: "Sedang berlangsung", current: true },
        { title: "Siap diambil", date: "Menunggu penyelesaian", done: false }
      ]
    },
    report: { totalReservations: 142, completed: 118, revenue: 32750000, averageTicket: 277542, trend: [35, 48, 43, 61, 58, 76, 69], labels: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"] }
  };

  const state = {
    route: "home", init: null, apiError: "", user: null, token: sessionStorage.getItem("uim_staff_token") || "",
    bookingStep: 1, booking: {}, portal: null, workOrderDetail: null, selectedInvoice: null, search: "", crmSearch: "", filter: "", pageData: null, loading: false
  };
  const $ = (selector, root = document) => root.querySelector(selector);
  const app = $("#app-shell"), sidebar = $("#sidebar"), topbar = $("#topbar"), view = $("#view");

  const NAV = [
    { group: "Operasional", items: [
      ["dashboard", "◫", "Dashboard"], ["reservations", "▤", "Reservasi"], ["work-orders", "⚙", "Perintah Kerja"],
      ["customers", "♙", "Pelanggan & Kendaraan"], ["inventory", "▦", "Suku Cadang"]
    ] },
    { group: "Bisnis", items: [["payments", "◉", "Pembayaran"], ["reports", "▥", "Laporan"], ["settings", "⚙", "Pengaturan"]] }
  ];
  const TITLES = {
    home: "Beranda", booking: "Reservasi Servis", portal: "Portal Pelanggan", login: "Masuk Staf",
    dashboard: "Dashboard", reservations: "Reservasi & Antrean", "work-orders": "Perintah Kerja",
    customers: "Pelanggan & Kendaraan", inventory: "Suku Cadang", payments: "Pembayaran & Invoice",
    reports: "Laporan", settings: "Pengaturan"
  };

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }
  function value(obj, ...keys) {
    for (const key of keys) if (obj && obj[key] !== undefined && obj[key] !== null && obj[key] !== "") return obj[key];
    return "";
  }
  function listFrom(data, ...keys) {
    if (Array.isArray(data)) return data;
    for (const key of keys) if (data && Array.isArray(data[key])) return data[key];
    if (data && data.data && Array.isArray(data.data)) return data.data;
    return [];
  }
  function currency(number) {
    const n = Number(number);
    return Number.isFinite(n) ? new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n) : "—";
  }
  function makeRequestId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
    return `uim-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
  }
  function dateText(input) {
    if (!input) return "—";
    const d = new Date(input);
    return Number.isNaN(d.getTime()) ? esc(input) : new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: input.includes(":") ? "short" : undefined }).format(d);
  }
  function normalizeStatus(status) {
    const s = String(status || "").toLowerCase();
    if (s.includes("batal")) return "status-cancelled";
    if (s.includes("selesai") || s.includes("bayar") || s.includes("serahkan")) return "status-done";
    if (s.includes("part")) return "status-parts";
    if (s.includes("dikerjakan") || s.includes("diagnosis") || s.includes("persetujuan")) return "status-progress";
    if (s.includes("konfirmasi") || s.includes("check-in")) return "status-confirmed";
    return "status-pending";
  }
  function isOptedOut(contact) {
    const raw = value(contact, "optOut", "optedOut", "isOptedOut", "optout", "status");
    const text = String(raw || "").toLowerCase().replace(/[\s_]+/g, "-");
    return raw === true || text === "true" || text === "yes" || text === "opt-out" || text === "opted-out" ||
      Boolean(value(contact, "optOutAt", "optedOutAt"));
  }
  function isActive(record) {
    const active = value(record, "statusAktif", "active", "isActive");
    return active !== false && String(active).toLowerCase() !== "false" && String(active).toLowerCase() !== "nonaktif";
  }
  function badge(status) {
    const text = status || "Belum ada status";
    return `<span class="status ${normalizeStatus(text)}">${esc(text)}</span>`;
  }
  function heading(title, subtitle, action = "") {
    return `<div class="page-heading"><div><div class="eyebrow">Bengkel UIM Online</div><h1>${esc(title)}</h1>${subtitle ? `<p>${esc(subtitle)}</p>` : ""}</div>${action ? `<div class="actions">${action}</div>` : ""}</div>`;
  }
  function cardTitle(title, subtitle = "", right = "") {
    return `<div class="card-title"><div><h2>${esc(title)}</h2>${subtitle ? `<p>${esc(subtitle)}</p>` : ""}</div>${right}</div>`;
  }
  function emptyState(title, text, action = "") {
    return `<div class="empty-state"><div class="empty-icon" aria-hidden="true">⌕</div><h3>${esc(title)}</h3><p>${esc(text)}</p>${action ? `<div class="mt-16">${action}</div>` : ""}</div>`;
  }
  function errorNotice(text) {
    return text ? `<div class="notice error" role="alert">${esc(text)}</div>` : "";
  }
  function notice(text, type = "info") {
    return `<div class="notice ${type}" role="status">${esc(text)}</div>`;
  }
  function button(label, action, primary = false, extra = "") {
    return `<button class="btn ${primary ? "btn-primary" : ""} ${extra}" type="button" data-action="${esc(action)}">${esc(label)}</button>`;
  }
  function field(label, name, type = "text", opts = {}) {
    const id = opts.id || name;
    const required = opts.required ? " required" : "";
    const placeholder = opts.placeholder ? ` placeholder="${esc(opts.placeholder)}"` : "";
    const valueAttr = opts.value != null ? ` value="${esc(opts.value)}"` : "";
    const help = opts.help ? `<span class="field-help">${esc(opts.help)}</span>` : "";
    if (type === "textarea") return `<div class="field ${opts.full ? "field-full" : ""}"><label for="${esc(id)}">${esc(label)}${opts.required ? " *" : ""}</label><textarea id="${esc(id)}" name="${esc(name)}"${required}${placeholder}>${esc(opts.value || "")}</textarea>${help}</div>`;
    if (type === "select") {
      const options = (opts.options || []).map(item => {
        const val = typeof item === "string" ? item : item.value;
        const text = typeof item === "string" ? item : item.label;
        return `<option value="${esc(val)}"${String(opts.value || "") === String(val) ? " selected" : ""}>${esc(text)}</option>`;
      }).join("");
      return `<div class="field ${opts.full ? "field-full" : ""}"><label for="${esc(id)}">${esc(label)}${opts.required ? " *" : ""}</label><select id="${esc(id)}" name="${esc(name)}"${required}>${opts.placeholder ? `<option value="">${esc(opts.placeholder)}</option>` : ""}${options}</select>${help}</div>`;
    }
    return `<div class="field ${opts.full ? "field-full" : ""}"><label for="${esc(id)}">${esc(label)}${opts.required ? " *" : ""}</label><input id="${esc(id)}" name="${esc(name)}" type="${esc(type)}"${required}${placeholder}${valueAttr}${opts.min ? ` min="${esc(opts.min)}"` : ""}${opts.step ? ` step="${esc(opts.step)}"` : ""}>${help}</div>`;
  }

  async function request(actionKey, data = {}, method = "POST") {
    if (PREVIEW) throw new Error("Mode pratinjau: tindakan ini tidak terhubung dan tidak ada perubahan yang disimpan.");
    const action = API_ACTIONS[actionKey];
    if (!action) throw new Error("Pemetaan tindakan API belum tersedia.");
    const url = new URL(GAS_URL);
    let response;
    if (method === "GET") {
      url.searchParams.set("action", action);
      response = await fetch(url.toString(), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" });
    } else {
      response = await fetch(GAS_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8", Accept: "application/json" },
        body: JSON.stringify({ action, data, token: state.token || "" })
      });
    }
    if (!response.ok) throw new Error(`Server mengembalikan HTTP ${response.status}.`);
    let result;
    try { result = await response.json(); } catch (_) { throw new Error("Respons server bukan JSON yang valid."); }
    if (!result || result.success !== true) throw new Error(value(result, "message", "error") || "Permintaan tidak berhasil.");
    return result.data;
  }

  function toast(message, type = "") {
    const region = $("#toast-region");
    const node = document.createElement("div");
    node.className = `toast ${type}`;
    node.textContent = message;
    region.append(node);
    window.setTimeout(() => node.remove(), 4800);
  }
  function setLoading(flag) {
    state.loading = flag;
    view.setAttribute("aria-busy", String(flag));
    const indicator = $(".request-indicator", view);
    if (flag && !indicator) {
      view.insertAdjacentHTML("afterbegin", `<div class="request-indicator" role="status"><span class="spinner" aria-hidden="true"></span><span>Memproses permintaan…</span></div>`);
    } else if (!flag && indicator) {
      indicator.remove();
    }
  }
  function go(route) {
    if (!TITLES[route]) return;
    state.search = "";
    state.filter = "";
    location.hash = route;
  }
  function isStaff(route = state.route) {
    return ["dashboard", "reservations", "work-orders", "customers", "inventory", "payments", "reports", "settings"].includes(route);
  }
  function renderChrome() {
    const staff = isStaff() || state.route === "login";
    app.classList.toggle("public-shell", !staff);
    sidebar.hidden = !staff;
    topbar.hidden = !staff;
    if (!staff) {
      sidebar.innerHTML = "";
      topbar.innerHTML = "";
      return;
    }
    sidebar.innerHTML = `
      <a class="brand" href="#home" aria-label="Bengkel UIM Online, beranda">
        <img src="icons/icon.svg" alt=""><span class="brand-name">Bengkel UIM<span class="brand-sub">Pusat Operasional</span></span>
      </a>
      ${NAV.map(group => `<div class="nav-group"><p class="nav-label">${esc(group.group)}</p>${group.items.map(([route, icon, label]) => `<a class="nav-link" href="#${route}" ${state.route === route ? 'aria-current="page"' : ""}><span class="nav-icon" aria-hidden="true">${icon}</span><span>${esc(label)}</span></a>`).join("")}</div>`).join("")}
      <div class="sidebar-bottom">
        ${PREVIEW ? `<div class="sidebar-note"><strong>Mode pratinjau</strong>Data contoh untuk melihat tampilan. Tidak ada perubahan yang disimpan.</div>` : ""}
        ${state.user ? `<button class="btn signout-button" data-action="logout" type="button">Keluar · ${esc(value(state.user, "name", "nama", "email") || "Staf")}</button>` : `<a class="btn w-100" href="#login">Masuk staf</a>`}
      </div>`;
    const initials = String(value(state.user, "name", "nama", "email") || "Staf").split(/\s+/).slice(0, 2).map(s => s[0]).join("").toUpperCase();
    topbar.innerHTML = `<button class="btn icon-button mobile-menu" type="button" data-action="menu" aria-label="Buka navigasi">☰</button>
      <div class="breadcrumb">${esc(state.route === "login" ? "Akses staf" : TITLES[state.route])}</div>
      <div class="topbar-actions"><div class="user-chip"><span class="avatar" aria-hidden="true">${esc(initials)}</span><span class="user-name">${esc(value(state.user, "name", "nama", "email") || "Staf Bengkel")}</span></div></div>`;
  }

  function publicHeader() {
    const brand = `<a class="brand" href="#home"><img src="icons/icon.svg" alt=""><span class="brand-name">Bengkel UIM<span class="brand-sub">Servis motor tepercaya</span></span></a>`;
    return `<div class="public-header">${brand}<nav class="public-links" aria-label="Menu pelanggan">
      <a class="btn" href="#portal">Cek status</a><a class="btn btn-primary" href="#booking">Buat reservasi</a>
      </nav></div>`;
  }

  async function loadData(route) {
    if (PREVIEW) {
      if (route === "customers") return { customers: DEMO.customers, crmContacts: DEMO.crmContacts, vehicles: DEMO.vehicles };
      if (route === "settings") return { settings: DEMO.settings, services: DEMO.services, users: DEMO.users };
      if (route === "inventory") return { inventory: DEMO.inventory, vehicles: DEMO.vehicles };
      return DEMO[({ "work-orders": "workOrders", "payments": "workOrders", "reports": "report" })[route] || route] || null;
    }
    if (route === "customers") {
      const customerResult = await request("customers", {});
      let crmContacts = [];
      let crmError = "";
      try { crmContacts = await request("crmContacts", {}); }
      catch (error) { crmError = error.message; }
      return { customers: customerResult, crmContacts, crmError };
    }
    if (route === "settings") {
      const response = await request("settingsGet", {});
      const rawSettings = response.settings || {};
      const settings = {
        appName: rawSettings.NAMA_BENGKEL,
        phone: rawSettings.TELEPON_BENGKEL,
        address: rawSettings.ALAMAT_BENGKEL,
        openingHours: rawSettings.JAM_OPERASIONAL,
        email: rawSettings.EMAIL_BENGKEL
      };
      let services = [];
      let users = [];
      let servicesError = "";
      let usersError = "";
      try { services = await request("services", {}); }
      catch (error) { servicesError = error.message; }
      try { users = await request("users", {}); }
      catch (error) { usersError = error.message; }
      return { settings, notifications: response.notifications, services, users, servicesError, usersError };
    }
    const action = {
      dashboard: "dashboard", reservations: "reservations", "work-orders": "workOrders",
      customers: "customers", inventory: "inventory", payments: "workOrders", reports: "reportSummary"
    }[route];
    if (!action) return null;
    return request(action, {});
  }

  async function renderRoute() {
    const hash = location.hash.replace(/^#\/?/, "").split("?")[0];
    state.route = TITLES[hash] ? hash : "home";
    renderChrome();
    setLoading(true);
    view.innerHTML = `<div class="page-loading"><span class="spinner" aria-hidden="true"></span><span>Memuat ${esc(TITLES[state.route].toLowerCase())}…</span></div>`;
    try {
      if (isStaff() && !PREVIEW && !state.token) {
        state.route = "login";
        renderChrome();
        view.innerHTML = renderLogin();
      } else {
        if (isStaff() && !PREVIEW && state.token && !state.user) {
          try { state.user = await request("me", {}); }
          catch (error) {
            state.token = "";
            sessionStorage.removeItem("uim_staff_token");
            state.route = "login";
            renderChrome();
            view.innerHTML = renderLogin(error.message);
            return;
          }
        }
        if (isStaff(state.route)) state.pageData = await loadData(state.route);
        else state.pageData = null;
        view.innerHTML = renderPage();
      }
    } catch (error) {
      state.pageData = null;
      view.innerHTML = `${isStaff() ? "" : `<div class="public-page">${publicHeader()}</div>`}${heading(TITLES[state.route], "Tidak dapat memuat data saat ini.")}${errorNotice(error.message)}${emptyState("Data tidak tersedia", "Periksa koneksi atau konfigurasi layanan, lalu coba lagi.", button("Coba lagi", "retry"))}`;
    } finally {
      setLoading(false);
    }
    if (state.route === "login") setupGoogleButton();
  }

  function renderPage() {
    if (state.route === "home") return renderHome();
    if (state.route === "booking") return renderBooking();
    if (state.route === "portal") return renderPortal();
    if (state.route === "login") return renderLogin();
    switch (state.route) {
      case "dashboard": return renderDashboard(state.pageData);
      case "reservations": return renderReservations(state.pageData);
      case "work-orders": return renderWorkOrders(state.pageData);
      case "customers": return renderCustomers(state.pageData);
      case "inventory": return renderInventory(state.pageData);
      case "payments": return renderPayments(state.pageData);
      case "reports": return renderReports(state.pageData);
      case "settings": return renderSettings(state.pageData);
      default: return renderHome();
    }
  }

  function renderHome() {
    const init = state.init || {};
    const services = listFrom(init.services, "services");
    const settings = init.settings || {};
    const name = value(init, "appName") || "Bengkel UIM Online";
    return `<div class="public-page">${publicHeader()}${PREVIEW ? notice("Ini pratinjau dengan data contoh. Reservasi tidak dikirim dan tidak disimpan.", "info") : ""}
      ${state.apiError ? errorNotice(state.apiError) : ""}
      <section class="hero"><div class="eyebrow" style="color:#FFE0DE">Mitra perawatan kendaraan Anda</div><h1>Motor sehat, perjalanan lebih tenang.</h1><p>Servis berkala, pemeriksaan, dan perbaikan motor dengan teknisi berpengalaman. Pilih jadwal yang nyaman untuk Anda.</p><a class="btn" href="#booking">Jadwalkan servis <span aria-hidden="true">→</span></a></section>
      <section class="section-heading"><h2>Layanan bengkel</h2><p>Pilih layanan yang sesuai. Harga dapat berubah setelah pemeriksaan kendaraan.</p></section>
      ${services.length ? `<div class="grid grid-3">${services.map(service => `<article class="card service-card"><span class="service-icon" aria-hidden="true">⚙</span><h3>${esc(value(service, "name", "nama", "serviceName") || "Layanan servis")}</h3><p>${esc(value(service, "description", "deskripsi") || "Pemeriksaan dan perawatan kendaraan oleh teknisi kami.")}</p><div class="service-price">Mulai ${currency(value(service, "price", "hargaDasar", "basePrice"))}</div></article>`).join("")}</div>` : emptyState("Layanan belum tersedia", "Informasi layanan akan muncul setelah tersedia dari server.")}
      <section class="section-heading"><h2>Servis mudah, langkah demi langkah</h2></section>
      <div class="grid grid-3"><article class="card"><span class="service-icon">01</span><h3>Pilih layanan</h3><p class="muted">Tentukan kebutuhan servis motor Anda.</p></article><article class="card"><span class="service-icon">02</span><h3>Tentukan jadwal</h3><p class="muted">Ajukan waktu yang sesuai, kami akan mengonfirmasi.</p></article><article class="card"><span class="service-icon">03</span><h3>Pantau progres</h3><p class="muted">Lihat status kendaraan melalui portal pelanggan.</p></article></div>
      <section class="card mt-16">${cardTitle("Kunjungi Bengkel UIM", "Kami siap membantu perawatan kendaraan Anda.")}<div class="metric-strip"><span>☎ <strong>${esc(value(settings, "phone", "telepon") || "Hubungi bengkel")}</strong></span><span>⌖ <strong>${esc(value(settings, "address", "alamat") || "Lokasi bengkel")}</strong></span><span>◷ <strong>${esc(value(settings, "openingHours", "jamOperasional") || "Jam operasional tersedia dari bengkel")}</strong></span></div></section>
      <footer class="muted mt-16">© ${new Date().getFullYear()} ${esc(name)} · <a href="#login">Akses staf</a></footer>
    </div>`;
  }

  function renderBooking() {
    const services = listFrom(state.init && state.init.services, "services");
    const stepNames = ["Layanan", "Kendaraan", "Jadwal", "Kontak", "Konfirmasi"];
    let body = "";
    if (state.bookingStep === 1) {
      body = `<div class="field-label mb-16">Layanan yang ingin Anda pesan <span aria-hidden="true">*</span></div>
        <div class="choice-grid">${services.map(s => {
          const id = value(s, "serviceId", "id", "name");
          return `<button class="choice" type="button" data-action="choose-service" data-value="${esc(id)}" aria-pressed="${String(state.booking.serviceId) === String(id)}"><strong>${esc(value(s, "name", "nama") || "Layanan")}</strong><span>Mulai ${currency(value(s, "price", "hargaDasar", "basePrice"))} · ${esc(value(s, "duration", "estimasiMenit") || "—")} menit</span></button>`;
        }).join("")}</div>${services.length ? "" : emptyState("Layanan belum tersedia", "Coba kembali setelah bengkel memuat katalog layanan.")}`;
    } else if (state.bookingStep === 2) {
      body = `<div class="form-grid">${field("Nomor polisi", "plate", "text", { required: true, placeholder: "Contoh: B 1234 UIM" })}${field("Merek motor", "make", "text", { required: true, placeholder: "Contoh: Honda" })}${field("Model motor", "model", "text", { required: true, placeholder: "Contoh: Vario 160" })}${field("Tahun", "year", "number", { placeholder: "Contoh: 2023" })}${field("Odometer (opsional)", "odometer", "number", { placeholder: "Kilometer saat ini" })}</div>`;
    } else if (state.bookingStep === 3) {
      body = `<div class="form-grid">${field("Tanggal pilihan", "scheduleDate", "date", { required: true, min: new Date().toISOString().slice(0, 10) })}${field("Jam pilihan", "scheduleTime", "time", { required: true })}${field("Keluhan / catatan", "complaint", "textarea", { full: true, placeholder: "Ceritakan keluhan motor Anda" })}</div>`;
    } else if (state.bookingStep === 4) {
      body = `<div class="form-grid">${field("Nama lengkap", "customerName", "text", { required: true, placeholder: "Nama sesuai identitas" })}${field("Nomor telepon", "phone", "tel", { required: true, placeholder: "08xxxxxxxxxx" })}${field("Email (opsional)", "email", "email", { placeholder: "nama@email.com" })}</div>`;
    } else {
      const service = services.find(s => String(value(s, "serviceId", "id", "name")) === String(state.booking.serviceId));
      body = `<div class="list">${[["Layanan", value(service || {}, "name", "nama")], ["Kendaraan", `${state.booking.make || "—"} ${state.booking.model || ""} · ${state.booking.plate || "—"}`], ["Jadwal", `${state.booking.scheduleDate || "—"} ${state.booking.scheduleTime || ""}`], ["Nama", state.booking.customerName || "—"], ["Telepon", state.booking.phone || "—"], ["Keluhan", state.booking.complaint || "Tidak ada catatan"]].map(([label, text]) => `<div class="list-row"><span class="muted">${esc(label)}</span><strong>${esc(text)}</strong></div>`).join("")}</div>`;
    }
    return `<div class="public-page">${publicHeader()}${heading("Buat reservasi servis", "Lengkapi detail kendaraan dan jadwal pilihan Anda.")}${PREVIEW ? notice("Pratinjau saja: formulir dapat dicoba, tetapi reservasi tidak akan dikirim atau disimpan.", "info") : ""}
      ${state.booking.error ? errorNotice(state.booking.error) : ""}
      <section class="card">${cardTitle(`Langkah ${state.bookingStep} dari 5`, stepNames[state.bookingStep - 1])}
      <div class="booking-steps">${stepNames.map((name, i) => `<div class="step ${state.bookingStep === i + 1 ? "active" : ""} ${state.bookingStep > i + 1 ? "done" : ""}"><span class="step-number">${state.bookingStep > i + 1 ? "✓" : i + 1}</span><span>${esc(name)}</span></div>`).join("")}</div>
      <form id="booking-form" data-form="booking" novalidate><div class="honeypot" aria-hidden="true"><label for="website-field">Jangan isi kolom ini</label><input id="website-field" name="website" type="text" tabindex="-1" autocomplete="off"></div>${body}<div class="form-actions"><a class="btn" href="#home">Batal</a>${state.bookingStep > 1 ? `<button class="btn" type="button" data-action="booking-back">Kembali</button>` : ""}<button class="btn btn-primary" type="submit">${state.bookingStep === 5 ? (PREVIEW ? "Tampilkan pratinjau" : "Kirim reservasi") : "Lanjut"}</button></div></form></section></div>`;
  }

  function renderPortal() {
    const portal = state.portal;
    return `<div class="public-page">${publicHeader()}${heading("Portal pelanggan", "Masukkan kode referensi reservasi dan nomor telepon Anda untuk melihat status.")}${PREVIEW ? notice("Pratinjau data terbatas: gunakan kode UIM-8KQ42 untuk melihat contoh portal. Pencarian tidak memverifikasi identitas.", "info") : ""}
      ${state.portalError ? errorNotice(state.portalError) : ""}
      <section class="card">${cardTitle("Cek status servis")}
        <form id="portal-form" data-form="portal" class="form-grid">                        ${field("Kode referensi", "bookingRef", "text", { required: true, placeholder: "Contoh: UIM-8KQ42" })}${field("Kode akses reservasi", "accessToken", "password", { required: true, placeholder: "Masukkan kode akses pribadi", value: sessionStorage.getItem("uim_customer_access_token") || "" })}<div class="field-full form-actions"><button class="btn btn-primary" type="submit">Lihat status</button></div></form>
      </section>
      ${portal ? renderPortalResult(portal) : ""}</div>`;
  }
  function renderPortalResult(data) {
    const booking = data.booking || {};
    const workOrder = data.workOrder || {};
    const customer = data.customer || {};
    const vehicle = data.vehicle && typeof data.vehicle === "object" ? data.vehicle : {};
    const timeline = listFrom(data.timeline, "timeline", "history", "statusHistory");
    const current = value(data, "status", "appointmentStatus", "workOrderStatus") ||
      value(workOrder, "status") || value(booking, "status") || "Menunggu Konfirmasi";
    const vehicleName = value(data, "vehicleName") ||
      [value(vehicle, "make", "merek"), value(vehicle, "model")].filter(Boolean).join(" ") ||
      value(data, "vehicle", "model");
    return `<section class="card mt-16"><div class="portal-banner"><h2>${esc(value(data, "customerName", "nama") || value(customer, "name", "nama") || "Status servis Anda")}</h2><p>${esc(vehicleName || "Kendaraan")} · ${esc(value(data, "plate", "nomorPolisi") || value(vehicle, "plate", "nomorPolisi") || "")}</p></div>
      <div class="grid grid-2 mt-16"><div>${cardTitle("Reservasi", value(data, "bookingRef", "reference", "appointmentId") || value(booking, "reference", "kodeReferensi"))}<div class="list"><div class="list-row"><span class="muted">Layanan</span><strong>${esc(value(data, "serviceName", "service") || value(booking, "serviceName") || "—")}</strong></div><div class="list-row"><span class="muted">Jadwal</span><strong>${esc(dateText(value(data, "schedule", "jadwal") || value(booking, "schedule", "jadwal")))}</strong></div><div class="list-row"><span class="muted">Status</span>${badge(current)}</div></div></div>
      <div>${cardTitle("Progres servis")}<div class="timeline">${(timeline.length ? timeline : [{ title: current, done: true }]).map(item => `<div class="timeline-item ${item.done ? "complete" : ""} ${item.current ? "current" : ""}"><span class="timeline-dot" aria-hidden="true"></span><div><strong>${esc(value(item, "title", "status", "label") || "Pembaruan")}</strong><span>${esc(value(item, "date", "timestamp", "waktu") || "")}</span></div></div>`).join("")}</div></div></div>
    </section>`;
  }

  function renderLogin(error = "") {
    const clientId = value(state.init, "googleClientId");
    const unavailable = !PREVIEW && !clientId;
    return `<div class="login-panel"><img class="login-mark" src="icons/icon.svg" alt=""><div class="eyebrow">Area staf</div><h1>Masuk ke ruang kerja</h1><p class="muted">Gunakan akun Google staf bengkel yang telah terdaftar.</p>
      ${PREVIEW ? notice("Pratinjau: autentikasi staf tidak terhubung. Data operasional yang terlihat adalah data contoh.", "info") : ""}
      ${error ? errorNotice(error) : ""}
      ${unavailable ? errorNotice("Google Client ID tidak tersedia dari publicInit. Staf tidak dapat masuk sebelum konfigurasi API dilengkapi.") : ""}
      ${!PREVIEW && !unavailable ? `<div id="google-button" class="g-signin-host"></div><p class="field-help">Login diverifikasi oleh server. Akses setiap fitur tetap mengikuti hak akses akun.</p>` : ""}
      <div class="actions mt-16"><a class="btn" href="#home">Kembali ke katalog</a>${PREVIEW ? `<a class="btn btn-primary" href="#dashboard">Lihat pratinjau staf</a>` : ""}</div>
    </div>`;
  }

  function renderDashboard(data) {
    const d = data || {};
    const metrics = d.metrics || d;
    const queue = Array.isArray(d.workOrders) ? d.workOrders : listFrom(d.queue, "queue", "activeWorkOrders", "items");
    const lowStock = listFrom(d.lowStock, "lowStock", "lowStockItems", "alerts");
    const activity = listFrom(d.recentActivity, "recentActivity", "activity", "notifications");
    const stats = [
      ["Reservasi hari ini", value(metrics, "todayReservations", "reservationsToday", "reservationCount"), "▤"],
      ["Pekerjaan aktif", value(metrics, "activeWorkOrders", "activeCount", "workOrdersActive"), "⚙"],
      ["Selesai hari ini", value(metrics, "completedToday", "completedCount"), "✓"],
      ["Pembayaran tercatat", currency(value(metrics, "revenueToday", "paidToday", "revenue")), "◉"]
    ];
    return `${heading("Dashboard operasional", "Pantau antrean servis, reservasi, dan aktivitas bengkel.", button("Reservasi baru", "go-reservations", true))}
      ${PREVIEW ? notice("Data di bawah ini merupakan data contoh pratinjau; aksi tulis tidak tersimpan.", "info") : ""}
      ${errorNotice(state.loadError || "")}
      <div class="grid grid-4 mb-16">${stats.map(([label, number, icon]) => `<article class="card kpi-card"><span class="kpi-label">${esc(label)}</span><span class="kpi-mark" aria-hidden="true">${icon}</span><div class="kpi-value">${number === "" ? "—" : esc(number)}</div><div class="kpi-meta">Ringkasan operasional</div></article>`).join("")}</div>
      <div class="grid dashboard-layout"><div>
        <section class="card">${cardTitle("Antrean servis aktif", `${queue.length} kendaraan sedang dipantau`, `<a class="btn btn-small" href="#work-orders">Semua pekerjaan</a>`)}
          ${queue.length ? `<div class="list">${queue.slice(0, 5).map(item => `<div class="list-row"><div class="row-main"><span class="row-title">${esc(value(item, "workOrderId", "id") || "Perintah kerja")} · ${esc(value(item, "customerName", "customer", "nama") || "Pelanggan")}</span><span class="row-sub">${esc(value(item, "vehicle", "vehicleName", "motorcycle", "model") || "")} · ${esc(value(item, "plate", "nomorPolisi") || "")} · Mekanik ${esc(value(item, "mechanic", "mechanicName") || "belum ditentukan")}</span><div class="progress-track mt-16"><div class="progress-fill" style="width:${Math.max(4, Math.min(100, Number(value(item, "progress", "progressPercent")) || 30))}%"></div></div></div>${badge(value(item, "status") || "Diproses")}</div>`).join("")}</div>` : emptyState("Belum ada pekerjaan aktif", "Pekerjaan yang sedang berjalan akan muncul di sini.", button("Buka perintah kerja", "go-work-orders"))}
        </section>
        <section class="card">${cardTitle("Aktivitas terbaru", "Pembaruan operasional terkini")}
          ${activity.length ? `<div class="list">${activity.slice(0, 5).map(item => `<div class="list-row"><div class="row-main"><span class="row-title">${esc(value(item, "title", "message", "summary", "ringkasan") || "Pembaruan")}</span><span class="row-sub">${esc(value(item, "detail", "description", "timestamp", "time", "dibuatPada") || "")}</span></div><span class="muted" aria-hidden="true">›</span></div>`).join("")}</div>` : emptyState("Belum ada aktivitas", "Pembaruan akan tampil setelah aktivitas bengkel tercatat.")}
        </section>
      </div><div>
        <section class="card">${cardTitle("Perlu perhatian", "Periksa stok minimum")}
          ${lowStock.length ? `<div class="list">${lowStock.slice(0, 5).map(item => `<div class="list-row"><div class="row-main"><span class="row-title">${esc(value(item, "name", "nama") || "Suku cadang")}</span><span class="row-sub">Sisa ${esc(value(item, "quantity", "stock", "stokSaatIni") || "0")} ${esc(value(item, "unit", "satuan") || "")}</span></div><span class="status status-pending">Stok rendah</span></div>`).join("")}</div><a class="btn w-100 mt-16" href="#inventory">Kelola persediaan</a>` : emptyState("Stok aman", "Tidak ada peringatan stok yang tersedia.")}
        </section>
        <section class="card">${cardTitle("Akses cepat")}<div class="grid">${button("Catat pembayaran", "go-payments")}${button("Lihat laporan", "go-reports")}${button("Pelanggan & motor", "go-customers")}</div></section>
      </div></div>`;
  }

  function rowData(label, content) { return `<td data-label="${esc(label)}">${content}</td>`; }
  function renderReservations(data) {
    let items = listFrom(data, "reservations", "appointments", "items");
    const search = state.search.toLowerCase();
    if (search) items = items.filter(item => JSON.stringify(item).toLowerCase().includes(search));
    if (state.filter) items = items.filter(item => String(value(item, "status") || "").toLowerCase().includes(state.filter.toLowerCase()));
    return `${heading("Reservasi & antrean", "Tinjau permintaan baru dan kelola jadwal servis.", button("Ke dashboard", "go-dashboard"))}
      ${PREVIEW ? notice("Mode pratinjau: perubahan status tidak dikirim ke server.", "info") : ""}
      <section class="card">${cardTitle("Daftar reservasi", `${items.length} reservasi`)}
        <div class="filters"><div class="field"><label for="table-search">Cari reservasi</label><input class="search-input" id="table-search" data-filter="search" value="${esc(state.search)}" placeholder="Kode, pelanggan, nomor polisi"></div>
          <div class="field"><label for="status-filter">Status</label><select id="status-filter" data-filter="status"><option value="">Semua status</option>${["Menunggu Konfirmasi", "Dikonfirmasi", "Check-in", "Selesai", "Dibatalkan"].map(s => `<option ${state.filter === s ? "selected" : ""}>${s}</option>`).join("")}</select></div></div>
        ${items.length ? `<div class="table-wrap"><table><thead><tr><th>Referensi</th><th>Pelanggan & Kendaraan</th><th>Jadwal</th><th>Layanan</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${items.map((item, index) => {
          const id = value(item, "appointmentId", "id", "bookingRef") || index;
          return `<tr>${rowData("Referensi", `<strong>${esc(value(item, "bookingRef", "reference", "appointmentId", "id") || "—")}</strong>`)}${rowData("Pelanggan & Kendaraan", `<strong>${esc(value(item, "customerName", "name", "customer") || "—")}</strong><span class="row-sub">${esc(value(item, "vehicle", "vehicleName", "motorcycle", "plate", "nomorPolisi") || "")}</span>`)}${rowData("Jadwal", esc(dateText(value(item, "schedule", "jadwal", "date"))))}${rowData("Layanan", esc(value(item, "serviceName", "service") || "—"))}${rowData("Status", badge(value(item, "status")))}${rowData("Aksi", `<div class="table-actions"><select aria-label="Ubah status reservasi ${esc(value(item, "bookingRef", "appointmentId") || "")}" data-reservation-status="${esc(id)}"><option value="">Ubah status…</option>${["Dikonfirmasi", "Check-in", "Selesai", "Dibatalkan"].map(s => `<option>${s}</option>`).join("")}</select><button class="btn btn-small" type="button" data-action="update-reservation" data-id="${esc(id)}">Simpan</button></div>`)}</tr>`;
        }).join("")}</tbody></table></div>` : emptyState("Reservasi tidak ditemukan", items.length ? "Coba ubah pencarian atau filter." : "Belum ada reservasi dari server.")}</section>`;
  }

  function renderWorkOrders(data) {
    const items = listFrom(data, "workOrders", "items", "orders");
    return `${heading("Perintah kerja", "Kelola diagnosis, penugasan mekanik, dan progres servis.", button("Buat perintah kerja", "show-create-work", true))}
      ${PREVIEW ? notice("Mode pratinjau: membuat atau memperbarui pekerjaan tidak akan disimpan.", "info") : ""}
      ${state.workOrderDetail ? renderWorkOrderDetail(state.workOrderDetail) : ""}
      <section id="create-work" class="card" hidden>${cardTitle("Perintah kerja baru")}<form data-form="work-create" class="form-grid">
        ${field("ID reservasi (opsional)", "appointmentId", "text", { placeholder: "ID reservasi dari server" })}${field("ID pelanggan (jika tanpa reservasi)", "customerId", "text")}
        ${field("ID kendaraan (jika tanpa reservasi)", "vehicleId", "text")}${field("Mekanik", "mechanicId", "text", { placeholder: "ID mekanik" })}
        ${field("Odometer", "odometer", "number")}${field("Keluhan / catatan awal", "complaint", "textarea", { full: true })}
        <div class="field-full form-actions"><button class="btn" type="button" data-action="hide-create-work">Batal</button><button class="btn btn-primary" type="submit">${PREVIEW ? "Pratinjau saja" : "Buat perintah kerja"}</button></div>
      </form></section>
      <section class="card">${cardTitle("Daftar pekerjaan", `${items.length} perintah kerja`)}
      ${items.length ? `<div class="table-wrap"><table><thead><tr><th>ID pekerjaan</th><th>Pelanggan / kendaraan</th><th>Mekanik</th><th>Status</th><th>Total</th><th>Pembaruan</th><th>Detail / perbarui</th></tr></thead><tbody>${items.map((item, i) => {
        const id = value(item, "workOrderId", "id") || i;
        return `<tr>${rowData("ID pekerjaan", `<strong>${esc(id)}</strong>`)}${rowData("Pelanggan / kendaraan", `${esc(value(item, "customerName", "customer") || "—")}<span class="row-sub">${esc(value(item, "vehicle", "vehicleName", "motorcycle", "plate") || "")}</span>`)}${rowData("Mekanik", esc(value(item, "mechanic", "mechanicName") || "—"))}${rowData("Status", badge(value(item, "status")))}${rowData("Total", esc(currency(value(item, "total", "grandTotal"))))}${rowData("Pembaruan", esc(value(item, "updatedAt", "updatedOn", "waktuPembaruan") || "—"))}${rowData("Detail / perbarui", `<div class="table-actions"><button class="btn btn-small" data-action="work-detail" data-id="${esc(id)}" type="button">Detail</button><select aria-label="Status perintah kerja ${esc(id)}" data-work-status="${esc(id)}"><option value="">Pilih status</option>${["Menunggu Diagnosis", "Menunggu Persetujuan", "Dikerjakan", "Menunggu Suku Cadang", "Selesai", "Diserahkan"].map(s => `<option>${s}</option>`).join("")}</select><button class="btn btn-small" data-action="update-work" data-id="${esc(id)}" type="button">Simpan</button></div>`)}</tr>`;
      }).join("")}</tbody></table></div>` : emptyState("Belum ada perintah kerja", "Perintah kerja dari server akan muncul di sini.", button("Buat perintah kerja", "show-create-work"))}
      </section>`;
  }

  function renderWorkOrderDetail(detail) {
    const work = detail.workOrder || detail.order || detail;
    const lines = listFrom(detail.items || detail, "items", "workItems", "details", "laborItems");
    const id = value(work, "workOrderId", "id");
    return `<section class="card mb-16">${cardTitle(`Detail perintah kerja ${id ? `· ${id}` : ""}`, "Rincian pekerjaan dan item jasa")}
      <div class="grid grid-2"><div class="list">
        <div class="list-row"><span class="muted">Pelanggan</span><strong>${esc(value(work, "customerName", "customer") || "—")}</strong></div>
        <div class="list-row"><span class="muted">Kendaraan</span><strong>${esc(value(work, "vehicle", "vehicleName", "motorcycle", "plate") || "—")}</strong></div>
        <div class="list-row"><span class="muted">Diagnosis</span><strong>${esc(value(work, "diagnosis", "complaint") || "—")}</strong></div>
        <div class="list-row"><span class="muted">Status</span>${badge(value(work, "status") || "—")}</div>
      </div><div>
        ${lines.length ? `<div class="table-wrap"><table><thead><tr><th>Item jasa / pekerjaan</th><th>Jumlah</th><th>Harga</th><th>Subtotal</th></tr></thead><tbody>${lines.map(line => `<tr>${rowData("Item jasa / pekerjaan", esc(value(line, "name", "itemName", "namaItemSnapshot") || "—"))}${rowData("Jumlah", esc(value(line, "quantity", "jumlah") || "—"))}${rowData("Harga", esc(currency(value(line, "unitPrice", "hargaSatuan"))))}${rowData("Subtotal", esc(currency(value(line, "subtotal", "total"))))}</tr>`).join("")}</tbody></table></div>` : emptyState("Belum ada item jasa", "Tambahkan rincian pekerjaan untuk melengkapi invoice.")}
        <form data-form="work-item-add" class="form-grid mt-16">
          <input type="hidden" name="workOrderId" value="${esc(id)}">
          ${field("Nama jasa / pekerjaan", "name", "text", { required: true, placeholder: "Contoh: Servis berkala" })}
          ${field("Jumlah", "quantity", "number", { required: true, min: "1", value: "1" })}
          ${field("Harga satuan (IDR)", "unitPrice", "number", { required: true, min: "0" })}
          <div class="field-full form-actions"><button type="submit" class="btn btn-primary">${PREVIEW ? "Pratinjau saja" : "Tambah item jasa"}</button></div>
        </form>
      </div></div></section>`;
  }

  function renderCustomers(data) {
    const items = listFrom(data, "customers", "items");
    const allContacts = listFrom(data && data.crmContacts, "contacts", "items");
    const contacts = allContacts.filter(contact => !state.crmSearch || JSON.stringify(contact).toLowerCase().includes(state.crmSearch.toLowerCase()));
    const vehicles = listFrom(data && data.vehicles, "vehicles", "items");
    if (!vehicles.length) {
      items.forEach(customer => {
        const ownerName = value(customer, "name", "customerName", "nama");
        const ownerId = value(customer, "customerId", "id");
        const nestedVehicles = listFrom(customer.vehicles, "vehicles", "items");
        nestedVehicles.forEach(vehicle => vehicles.push({ ...vehicle, customerName: ownerName, customerId: value(vehicle, "customerId") || ownerId }));
        if (customer.vehicle && typeof customer.vehicle === "object") vehicles.push({ ...customer.vehicle, customerName: ownerName, customerId: value(customer.vehicle, "customerId") || ownerId });
      });
    }
    return `${heading("Pelanggan & kendaraan", "Cari profil pelanggan dan catat kendaraan yang terhubung.", button("Tambah pelanggan", "show-customer-form", true))}
      ${PREVIEW ? notice("Mode pratinjau: data formulir tidak disimpan.", "info") : ""}
      <section id="customer-form-card" class="card" hidden>${cardTitle("Profil pelanggan")}<form data-form="customer-save" class="form-grid">
        ${field("Nama pelanggan", "name", "text", { required: true })}${field("Nomor telepon", "phone", "tel", { required: true })}
        ${field("Email", "email", "email")}${field("Catatan", "notes", "textarea", { full: true })}
        <div class="field-full form-actions"><button type="button" class="btn" data-action="hide-customer-form">Batal</button><button type="submit" class="btn btn-primary">${PREVIEW ? "Pratinjau saja" : "Simpan pelanggan"}</button></div>
      </form></section>
      <section class="card">${cardTitle("Data pelanggan", `${items.length} profil`)}
        ${items.length ? `<div class="table-wrap"><table><thead><tr><th>Pelanggan</th><th>Kontak</th><th>Kendaraan</th><th>Kunjungan</th></tr></thead><tbody>${items.map(item => {
          const vehicles = listFrom(item.vehicles, "vehicles", "items");
          const vehicleSummary = vehicles.map(vehicle => `${value(vehicle, "merek", "make") || ""} ${value(vehicle, "model", "vehicleName") || ""} · ${value(vehicle, "nomorPolisi", "plate") || ""}`.trim()).join(", ");
          const vehicleText = vehicleSummary || (typeof item.vehicles === "string" ? item.vehicles : value(item, "vehicle", "kendaraan"));
          return `<tr>${rowData("Pelanggan", `<strong>${esc(value(item, "name", "customerName", "nama") || "—")}</strong><span class="row-sub">${esc(value(item, "customerId", "id") || "")}</span>`)}${rowData("Kontak", `${esc(value(item, "phone", "telepon") || "—")}<span class="row-sub">${esc(value(item, "email") || "")}</span>`)}${rowData("Kendaraan", esc(vehicleText || "Belum terdaftar"))}${rowData("Kunjungan", esc(value(item, "visits", "visitCount") || "0"))}</tr>`;
        }).join("")}</tbody></table></div>` : emptyState("Data pelanggan kosong", "Data pelanggan akan tersedia setelah dimuat dari API.")}</section>
      <section class="card mt-16">${cardTitle("Kendaraan pelanggan", "Daftarkan kendaraan dan hubungkan dengan profil pelanggan.", button("Tambah kendaraan", "show-vehicle-form"))}
        <div id="vehicle-form-card" class="mt-16" hidden><form data-form="vehicle-save" class="form-grid">
          ${field("ID kendaraan (opsional untuk pembaruan)", "vehicleId", "text")}
          ${field("ID pelanggan", "customerId", "text", { required: true, placeholder: "ID pelanggan yang sudah ada" })}
          ${field("Nomor polisi", "nomorPolisi", "text", { required: true })}
          ${field("Merek", "merek", "text", { required: true })}
          ${field("Model", "model", "text", { required: true })}
          ${field("Tahun", "tahun", "number")}
          ${field("Odometer", "odometer", "number")}
          <div class="field-full form-actions"><button class="btn" type="button" data-action="hide-vehicle-form">Batal</button><button class="btn btn-primary" type="submit">${PREVIEW ? "Pratinjau saja" : "Simpan kendaraan"}</button></div>
        </form></div>
        ${vehicles.length ? `<div class="table-wrap mt-16"><table><thead><tr><th>Pelanggan</th><th>Nomor polisi</th><th>Kendaraan</th><th>Tahun</th><th>Odometer</th></tr></thead><tbody>${vehicles.map(vehicle => `<tr>${rowData("Pelanggan", esc(value(vehicle, "customerName", "customerId") || "—"))}${rowData("Nomor polisi", `<strong>${esc(value(vehicle, "nomorPolisi", "plate") || "—")}</strong>`)}${rowData("Kendaraan", `${esc(value(vehicle, "merek", "make") || "")} ${esc(value(vehicle, "model", "vehicleName") || "")}`)}${rowData("Tahun", esc(value(vehicle, "tahun", "year") || "—"))}${rowData("Odometer", esc(value(vehicle, "odometer") || "—"))}</tr>`).join("")}</tbody></table></div>` : emptyState("Belum ada data kendaraan", "Kendaraan yang tersedia di respons pelanggan akan tercantum di sini.")}
      </section>
      <section class="card mt-16">${cardTitle("Kontak CRM", "Preferensi komunikasi kontak pelanggan")}
        ${data && data.crmError ? errorNotice(`Daftar kontak CRM belum dapat dimuat: ${data.crmError}`) : ""}
        ${PREVIEW ? notice("Tidak ada fitur blast atau pengiriman pesan pada layar ini.", "info") : ""}
        <div class="filters"><div class="field"><label for="crm-search">Cari kontak</label><input id="crm-search" class="search-input" data-filter="crm-search" value="${esc(state.crmSearch)}" placeholder="Nama, telepon, atau email"></div></div>
        ${contacts.length ? `<div class="table-wrap"><table><thead><tr><th>Kontak</th><th>Telepon / email</th><th>Sumber</th><th>Preferensi pesan</th><th>Tindakan</th></tr></thead><tbody>${contacts.map(contact => {
          const id = value(contact, "contactId", "id", "crmId");
          const optedOut = isOptedOut(contact);
          return `<tr>${rowData("Kontak", `<strong>${esc(value(contact, "name", "customerName", "nama") || "—")}</strong><span class="row-sub">${esc(id || "")}</span>`)}${rowData("Telepon / email", `${esc(value(contact, "phone", "telepon") || "—")}<span class="row-sub">${esc(value(contact, "email") || "")}</span>`)}${rowData("Sumber", esc(value(contact, "source", "origin") || "—"))}${rowData("Preferensi pesan", optedOut ? `<span class="status status-cancelled">Opt-out aktif · tidak dikirimi pesan</span>` : `<span class="status status-done">Bersedia menerima pesan</span>`)}${rowData("Tindakan", optedOut ? `<span class="muted">Tidak ada tindakan</span>` : `<button class="btn btn-small btn-danger" type="button" data-action="crm-optout" data-id="${esc(id)}">Tandai opt-out</button>`)}</tr>`;
        }).join("")}</tbody></table></div>` : emptyState(allContacts.length ? "Kontak tidak ditemukan" : "Belum ada kontak CRM", allContacts.length ? "Ubah kata pencarian untuk menemukan kontak." : "Data kontak hanya ditampilkan jika tersedia dari server.")}
      </section>`;
  }

  function renderInventory(data) {
    const items = listFrom(data, "inventory", "parts", "items");
    return `${heading("Suku cadang", "Pantau jumlah stok, batas minimum, dan catatan mutasi.", `${button("Tambah / ubah suku cadang", "show-part-form")} ${button("Catat mutasi", "show-movement", true)}`)}
      ${PREVIEW ? notice("Mode pratinjau: catatan mutasi tidak disimpan dan jumlah stok tidak berubah.", "info") : ""}
      <section id="part-card" class="card" hidden>${cardTitle("Data suku cadang")}<form data-form="part-save" class="form-grid">
        ${field("ID suku cadang (kosongkan untuk baru)", "partId", "text")}
        ${field("SKU", "sku", "text", { required: true })}
        ${field("Nama suku cadang", "nama", "text", { required: true })}
        ${field("Satuan", "satuan", "text", { required: true, placeholder: "pcs, botol, set" })}
        ${field("Stok awal (untuk barang baru)", "stokSaatIni", "number", { required: true, min: "0" })}
        ${field("Batas minimum", "batasMinimum", "number", { required: true, min: "0" })}
        ${field("Harga jual (IDR)", "hargaJual", "number", { required: true, min: "0" })}
        ${field("Aktif", "statusAktif", "select", { options: [{ value: "true", label: "Aktif" }, { value: "false", label: "Nonaktif" }] })}
        <div class="field-full form-actions"><button class="btn" type="button" data-action="hide-part-form">Batal</button><button class="btn btn-primary" type="submit">${PREVIEW ? "Pratinjau saja" : "Simpan suku cadang"}</button></div>
      </form></section>
      <section id="movement-card" class="card" hidden>${cardTitle("Mutasi stok")}<form data-form="inventory-move" class="form-grid">
        ${field("ID suku cadang", "partId", "text", { required: true, placeholder: "ID barang" })}
        ${field("Jenis mutasi", "movementType", "select", { required: true, options: ["Masuk", "Keluar", "Koreksi"] })}
        ${field("Jumlah (koreksi dapat negatif)", "quantity", "number", { required: true })}
        ${field("ID perintah kerja (opsional)", "workOrderId", "text")}
        ${field("Alasan", "reason", "textarea", { required: true, full: true })}
        <div class="field-full form-actions"><button class="btn" type="button" data-action="hide-movement">Batal</button><button class="btn btn-primary" type="submit">${PREVIEW ? "Pratinjau saja" : "Simpan mutasi"}</button></div>
      </form></section>
      <section class="card">${cardTitle("Ringkasan persediaan", `${items.length} item`)}
        ${items.length ? `<div class="table-wrap"><table><thead><tr><th>SKU / Suku cadang</th><th>Stok saat ini</th><th>Batas minimum</th><th>Harga jual</th><th>Kondisi</th></tr></thead><tbody>${items.map(item => {
          const stock = Number(value(item, "stock", "stokSaatIni", "quantity")) || 0;
          const min = Number(value(item, "minimum", "minimumStock", "batasMinimum")) || 0;
          const low = stock <= min;
          return `<tr>${rowData("SKU / Suku cadang", `<strong>${esc(value(item, "name", "nama") || "—")}</strong><span class="row-sub">${esc(value(item, "sku", "partId", "id") || "")}</span>`)}${rowData("Stok saat ini", `${stock} ${esc(value(item, "unit", "satuan") || "")}`)}${rowData("Batas minimum", String(min))}${rowData("Harga jual", esc(currency(value(item, "price", "hargaJual"))))}${rowData("Kondisi", low ? `<span class="status status-pending">Perlu restok</span>` : `<span class="status status-done">Aman</span>`)}</tr>`;
        }).join("")}</tbody></table></div>` : emptyState("Belum ada data persediaan", "Daftar suku cadang akan tampil setelah tersedia dari server.")}</section>`;
  }

  function renderPayments(data) {
    const items = listFrom(data, "workOrders", "items", "unpaidWorkOrders");
    return `${heading("Pembayaran & invoice", "Catat transaksi pembayaran yang terhubung dengan perintah kerja.")}
      ${PREVIEW ? notice("Mode pratinjau: transaksi tidak akan dicatat atau dianggap lunas.", "info") : ""}
      <section class="card">${cardTitle("Catat pembayaran")}<form data-form="payment" class="form-grid">
        ${field("ID perintah kerja", "workOrderId", "text", { required: true, placeholder: "WO-…" })}
        ${field("Jumlah pembayaran (IDR)", "amount", "number", { required: true, min: "1" })}
        ${field("Metode pembayaran", "method", "select", { required: true, options: ["Tunai", "Transfer bank", "QRIS", "Kartu debit", "Lainnya"] })}
        ${field("Referensi (opsional)", "reference", "text")}
        <div class="field-full form-actions"><button class="btn btn-primary" type="submit">${PREVIEW ? "Pratinjau saja" : "Catat pembayaran"}</button></div>
      </form></section>
      <section class="card mt-16">${cardTitle("Perintah kerja terkait", "Periksa status tagihan sebelum mencatat pembayaran")}
        ${items.length ? `<div class="table-wrap"><table><thead><tr><th>Perintah kerja</th><th>Pelanggan</th><th>Total tagihan</th><th>Status pekerjaan</th><th>Status pembayaran</th><th>Aksi</th></tr></thead><tbody>${items.map(item => {
          const id = value(item, "workOrderId", "id") || "";
          return `<tr>${rowData("Perintah kerja", `<strong>${esc(id)}</strong>`)}${rowData("Pelanggan", esc(value(item, "customerName", "customer") || "—"))}${rowData("Total tagihan", esc(currency(value(item, "total", "grandTotal", "amount"))))}${rowData("Status pekerjaan", badge(value(item, "status") || "—"))}${rowData("Status pembayaran", badge(value(item, "paymentStatus", "statusPembayaran") || "Belum Dibayar"))}${rowData("Aksi", `<div class="table-actions"><button type="button" class="btn btn-small" data-action="select-invoice" data-id="${esc(id)}">Lihat invoice</button><button type="button" class="btn btn-small" data-action="prefill-payment" data-id="${esc(id)}" data-amount="${esc(value(item, "total", "grandTotal", "amount") || "")}">Pilih pembayaran</button></div>`)}</tr>`;
        }).join("")}</tbody></table></div>` : emptyState("Daftar tagihan tidak tersedia", "Minta server menyediakan perintah kerja dengan total dan status pembayaran.")}</section>
      ${state.selectedInvoice ? renderInvoice(state.selectedInvoice) : ""}
      <div class="actions mt-16"><button class="btn" type="button" data-action="print-invoice" ${state.selectedInvoice ? "" : "disabled"}>Cetak / Simpan invoice</button><span class="field-help">Rincian invoice mengikuti data yang dikirim server.</span></div>`;
  }

  function renderInvoice(work) {
    const customer = value(work, "customer", "customerName", "namaPelanggan");
    const vehicle = value(work, "vehicle", "vehicleName", "motorcycle", "kendaraan");
    const lines = listFrom(work.lineItems || work.workItems || work.details || work.items, "items", "lineItems", "workItems", "details");
    const total = value(work, "total", "grandTotal", "amount");
    return `<section class="card invoice-card mt-16" aria-label="Pratinjau invoice">
      <div class="invoice-heading"><div><div class="eyebrow">Invoice servis</div><h2>${esc(value(work, "workOrderId", "id") || "Perintah kerja")}</h2><p class="muted">${esc(value(state.init && state.init.settings, "appName") || value(state.init, "appName") || "Bengkel UIM Online")}</p></div>${badge(value(work, "paymentStatus", "statusPembayaran") || "Belum Dibayar")}</div>
      <div class="grid grid-2 mt-16"><div><span class="field-help">Pelanggan</span><strong class="row-title">${esc(typeof customer === "object" ? value(customer, "name", "nama") : customer || "—")}</strong><span class="row-sub">${esc(value(work, "phone", "customerPhone") || "")}</span></div><div><span class="field-help">Kendaraan</span><strong class="row-title">${esc(typeof vehicle === "object" ? value(vehicle, "model", "name") : vehicle || "—")}</strong><span class="row-sub">${esc(value(work, "plate", "nomorPolisi") || "")}</span></div></div>
      <hr class="divider">
      ${lines.length ? `<div class="table-wrap"><table><thead><tr><th>Rincian jasa / suku cadang</th><th>Jumlah</th><th>Harga satuan</th><th>Subtotal</th></tr></thead><tbody>${lines.map(line => `<tr>${rowData("Rincian jasa / suku cadang", esc(value(line, "name", "itemName", "namaItemSnapshot") || "—"))}${rowData("Jumlah", esc(value(line, "quantity", "jumlah") || "—"))}${rowData("Harga satuan", esc(currency(value(line, "unitPrice", "hargaSatuan"))))}${rowData("Subtotal", esc(currency(value(line, "subtotal", "total"))))}</tr>`).join("")}</tbody></table></div>` : notice("Rincian item belum tersedia dari API. Total hanya ditampilkan jika server mengirimkannya.", "info")}
      <div class="invoice-total"><span>Total tagihan</span><strong>${esc(currency(total))}</strong></div>
      <p class="field-help">Status dan nilai invoice mengikuti data server. Dokumen ini bukan bukti pembayaran.</p>
    </section>`;
  }

  function renderReports(data) {
    const d = data || {};
    const trend = listFrom(d.trend, "trend", "dailyTrend", "series");
    const labels = listFrom(d.labels, "labels", "trendLabels");
    if (!trend.length && d.statusDistribution && Object.keys(d.statusDistribution).length) {
      labels.push(...Object.keys(d.statusDistribution));
      trend.push(...Object.keys(d.statusDistribution).map(status => ({ label: status, count: d.statusDistribution[status] })));
    }
    const values = trend.length ? trend.map(item => Number(typeof item === "object" ? value(item, "value", "count", "amount") : item) || 0) : [];
    const max = Math.max(1, ...values);
    return `${heading("Laporan bengkel", "Ringkasan servis dan pendapatan tercatat pada periode pilihan.")}
      ${PREVIEW ? notice("Angka laporan adalah contoh pratinjau, bukan data transaksi aktual.", "info") : ""}
      <section class="card">${cardTitle("Filter periode")}
        <form data-form="report-filter" class="filters">${field("Dari tanggal", "from", "date")}${field("Sampai tanggal", "to", "date")}${field("Status pekerjaan", "status", "select", { options: ["Semua", "Selesai", "Dikerjakan", "Menunggu Persetujuan"] })}<button class="btn btn-primary" type="submit">Terapkan filter</button><button class="btn" type="button" data-action="print-report">Cetak laporan</button></form>
      </section>
      <div class="grid grid-4 mt-16">${[
        ["Reservasi", value(d, "totalReservations", "reservations", "reservationCount")],
        ["Servis selesai", value(d, "completed", "completedServices", "completedCount")],
        ["Pendapatan dibayar", currency(value(d, "revenue", "paidRevenue", "totalRevenue"))],
        ["Sisa tagihan", currency(value(d, "outstanding", "balance"))]
      ].map(([label, num]) => `<section class="card"><div class="kpi-label">${esc(label)}</div><div class="report-number mt-16">${num === "" ? "—" : esc(num)}</div></section>`).join("")}</div>
      <div class="grid grid-2 mt-16"><section class="card">${cardTitle("Tren servis", "Aktivitas per hari pada periode terpilih")}
        ${values.length ? `<div class="bar-chart" role="img" aria-label="Grafik tren servis">${values.map((n, i) => `<div class="bar-column"><span class="bar-label">${n}</span><div class="bar" style="height:${Math.max(5, n / max * 100)}%"></div><span class="bar-label">${esc(labels[i] || `Hari ${i + 1}`)}</span></div>`).join("")}</div>` : emptyState("Data tren belum tersedia", "Grafik akan tampil setelah server mengirim data tren.")}
      </section><section class="card">${cardTitle("Ringkasan operasional")}
        <div class="list">${[["Pembayaran", "Hanya pembayaran berhasil yang dihitung sebagai pendapatan."], ["Persediaan", "Gunakan laporan stok untuk meninjau mutasi suku cadang."], ["Ekspor", "Gunakan Cetak laporan untuk menyimpan sebagai PDF dari browser."]].map(([a,b]) => `<div class="list-row"><div class="row-main"><span class="row-title">${esc(a)}</span><span class="row-sub">${esc(b)}</span></div></div>`).join("")}</div>
      </section></div>`;
  }

  function renderSettings(data) {
    const d = data || {};
    const settings = d.settings || d;
    const services = listFrom(d.services, "services", "items");
    const users = listFrom(d.users, "users", "staff", "items");
    return `${heading("Pengaturan bengkel", "Kelola informasi publik dan preferensi operasional.")}
      ${PREVIEW ? notice("Mode pratinjau: perubahan pengaturan tidak disimpan.", "info") : ""}
      <section class="card">${cardTitle("Informasi bengkel")}<form data-form="settings" class="form-grid">
        ${field("Nama bengkel", "appName", "text", { required: true, value: value(settings, "appName", "name") || value(state.init, "appName") })}
        ${field("Nomor telepon", "phone", "tel", { value: value(settings, "phone", "telepon") })}
        ${field("Alamat", "address", "text", { value: value(settings, "address", "alamat") })}
        ${field("Jam operasional", "openingHours", "text", { value: value(settings, "openingHours", "jamOperasional") })}
        ${field("Email", "email", "email", { value: value(settings, "email") })}
        <div class="field-full form-actions"><button class="btn btn-primary" type="submit">${PREVIEW ? "Pratinjau saja" : "Simpan pengaturan"}</button></div>
      </form></section>
      <section class="card mt-16">${cardTitle("Katalog layanan", "Kelola layanan yang ditampilkan kepada pelanggan.", button("Tambah layanan", "show-service-form", true))}
       ${d.servicesError ? errorNotice(`Katalog staf belum dapat dimuat: ${d.servicesError}`) : ""}
       <div id="service-form-card" class="mt-16" hidden><form data-form="service-save" class="form-grid">
         ${field("ID layanan (kosongkan untuk baru)", "serviceId", "text")}
         ${field("Nama layanan", "name", "text", { required: true })}
         ${field("Deskripsi", "description", "textarea", { full: true })}
         ${field("Harga dasar (IDR)", "hargaDasar", "number", { required: true, min: "0" })}
         ${field("Estimasi (menit)", "estimasiMenit", "number", { required: true, min: "1" })}
         ${field("Status", "statusAktif", "select", { options: [{ value: "true", label: "Aktif" }, { value: "false", label: "Nonaktif" }] })}
         <div class="field-full form-actions"><button class="btn" type="button" data-action="hide-service-form">Batal</button><button class="btn btn-primary" type="submit">${PREVIEW ? "Pratinjau saja" : "Simpan layanan"}</button></div>
       </form></div>
       ${services.length ? `<div class="table-wrap mt-16"><table><thead><tr><th>Layanan</th><th>Harga dasar</th><th>Estimasi</th><th>Status</th></tr></thead><tbody>${services.map(service => `<tr>${rowData("Layanan", `<strong>${esc(value(service, "name", "nama") || "—")}</strong><span class="row-sub">${esc(value(service, "serviceId", "id") || "")}</span>`)}${rowData("Harga dasar", esc(currency(value(service, "hargaDasar", "price", "basePrice"))))}${rowData("Estimasi", `${esc(value(service, "estimasiMenit", "duration", "estimatedMinutes") || "—")} menit`)}${rowData("Status", isActive(service) ? badge("Aktif") : badge("Nonaktif"))}</tr>`).join("")}</tbody></table></div>` : emptyState("Belum ada data katalog staf", "Katalog layanan akan dimuat dari staff.services/list.")}</section>
      <section class="card mt-16">${cardTitle("Akun staf", "Daftar dan perbarui pengguna yang dikelola di server.", button("Tambah akun staf", "show-user-form"))}
       ${d.usersError ? errorNotice(`Daftar staf belum dapat dimuat: ${d.usersError}`) : ""}
       <div id="user-form-card" class="mt-16" hidden><form data-form="user-save" class="form-grid">
         ${field("ID pengguna (kosongkan untuk baru)", "userId", "text")}
         ${field("Nama", "nama", "text", { required: true })}
         ${field("Email Google", "email", "email", { required: true })}
         ${field("Telepon", "telepon", "tel")}
         ${field("Peran", "peran", "select", { required: true, options: ["Pemilik/Admin", "Kasir/Front Desk", "Mekanik"] })}
         ${field("Status", "statusAktif", "select", { options: [{ value: "true", label: "Aktif" }, { value: "false", label: "Nonaktif" }] })}
         <div class="field-full form-actions"><button class="btn" type="button" data-action="hide-user-form">Batal</button><button class="btn btn-primary" type="submit">${PREVIEW ? "Pratinjau saja" : "Simpan akun"}</button></div>
       </form></div>
       ${users.length ? `<div class="table-wrap mt-16"><table><thead><tr><th>Nama</th><th>Email</th><th>Peran</th><th>Status</th></tr></thead><tbody>${users.map(user => `<tr>${rowData("Nama", `<strong>${esc(value(user, "nama", "name") || "—")}</strong><span class="row-sub">${esc(value(user, "userId", "id") || "")}</span>`)}${rowData("Email", esc(value(user, "email") || "—"))}${rowData("Peran", esc(value(user, "peran", "role") || "—"))}${rowData("Status", isActive(user) ? badge("Aktif") : badge("Nonaktif"))}</tr>`).join("")}</tbody></table></div>` : emptyState("Belum ada pengguna staf", "Daftar pengguna akan dimuat dari staff.users/list.")}</section>
      <section class="card mt-16">${cardTitle("Integrasi")}<div class="list"><div class="list-row"><div class="row-main"><span class="row-title">Google Apps Script API</span><span class="row-sub">URL konfigurasi berada di config.js dan tidak ditampilkan di antarmuka.</span></div>${PREVIEW ? `<span class="status status-pending">Belum dikonfigurasi</span>` : `<span class="status status-done">Terhubung</span>`}</div><div class="list-row"><div class="row-main"><span class="row-title">Autentikasi Google</span><span class="row-sub">Token staf disimpan hanya di sesi tab ini.</span></div></div></div></section>`;
  }

  async function submitBooking(form) {
    const fd = new FormData(form);
    const values = Object.fromEntries(fd.entries());
    if (state.bookingStep === 1) {
      if (!state.booking.serviceId) { state.booking.error = "Pilih satu layanan sebelum melanjutkan."; view.innerHTML = renderBooking(); return; }
    } else {
      for (const [key, val] of Object.entries(values)) if (!String(val).trim() && form.querySelector(`[name="${key}"]`).required) {
        state.booking.error = "Lengkapi semua kolom wajib."; view.innerHTML = renderBooking(); return;
      }
      Object.assign(state.booking, values);
    }
    state.booking.error = "";
    if (state.bookingStep < 5) { state.bookingStep++; view.innerHTML = renderBooking(); return; }
    const service = listFrom(state.init && state.init.services, "services").find(s => String(value(s, "serviceId", "id", "name")) === String(state.booking.serviceId));
    const booking = {
      serviceId: state.booking.serviceId,       vehicle: { plate: state.booking.plate, make: state.booking.make, model: state.booking.model, year: state.booking.year, odometer: state.booking.odometer },
      schedule: `${state.booking.scheduleDate}T${state.booking.scheduleTime}`, complaint: state.booking.complaint || "",
      customer: { name: state.booking.customerName, phone: state.booking.phone, email: state.booking.email || "" }
    };
    if (PREVIEW) {
      state.booking.error = "Pratinjau saja: reservasi tidak dikirim dan tidak disimpan. Hubungkan GAS_URL untuk mengirim.";
      view.innerHTML = renderBooking();
      return;
    }
    setLoading(true);
    try {
      const accessToken = state.booking.accessToken || makeAccessToken();
      const fingerprint = JSON.stringify({ booking, accessToken });
      if (state.booking.requestFingerprint !== fingerprint) {
        state.booking.requestFingerprint = fingerprint;
        state.booking.requestId = makeRequestId();
      }
      state.booking.accessToken = accessToken;
      sessionStorage.setItem("uim_customer_access_token", accessToken);
      const result = await request("bookingCreate", {
        booking,
        requestId: state.booking.requestId,
        accessToken,
        website: state.booking.website || ""
      });
      state.portalAccessToken = accessToken;
      state.booking = {};
      state.bookingStep = 1;
      view.innerHTML = `<div class="public-page">${publicHeader()}${heading("Reservasi diterima", "Server telah menerima permintaan reservasi Anda.")}${notice(`Referensi: ${value(result, "bookingRef", "reference", "appointmentId") || "Tersedia di respons server"}`, "success")}${notice(`Simpan kode akses ini untuk membuka portal pelanggan: ${accessToken}. Kode tersimpan hanya pada sesi tab ini.`, "info")}<div class="card">${renderPortalResult({ ...result, serviceName: value(service || {}, "name", "nama") })}<a class="btn btn-primary mt-16" href="#portal">Pantau reservasi</a></div></div>`;
    } catch (error) {
      state.booking.error = `Reservasi belum berhasil dikirim: ${error.message}`;
      view.innerHTML = renderBooking();
    } finally { setLoading(false); }
  }

  async function submitPortal(form) {
    const values = Object.fromEntries(new FormData(form).entries());
    state.portalError = "";
    if (!PREVIEW && values.accessToken) sessionStorage.setItem("uim_customer_access_token", values.accessToken);
    if (PREVIEW) {
      if (String(values.bookingRef).trim().toUpperCase() === DEMO.portal.bookingRef) {
        state.portal = DEMO.portal;
        state.portalError = "";
      } else {
        state.portal = null;
        state.portalError = "Kode contoh tidak ditemukan. Gunakan UIM-8KQ42 untuk pratinjau.";
      }

      view.innerHTML = renderPortal();
      return;
    }
    setLoading(true);
    try {
      state.portal = await request("customerPortal", { bookingRef: values.bookingRef, accessToken: values.accessToken });
      view.innerHTML = renderPortal();
    } catch (error) {
      state.portal = null;
      state.portalError = `Status tidak dapat dimuat: ${error.message}`;
      view.innerHTML = renderPortal();
    } finally { setLoading(false); }
  }

  function makeAccessToken() {
    if (!window.crypto || typeof window.crypto.getRandomValues !== "function") {
      throw new Error("Peramban tidak mendukung pembuatan kode akses yang aman.");
    }
    const bytes = new Uint8Array(32);
    window.crypto.getRandomValues(bytes);
    return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
  }

  async function submitForm(form) {
    const type = form.dataset.form;
    if (type === "booking") return submitBooking(form);
    if (type === "portal") return submitPortal(form);
    const payload = Object.fromEntries(new FormData(form).entries());
    const map = {
      "work-create": ["workOrderCreate", {
        appointmentId: payload.appointmentId,
        customerId: payload.customerId,
        vehicleId: payload.vehicleId,
        mechanicId: payload.mechanicId,
        odometer: Number(payload.odometer) || 0,
        complaint: payload.complaint || ""
      }, "Perintah kerja"],
      "work-item-add": ["workOrderItemAdd", {
        workOrderId: payload.workOrderId,
        name: payload.name,
        quantity: Number(payload.quantity),
        unitPrice: Number(payload.unitPrice)
      }, "Item jasa"],
      "customer-save": ["customerSave", payload, "Pelanggan"],
      "vehicle-save": ["vehicleSave", {
        vehicleId: payload.vehicleId || "",
        customerId: payload.customerId,
        plate: payload.nomorPolisi,
        make: payload.merek,
        model: payload.model,
        year: payload.tahun ? Number(payload.tahun) : "",
        odometer: payload.odometer ? Number(payload.odometer) : "",
        notes: payload.notes || ""
      }, "Kendaraan"],
      "inventory-move": ["inventoryMove", {
        partId: payload.partId,
        kind: String(payload.movementType || "").toUpperCase(),
        quantity: Number(payload.quantity),
        delta: Number(payload.quantity),
        workOrderId: payload.workOrderId,
        reason: payload.reason
      }, "Mutasi stok"],
      "part-save": ["inventoryPartSave", {
        partId: payload.partId || "",
        sku: payload.sku,
        name: payload.nama,
        unit: payload.satuan,
        openingStock: Number(payload.stokSaatIni),
        minimum: Number(payload.batasMinimum),
        price: Number(payload.hargaJual),
        active: payload.statusAktif !== "false"
      }, "Suku cadang"],
      "service-save": ["serviceSave", {
        serviceId: payload.serviceId || "",
        name: payload.name,
        description: payload.description,
        price: Number(payload.hargaDasar),
        estimatedMinutes: Number(payload.estimasiMenit),
        active: payload.statusAktif !== "false"
      }, "Layanan"],
      "user-save": ["userSave", {
        userId: payload.userId || "",
        name: payload.nama,
        email: payload.email,
        phone: payload.telepon,
        role: payload.peran === "Pemilik/Admin" ? "Admin" : payload.peran,
        active: payload.statusAktif !== "false"
      }, "Akun staf"],
      payment: ["paymentRecord", payload, "Pembayaran"],
      settings: ["settingsSave", {
        settings: {
          NAMA_BENGKEL: payload.appName,
          TELEPON_BENGKEL: payload.phone,
          ALAMAT_BENGKEL: payload.address,
          JAM_OPERASIONAL: payload.openingHours,
          EMAIL_BENGKEL: payload.email
        }
      }, "Pengaturan"],
      "report-filter": ["reportSummary", payload, "Laporan"]
    };
    if (!map[type]) return;
    if (PREVIEW) {
      toast(`Pratinjau saja: ${map[type][2]} tidak disimpan.`, "error");
      return;
    }
    if (["work-item-add", "inventory-move", "payment"].includes(type)) {
      const requestBody = map[type][1];
      const fingerprint = JSON.stringify(requestBody);
      if (form.dataset.idempotencyFingerprint !== fingerprint) {
        form.dataset.idempotencyFingerprint = fingerprint;
        form.dataset.requestId = makeRequestId();
      }
      requestBody.requestId = form.dataset.requestId;
    }
    setLoading(true);
    try {
      const result = await request(map[type][0], map[type][1]);
      if (type === "report-filter") state.pageData = result;
      if (type === "work-item-add") {
        try {
          state.workOrderDetail = await request("workOrderGet", { workOrderId: payload.workOrderId });
        } catch (refreshError) {
          state.workOrderDetail = null;
          toast("Item jasa berhasil ditambahkan oleh server, tetapi detail terbaru belum dapat dimuat.", "error");
          await renderRoute();
          return;
        }
      }
      toast(`${map[type][2]} berhasil diproses oleh server.`, "success");
      await renderRoute();
    } catch (error) {
      toast(`${map[type][2]} belum berhasil: ${error.message}`, "error");
      const old = $("#form-error");
      if (old) old.textContent = error.message;
    } finally { setLoading(false); }
  }

  async function loginWithGoogle(response) {
    if (!response || !response.credential) { toast("Google tidak mengembalikan kredensial.", "error"); return; }
    setLoading(true);
    try {
      const data = await request("loginGoogle", { idToken: response.credential });
      const token = value(data, "token", "accessToken", "sessionToken");
      if (!token) throw new Error("Server tidak mengembalikan token sesi.");
      state.token = token;
      sessionStorage.setItem("uim_staff_token", token);
      state.user = data.user || data.profile || null;
      go("dashboard");
    } catch (error) {
      toast(`Login gagal: ${error.message}`, "error");
      view.insertAdjacentHTML("afterbegin", errorNotice(error.message));
    } finally { setLoading(false); }
  }
  function setupGoogleButton() {
    const clientId = value(state.init, "googleClientId");
    if (PREVIEW || !clientId || !$("#google-button")) return;
    const draw = () => {
      if (!window.google || !window.google.accounts || !$("#google-button")) return;
      window.google.accounts.id.initialize({ client_id: clientId, callback: loginWithGoogle });
      window.google.accounts.id.renderButton($("#google-button"), { theme: "outline", size: "large", shape: "rectangular", text: "signin_with", locale: "id", width: 300 });
    };
    if (window.google && window.google.accounts) draw();
    else {
      const script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      script.onload = draw;
      script.onerror = () => toast("Layanan login Google tidak dapat dimuat.", "error");
      document.head.append(script);
    }
  }

  async function updateRecord(action, data, label) {
    if (PREVIEW) { toast(`Pratinjau saja: ${label} tidak diperbarui.`, "error"); return; }
    try {
      await request(action, data);
      toast(`${label} berhasil diperbarui oleh server.`, "success");
      await renderRoute();
    } catch (error) { toast(`${label} belum berhasil: ${error.message}`, "error"); }
  }

  document.addEventListener("submit", event => {
    const form = event.target.closest("form[data-form]");
    if (!form) return;
    event.preventDefault();
    if (!form.reportValidity()) return;
    submitForm(form);
  });
  document.addEventListener("click", event => {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;
    if (action.startsWith("go-")) { go(action.slice(3)); return; }
    if (action === "menu") { sidebar.classList.toggle("open"); return; }
    if (action === "retry") { renderRoute(); return; }
    if (action === "booking-back") { state.bookingStep = Math.max(1, state.bookingStep - 1); state.booking.error = ""; view.innerHTML = renderBooking(); return; }
    if (action === "choose-service") {
      state.booking.serviceId = target.dataset.value;
      view.innerHTML = renderBooking();
      return;
    }
    if (action === "show-create-work") { const el = $("#create-work"); if (el) { el.hidden = false; el.scrollIntoView({ behavior: "smooth" }); } return; }
    if (action === "hide-create-work") { const el = $("#create-work"); if (el) el.hidden = true; return; }
    if (action === "show-customer-form") { const el = $("#customer-form-card"); if (el) { el.hidden = false; el.scrollIntoView({ behavior: "smooth" }); } return; }
    if (action === "hide-customer-form") { const el = $("#customer-form-card"); if (el) el.hidden = true; return; }
    if (action === "show-movement") { const el = $("#movement-card"); if (el) { el.hidden = false; el.scrollIntoView({ behavior: "smooth" }); } return; }
    if (action === "hide-movement") { const el = $("#movement-card"); if (el) el.hidden = true; return; }
    if (action === "show-part-form") { const el = $("#part-card"); if (el) { el.hidden = false; el.scrollIntoView({ behavior: "smooth" }); } return; }
    if (action === "hide-part-form") { const el = $("#part-card"); if (el) el.hidden = true; return; }
    if (action === "show-vehicle-form") { const el = $("#vehicle-form-card"); if (el) { el.hidden = false; el.scrollIntoView({ behavior: "smooth" }); } return; }
    if (action === "hide-vehicle-form") { const el = $("#vehicle-form-card"); if (el) el.hidden = true; return; }
    if (action === "show-service-form") { const el = $("#service-form-card"); if (el) { el.hidden = false; el.scrollIntoView({ behavior: "smooth" }); } return; }
    if (action === "hide-service-form") { const el = $("#service-form-card"); if (el) el.hidden = true; return; }
    if (action === "show-user-form") { const el = $("#user-form-card"); if (el) { el.hidden = false; el.scrollIntoView({ behavior: "smooth" }); } return; }
    if (action === "hide-user-form") { const el = $("#user-form-card"); if (el) el.hidden = true; return; }
    if (action === "update-reservation") {
      const id = target.dataset.id;
      const select = document.querySelector(`[data-reservation-status="${CSS.escape(id)}"]`);
      if (!select || !select.value) { toast("Pilih status reservasi terlebih dahulu.", "error"); return; }
      updateRecord("reservationUpdate", { appointmentId: id, status: select.value }, "Status reservasi");
      return;
    }
    if (action === "update-work") {
      const id = target.dataset.id;
      const select = document.querySelector(`[data-work-status="${CSS.escape(id)}"]`);
      if (!select || !select.value) { toast("Pilih status pekerjaan terlebih dahulu.", "error"); return; }
      updateRecord("workOrderUpdate", { workOrderId: id, status: select.value }, "Status pekerjaan");
      return;
    }
    if (action === "work-detail") {
      const id = target.dataset.id;
      if (PREVIEW) {
        const workOrder = DEMO.workOrders.find(item => String(item.workOrderId) === String(id));
        state.workOrderDetail = workOrder ? { workOrder, items: [] } : null;
        view.innerHTML = renderWorkOrders(state.pageData);
        return;
      }
      setLoading(true);
      request("workOrderGet", { workOrderId: id }).then(detail => {
        state.workOrderDetail = detail;
        view.innerHTML = renderWorkOrders(state.pageData);
        const detailPanel = $(".card.mb-16", view);
        if (detailPanel) detailPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      }).catch(error => toast(`Detail belum dapat dimuat: ${error.message}`, "error")).finally(() => setLoading(false));
      return;
    }
    if (action === "crm-optout") {
      const id = target.dataset.id;
      if (!id) { toast("ID kontak tidak tersedia; opt-out tidak dikirim.", "error"); return; }
      if (window.confirm("Tandai kontak ini sebagai opt-out? Kontak tidak boleh menerima pesan pemasaran.")) {
        updateRecord("crmOptOut", { contactId: id, optOut: true }, "Preferensi opt-out");
      }
      return;
    }
    if (action === "prefill-payment") {
      const id = $('input[name="workOrderId"]');
      const amount = $('input[name="amount"]');
      if (id) id.value = target.dataset.id;
      if (amount) amount.value = target.dataset.amount;
      if (id) id.focus();
      return;
    }
    if (action === "select-invoice") {
      const id = target.dataset.id;
      const items = listFrom(state.pageData, "workOrders", "items");
      if (PREVIEW) {
        state.selectedInvoice = items.find(item => String(value(item, "workOrderId", "id")) === String(id)) || null;
        view.innerHTML = renderPayments(state.pageData);
        const invoice = $(".invoice-card", view);
        if (invoice) invoice.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      setLoading(true);
      request("workOrderGet", { workOrderId: id }).then(detail => {
        state.selectedInvoice = detail;
        view.innerHTML = renderPayments(state.pageData);
        const invoice = $(".invoice-card", view);
        if (invoice) invoice.scrollIntoView({ behavior: "smooth", block: "start" });
      }).catch(error => toast(`Invoice belum dapat dimuat: ${error.message}`, "error")).finally(() => setLoading(false));
      return;
    }
    if (action === "print-invoice" || action === "print-report") { window.print(); return; }
    if (action === "logout") {
      (async () => {
        try {
          if (!PREVIEW && state.token) await request("logout", {});
        } catch (error) {
          toast(`Sesi lokal diakhiri, tetapi server belum mengonfirmasi logout: ${error.message}`, "error");
        } finally {
          state.token = "";
          state.user = null;
          sessionStorage.removeItem("uim_staff_token");
          go("login");
        }
      })();
    }
  });
  document.addEventListener("input", event => {
    if (event.target.dataset.filter === "crm-search") {
      state.crmSearch = event.target.value;
      const start = event.target.selectionStart;
      view.innerHTML = renderCustomers(state.pageData);
      const input = $("#crm-search");
      if (input) { input.focus(); input.setSelectionRange(start, start); }
      return;
    }
    if (event.target.dataset.filter === "search") {
      state.search = event.target.value;
      const start = event.target.selectionStart;
      const next = renderReservations(state.pageData);
      view.innerHTML = next;
      const input = $("#table-search");
      if (input) { input.focus(); input.setSelectionRange(start, start); }
    }
  });
  document.addEventListener("change", event => {
    if (event.target.dataset.filter === "status") {
      state.filter = event.target.value;
      view.innerHTML = renderReservations(state.pageData);
    }
  });
  window.addEventListener("hashchange", () => { sidebar.classList.remove("open"); renderRoute(); });

  async function init() {
    const previewBanner = $("#preview-banner");
    if (previewBanner) previewBanner.hidden = !PREVIEW;
    if (PREVIEW) {
      state.init = DEMO;
    } else {
      try {
        const initData = await request("publicInit", {}, "GET");
        state.init = initData || {};
      } catch (error) {
        state.init = {};
        state.apiError = `Katalog belum dapat dimuat: ${error.message}`;
      }
    }
    if ("serviceWorker" in navigator && location.protocol !== "file:") {
      navigator.serviceWorker.register("./sw.js").catch(error => console.warn("Pendaftaran service worker gagal:", error));
    }
    await renderRoute();
  }
  init();
})();
