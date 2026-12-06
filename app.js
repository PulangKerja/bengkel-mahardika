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
  const DEMO_DAY = new Date().toISOString().slice(0, 10);

  const DEMO = {
    appName: "Bengkel UIM Online",
    googleClientId: "",
    settings: { phone: "021 555 0188", address: "Jl. Pendidikan No. 12, Jakarta", openingHours: "Senin–Sabtu, 08.00–17.00" },
    services: [
      { serviceId: "SRV-01", name: "Servis berkala", description: "Pemeriksaan dan perawatan rutin untuk performa motor.", price: 85000, hargaDasar: 85000, duration: 60 },
      { serviceId: "SRV-02", name: "Ganti oli", description: "Penggantian oli mesin dan pemeriksaan dasar.", price: 25000, hargaDasar: 25000, duration: 30 },
      { serviceId: "SRV-03", name: "Tune up", description: "Setel mesin, cek busi, filter udara, dan sistem bahan bakar.", price: 120000, hargaDasar: 120000, duration: 90 },
      { serviceId: "SRV-04", name: "Servis rem", description: "Pemeriksaan kampas dan sistem pengereman.", price: 45000, hargaDasar: 45000, duration: 30 },
      { serviceId: "SRV-05", name: "Servis kelistrikan", description: "Pemeriksaan sistem pengapian dan kelistrikan.", price: 65000, hargaDasar: 65000, duration: 45 },
      { serviceId: "SRV-06", name: "Overhaul", description: "Pemeriksaan dan perbaikan mesin menyeluruh.", price: 450000, hargaDasar: 450000, duration: 480 }
    ],
    dashboard: {
      user: { name: "Nadia Putri", role: "Admin" },
      todayReservations: 12, activeWorkOrders: 8, completedToday: 6, totalWorkOrdersToday: 14, completionRateToday: 43, revenueToday: 2450000,
      queue: [
        { workOrderId: "WO-24051", customerName: "Rina Amelia", vehicle: "Honda Vario 160", plate: "B 2841 UIM", mechanic: "Dimas", status: "Dikerjakan", progress: 68, diagnosis: "Servis berkala dan penggantian oli", updatedAt: "10:42", total: 265000, paymentStatus: "Belum Dibayar" },
        { workOrderId: "WO-24050", customerName: "Budi Santoso", vehicle: "Yamaha NMAX", plate: "B 3920 KLM", mechanic: "Andi", status: "Menunggu Diagnosis", progress: 24, diagnosis: "Pemeriksaan awal", updatedAt: "10:18", total: 0, paymentStatus: "Belum Dibayar" },
        { workOrderId: "WO-24048", customerName: "Siti Rahma", vehicle: "Honda Beat", plate: "B 1982 PQR", mechanic: "Rizky", status: "Menunggu Suku Cadang", progress: 52, diagnosis: "Penggantian kampas rem", updatedAt: "09:56", total: 180000, paymentStatus: "Belum Dibayar" }
      ],
      alerts: [
        { type: "booking", title: "Reservasi menunggu konfirmasi", detail: "UIM-8KQ42" },
        { type: "approval", title: "Persetujuan pelanggan tertunda", detail: "WO-24050" }
      ],
      lowStock: [{ name: "Oli Mesin 10W-40", quantity: 3, unit: "botol" }, { name: "Kampas Rem Depan", quantity: 2, unit: "set" }],
      statusDistribution: { "Dikerjakan": 1, "Menunggu Diagnosis": 1, "Menunggu Suku Cadang": 1 },
      serviceTrend: [
        { label: "Sen", count: 8 }, { label: "Sel", count: 11 }, { label: "Rab", count: 10 },
        { label: "Kam", count: 15 }, { label: "Jum", count: 13 }, { label: "Sab", count: 19 }, { label: "Min", count: 22 }
      ],
      partsUsage: [
        { name: "Oli", quantity: 18 }, { name: "Kampas", quantity: 26 }, { name: "Busi", quantity: 14 },
        { name: "V-Belt", quantity: 22 }, { name: "Filter", quantity: 12 }, { name: "Ban", quantity: 17 }
      ],
      recentActivity: [
        { title: "Pekerjaan mulai dikerjakan", detail: "WO-24051 · Dimas · 10 menit lalu", type: "work-order" },
        { title: "Reservasi baru masuk", detail: "Budi Santoso · 32 menit lalu", type: "booking" },
        { title: "Stok suku cadang diperbarui", detail: "Kampas rem depan · 1 jam lalu", type: "stock" }
      ]
    },
    reservations: [
      { appointmentId: "RSV-25014", bookingRef: "UIM-8KQ42", customerName: "Budi Santoso", phone: "0812-3456-7890", vehicle: "Honda Vario 160", plate: "B 4821 KLM", serviceName: "Servis berkala + Ganti Oli", schedule: `${DEMO_DAY} 08:30`, status: "Menunggu Konfirmasi" },
      { appointmentId: "RSV-25015", bookingRef: "UIM-6TX19", customerName: "Siti Aminah", phone: "0813-9876-5432", vehicle: "Yamaha NMAX 155", plate: "B 3190 TYZ", serviceName: "Tune Up + Cek CVT", schedule: `${DEMO_DAY} 09:00`, status: "Dikonfirmasi" },
      { appointmentId: "RSV-25011", bookingRef: "UIM-4JP82", customerName: "Andi Wijaya", phone: "0857-1122-3344", vehicle: "Honda PCX 160", plate: "B 6712 PQR", serviceName: "Ganti Kampas Rem Depan & Belakang", schedule: `${DEMO_DAY} 09:30`, status: "Check-in" },
      { appointmentId: "RSV-25008", bookingRef: "UIM-3MN27", customerName: "Rina Kusuma", phone: "0818-4455-6677", vehicle: "Honda Beat Street", plate: "B 5509 ABC", serviceName: "Ganti Oli Mesin + Oli Gardan", schedule: `${DEMO_DAY} 10:30`, status: "Selesai" },
      { appointmentId: "RSV-25009", bookingRef: "UIM-9PL54", customerName: "Dedi Pratama", phone: "0819-2233-4455", vehicle: "Suzuki GSX-R150", plate: "B 9012 ZXC", serviceName: "Servis Injeksi & Cek Kelistrikan", schedule: `${DEMO_DAY} 11:00`, status: "Dibatalkan" }
    ],
    workOrders: [
      { workOrderId: "PK-2025-0412", customerName: "Budi Santoso", phone: "0812-3456-7890", vehicle: "Honda Vario 160", plate: "B 4829 KLA", mechanic: "Hendrik Wijaya", mechanicId: "USR-002", status: "Dikerjakan", total: 320000, paid: 150000, balance: 170000, paymentStatus: "Dibayar Sebagian", paymentHistory: [{ paymentId: "PAY-041", amount: 150000, method: "Transfer bank", reference: "TRF-0524", status: "Dibayar", paidAt: "2025-05-24T10:15:00+07:00" }], updatedAt: "24 Mei 2025, 09:15 WIB", startedAt: "24 Mei 2025, 09:15 WIB", odometer: 18420, complaint: "Tarikan awal terasa berat dan bergetar di area CVT.", diagnosis: "Roller CVT sudah aus tidak merata dan V-belt mulai retak halus.", notes: "Rumah roller masih aman, hanya perlu pelumasan ulang.", items: [
        { workItemId: "ITM-041", jenisItem: "Jasa", namaItemSnapshot: "Servis Berkala & Tune Up Injeksi", jumlah: 1, hargaSatuan: 120000, subtotal: 120000 },
        { workItemId: "ITM-042", jenisItem: "Suku Cadang", namaItemSnapshot: "Oli Mesin MPX2 0.8L", jumlah: 1, hargaSatuan: 65000, subtotal: 65000 },
        { workItemId: "ITM-043", jenisItem: "Suku Cadang", namaItemSnapshot: "Kampas Rem Depan Ori AHJ", jumlah: 1, hargaSatuan: 85000, subtotal: 85000 },
        { workItemId: "ITM-044", jenisItem: "Jasa", namaItemSnapshot: "Ganti Kampas Rem & Bersih CVT", jumlah: 1, hargaSatuan: 50000, subtotal: 50000 }
      ] },
      { workOrderId: "WO-24051", customerName: "Rina Amelia", phone: "0812-3456-7890", vehicle: "Honda Vario 160", plate: "B 2841 UIM", mechanic: "Dimas", status: "Dikerjakan", total: 265000, paid: 0, balance: 265000, updatedAt: "10:42" },
      { workOrderId: "WO-24048", customerName: "Siti Aminah", phone: "0857-7788-9911", vehicle: "Honda Beat", plate: "B 1982 PQR", mechanic: "Rizky", status: "Menunggu Suku Cadang", total: 180000, paid: 0, balance: 180000, updatedAt: "09:56" }
    ],
    customers: [
      { customerId: "CUS-1204", name: "Budi Santoso", phone: "0812-3456-7890", email: "budi.santoso@email.com", membershipTier: "VIP", motorcycleCount: 2, visits: 12, lastVisit: "2025-05-22", notes: "Pelanggan VIP sejak 2024.", vehicles: [
        { vehicleId: "VEH-521", customerId: "CUS-1204", nomorPolisi: "B 4521 KJL", merek: "Honda", model: "Vario 160 ABS", tahun: 2023, odometer: 14250 },
        { vehicleId: "VEH-520", customerId: "CUS-1204", nomorPolisi: "B 6190 TZX", merek: "Yamaha", model: "NMAX 155", tahun: 2022, odometer: 22800 }
      ], recentWorkOrders: [
        { workOrderId: "PK-2025-0412", date: "2025-05-22", status: "Selesai", vehicle: "Honda Vario 160 ABS", plate: "B 4521 KJL", serviceName: "Servis Berkala & Ganti Oli", total: 245000 },
        { workOrderId: "PK-2025-0388", date: "2025-05-10", status: "Selesai", vehicle: "Yamaha NMAX 155", plate: "B 6190 TZX", serviceName: "Ganti Kampas Rem Depan", total: 185000 },
        { workOrderId: "PK-2025-0321", date: "2025-04-14", status: "Selesai", vehicle: "Honda Vario 160 ABS", plate: "B 4521 KJL", serviceName: "Tune Up & Cek CVT", total: 150000 }
      ] },
      { customerId: "CUS-1202", name: "Siti Aminah", phone: "0813-9876-5432", email: "siti.aminah@email.com", motorcycleCount: 1, visits: 6, lastVisit: "2025-05-20", vehicles: [
        { vehicleId: "VEH-519", customerId: "CUS-1202", nomorPolisi: "B 3190 TYZ", merek: "Yamaha", model: "NMAX 155", tahun: 2022, odometer: 18300 }
      ], recentWorkOrders: [{ workOrderId: "PK-2025-0390", date: "2025-05-20", status: "Selesai", vehicle: "Yamaha NMAX 155", plate: "B 3190 TYZ", serviceName: "Tune Up & Cek CVT", total: 175000 }] },
      { customerId: "CUS-1201", name: "Rizky Pratama", phone: "0856-1122-3344", email: "rizky.pratama@email.com", motorcycleCount: 2, visits: 9, lastVisit: "2025-05-18", vehicles: [
        { vehicleId: "VEH-518", customerId: "CUS-1201", nomorPolisi: "B 4211 KJL", merek: "Honda", model: "Vario 160 ABS", tahun: 2023, odometer: 18420 },
        { vehicleId: "VEH-517", customerId: "CUS-1201", nomorPolisi: "B 6190 TZX", merek: "Yamaha", model: "NMAX 155", tahun: 2022, odometer: 22800 }
      ], recentWorkOrders: [{ workOrderId: "PK-2025-0385", date: "2025-05-18", status: "Selesai", vehicle: "Honda Vario 160 ABS", plate: "B 4211 KJL", serviceName: "Servis Berkala & Ganti Oli", total: 245000 }] },
      { customerId: "CUS-1200", name: "Dewi Lestari", phone: "0878-5544-3322", email: "dewi.lestari@email.com", motorcycleCount: 1, visits: 4, lastVisit: "2025-05-15", vehicles: [
        { vehicleId: "VEH-516", customerId: "CUS-1200", nomorPolisi: "B 1188 DWI", merek: "Honda", model: "Beat Street", tahun: 2021, odometer: 25400 }
      ], recentWorkOrders: [{ workOrderId: "PK-2025-0372", date: "2025-05-15", status: "Selesai", vehicle: "Honda Beat Street", plate: "B 1188 DWI", serviceName: "Ganti Oli Mesin", total: 95000 }] },
      { customerId: "CUS-1199", name: "Andi Wijaya", phone: "0819-7788-9900", email: "andi.wijaya@email.com", motorcycleCount: 1, visits: 5, lastVisit: "2025-05-11", vehicles: [
        { vehicleId: "VEH-515", customerId: "CUS-1199", nomorPolisi: "B 6712 PQR", merek: "Honda", model: "PCX 160", tahun: 2022, odometer: 19200 }
      ], recentWorkOrders: [{ workOrderId: "PK-2025-0368", date: "2025-05-11", status: "Selesai", vehicle: "Honda PCX 160", plate: "B 6712 PQR", serviceName: "Servis Injeksi & Kelistrikan", total: 270000 }] }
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
      { vehicleId: "VEH-521", customerId: "CUS-1204", nomorPolisi: "B 4521 KJL", merek: "Honda", model: "Vario 160 ABS", tahun: 2023, odometer: 14250 },
      { vehicleId: "VEH-520", customerId: "CUS-1204", nomorPolisi: "B 6190 TZX", merek: "Yamaha", model: "NMAX 155", tahun: 2022, odometer: 22800 },
      { vehicleId: "VEH-519", customerId: "CUS-1202", nomorPolisi: "B 3190 TYZ", merek: "Yamaha", model: "NMAX 155", tahun: 2022, odometer: 18300 },
      { vehicleId: "VEH-518", customerId: "CUS-1201", nomorPolisi: "B 4211 KJL", merek: "Honda", model: "Vario 160 ABS", tahun: 2023, odometer: 18420 },
      { vehicleId: "VEH-517", customerId: "CUS-1201", nomorPolisi: "B 6190 TZX", merek: "Yamaha", model: "NMAX 155", tahun: 2022, odometer: 22800 },
      { vehicleId: "VEH-516", customerId: "CUS-1200", nomorPolisi: "B 1188 DWI", merek: "Honda", model: "Beat Street", tahun: 2021, odometer: 25400 },
      { vehicleId: "VEH-515", customerId: "CUS-1199", nomorPolisi: "B 6712 PQR", merek: "Honda", model: "PCX 160", tahun: 2022, odometer: 19200 }
    ],
    inventory: [
      { partId: "PRT-102", sku: "OLI-1040", name: "Oli Mesin 10W-40", stock: 3, minimum: 8, unit: "botol", price: 68000 },
      { partId: "PRT-098", sku: "KPD-001", name: "Kampas Rem Depan", stock: 2, minimum: 5, unit: "set", price: 95000 },
      { partId: "PRT-084", sku: "BJS-009", name: "Busi NGK CPR8EA", stock: 14, minimum: 6, unit: "pcs", price: 24000 }
    ],
    portal: {
      bookingRef: "UIM-8KQ42", customerName: "Andi Pratama", vehicle: "Honda Vario 160", plate: "B 1234 UIM", status: "Dikerjakan",
      serviceName: "Servis Berkala & Ganti Oli", schedule: `${DEMO_DAY} 14:30`,
      customer: { name: "Andi Pratama", phone: "0812-2345-6789", email: "andi@example.com" },
      workOrder: { workOrderId: "UIM-2025-0418", reference: "UIM-2025-0418", status: "Dikerjakan", diagnosis: "Pembersihan CVT dan penggantian oli mesin selesai. Kampas rem depan masih tebal.", notes: "Estimasi berikutnya: Uji jalan & QC (15 menit)", updatedAt: `${DEMO_DAY} 14:15`, total: 320000, paid: 150000, balance: 170000, paymentStatus: "Dibayar Sebagian", items: [{ namaItemSnapshot: "Servis Berkala", jumlah: 1, hargaSatuan: 120000, subtotal: 120000 }, { namaItemSnapshot: "Oli Mesin MPX2 0.8L", jumlah: 1, hargaSatuan: 65000, subtotal: 65000 }] },
      vehicles: [
        { vehicleId: "VEH-681", plate: "B 1234 UIM", make: "Honda", model: "Vario 160", year: 2023, odometer: 12450 },
        { vehicleId: "VEH-682", plate: "B 5678 UIM", make: "Yamaha", model: "NMAX 155", year: 2022, odometer: 18900 }
      ],
      upcomingBookings: [{ bookingRef: "UIM-9KX14", schedule: `${DEMO_DAY} 16:00`, status: "Dikonfirmasi", serviceName: "Servis Ringan & Cek Kelistrikan", vehicle: "Yamaha NMAX 155", plate: "B 5678 UIM" }],
      payments: [{ amount: 150000, status: "Dibayar", method: "Transfer bank", date: `${DEMO_DAY} 10:15` }],
      serviceHistory: [
        { reference: "PK-2025-0301", date: "2025-04-12", status: "Selesai", serviceName: "Ganti Oli & Tune Up", vehicle: "Honda Vario 160", total: 185000 },
        { reference: "PK-2025-0210", date: "2025-02-28", status: "Selesai", serviceName: "Ganti Kampas Rem Belakang", vehicle: "Yamaha NMAX 155", total: 145000 }
      ],
      timeline: [
        { title: "Menunggu", date: "09:20", done: true },
        { title: "Persetujuan pelanggan", date: "09:45", done: true },
        { title: "Dikerjakan", date: "Aktif", current: true },
        { title: "Menunggu suku cadang", date: "—", done: false },
        { title: "Siap diambil", date: "—", done: false },
        { title: "Diserahkan", date: "—", done: false }
      ]
    },
    report: { totalReservations: 142, completed: 118, revenue: 32750000, averageTicket: 277542, trend: [35, 48, 43, 61, 58, 76, 69], labels: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"] }
  };

  const state = {
    route: "home", init: null, apiError: "", user: null, token: sessionStorage.getItem("uim_staff_token") || "",
    bookingStep: 1, booking: {}, portal: null, workOrderDetail: null, selectedInvoice: null,
    search: "", workSearch: "", workFilter: "Semua", customerSearch: "", crmSearch: "", customerCategory: "Semua", selectedCustomerId: "",
    filter: "", reservationDate: PREVIEW ? DEMO_DAY : localDateKey(), reservationView: "list",
    dashboardStatus: "", pageData: null, loading: false
  };
  const $ = (selector, root = document) => root.querySelector(selector);
  const app = $("#app-shell"), sidebar = $("#sidebar"), topbar = $("#topbar"), view = $("#view"), mobileNav = $("#mobile-nav");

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
    for (const key of keys) {
      const candidate = data && data[key];
      if (Array.isArray(candidate)) return candidate;
      if (candidate && Array.isArray(candidate.items)) return candidate.items;
      if (candidate && Array.isArray(candidate.data)) return candidate.data;
      if (candidate && candidate.data && Array.isArray(candidate.data.items)) return candidate.data.items;
    }
    if (data && Array.isArray(data.items)) return data.items;
    if (data && data.data && Array.isArray(data.data)) return data.data;
    if (data && data.data && Array.isArray(data.data.items)) return data.data.items;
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
  function localDateKey(date = new Date()) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }
  function scheduleDateKey(input) {
    const raw = String(input || "");
    if (!/[zZ]|[+-]\d{2}:?\d{2}$/.test(raw)) return raw.slice(0, 10);
    const date = new Date(raw);
    return Number.isNaN(date.getTime()) ? raw.slice(0, 10) : localDateKey(date);
  }
  function scheduleTimeText(input) {
    const raw = String(input || "");
    if (/[zZ]|[+-]\d{2}:?\d{2}$/.test(raw)) {
      const date = new Date(raw);
      if (!Number.isNaN(date.getTime())) return new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false }).format(date);
    }
    return raw.slice(11, 16) || "—";
  }
  function scheduleInputValue(input) {
    const raw = String(input || "");
    if (!/[zZ]|[+-]\d{2}:?\d{2}$/.test(raw)) return raw.replace(" ", "T").slice(0, 16);
    const date = new Date(raw);
    if (Number.isNaN(date.getTime())) return "";
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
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

  async function updateReservation(data, label) {
    if (PREVIEW) {
      const items = listFrom(state.pageData, "reservations", "appointments", "items");
      const item = items.find(row => String(value(row, "appointmentId", "id")) === String(data.appointmentId));
      if (item) {
        if (data.status) item.status = data.status;
        if (data.schedule) item.schedule = data.schedule.replace("T", " ");
        view.innerHTML = renderReservations(state.pageData);
        toast(`Pratinjau saja: ${label.toLowerCase()} diperbarui lokal, tidak disimpan.`, "info");
      } else {
        toast(`Pratinjau saja: ${label.toLowerCase()} tidak dapat diperbarui karena reservasi tidak ditemukan.`, "error");
      }
      return;
    }
    await updateRecord("reservationUpdate", data, label);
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
    mobileNav.hidden = !staff;
    if (!staff) {
      sidebar.innerHTML = "";
      topbar.innerHTML = "";
      mobileNav.innerHTML = "";
      return;
    }
    const profile = state.user || value(state.pageData, "user") || (PREVIEW ? { name: "Nadia Putri", role: "Admin" } : {});
    const staffName = String(value(profile, "name", "nama", "email") || "Staf Bengkel");
    const initials = staffName.split(/\s+/).slice(0, 2).map(s => s[0]).join("").toUpperCase();
    const firstName = staffName.split(/\s+/)[0];
    const staffRole = value(profile, "role", "peran") || "Staff Portal";
    const dashboardMetrics = state.route === "dashboard" && state.pageData
      ? (state.pageData.metrics || state.pageData)
      : null;
    const lowStockMetric = value(dashboardMetrics, "lowStock");
    const lowStockCount = Array.isArray(lowStockMetric) ? lowStockMetric.length : Number(lowStockMetric) || 0;
    const summary = dashboardMetrics ? `<section class="sidebar-summary" aria-label="Ringkasan bengkel hari ini">
      <div><strong>Hari Ini di Bengkel</strong><span>Live</span></div>
      <p>Antrean Aktif <b>${esc(value(dashboardMetrics, "activeWorkOrders", "activeCount") || 0)} WO</b></p>
      <p>Reservasi <b>${esc(value(dashboardMetrics, "reservationsToday", "todayReservations") || 0)}</b></p>
      <p>Stok Menipis <b>${lowStockCount}</b></p>
    </section>` : "";
    sidebar.innerHTML = `
      <div class="sidebar-top">
        <div class="staff-profile"><span class="avatar" aria-hidden="true">${esc(initials)}</span><p>Halo, ${esc(firstName)}</p><strong>Bengkel UIM</strong><small>${esc(staffRole)}</small></div>
        <a class="brand" href="#dashboard" aria-label="Bengkel UIM Online, dashboard">
          <img src="icons/icon.svg" alt=""><span class="brand-name">Bengkel UIM<span class="brand-sub">Pusat Operasional</span></span>
        </a>
      </div>
      ${NAV.map(group => `<div class="nav-group"><p class="nav-label">${esc(group.group)}</p>${group.items.map(([route, icon, label]) => `<a class="nav-link" href="#${route}" ${state.route === route ? 'aria-current="page"' : ""}><span class="nav-icon" aria-hidden="true">${icon}</span><span>${esc(label)}</span></a>`).join("")}</div>`).join("")}
      <div class="sidebar-bottom">
        ${summary}
        ${state.user ? `<button class="btn signout-button" data-action="logout" type="button">Keluar · ${esc(value(state.user, "name", "nama", "email") || "Staf")}</button>` : `<a class="btn w-100" href="#login">Masuk staf</a>`}
      </div>`;
    const mobileItems = [
      ["dashboard", "◫", "Dashboard"], ["reservations", "▤", "Reservasi"],
      ["work-orders", "⚙", "Perintah"], ["customers", "♙", "Pelanggan"], ["inventory", "▦", "Stok"]
    ];
    mobileNav.innerHTML = mobileItems.map(([route, icon, label]) => `<a href="#${route}" ${state.route === route ? 'aria-current="page"' : ""}><span class="nav-icon" aria-hidden="true">${icon}</span><span>${label}</span></a>`).join("");
    topbar.innerHTML = `<button class="btn icon-button mobile-menu" type="button" data-action="menu" aria-label="Buka navigasi" aria-expanded="false">☰</button>
      <div class="topbar-title"><span>Bengkel UIM Online</span><strong>${esc(state.route === "login" ? "Akses Staf" : TITLES[state.route])}</strong></div>
      <div class="topbar-actions"><a class="btn icon-button topbar-notifications" href="#dashboard" aria-label="Buka dashboard dan peringatan operasional"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"></path><path d="M10 21h4"></path></svg></a><div class="user-chip"><span class="avatar" aria-hidden="true">${esc(initials)}</span><span class="user-name">${esc(staffName)}</span></div></div>`;
  }

  function publicHeader(home = false) {
    const brand = `<a class="brand" href="#home" aria-label="Bengkel UIM Online, beranda"><img src="icons/icon.svg" alt=""><span class="brand-name">Bengkel UIM Online</span></a>`;
    const links = home
      ? `<a href="#layanan">Layanan</a><a href="#cara-servis">Cara Servis</a><a href="#kontak">Kontak</a><a class="btn staff-login-link" href="#login" aria-label="Masuk ke area staf">Masuk Staf</a><a class="btn btn-primary" href="#booking">Booking Servis</a>`
      : `<a class="btn" href="#portal">Cek status</a><a class="btn btn-primary" href="#booking">Booking Servis</a>`;
    return `<header class="public-header">${brand}<nav class="public-links" aria-label="Menu pelanggan">${links}</nav></header>`;
  }

  async function loadData(route) {
    if (PREVIEW) {
      if (route === "customers") return { customers: DEMO.customers, crmContacts: DEMO.crmContacts, vehicles: DEMO.vehicles };
      if (route === "settings") return { settings: DEMO.settings, services: DEMO.services, users: DEMO.users };
      if (route === "inventory") return { inventory: DEMO.inventory, vehicles: DEMO.vehicles };
      return DEMO[({ "work-orders": "workOrders", "payments": "workOrders", "reports": "report" })[route] || route] || null;
    }
    if (route === "customers") {
      const customerResult = await request("customers", { page: 1, pageSize: 100 });
      let crmContacts = [];
      let crmError = "";
      try { crmContacts = await request("crmContacts", { page: 1, pageSize: 100 }); }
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
    return request(action, ["reservations", "work-orders", "payments"].includes(route) ? { page: 1, pageSize: 100 } : {});
  }

  async function renderRoute() {
    const [hash, queryString = ""] = location.hash.replace(/^#\/?/, "").split("?", 2);
    const routeParams = new URLSearchParams(queryString);
    const requestedWorkOrderId = routeParams.get("workOrderId") || "";
    const requestedCreateWork = routeParams.get("create") === "true";
    const requestedAppointmentId = routeParams.get("appointmentId") || "";
    const requestedCustomerId = routeParams.get("customerId") || "";
    const requestedVehicleId = routeParams.get("vehicleId") || "";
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
        if (isStaff(state.route)) {
          state.pageData = await loadData(state.route);
          if (state.route === "work-orders" && requestedWorkOrderId) {
            if (PREVIEW) {
              const workOrder = DEMO.dashboard.queue.find(item => String(value(item, "workOrderId", "id")) === requestedWorkOrderId)
                || DEMO.workOrders.find(item => String(value(item, "workOrderId", "id")) === requestedWorkOrderId)
                || listFrom(state.pageData, "workOrders", "items").find(item => String(value(item, "workOrderId", "id")) === requestedWorkOrderId);
              state.workOrderDetail = workOrder ? { workOrder, items: workOrder.items || [] } : null;
            } else {
              state.workOrderDetail = await request("workOrderGet", { workOrderId: requestedWorkOrderId });
            }
          } else {
            state.workOrderDetail = null;
          }
        } else {
          state.pageData = null;
          state.workOrderDetail = null;
        }
        renderChrome();
        view.innerHTML = renderPage();
        if (state.route === "work-orders" && requestedCreateWork) {
          const createWork = $("#create-work");
          if (createWork) {
            createWork.hidden = false;
            const appointmentInput = createWork.querySelector('[name="appointmentId"]');
            if (appointmentInput && requestedAppointmentId) appointmentInput.value = requestedAppointmentId;
            const customerInput = createWork.querySelector('[name="customerId"]');
            const vehicleInput = createWork.querySelector('[name="vehicleId"]');
            if (customerInput && requestedCustomerId) customerInput.value = requestedCustomerId;
            if (vehicleInput && requestedVehicleId) vehicleInput.value = requestedVehicleId;
            createWork.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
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

  function serviceDuration(service) {
    const raw = value(service, "duration", "estimasiMenit", "estimatedMinutes");
    const minutes = Number(raw);
    if (!Number.isFinite(minutes) || minutes <= 0) return "Estimasi sesuai pemeriksaan";
    if (minutes < 60) return `${minutes} Menit`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes ? `${hours} Jam ${remainingMinutes} Menit` : `${hours} Jam`;
  }

  function serviceIcon(service) {
    const name = String(value(service, "name", "nama", "serviceName") || "").toLowerCase();
    if (name.includes("oli")) return "◈";
    if (name.includes("rem")) return "◉";
    if (name.includes("listrik")) return "ϟ";
    if (name.includes("tune")) return "◌";
    if (name.includes("overhaul")) return "⚙";
    return "⚒";
  }

  function renderHome() {
    const init = state.init || {};
    const services = listFrom(init.services, "services");
    const settings = init.settings || {};
    const name = value(init, "appName") || "Bengkel UIM Online";
    const lowestPrice = services.reduce((lowest, service) => {
      const price = Number(value(service, "price", "hargaDasar", "basePrice"));
      return Number.isFinite(price) && price >= 0 ? Math.min(lowest, price) : lowest;
    }, Infinity);
    const phone = String(value(settings, "phone", "telepon") || "").trim();
    const email = String(value(settings, "email") || "").trim();
    const address = String(value(settings, "address", "alamat") || "").trim();
    const hours = String(value(settings, "openingHours", "jamOperasional") || "").trim();
    const workshopImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuBBC2PAIPillh7Qjx-zOe_Tk1plb7y0IT7mQHEBT1siny-tgSh0m3Pbqg25qJJbIu7Ai2iWXTDIeAhxJGZFCAvX3qZbjCtdEiswLLrb640FZxys1w0KxQw-FqHQFa8ZOBwfZA1Od_MBieQdfdpg7rmckUGdAn6A3Hwq1iJ46OtjI6r3jDN2MlE7RZrBUQwl2lf4pALYIDtliQ6a5r8iCed6SbVPeNx06b27c3HWVWc";
    return `<div class="public-page home-page">${publicHeader(true)}${PREVIEW ? notice("Ini pratinjau dengan data contoh. Reservasi tidak dikirim dan tidak disimpan.", "info") : ""}
      ${state.apiError ? errorNotice(state.apiError) : ""}
      <section class="hero" aria-labelledby="home-title">
        <div class="hero-copy">
          <span class="hero-eyebrow"><span aria-hidden="true">✓</span> Servis Motor Terjadwal &amp; Transparan</span>
          <h1 id="home-title">Servis Motor Tanpa Antre, Pantau Progres Secara Real-Time</h1>
          <p>Pilih layanan perawatan motor Anda secara online, tentukan jadwal kedatangan, dan pantau pengerjaan mekanik langsung dari ponsel Anda.</p>
          <div class="hero-actions"><a class="btn btn-primary" href="#booking">Booking Servis <span aria-hidden="true">→</span></a><a class="btn" href="#layanan">Lihat Layanan</a></div>
          <div class="hero-metrics" aria-label="Informasi layanan">
            <div><strong>${services.length || "—"}</strong><span>Layanan Tersedia</span></div>
            <div><strong>${Number.isFinite(lowestPrice) ? currency(lowestPrice) : "—"}</strong><span>Harga Mulai</span></div>
            <div><strong>Online</strong><span>Ajukan Jadwal</span></div>
          </div>
        </div>
        <div class="hero-visual">
          <img src="${workshopImage}" alt="Mekanik memeriksa sepeda motor di bengkel yang tertata" fetchpriority="high">
          <div class="hero-status"><div><span>Status Reservasi</span><span class="status status-done">● Online</span></div><strong>Jadwalkan servis Anda</strong><p>Tim bengkel akan mengonfirmasi waktu kedatangan.</p></div>
        </div>
      </section>
      <section class="home-section" id="layanan" aria-labelledby="services-title">
        <div class="section-heading"><div><span class="eyebrow">Katalog Layanan</span><h2 id="services-title">Pilih Perawatan Motor Anda</h2><p>Estimasi biaya dan durasi pengerjaan yang jelas sebelum Anda datang.</p></div><span class="catalog-count">${services.length} layanan</span></div>
        ${services.length ? `<div class="grid grid-3 service-grid">${services.map(service => {
          const serviceId = value(service, "serviceId", "id", "name", "nama");
          return `<article class="card service-card">
            <div class="service-card-top"><span class="service-icon" aria-hidden="true">${serviceIcon(service)}</span><span class="duration-badge"><span aria-hidden="true">◷</span> ${esc(serviceDuration(service))}</span></div>
            <div class="service-copy"><h3>${esc(value(service, "name", "nama", "serviceName") || "Layanan servis")}</h3><p>${esc(value(service, "description", "deskripsi") || "Pemeriksaan dan perawatan kendaraan oleh teknisi kami.")}</p></div>
            <div class="service-card-bottom"><div><span>Mulai dari</span><strong>${currency(value(service, "price", "hargaDasar", "basePrice"))}</strong></div><button class="btn btn-small" type="button" data-action="book-service" data-value="${esc(serviceId)}">Pilih Layanan</button></div>
          </article>`;
        }).join("")}</div>` : emptyState("Layanan belum tersedia", "Informasi layanan akan muncul setelah tersedia dari server.")}
      </section>
      <section class="home-section" id="cara-servis" aria-labelledby="steps-title">
        <div class="section-heading"><div><span class="eyebrow">Alur Mudah</span><h2 id="steps-title">Cara Servis di Bengkel UIM Online</h2><p>Tiga langkah praktis dari pemesanan hingga motor siap dikendarai kembali.</p></div></div>
        <div class="grid grid-3 steps-grid">
          <article class="card step-card"><div class="step-card-top"><span>1</span><span class="step-symbol" aria-hidden="true">▦</span></div><h3>1. Pilih Layanan &amp; Jadwal</h3><p>Tentukan jenis perawatan motor dan pilih waktu kedatangan yang sesuai.</p></article>
          <article class="card step-card"><div class="step-card-top"><span>2</span><span class="step-symbol" aria-hidden="true">⌖</span></div><h3>2. Datang &amp; Check-in</h3><p>Tiba di bengkel sesuai jadwal, lalu lakukan check-in bersama staf kami.</p></article>
          <article class="card step-card"><div class="step-card-top"><span>3</span><span class="step-symbol" aria-hidden="true">▣</span></div><h3>3. Pantau Progres &amp; Bayar</h3><p>Lihat status pengerjaan melalui portal pelanggan dan selesaikan pembayaran di bengkel.</p></article>
        </div>
      </section>
      <section class="card contact-panel" id="kontak" aria-labelledby="contact-title">
        <div class="contact-details">
          <span class="eyebrow">Lokasi &amp; Jam Operasional</span><h2 id="contact-title">Kunjungi ${esc(name)}</h2><p class="contact-intro">Tim kami siap membantu konsultasi keluhan motor Anda.</p>
          <div class="contact-grid">
            <div class="contact-item"><span class="contact-icon" aria-hidden="true">⌖</span><div><strong>Alamat Bengkel</strong><p>${esc(address || "Alamat bengkel belum ditambahkan.")}</p></div></div>
            <div class="contact-item"><span class="contact-icon" aria-hidden="true">◷</span><div><strong>Jam Operasional</strong><p>${esc(hours || "Silakan hubungi bengkel untuk informasi jam operasional.")}</p></div></div>
            <div class="contact-item"><span class="contact-icon" aria-hidden="true">☎</span><div><strong>Telepon &amp; WhatsApp</strong><p>${phone ? `<a href="tel:${esc(phone.replace(/[^\d+]/g, ""))}">${esc(phone)}</a>` : "Nomor telepon belum ditambahkan."}</p></div></div>
            <div class="contact-item"><span class="contact-icon" aria-hidden="true">✉</span><div><strong>Email Layanan</strong><p>${email ? `<a href="mailto:${esc(email)}">${esc(email)}</a>` : "Email layanan belum ditambahkan."}</p></div></div>
          </div>
        </div>
        <div class="map-preview" role="img" aria-label="Ilustrasi peta lokasi bengkel">
          <div class="map-label"><span aria-hidden="true">▣</span> Lokasi Bengkel</div><span class="map-road map-road-one"></span><span class="map-road map-road-two"></span><span class="map-road map-road-three"></span><span class="map-block map-block-one"></span><span class="map-block map-block-two"></span><span class="map-block map-block-three"></span><span class="map-pin" aria-hidden="true"></span><span class="map-caption">${address ? esc(address) : "Lengkapi alamat bengkel pada Pengaturan"}</span>
        </div>
      </section>
      <footer class="home-footer"><span>© ${new Date().getFullYear()} ${esc(name)}. Seluruh hak cipta dilindungi.</span><nav aria-label="Navigasi footer"><a href="#layanan">Layanan</a><a href="#cara-servis">Cara Servis</a><a href="#kontak">Kontak</a><a href="#login">Akses Staf</a></nav></footer>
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
          return `<button class="choice" type="button" data-action="choose-service" data-value="${esc(id)}" aria-pressed="${String(state.booking.serviceId) === String(id)}"><strong>${esc(value(s, "name", "nama") || "Layanan")}</strong><span>Mulai ${currency(value(s, "price", "hargaDasar", "basePrice"))} · ${esc(serviceDuration(s))}</span></button>`;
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
    return `<div class="public-page">${publicHeader()}${heading("Garasi Saya", "Masukkan kode referensi dan kode akses pribadi untuk melihat kendaraan serta progres servis Anda.")}${PREVIEW ? notice("Pratinjau data terbatas: gunakan kode UIM-8KQ42 untuk melihat contoh Garasi Saya. Verifikasi akses tidak dilakukan dalam mode demo.", "info") : ""}
      ${state.portalError ? errorNotice(state.portalError) : ""}
      <section class="card garage-access-card">${cardTitle("Akses Garasi", "Gunakan referensi reservasi dan kode akses yang diberikan saat booking.")}
        <form id="portal-form" data-form="portal" class="form-grid">${field("Kode referensi reservasi", "bookingRef", "text", { required: true, placeholder: "Contoh: UIM-8KQ42" })}${field("Kode akses pribadi", "accessToken", "password", { required: true, placeholder: "Masukkan kode akses pribadi", value: sessionStorage.getItem("uim_customer_access_token") || "" })}<div class="field-full form-actions"><button class="btn btn-primary" type="submit">Buka Garasi Saya</button></div></form>
      </section>
      ${portal ? renderPortalResult(portal) : ""}</div>`;
  }
  function renderPortalResult(data) {
    const booking = data.booking || {};
    const workOrder = data.workOrder || {};
    const customer = data.customer || {};
    const vehicle = data.vehicle && typeof data.vehicle === "object" ? data.vehicle : {};
    const current = value(workOrder, "status") || value(booking, "status") || value(data, "status") || "Menunggu Konfirmasi";
    const customerName = value(data, "customerName", "nama") || value(customer, "name", "nama") || "Pelanggan";
    const vehicles = listFrom(data.vehicles, "vehicles", "items");
    const upcoming = listFrom(data.upcomingBookings, "upcomingBookings", "appointments", "items");
    const history = listFrom(data.serviceHistory, "serviceHistory", "history", "items");
    const payments = listFrom(data.payments, "payments", "items");
    const activeStatus = String(value(workOrder, "status") || current);
    const stages = ["Menunggu Diagnosis", "Menunggu Persetujuan", "Dikerjakan", "Menunggu Suku Cadang", "Selesai", "Diserahkan"];
    const stage = stages.indexOf(activeStatus);
    const progress = stage >= 0 ? Math.round((stage + 1) / stages.length * 100) : 0;
    const vehicleName = [value(vehicle, "make", "merek"), value(vehicle, "model")].filter(Boolean).join(" ");
    const total = Number(value(workOrder, "total")) || 0;
    const paid = Number(value(workOrder, "paid")) || 0;
    const balance = Number(value(workOrder, "balance")) || Math.max(0, total - paid);
    const timeline = listFrom(data.timeline, "timeline", "history", "statusHistory");
    return `<section class="garage-dashboard mt-16" aria-label="Garasi pelanggan">
      <div class="garage-welcome"><div><span class="eyebrow">Garasi Saya</span><h2>Halo, ${esc(customerName)}</h2><p>Kendaraan, jadwal, dan servis Anda dalam satu tempat.</p></div><span class="garage-welcome-icon" aria-hidden="true">⚒</span></div>
      <div class="garage-layout"><main class="garage-main">
        <section class="card garage-active-service">${cardTitle("Servis Berjalan", value(workOrder, "workOrderId", "reference") || value(booking, "reference") || "Reservasi terbaru")}
          <div class="garage-current-summary"><div><span class="field-help">Kendaraan</span><strong>${esc(vehicleName || value(data, "vehicleName") || value(data, "vehicle", "model") || "Kendaraan")}</strong><span>${esc(value(vehicle, "plate", "nomorPolisi") || value(data, "plate", "nomorPolisi") || "")}</span></div>${badge(activeStatus)}</div>
          <div class="garage-service-facts"><div><small>Layanan</small><strong>${esc(value(booking, "serviceName") || value(data, "serviceName") || "Pemeriksaan servis")}</strong></div><div><small>Jadwal masuk</small><strong>${esc(dateText(value(booking, "schedule", "jadwal") || value(data, "schedule", "jadwal")))}</strong></div></div>
          ${workOrder.workOrderId ? `<div class="garage-progress"><div class="work-progress-heading"><div><h3>Progres Servis</h3><span>${esc(activeStatus)}</span></div><strong>${progress}%</strong></div><div class="work-progress-track"><span style="width:${progress}%"></span></div>${workOrder.diagnosis ? `<div class="garage-diagnosis"><small>Diagnosis dari mekanik</small><p>${esc(workOrder.diagnosis)}</p></div>` : ""}${workOrder.notes ? `<div class="garage-diagnosis"><small>Catatan terbaru</small><p>${esc(workOrder.notes)}</p></div>` : ""}</div>` : `<div class="garage-timeline">${(timeline.length ? timeline : [{ title: current, done: true }]).map(item => `<div class="timeline-item ${item.done ? "complete" : ""} ${item.current ? "current" : ""}"><span class="timeline-dot" aria-hidden="true"></span><div><strong>${esc(value(item, "title", "status", "label") || "Pembaruan")}</strong><span>${esc(value(item, "date", "timestamp", "waktu") || "")}</span></div></div>`).join("")}</div>`}
          <div class="garage-billing-summary"><div><small>Total servis</small><strong>${esc(currency(total))}</strong></div><div><small>Terbayar</small><strong>${esc(currency(paid))}</strong></div><div><small>Sisa tagihan</small><strong>${esc(currency(balance))}</strong></div>${payments.length ? `<span class="field-help">${payments.length} transaksi tercatat</span>` : ""}</div>
        </section>
        <section class="card garage-vehicles">${cardTitle("Motor Saya", `${vehicles.length || (vehicleName ? 1 : 0)} kendaraan terdaftar`)}
          ${vehicles.length ? `<div class="garage-vehicle-grid">${vehicles.map(item => `<article class="garage-vehicle-card"><span class="vehicle-card-icon" aria-hidden="true">⚒</span><div><strong>${esc(`${value(item, "make", "merek") || ""} ${value(item, "model") || "Motor"}`.trim())}</strong><span>${esc(value(item, "plate", "nomorPolisi") || "—")}</span><small>${esc(value(item, "year", "tahun") || "—")} · ${esc(value(item, "odometer") || "—")} km</small></div></article>`).join("")}</div>` : `<article class="garage-vehicle-card"><span class="vehicle-card-icon" aria-hidden="true">⚒</span><div><strong>${esc(vehicleName || "Kendaraan utama")}</strong><span>${esc(value(vehicle, "plate", "nomorPolisi") || value(data, "plate") || "—")}</span><small>${esc(value(vehicle, "year") || "—")} · ${esc(value(vehicle, "odometer") || "—")} km</small></div></article>`}
        </section>
        <section class="card garage-bookings">${cardTitle("Reservasi Mendatang", `${upcoming.length} jadwal`)}
          ${upcoming.length ? `<div class="garage-list">${upcoming.map(item => `<article class="garage-list-row"><div class="garage-date-mark"><strong>${esc(new Intl.DateTimeFormat("id-ID", { day: "2-digit" }).format(new Date(value(item, "schedule") || Date.now())))}</strong><small>${esc(new Intl.DateTimeFormat("id-ID", { month: "short" }).format(new Date(value(item, "schedule") || Date.now())))}</small></div><div><strong>${esc(value(item, "serviceName") || "Servis")}</strong><span>${esc(dateText(value(item, "schedule")))} · ${esc(value(item, "vehicle") || "")}</span><small>${esc(value(item, "plate") || "")} · ${esc(value(item, "bookingRef", "reference") || "")}</small></div>${badge(value(item, "status"))}</article>`).join("")}</div>` : emptyState("Belum ada reservasi mendatang", "Reservasi aktif Anda akan muncul di bagian ini.", `<a class="btn btn-primary" href="#booking">Booking servis</a>`)}
        </section>
        <section class="card garage-history">${cardTitle("Riwayat Servis", `${history.length} kunjungan terakhir`)}
          ${history.length ? `<div class="table-wrap"><table><thead><tr><th>Tanggal</th><th>Perintah Kerja</th><th>Kendaraan</th><th>Layanan</th><th>Total</th><th>Status</th></tr></thead><tbody>${history.map(item => `<tr>${rowData("Tanggal", esc(dateText(value(item, "date", "completedAt"))))}${rowData("Perintah Kerja", `<strong>${esc(value(item, "reference", "workOrderId") || "—")}</strong>`)}${rowData("Kendaraan", `${esc(value(item, "vehicle") || "—")}<span class="row-sub">${esc(value(item, "plate") || "")}</span>`)}${rowData("Layanan", esc(value(item, "serviceName") || "Servis"))}${rowData("Total", esc(currency(value(item, "total"))))}${rowData("Status", badge(value(item, "status") || "Selesai"))}</tr>`).join("")}</tbody></table></div>` : emptyState("Riwayat servis belum tersedia", "Setelah servis selesai, riwayatnya tersimpan di sini.")}
        </section>
      </main><aside class="garage-aside">
        <section class="card garage-contact-card">${cardTitle("Data Akun")}<div class="garage-customer-info"><span class="customer-avatar" aria-hidden="true">${esc(customerName.split(/\s+/).slice(0, 2).map(part => part[0] || "").join("").toUpperCase())}</span><strong>${esc(customerName)}</strong><span>${esc(value(customer, "phone", "telepon") || "")}</span><span>${esc(value(customer, "email") || "")}</span></div><div class="garage-reference"><small>Reservasi terhubung</small><strong>${esc(value(booking, "reference") || value(data, "bookingRef", "reference") || "—")}</strong><span>${esc(value(booking, "complaint") || "Kode akses membuka data garasi ini. Jangan bagikan kepada orang lain.")}</span></div></section>
        <section class="garage-help-card"><strong>Butuh bantuan?</strong><p>Hubungi staf bengkel untuk pertanyaan terkait jadwal atau hasil servis.</p><a class="btn" href="#kontak">Lihat kontak bengkel</a></section>
      </aside></div>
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

  function dashboardFilterMatches(item, filter) {
    if (!filter || filter === "Semua") return true;
    const status = String(value(item, "status") || "").toLowerCase();
    if (filter === "Menunggu") return status.includes("menunggu") || status.includes("konfirmasi");
    if (filter === "Dikerjakan") return status.includes("dikerjakan");
    if (filter === "Siap Diambil") return status === "selesai" || status.includes("siap diambil");
    return status === "diserahkan";
  }

  function dashboardAlertRoute(type) {
    if (type === "booking") return "reservations";
    if (type === "stock") return "inventory";
    return "work-orders";
  }

  function dashboardActivityRoute(item) {
    const detail = `${value(item, "title", "aksi", "ringkasan")} ${value(item, "detail", "jenisEntitas")}`.toLowerCase();
    if (detail.includes("reserv")) return "reservations";
    if (detail.includes("stok") || detail.includes("suku cadang") || detail.includes("inventory")) return "inventory";
    if (detail.includes("pelanggan")) return "customers";
    return "work-orders";
  }

  function renderDashboardTrend(entries) {
    if (!entries.length) return emptyState("Belum ada tren servis", "Grafik akan tampil setelah perintah kerja tercatat.");
    const values = entries.map(item => Math.max(0, Number(value(item, "count", "jumlah")) || 0));
    const max = Math.max(1, ...values);
    const points = values.map((count, index) => {
      const x = entries.length === 1 ? 180 : 12 + index * (336 / (entries.length - 1));
      const y = 94 - (count / max) * 74;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    const area = `${points.join(" ")} 348,104 12,104`;
    return `<svg class="dashboard-trend-chart" viewBox="0 0 360 112" role="img" aria-label="Grafik jumlah servis selama ${entries.length} hari">
      <polygon points="${area}" fill="#FDEDEC"></polygon><polyline points="${points.join(" ")}" fill="none" stroke="#B83232" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></polyline>
      ${points.map(point => { const [x, y] = point.split(","); return `<circle cx="${x}" cy="${y}" r="3.5" fill="#B83232"></circle>`; }).join("")}
      </svg><div class="dashboard-chart-labels">${entries.map(item => `<span>${esc(value(item, "label", "date") || "—")}</span>`).join("")}</div>`;
  }

  function renderDashboard(data) {
    const d = data || {};
    const metrics = d.metrics || d;
    const allOrders = listFrom(d, "workOrders", "queue", "activeWorkOrders", "items");
    const orders = allOrders.filter(item => dashboardFilterMatches(item, state.dashboardStatus));
    const lowStock = listFrom(d, "lowStock", "lowStockItems");
    const activity = listFrom(d, "activity", "recentActivity", "notifications");
    const alerts = listFrom(d, "alerts").slice();
    lowStock.forEach(item => {
      const partName = String(value(item, "name", "nama") || "Suku cadang");
      if (!alerts.some(alert => alert.type === "stock" && String(value(alert, "detail") || "").toLowerCase().includes(partName.toLowerCase()))) {
        alerts.push({ type: "stock", title: "Stok suku cadang menipis", detail: `${partName} · sisa ${value(item, "stock", "quantity", "stokSaatIni") || 0} ${value(item, "unit", "satuan") || ""}` });
      }
    });
    const trend = listFrom(d, "serviceTrend", "trend");
    const partsUsage = listFrom(d, "partsUsage", "parts");
    const statusDistribution = d.statusDistribution && typeof d.statusDistribution === "object"
      ? d.statusDistribution
      : allOrders.reduce((counts, item) => {
        const status = String(value(item, "status") || "Lainnya");
        counts[status] = (counts[status] || 0) + 1;
        return counts;
      }, {});
    const statusEntries = Object.entries(statusDistribution);
    const countStatus = matcher => statusEntries.reduce((sum, [status, count]) => matcher(status.toLowerCase()) ? sum + (Number(count) || 0) : sum, 0);
    const pendingCount = countStatus(status => status.includes("menunggu") || status.includes("konfirmasi") || status.includes("check-in"));
    const workingCount = countStatus(status => status.includes("dikerjakan"));
    const readyCount = countStatus(status => status === "selesai" || status.includes("siap diambil"));
    const handedOverCount = countStatus(status => status.includes("diserahkan"));
    const chartTotal = pendingCount + workingCount + readyCount + handedOverCount;
    const finishedToday = Number(value(metrics, "completedToday", "completedCount")) || 0;
    const totalToday = Number(value(metrics, "totalWorkOrdersToday")) || 0;
    const completionRate = totalToday ? Math.max(0, Math.min(100, Number(value(metrics, "completionRateToday")) || 0)) : 0;
    const selected = orders[0];
    const activeStatus = state.dashboardStatus || "Semua";
    const filters = ["Semua", "Menunggu", "Dikerjakan", "Siap Diambil", "Selesai"];
    const mechanics = {};
    allOrders.forEach(item => {
      const name = String(value(item, "mechanicName", "mechanic") || "Belum ditugaskan");
      mechanics[name] = (mechanics[name] || 0) + 1;
    });
    const mechanicRows = Object.entries(mechanics).sort((a, b) => b[1] - a[1]).slice(0, 4);
    const maxMechanicOrders = Math.max(1, ...mechanicRows.map(([, count]) => count));
    const usageMax = Math.max(1, ...partsUsage.map(item => Number(value(item, "quantity", "jumlah")) || 0));
    const doneShare = chartTotal ? Math.round(((readyCount + handedOverCount) / chartTotal) * 100) : 0;
    const workingShare = chartTotal ? Math.round((workingCount / chartTotal) * 100) : 0;
    const pendingShare = Math.max(0, 100 - doneShare - workingShare);
    const donut = chartTotal
      ? `conic-gradient(#B83232 0 ${doneShare}%, #E95752 ${doneShare}% ${doneShare + workingShare}%, #F6C8C5 ${doneShare + workingShare}% 100%)`
      : "#E8E8E6";
    const shortName = String(value(state.user || value(d, "user"), "name", "nama", "email") || (PREVIEW ? "Nadia" : "Staf Bengkel")).split(/\s+/)[0];
    const compactCounts = [
      ["Reservasi hari ini", value(metrics, "reservationsToday", "todayReservations", "reservationCount")],
      ["Pekerjaan aktif", value(metrics, "activeWorkOrders", "activeCount", "workOrdersActive")]
    ];
    const performance = totalToday
      ? `<strong>${completionRate}%</strong><span>${finishedToday} dari ${totalToday} perintah kerja selesai hari ini</span>`
      : `<strong>—</strong><span>Belum ada perintah kerja hari ini</span>`;
    return `<div class="dashboard-page">
      ${heading("Operasional Bengkel", `Halo, ${esc(shortName)}. Pantau pekerjaan dan tindak lanjut bengkel hari ini.`, `<a class="btn btn-primary" href="#work-orders?create=true">+ Perintah Kerja Baru</a>`)}
      ${PREVIEW ? notice("Data contoh untuk pratinjau. Perubahan operasional tidak disimpan.", "info") : ""}
      ${errorNotice(state.loadError || "")}
      <div class="dashboard-overview-row">
        <section class="card dashboard-overview">
          <div class="dashboard-filter-row"><div class="dashboard-filters" role="group" aria-label="Filter status perintah kerja">
            ${filters.map(filter => `<button class="dashboard-filter ${activeStatus === filter ? "active" : ""}" type="button" data-action="dashboard-filter" data-value="${filter}" aria-pressed="${activeStatus === filter}">${filter}</button>`).join("")}
          </div><span class="dashboard-updated">Data operasional terbaru</span></div>
          <div class="dashboard-overview-body">
            <div class="dashboard-performance"><p>Penyelesaian Servis Hari Ini</p><div class="dashboard-performance-value">${performance}</div><div class="dashboard-progress" role="progressbar" aria-label="Persentase perintah kerja selesai hari ini" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${completionRate}"><span style="width:${completionRate}%"></span></div></div>
            <div class="dashboard-pipeline"><p>Alur Perintah Kerja</p><div class="pipeline-items">
              ${[[pendingCount, "Menunggu", "pending"], [workingCount, "Dikerjakan", "working"], [readyCount, "Siap Diambil", "ready"], [handedOverCount, "Diserahkan", "done"]].map(([count, label, type]) => `<div class="pipeline-item"><strong class="pipeline-count ${type}">${count}</strong><span>${label}</span></div>`).join("")}
            </div></div>
          </div>
          <div class="dashboard-compact-metrics">${compactCounts.map(([label, count], index) => `<a class="dashboard-compact-metric" href="${index === 0 ? "#reservations" : "#work-orders"}"><span class="dashboard-compact-icon ${index === 0 ? "red" : "amber"}" aria-hidden="true">${index === 0 ? "▤" : "⚙"}</span><span><small>${label}</small><strong>${count === "" ? "—" : esc(count)}</strong></span></a>`).join("")}</div>
        </section>
        <section class="card dashboard-alert-panel" id="dashboard-alerts">
          <div class="dashboard-card-heading"><h2>Peringatan Operasional</h2><span class="status status-cancelled">${alerts.length} Perlu Aksi</span></div>
          ${alerts.length ? `<div class="dashboard-alert-list">${alerts.slice(0, 4).map(alert => `<a class="dashboard-alert ${esc(value(alert, "type") || "approval")}" href="#${dashboardAlertRoute(value(alert, "type"))}"><span class="dashboard-alert-icon" aria-hidden="true">${value(alert, "type") === "stock" ? "▣" : value(alert, "type") === "booking" ? "▤" : "◷"}</span><span><strong>${esc(value(alert, "title") || "Perlu ditinjau")}</strong><small>${esc(value(alert, "detail") || "")}</small></span><span class="dashboard-alert-arrow" aria-hidden="true">›</span></a>`).join("")}</div><a class="btn w-100" href="${alerts.length && alerts[0].type === "stock" ? "#inventory" : alerts.length && alerts[0].type === "booking" ? "#reservations" : "#work-orders"}">Lihat Tindak Lanjut</a>` : emptyState("Tidak ada peringatan", "Reservasi, persetujuan, dan stok akan muncul di sini saat perlu ditindaklanjuti.")}
        </section>
      </div>
      <div class="dashboard-detail-row">
        <section class="card dashboard-work-card">
          <div class="dashboard-card-heading"><h2>Detail Perintah Kerja</h2><a href="#work-orders">Lihat semua WO</a></div>
          ${selected ? `<div class="dashboard-work-person"><span class="avatar" aria-hidden="true">${esc(String(value(selected, "customerName", "customer", "nama") || "P").split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase())}</span><div><strong>${esc(value(selected, "customerName", "customer", "nama") || "Pelanggan")}</strong><small>${esc(value(selected, "workOrderId", "id") || "Perintah kerja")} · ${esc(value(selected, "vehicle", "vehicleName", "motorcycle") || "Kendaraan")}${value(selected, "plate", "nomorPolisi") ? ` (${esc(value(selected, "plate", "nomorPolisi"))})` : ""}</small></div>${badge(value(selected, "status") || "Diproses")}</div>
            <div class="dashboard-work-facts">
              <div><small>Mekanik</small><strong>${esc(value(selected, "mechanicName", "mechanic") || "Belum ditugaskan")}</strong></div>
              <div><small>Progres Servis</small><strong>${value(selected, "progress", "progressPercent") !== "" ? `${Math.max(0, Math.min(100, Number(value(selected, "progress", "progressPercent")) || 0))}%` : esc(value(selected, "status") || "Berjalan")}</strong>${value(selected, "progress", "progressPercent") !== "" ? `<div class="dashboard-progress"><span style="width:${Math.max(0, Math.min(100, Number(value(selected, "progress", "progressPercent")) || 0))}%"></span></div>` : ""}</div>
              <div><small>Keluhan / Diagnosis</small><strong>${esc(value(selected, "diagnosis", "complaint", "keluhan") || "Belum dicatat")}</strong></div>
              <div><small>Pembaruan</small><strong>${esc(value(selected, "updatedAt", "updatedOn", "diperbaruiPada") || "—")}</strong></div>
            </div>
            <div class="dashboard-work-footer"><div><small>Total Estimasi Biaya</small><strong>${currency(value(selected, "total", "grandTotal"))}</strong></div><div><small>Status Pembayaran</small>${badge(value(selected, "paymentStatus") || "Belum Dibayar")}</div><a class="btn btn-small" href="#work-orders?workOrderId=${encodeURIComponent(value(selected, "workOrderId", "id"))}">Buka Detail</a></div>
          ` : emptyState("Tidak ada pekerjaan pada filter ini", "Pilih status lain atau buka daftar perintah kerja.", `<a class="btn" href="#work-orders">Buka Perintah Kerja</a>`)}
        </section>
        <section class="card dashboard-mechanics">
          <div class="dashboard-card-heading"><h2>Distribusi Pekerjaan Mekanik</h2><span>${allOrders.length} WO aktif</span></div>
          ${mechanicRows.length ? `<div class="mechanic-work-list">${mechanicRows.map(([name, count]) => `<div class="mechanic-work-row"><div><strong>${esc(name)}</strong><span>${count} pekerjaan</span></div><div class="dashboard-progress"><span style="width:${Math.round((count / maxMechanicOrders) * 100)}%"></span></div></div>`).join("")}</div>` : emptyState("Belum ada penugasan", "Pekerjaan akan dikelompokkan berdasarkan mekanik.")}
          <div class="mechanic-summary"><div><small>Mekanik dengan pekerjaan</small><strong>${mechanicRows.filter(([name]) => name !== "Belum ditugaskan").length} orang</strong></div><div><small>Reservasi hari ini</small><strong>${value(metrics, "reservationsToday", "todayReservations") || 0}</strong></div></div>
        </section>
      </div>
      <div class="dashboard-analytics-grid">
        <section class="card dashboard-chart-card"><div class="dashboard-card-heading"><h2>Tren Servis Harian</h2><span>7 Hari</span></div>${renderDashboardTrend(trend)}</section>
        <section class="card dashboard-performance-card"><div class="dashboard-card-heading"><h2>Penyelesaian Servis</h2><span>Hari Ini</span></div><div class="dashboard-performance-summary"><strong>${totalToday ? `${completionRate}%` : "—"}</strong><span>${finishedToday} selesai dari ${totalToday || 0} WO hari ini</span></div><div class="dashboard-progress"><span style="width:${completionRate}%"></span></div><p>Pendapatan tercatat hari ini <strong>${currency(value(metrics, "revenueToday", "paidToday", "revenue"))}</strong></p><a class="btn btn-small" href="#reports">Lihat Laporan</a></section>
        <section class="card dashboard-distribution"><div class="dashboard-card-heading"><h2>Distribusi Status WO</h2><span>${chartTotal} WO</span></div><div class="dashboard-distribution-body"><div class="dashboard-donut" style="background:${donut}"><span><strong>${chartTotal}</strong><small>Total</small></span></div><ul><li><span><i class="done"></i>Selesai</span><strong>${doneShare}%</strong></li><li><span><i class="working"></i>Dikerjakan</span><strong>${workingShare}%</strong></li><li><span><i class="pending"></i>Menunggu</span><strong>${pendingShare}%</strong></li></ul></div></section>
      </div>
      <div class="dashboard-lower-grid">
        <section class="card dashboard-parts-card"><div class="dashboard-card-heading"><div><h2>Pemakaian Suku Cadang</h2><p>Jumlah item yang tercatat pada perintah kerja</p></div><a href="#inventory">Kelola Stok</a></div>
          ${partsUsage.length ? `<div class="parts-usage-chart">${partsUsage.slice(0, 6).map((part, index) => { const quantity = Math.max(0, Number(value(part, "quantity", "jumlah")) || 0); return `<div class="parts-usage-item"><span class="parts-usage-bar ${index % 2 ? "dark" : ""}" style="height:${Math.max(4, Math.round((quantity / usageMax) * 100))}%" title="${esc(`${quantity} item`)}"></span><span>${esc(value(part, "name", "nama") || "Lainnya")}</span><strong>${quantity}</strong></div>`; }).join("")}</div>` : emptyState("Belum ada pemakaian suku cadang", "Pemakaian akan muncul setelah item dicatat pada perintah kerja.")}
        </section>
        <section class="card dashboard-activity-card"><div class="dashboard-card-heading"><h2>Aktivitas &amp; Pesan Terbaru</h2><span>Terbaru</span></div>
          ${activity.length ? `<div class="dashboard-activity-list">${activity.slice(0, 4).map(item => `<a class="dashboard-activity-item" href="#${dashboardActivityRoute(item)}"><span class="activity-mark ${esc(value(item, "type") || "work-order")}" aria-hidden="true">${String(value(item, "type") || "").includes("stock") ? "▣" : String(value(item, "type") || "").includes("booking") ? "▤" : "⚙"}</span><span><strong>${esc(value(item, "title", "aksi", "ringkasan") || "Pembaruan operasional")}</strong><small>${esc(value(item, "detail", "description", "entityId", "jenisEntitas", "timestamp", "time", "dibuatPada") || "")}</small></span><time>${esc(value(item, "time", "jam") || "")}</time></a>`).join("")}</div>` : emptyState("Belum ada aktivitas", "Pembaruan akan tampil setelah aktivitas bengkel tercatat.")}
        </section>
      </div>
      <section class="dashboard-cta"><span class="dashboard-cta-icon" aria-hidden="true">⚒</span><div><h2>Jaga Setiap Servis Tetap Terpantau</h2><p>Pantau antrean, mekanik, dan kesiapan motor pelanggan dari satu tempat.</p></div><a class="btn" href="#reservations">Buka Antrean Hari Ini <span aria-hidden="true">→</span></a></section>
    </div>`;
  }

  function rowData(label, content) { return `<td data-label="${esc(label)}">${content}</td>`; }
  function renderReservations(data) {
    const allItems = listFrom(data, "reservations", "appointments", "items");
    const selectedDate = state.reservationDate || DEMO_DAY;
    const dayItems = allItems.filter(item => scheduleDateKey(value(item, "schedule", "jadwal", "date")) === selectedDate);
    const search = state.search.trim().toLowerCase();
    const statusFilters = ["Semua", "Menunggu Konfirmasi", "Dikonfirmasi", "Check-in", "Selesai", "Dibatalkan"];
    const filteredItems = dayItems.filter(item => {
      const status = String(value(item, "status") || "");
      const matchesStatus = !state.filter || state.filter === "Semua" || status === state.filter;
      const matchesQuery = !search || JSON.stringify(item).toLowerCase().includes(search);
      return matchesStatus && matchesQuery;
    });
    const countStatus = status => dayItems.filter(item => item.status === status).length;
    const dateLabel = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date(`${selectedDate}T12:00:00`));
    const toggleView = `<div class="reservation-view-toggle" role="group" aria-label="Tampilan reservasi">
      <button type="button" data-action="reservation-view" data-value="list" aria-pressed="${state.reservationView === "list"}" class="${state.reservationView === "list" ? "active" : ""}">▤ Daftar</button>
      <button type="button" data-action="reservation-view" data-value="calendar" aria-pressed="${state.reservationView === "calendar"}" class="${state.reservationView === "calendar" ? "active" : ""}">▦ Kalender</button>
    </div>`;
    const reservationActions = item => {
      const id = String(value(item, "appointmentId", "id") || "");
      const status = String(value(item, "status") || "");
      const nextStatus = status === "Menunggu Konfirmasi" ? "Dikonfirmasi" : status === "Dikonfirmasi" ? "Check-in" : "";
      const controls = [];
      if (nextStatus) controls.push(`<button class="btn btn-small btn-primary" type="button" data-action="quick-reservation-status" data-id="${esc(id)}" data-status="${esc(nextStatus)}">${nextStatus === "Dikonfirmasi" ? "Konfirmasi" : "Check-in"}</button>`);
      if (status === "Check-in") controls.push(`<a class="btn btn-small" href="#work-orders?create=true&amp;appointmentId=${encodeURIComponent(id)}">Buka Perintah Kerja</a>`);
      if (status !== "Dibatalkan" && status !== "Selesai") {
        controls.push(`<button class="btn btn-small" type="button" data-action="show-reschedule" data-id="${esc(id)}">Jadwalkan Ulang</button>`);
        controls.push(`<button class="btn btn-small btn-danger" type="button" data-action="quick-reservation-status" data-id="${esc(id)}" data-status="Dibatalkan">Batalkan</button>`);
      }
      return `<div class="reservation-actions">${controls.join("") || `<span class="muted">Tidak ada tindakan</span>`}</div>
        <div class="reservation-reschedule" data-reschedule-panel="${esc(id)}" hidden>
          <label for="reschedule-${esc(id)}">Jadwal baru</label><input id="reschedule-${esc(id)}" type="datetime-local" data-reschedule-value="${esc(id)}" value="${esc(scheduleInputValue(value(item, "schedule", "jadwal")))}">
          <button class="btn btn-small btn-primary" type="button" data-action="save-reschedule" data-id="${esc(id)}">Simpan jadwal</button>
        </div>`;
    };
    const listView = filteredItems.length ? `<div class="table-wrap"><table class="reservation-table"><thead><tr><th>Waktu</th><th>Pelanggan</th><th>Motor / No. Polisi</th><th>Layanan Diminta</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${filteredItems.map(item => `<tr>${rowData("Waktu", `<strong>${esc(scheduleTimeText(value(item, "schedule", "jadwal")))}</strong><span class="row-sub">${esc(value(item, "reference", "bookingRef", "appointmentId") || "")}</span>`)}${rowData("Pelanggan", `<strong>${esc(value(item, "customerName", "name", "customer") || "—")}</strong><span class="row-sub">${esc(value(item, "phone", "telepon") || "")}</span>`)}${rowData("Motor / No. Polisi", `<strong>${esc(value(item, "motorcycle", "vehicle", "vehicleName") || "—")}</strong><span class="row-sub">${esc(value(item, "plate", "nomorPolisi") || "")}</span>`)}${rowData("Layanan Diminta", esc(value(item, "serviceName", "service") || "—"))}${rowData("Status", badge(value(item, "status")))}${rowData("Aksi", reservationActions(item))}</tr>`).join("")}</tbody></table></div>` : emptyState("Reservasi tidak ditemukan", dayItems.length ? "Coba ubah kata pencarian atau filter status." : "Belum ada reservasi pada tanggal ini.");
    const calendarView = filteredItems.length ? `<div class="reservation-calendar">${filteredItems.map(item => `<article class="reservation-calendar-item"><time>${esc(scheduleTimeText(value(item, "schedule", "jadwal")))}</time><div><strong>${esc(value(item, "customerName", "name", "customer") || "Pelanggan")}</strong><span>${esc(value(item, "motorcycle", "vehicle", "vehicleName") || "")} · ${esc(value(item, "serviceName", "service") || "")}</span></div>${badge(value(item, "status"))}<div>${reservationActions(item)}</div></article>`).join("")}</div>` : emptyState("Tidak ada reservasi di kalender", "Pilih tanggal lain atau buat reservasi baru.");
    const kpis = [
      ["Total antrean", dayItems.length, "▤", "neutral"],
      ["Menunggu", countStatus("Menunggu Konfirmasi"), "◷", "amber"],
      ["Check-in aktif", countStatus("Check-in"), "⚒", "red"],
      ["Selesai hari ini", countStatus("Selesai"), "✓", "green"]
    ];
    return `${heading("Reservasi & Antrean", "Kelola jadwal servis, check-in pelanggan, dan antrean bengkel secara real-time.", `<a class="btn btn-primary" href="#booking">+ Booking Baru</a>`)}
      ${PREVIEW ? notice("Mode pratinjau: perubahan jadwal dan status tidak dikirim ke server.", "info") : ""}
      <div class="reservation-kpis">${kpis.map(([label, count, icon, tone]) => `<section class="card reservation-kpi"><span class="reservation-kpi-icon ${tone}" aria-hidden="true">${icon}</span><small>${label}</small><strong>${count}</strong></section>`).join("")}</div>
      <section class="card reservation-toolbar">
        <div class="reservation-toolbar-top"><div><div class="eyebrow">Jadwal Bengkel</div><h2>Antrean Harian</h2></div>
          <div class="reservation-date-control"><button class="btn icon-button" type="button" data-action="shift-reservation-date" data-offset="-1" aria-label="Hari sebelumnya">‹</button><label for="reservation-date">▣ <input id="reservation-date" type="date" data-filter="reservation-date" value="${esc(selectedDate)}"></label><button class="btn icon-button" type="button" data-action="shift-reservation-date" data-offset="1" aria-label="Hari berikutnya">›</button></div>
        </div>
        <div class="reservation-toolbar-bottom"><label class="reservation-search" for="reservation-search"><span aria-hidden="true">⌕</span><input id="reservation-search" type="search" data-filter="search" value="${esc(state.search)}" placeholder="Cari pelanggan, no. polisi, atau kode booking..."></label>${toggleView}</div>
        <div class="reservation-status-filters" role="group" aria-label="Filter status reservasi">${statusFilters.map((status, index) => {
          const count = index === 0 ? dayItems.length : countStatus(status);
          return `<button type="button" data-action="reservation-filter" data-value="${esc(status)}" aria-pressed="${(state.filter || "Semua") === status}" class="${(state.filter || "Semua") === status ? "active" : ""}">${status} <span>${count}</span></button>`;
        }).join("")}</div>
      </section>
      <section class="card reservation-results">${cardTitle(state.reservationView === "list" ? `Reservasi · ${dateLabel}` : `Kalender · ${dateLabel}`, `${filteredItems.length} reservasi ditampilkan`)}
        ${state.reservationView === "list" ? listView : calendarView}
      </section>`;
  }

  function renderWorkOrders(data) {
    const allItems = listFrom(data, "workOrders", "items", "orders");
    const items = allItems.filter(item => {
      const status = String(value(item, "status") || "");
      const query = state.workSearch.trim().toLowerCase();
      return (state.workFilter === "Semua" || !state.workFilter || state.workFilter === status) &&
        (!query || JSON.stringify(item).toLowerCase().includes(query));
    });
    const transitionMap = {
      "Menunggu Diagnosis": ["Menunggu Persetujuan", "Dikerjakan", "Dibatalkan"],
      "Menunggu Persetujuan": ["Dikerjakan", "Dibatalkan"],
      "Dikerjakan": ["Menunggu Suku Cadang", "Selesai", "Dibatalkan"],
      "Menunggu Suku Cadang": ["Dikerjakan", "Dibatalkan"],
      "Selesai": ["Diserahkan"],
      "Diserahkan": [],
      "Dibatalkan": []
    };
    const statuses = ["Semua", "Menunggu Diagnosis", "Menunggu Persetujuan", "Dikerjakan", "Menunggu Suku Cadang", "Selesai", "Diserahkan"];
    return `${heading("Perintah Kerja", "Pantau progres servis, diagnosis mekanik, rincian pekerjaan, dan status pembayaran.", button("+ Buat Perintah Kerja", "show-create-work", true))}
      ${PREVIEW ? notice("Mode pratinjau: membuat atau memperbarui pekerjaan tidak akan disimpan.", "info") : ""}
      ${state.workOrderDetail ? renderWorkOrderDetail(state.workOrderDetail) : ""}
      <section id="create-work" class="card" hidden>${cardTitle("Perintah Kerja Baru", "Hubungkan dengan reservasi check-in atau masukkan ID pelanggan dan kendaraan.")}<form data-form="work-create" class="form-grid">
        ${field("ID reservasi (opsional)", "appointmentId", "text", { placeholder: "ID reservasi dari server" })}${field("ID pelanggan (jika tanpa reservasi)", "customerId", "text")}
        ${field("ID kendaraan (jika tanpa reservasi)", "vehicleId", "text")}${field("Mekanik", "mechanicId", "text", { placeholder: "ID mekanik" })}
        ${field("Odometer", "odometer", "number")}${field("Keluhan / catatan awal", "complaint", "textarea", { full: true })}
        <div class="field-full form-actions"><button class="btn" type="button" data-action="hide-create-work">Batal</button><button class="btn btn-primary" type="submit">${PREVIEW ? "Pratinjau saja" : "Buat perintah kerja"}</button></div>
      </form></section>
      <section class="card">${cardTitle("Daftar Perintah Kerja", `${items.length} dari ${allItems.length} pekerjaan`)}
        <div class="filters work-order-filters"><div class="field"><label for="work-search">Cari pekerjaan</label><input id="work-search" class="search-input" type="search" data-filter="work-search" value="${esc(state.workSearch)}" placeholder="ID WO, pelanggan, kendaraan, mekanik"></div><div class="field"><label for="work-filter">Status</label><select id="work-filter" data-filter="work-status">${statuses.map(status => `<option value="${esc(status)}" ${state.workFilter === status ? "selected" : ""}>${esc(status)}</option>`).join("")}</select></div></div>
      ${items.length ? `<div class="table-wrap"><table><thead><tr><th>ID pekerjaan</th><th>Pelanggan / kendaraan</th><th>Mekanik</th><th>Status</th><th>Total / saldo</th><th>Pembaruan</th><th>Tindakan</th></tr></thead><tbody>${items.map((item, i) => {
        const id = value(item, "workOrderId", "id") || i;
        const nextStatuses = transitionMap[value(item, "status")] || [];
        return `<tr>${rowData("ID pekerjaan", `<strong>${esc(id)}</strong><span class="row-sub">${esc(value(item, "appointmentRef", "reference") || "")}</span>`)}${rowData("Pelanggan / kendaraan", `<strong>${esc(value(item, "customerName", "customer") || "—")}</strong><span class="row-sub">${esc(value(item, "vehicle", "vehicleName", "motorcycle") || "")} · ${esc(value(item, "plate") || "")}</span>`)}${rowData("Mekanik", esc(value(item, "mechanicName", "mechanic") || "Belum ditugaskan"))}${rowData("Status", badge(value(item, "status")))}${rowData("Total / saldo", `<strong>${esc(currency(value(item, "total", "grandTotal")))}</strong><span class="row-sub">Sisa ${esc(currency(value(item, "balance")))}</span>`)}${rowData("Pembaruan", esc(value(item, "updatedAt", "updatedOn", "waktuPembaruan") || "—"))}${rowData("Tindakan", `<div class="table-actions"><a class="btn btn-small" href="#work-orders?workOrderId=${encodeURIComponent(id)}">Detail</a>${nextStatuses.length ? `<select aria-label="Status berikutnya perintah kerja ${esc(id)}" data-work-status="${esc(id)}"><option value="">Ubah status…</option>${nextStatuses.map(status => `<option>${esc(status)}</option>`).join("")}</select><button class="btn btn-small" data-action="update-work" data-id="${esc(id)}" type="button">Simpan</button>` : ""}</div>`)}</tr>`;
      }).join("")}</tbody></table></div>` : emptyState("Belum ada perintah kerja", "Perintah kerja dari server akan muncul di sini.", button("Buat perintah kerja", "show-create-work"))}
      </section>`;
  }

  function renderWorkOrderDetail(detail) {
    const work = detail.workOrder || detail.order || detail;
    const lines = listFrom(detail.items || detail, "items", "workItems", "details", "laborItems");
    const id = value(work, "workOrderId", "id");
    const stages = ["Menunggu Diagnosis", "Menunggu Persetujuan", "Dikerjakan", "Menunggu Suku Cadang", "Selesai", "Diserahkan"];
    const status = String(value(work, "status") || "");
    const stageIndex = stages.indexOf(status);
    const progress = stageIndex >= 0 ? Math.round(((stageIndex + 1) / stages.length) * 100) : 0;
    const isMechanic = String(value(state.user, "role", "peran") || "").toLowerCase().includes("mekanik");
    const diagnostics = `<section class="work-diagnosis-card"><div class="work-detail-label">Diagnosis Mekanik</div><div class="work-diagnosis">${esc(value(work, "diagnosis") || "Diagnosis belum dicatat.")}</div><div class="work-detail-label mt-16">Keluhan Pelanggan</div><p>${esc(value(work, "complaint", "keluhan") || "Tidak ada keluhan tercatat.")}</p>${value(work, "notes", "catatanPekerjaan") ? `<div class="work-detail-label">Catatan Pengerjaan</div><p>${esc(value(work, "notes", "catatanPekerjaan"))}</p>` : ""}</section>`;
    return `<section class="card work-order-detail mb-16" id="work-order-detail">${cardTitle(`Perintah Kerja ${id ? `· ${id}` : ""}`, "Rincian diagnosis, item pekerjaan, dan pembayaran.", `<a class="btn btn-small" href="#work-orders">Kembali ke daftar</a>`)}
      <div class="work-order-detail-header"><div><span class="eyebrow">Pelanggan</span><h2>${esc(value(work, "customerName", "customer") || "—")}</h2><p>${esc(value(work, "phone", "customerPhone") || "")} · ${esc(value(work, "appointmentRef", "reference") || "")}</p></div><div class="work-order-status">${badge(status)}<span>Dibuat ${esc(dateText(value(work, "startedAt", "waktuMasuk")))}</span></div></div>
      <div class="work-order-facts"><div><small>Kendaraan</small><strong>${esc(value(work, "motorcycle", "vehicle", "vehicleName") || "—")}</strong><span>${esc(value(work, "plate", "nomorPolisi") || "")}</span></div><div><small>Odometer</small><strong>${esc(value(work, "odometer") || "—")} km</strong></div><div><small>Mekanik</small><strong>${esc(value(work, "mechanicName", "mechanic") || "Belum ditugaskan")}</strong></div><div><small>Pembaruan terakhir</small><strong>${esc(dateText(value(work, "updatedAt", "updatedOn")))}</strong></div></div>
      <section class="work-progress"><div class="work-progress-heading"><div><h3>Progres Servis</h3><span>${esc(status || "Belum dimulai")}</span></div><strong>${progress}%</strong></div><div class="work-progress-track"><span style="width:${progress}%"></span></div><ol>${stages.map((stage, index) => `<li class="${index < stageIndex ? "done" : ""} ${index === stageIndex ? "current" : ""}"><span>${index < stageIndex ? "✓" : index + 1}</span><small>${esc(stage)}</small></li>`).join("")}</ol></section>
      <div class="work-detail-columns"><div>${diagnostics}
        <form data-form="work-detail-update" class="work-edit-form">
          <input type="hidden" name="workOrderId" value="${esc(id)}">
          ${field("Diagnosis mekanik", "diagnosis", "textarea", { full: true, value: value(work, "diagnosis") || "", placeholder: "Catat temuan pemeriksaan dan penyebab masalah" })}
          ${field("Catatan pengerjaan", "notes", "textarea", { full: true, value: value(work, "notes", "catatanPekerjaan") || "", placeholder: "Pembaruan pengerjaan yang relevan untuk staf" })}
          ${!isMechanic ? field("ID mekanik (kosongkan untuk tanpa penugasan)", "mechanicId", "text", { value: value(work, "mechanicId") || "", help: "Gunakan ID akun staf yang memiliki peran mekanik." }) : ""}
          <div class="field-full form-actions"><button type="submit" class="btn btn-primary">${PREVIEW ? "Pratinjau saja" : "Simpan Diagnosis & Catatan"}</button></div>
        </form></div><div class="work-items-panel">
        ${lines.length ? `<div class="table-wrap"><table><thead><tr><th>Item jasa / pekerjaan</th><th>Jumlah</th><th>Harga</th><th>Subtotal</th></tr></thead><tbody>${lines.map(line => `<tr>${rowData("Item jasa / pekerjaan", esc(value(line, "name", "itemName", "namaItemSnapshot") || "—"))}${rowData("Jumlah", esc(value(line, "quantity", "jumlah") || "—"))}${rowData("Harga", esc(currency(value(line, "unitPrice", "hargaSatuan"))))}${rowData("Subtotal", esc(currency(value(line, "subtotal", "total"))))}</tr>`).join("")}</tbody></table></div>` : emptyState("Belum ada item jasa", "Tambahkan rincian pekerjaan untuk melengkapi invoice.")}
        <form data-form="work-item-add" class="form-grid mt-16">
          <input type="hidden" name="workOrderId" value="${esc(id)}">
          ${field("Nama jasa / pekerjaan", "name", "text", { required: true, placeholder: "Contoh: Servis berkala" })}
          ${field("Jumlah", "quantity", "number", { required: true, min: "1", value: "1" })}
          ${field("Harga satuan (IDR)", "unitPrice", "number", { required: true, min: "0" })}
          <div class="field-full form-actions"><button type="submit" class="btn btn-primary">${PREVIEW ? "Pratinjau saja" : "Tambah item jasa"}</button></div>
        </form>
      </div></div>
      <div class="work-order-totals"><div><small>Total Tagihan</small><strong>${esc(currency(value(work, "total", "grandTotal")))}</strong></div><div><small>Sudah Dibayar</small><strong>${esc(currency(value(work, "paid")))}</strong></div><div><small>Sisa Pembayaran</small><strong>${esc(currency(value(work, "balance")))}</strong></div><div><small>Status Pembayaran</small>${badge(value(work, "paymentStatus") || "Belum Dibayar")}</div><a class="btn btn-primary" href="#payments">Buka Pembayaran</a></div>
      </section>`;
  }

  function renderCustomers(data) {
    const allCustomers = listFrom(data, "customers", "items");
    const categories = ["Semua", "VIP", "Rutin", "Baru"];
    const customerTier = item => {
      const tier = String(value(item, "membershipTier", "tier") || "").toLowerCase();
      if (tier.includes("vip") || Number(value(item, "visits", "visitCount")) >= 10) return "VIP";
      if (tier.includes("rutin") || Number(value(item, "visits", "visitCount")) >= 5) return "Rutin";
      return "Baru";
    };
    const categoryItems = allCustomers.filter(item => {
      const query = state.customerSearch.trim().toLowerCase();
      return (state.customerCategory === "Semua" || customerTier(item) === state.customerCategory) &&
        (!query || JSON.stringify(item).toLowerCase().includes(query));
    });
    const selected = categoryItems.find(item => String(value(item, "customerId", "id")) === String(state.selectedCustomerId)) || categoryItems[0] || null;
    if (selected) state.selectedCustomerId = value(selected, "customerId", "id");
    const items = allCustomers;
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
    const selectedVehicles = selected ? listFrom(selected.vehicles, "vehicles", "items") : [];
    const selectedHistory = selected ? listFrom(selected.recentWorkOrders, "recentWorkOrders", "workOrders", "items") : [];
    const selectedId = selected ? value(selected, "customerId", "id") : "";
    const categoryCounts = categories.reduce((result, category) => {
      result[category] = category === "Semua" ? allCustomers.length : allCustomers.filter(item => customerTier(item) === category).length;
      return result;
    }, {});
    return `${heading("Pelanggan & kendaraan", "Cari profil pelanggan dan catat kendaraan yang terhubung.", button("Tambah pelanggan", "show-customer-form", true))}
      ${PREVIEW ? notice("Mode pratinjau: data formulir tidak disimpan.", "info") : ""}
      <section id="customer-form-card" class="card" hidden>${cardTitle("Profil pelanggan")}<form data-form="customer-save" class="form-grid">
        ${field("Nama pelanggan", "name", "text", { required: true })}${field("Nomor telepon", "phone", "tel", { required: true })}
        ${field("Email", "email", "email")}${field("Catatan", "notes", "textarea", { full: true })}
        <div class="field-full form-actions"><button type="button" class="btn" data-action="hide-customer-form">Batal</button><button type="submit" class="btn btn-primary">${PREVIEW ? "Pratinjau saja" : "Simpan pelanggan"}</button></div>
      </form></section>
      <section class="customer-workspace">
        <aside class="card customer-directory">${cardTitle("Pelanggan", `${allCustomers.length} profil`)}
          <label class="customer-search" for="customer-search"><span aria-hidden="true">⌕</span><input id="customer-search" type="search" data-filter="customer-search" value="${esc(state.customerSearch)}" placeholder="Cari nama, telepon..."></label>
          <div class="customer-categories" role="group" aria-label="Kategori pelanggan">${categories.map(category => `<button type="button" data-action="customer-category" data-value="${category}" aria-pressed="${state.customerCategory === category}" class="${state.customerCategory === category ? "active" : ""}">${category}<span>${categoryCounts[category]}</span></button>`).join("")}</div>
          <div class="customer-directory-list">${categoryItems.map(item => {
            const id = value(item, "customerId", "id");
            const name = value(item, "name", "customerName", "nama") || "Pelanggan";
            return `<button type="button" class="customer-directory-item ${String(id) === String(selectedId) ? "active" : ""}" data-action="select-customer" data-id="${esc(id)}" aria-pressed="${String(id) === String(selectedId)}"><span class="customer-avatar" aria-hidden="true">${esc(String(name).split(/\s+/).slice(0, 2).map(part => part[0] || "").join("").toUpperCase())}</span><span class="customer-directory-copy"><strong>${esc(name)}</strong><small>${esc(value(item, "phone", "telepon") || "Nomor belum tersedia")}</small><span class="customer-tier ${customerTier(item).toLowerCase()}">${esc(customerTier(item))}</span></span><span class="customer-directory-visits">${Number(value(item, "visits", "visitCount")) || 0}<small>kunjungan</small></span></button>`;
          }).join("") || emptyState("Pelanggan tidak ditemukan", "Coba kata kunci atau kategori lain.")}</div>
        </aside>
        <section class="card customer-profile">${selected ? `
          <div class="customer-profile-top"><div><span class="eyebrow">Profil Pelanggan</span><h2>${esc(value(selected, "name", "customerName", "nama") || "—")}</h2><p>${esc(value(selected, "customerId", "id") || "")}</p></div><span class="customer-tier ${customerTier(selected).toLowerCase()}">${esc(customerTier(selected))}</span></div>
          <div class="customer-contact-grid"><div><small>Nomor Telepon</small><strong>${esc(value(selected, "phone", "telepon") || "—")}</strong></div><div><small>Email</small><strong>${esc(value(selected, "email") || "—")}</strong></div><div><small>Total Kunjungan</small><strong>${esc(value(selected, "visits", "visitCount") || 0)} kali</strong></div><div><small>Kunjungan Terakhir</small><strong>${esc(dateText(value(selected, "lastVisit", "lastVisitAt")))}</strong></div></div>
          <div class="customer-profile-section"><div class="customer-section-heading"><h3>Motor Terdaftar</h3><button class="btn btn-small" type="button" data-action="show-vehicle-form">+ Tambah motor</button></div>
            ${selectedVehicles.length ? `<div class="customer-vehicles">${selectedVehicles.map(vehicle => {
              const vehicleId = value(vehicle, "vehicleId", "id");
              const plate = value(vehicle, "nomorPolisi", "plate") || "Plat belum tercatat";
              const label = `${value(vehicle, "merek", "make") || ""} ${value(vehicle, "model", "vehicleName") || ""}`.trim() || "Kendaraan";
              return `<article class="customer-vehicle-card"><span class="vehicle-card-icon" aria-hidden="true">⚒</span><div><strong>${esc(label)}</strong><span>${esc(plate)} · ${esc(value(vehicle, "tahun", "year") || "Tahun —")}</span><small>${esc(value(vehicle, "odometer") || "—")} km · ID ${esc(vehicleId || "—")}</small></div><a class="btn btn-small" href="#work-orders?create=true&amp;customerId=${encodeURIComponent(selectedId)}&amp;vehicleId=${encodeURIComponent(vehicleId || "")}">Buat WO</a></article>`;
            }).join("")}</div>` : emptyState("Belum ada motor terdaftar", "Tambahkan kendaraan agar dapat digunakan pada perintah kerja.")}</div>
          <div class="customer-profile-section"><div class="customer-section-heading"><h3>Riwayat Servis Terbaru</h3><span>${selectedHistory.length} catatan</span></div>
            ${selectedHistory.length ? `<div class="customer-history">${selectedHistory.map(history => `<article class="customer-history-item"><span class="history-date">${esc(dateText(value(history, "date", "startedAt")))}</span><div><strong>${esc(value(history, "serviceName") || "Servis bengkel")}</strong><span>${esc(value(history, "vehicle") || "")} · ${esc(value(history, "plate") || "")}</span><small>${esc(value(history, "workOrderId", "reference") || "")}</small></div>${badge(value(history, "status") || "Selesai")}<strong>${esc(currency(value(history, "total")))}</strong></article>`).join("")}</div>` : emptyState("Riwayat belum tersedia", "Kunjungan servis pelanggan akan dicatat di sini.")}</div>
          <div class="customer-notes"><strong>Catatan staf</strong><p>${esc(value(selected, "notes", "catatan") || "Belum ada catatan tambahan.")}</p></div>
        ` : emptyState("Pilih pelanggan", "Pilih profil dari daftar untuk melihat kendaraan dan riwayat servis.")}</section>
      </section>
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
          const balance = Number(value(item, "balance")) || 0;
          return `<tr>${rowData("Perintah kerja", `<strong>${esc(id)}</strong>`)}${rowData("Pelanggan", esc(value(item, "customerName", "customer") || "—"))}${rowData("Total tagihan", `<strong>${esc(currency(value(item, "total", "grandTotal", "amount")))}</strong><span class="row-sub">Sisa ${esc(currency(balance))}</span>`)}${rowData("Status pekerjaan", badge(value(item, "status") || "—"))}${rowData("Status pembayaran", badge(value(item, "paymentStatus", "statusPembayaran") || "Belum Dibayar"))}${rowData("Aksi", `<div class="table-actions"><button type="button" class="btn btn-small" data-action="select-invoice" data-id="${esc(id)}">Lihat invoice</button>${balance > 0 ? `<button type="button" class="btn btn-small btn-primary" data-action="prefill-payment" data-id="${esc(id)}" data-amount="${esc(balance)}">Terima pembayaran</button>` : `<span class="status status-done">Lunas</span>`}</div>`)}</tr>`;
        }).join("")}</tbody></table></div>` : emptyState("Daftar tagihan tidak tersedia", "Minta server menyediakan perintah kerja dengan total dan status pembayaran.")}</section>
      ${state.selectedInvoice ? renderInvoice(state.selectedInvoice) : ""}
      <div class="actions mt-16"><button class="btn" type="button" data-action="print-invoice" ${state.selectedInvoice ? "" : "disabled"}>Cetak / Simpan invoice</button><span class="field-help">Rincian invoice mengikuti data yang dikirim server.</span></div>`;
  }

  function renderInvoice(work) {
    const customer = value(work, "customer", "customerName", "namaPelanggan");
    const vehicle = value(work, "vehicle", "vehicleName", "motorcycle", "kendaraan");
    const lines = listFrom(work.lineItems || work.workItems || work.details || work.items, "items", "lineItems", "workItems", "details");
    const total = value(work, "total", "grandTotal", "amount");
    const paid = Number(value(work, "paid")) || 0;
    const balance = Number(value(work, "balance")) || Math.max(0, Number(total) - paid);
    const payments = listFrom(work.paymentHistory, "paymentHistory", "payments", "items");
    return `<section class="card invoice-card mt-16" aria-label="Pratinjau invoice">
      <div class="invoice-heading"><div><div class="eyebrow">Invoice Servis</div><h2>${esc(value(work, "workOrderId", "id") || "Perintah kerja")}</h2><p class="muted">${esc(value(state.init && state.init.settings, "appName") || value(state.init, "appName") || "Bengkel UIM Online")}</p></div>${badge(value(work, "paymentStatus", "statusPembayaran") || "Belum Dibayar")}</div>
      <div class="invoice-meta"><span>Waktu masuk <strong>${esc(dateText(value(work, "startedAt", "waktuMasuk")))}</strong></span><span>Terakhir diperbarui <strong>${esc(dateText(value(work, "updatedAt", "diperbaruiPada")))}</strong></span></div>
      <div class="grid grid-2 mt-16"><div><span class="field-help">Pelanggan</span><strong class="row-title">${esc(typeof customer === "object" ? value(customer, "name", "nama") : customer || "—")}</strong><span class="row-sub">${esc(value(work, "phone", "customerPhone") || "")}</span></div><div><span class="field-help">Kendaraan</span><strong class="row-title">${esc(typeof vehicle === "object" ? value(vehicle, "model", "name") : vehicle || "—")}</strong><span class="row-sub">${esc(value(work, "plate", "nomorPolisi") || "")}</span></div></div>
      <hr class="divider">
      ${lines.length ? `<div class="table-wrap"><table><thead><tr><th>Rincian jasa / suku cadang</th><th>Jumlah</th><th>Harga satuan</th><th>Subtotal</th></tr></thead><tbody>${lines.map(line => `<tr>${rowData("Rincian jasa / suku cadang", esc(value(line, "name", "itemName", "namaItemSnapshot") || "—"))}${rowData("Jumlah", esc(value(line, "quantity", "jumlah") || "—"))}${rowData("Harga satuan", esc(currency(value(line, "unitPrice", "hargaSatuan"))))}${rowData("Subtotal", esc(currency(value(line, "subtotal", "total"))))}</tr>`).join("")}</tbody></table></div>` : notice("Rincian item belum tersedia dari API. Total hanya ditampilkan jika server mengirimkannya.", "info")}
      <div class="invoice-summary"><div><span>Total Tagihan</span><strong>${esc(currency(total))}</strong></div><div><span>Sudah Dibayar</span><strong>${esc(currency(paid))}</strong></div><div class="balance"><span>Sisa Pembayaran</span><strong>${esc(currency(balance))}</strong></div></div>
      <section class="invoice-payments">${cardTitle("Riwayat Pembayaran", `${payments.length} transaksi`)}
        ${payments.length ? `<div class="invoice-payment-list">${payments.map(payment => `<div><span class="payment-check" aria-hidden="true">✓</span><span><strong>${esc(value(payment, "method", "metode") || "Pembayaran")}</strong><small>${esc(dateText(value(payment, "paidAt", "date", "dibayarPada")))}${value(payment, "reference", "referensi") ? ` · Ref ${esc(value(payment, "reference", "referensi"))}` : ""}</small></span><strong>${esc(currency(value(payment, "amount", "jumlah")))}</strong></div>`).join("")}</div>` : emptyState("Belum ada pembayaran", "Transaksi yang tercatat akan tampil di sini.")}
      </section>
      <p class="field-help invoice-disclaimer">Status dan nilai invoice mengikuti data server. Dokumen ini bukan bukti pembayaran.</p>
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
      "work-detail-update": ["workOrderUpdate", {
        workOrderId: payload.workOrderId,
        diagnosis: payload.diagnosis,
        notes: payload.notes,
        mechanicId: payload.mechanicId
      }, "Diagnosis dan catatan pekerjaan"],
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
      if (type === "work-detail-update" && state.workOrderDetail) {
        const work = state.workOrderDetail.workOrder || state.workOrderDetail;
        work.diagnosis = payload.diagnosis || "";
        work.notes = payload.notes || "";
        if (payload.mechanicId !== undefined) work.mechanicId = payload.mechanicId;
        view.innerHTML = renderWorkOrders(state.pageData);
        toast("Pratinjau saja: diagnosis dan catatan diperbarui lokal, tidak disimpan.", "info");
      } else if (type === "work-item-add" && state.workOrderDetail) {
        const work = state.workOrderDetail.workOrder || state.workOrderDetail;
        const items = listFrom(state.workOrderDetail.items || work.items, "items", "workItems");
        items.push({ namaItemSnapshot: payload.name, jumlah: Number(payload.quantity), hargaSatuan: Number(payload.unitPrice), subtotal: Number(payload.quantity) * Number(payload.unitPrice) });
        state.workOrderDetail.items = items;
        work.items = items;
        work.total = items.reduce((sum, item) => sum + (Number(value(item, "subtotal", "total")) || 0), 0);
        work.balance = Math.max(0, work.total - (Number(work.paid) || 0));
        view.innerHTML = renderWorkOrders(state.pageData);
        toast("Pratinjau saja: item ditambahkan lokal, tidak disimpan.", "info");
      } else {
        toast(`Pratinjau saja: ${map[type][2]} tidak disimpan.`, "info");
      }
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
    if (action === "menu") {
      const open = sidebar.classList.toggle("open");
      target.setAttribute("aria-expanded", String(open));
      return;
    }
    if (action === "retry") { renderRoute(); return; }
    if (action === "dashboard-filter") {
      state.dashboardStatus = target.dataset.value || "";
      view.innerHTML = renderDashboard(state.pageData);
      return;
    }
    if (action === "book-service") {
      state.booking.serviceId = target.dataset.value;
      state.bookingStep = 2;
      state.booking.error = "";
      go("booking");
      return;
    }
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
    if (action === "show-vehicle-form") {
      const el = $("#vehicle-form-card");
      if (el) {
        el.hidden = false;
        const customerId = el.querySelector('[name="customerId"]');
        if (customerId && !customerId.value) customerId.value = state.selectedCustomerId || "";
        el.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
    if (action === "hide-vehicle-form") { const el = $("#vehicle-form-card"); if (el) el.hidden = true; return; }
    if (action === "show-service-form") { const el = $("#service-form-card"); if (el) { el.hidden = false; el.scrollIntoView({ behavior: "smooth" }); } return; }
    if (action === "hide-service-form") { const el = $("#service-form-card"); if (el) el.hidden = true; return; }
    if (action === "show-user-form") { const el = $("#user-form-card"); if (el) { el.hidden = false; el.scrollIntoView({ behavior: "smooth" }); } return; }
    if (action === "hide-user-form") { const el = $("#user-form-card"); if (el) el.hidden = true; return; }
    if (action === "customer-category") {
      state.customerCategory = target.dataset.value || "Semua";
      state.selectedCustomerId = "";
      view.innerHTML = renderCustomers(state.pageData);
      return;
    }
    if (action === "select-customer") {
      state.selectedCustomerId = target.dataset.id || "";
      view.innerHTML = renderCustomers(state.pageData);
      return;
    }
    if (action === "reservation-view") {
      state.reservationView = target.dataset.value === "calendar" ? "calendar" : "list";
      view.innerHTML = renderReservations(state.pageData);
      return;
    }
    if (action === "reservation-filter") {
      state.filter = target.dataset.value === "Semua" ? "" : target.dataset.value;
      view.innerHTML = renderReservations(state.pageData);
      return;
    }
    if (action === "shift-reservation-date") {
      const date = new Date(`${state.reservationDate || DEMO_DAY}T12:00:00`);
      date.setDate(date.getDate() + Number(target.dataset.offset || 0));
      state.reservationDate = localDateKey(date);
      view.innerHTML = renderReservations(state.pageData);
      return;
    }
    if (action === "show-reschedule") {
      const panel = view.querySelector(`[data-reschedule-panel="${CSS.escape(target.dataset.id)}"]`);
      if (panel) {
        panel.hidden = !panel.hidden;
        if (!panel.hidden) panel.querySelector("input").focus();
      }
      return;
    }
    if (action === "save-reschedule") {
      const id = target.dataset.id;
      const input = view.querySelector(`[data-reschedule-value="${CSS.escape(id)}"]`);
      if (!input || !input.value) { toast("Pilih tanggal dan waktu baru terlebih dahulu.", "error"); return; }
      updateReservation({ appointmentId: id, schedule: input.value }, "Jadwal reservasi");
      return;
    }
    if (action === "quick-reservation-status") {
      const id = target.dataset.id;
      const status = target.dataset.status;
      if (!id || !status) { toast("Data reservasi tidak lengkap; perubahan tidak dikirim.", "error"); return; }
      if (status === "Dibatalkan" && !window.confirm("Batalkan reservasi ini? Pembatalan tidak dapat dibatalkan.")) return;
      updateReservation({ appointmentId: id, status }, status === "Dibatalkan" ? "Pembatalan reservasi" : "Status reservasi");
      return;
    }
    if (action === "update-reservation") {
      const id = target.dataset.id;
      const select = document.querySelector(`[data-reservation-status="${CSS.escape(id)}"]`);
      if (!select || !select.value) { toast("Pilih status reservasi terlebih dahulu.", "error"); return; }
      updateReservation({ appointmentId: id, status: select.value }, "Status reservasi");
      return;
    }
    if (action === "update-work") {
      const id = target.dataset.id;
      const select = document.querySelector(`[data-work-status="${CSS.escape(id)}"]`);
      if (!select || !select.value) { toast("Pilih status pekerjaan terlebih dahulu.", "error"); return; }
      if (PREVIEW) {
        const item = listFrom(state.pageData, "workOrders", "items").find(row => String(value(row, "workOrderId", "id")) === String(id));
        if (item) item.status = select.value;
        const detailWork = state.workOrderDetail && (state.workOrderDetail.workOrder || state.workOrderDetail);
        if (detailWork && String(value(detailWork, "workOrderId", "id")) === String(id)) detailWork.status = select.value;
        view.innerHTML = renderWorkOrders(state.pageData);
        toast("Pratinjau saja: status pekerjaan diperbarui lokal, tidak disimpan.", "info");
        return;
      }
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
      if (amount) {
        amount.value = target.dataset.amount;
        amount.max = target.dataset.amount;
      }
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
    if (event.target.dataset.filter === "customer-search") {
      state.customerSearch = event.target.value;
      const start = event.target.selectionStart;
      view.innerHTML = renderCustomers(state.pageData);
      const input = $("#customer-search");
      if (input) { input.focus(); input.setSelectionRange(start, start); }
      return;
    }
    if (event.target.dataset.filter === "work-search") {
      state.workSearch = event.target.value;
      const start = event.target.selectionStart;
      view.innerHTML = renderWorkOrders(state.pageData);
      const input = $("#work-search");
      if (input) { input.focus(); input.setSelectionRange(start, start); }
      return;
    }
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
      const input = $("#reservation-search");
      if (input) { input.focus(); input.setSelectionRange(start, start); }
    }
  });
  document.addEventListener("change", event => {
    if (event.target.dataset.filter === "work-status") {
      state.workFilter = event.target.value || "Semua";
      view.innerHTML = renderWorkOrders(state.pageData);
      return;
    }
    if (event.target.dataset.filter === "reservation-date") {
      state.reservationDate = event.target.value || DEMO_DAY;
      view.innerHTML = renderReservations(state.pageData);
      return;
    }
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
