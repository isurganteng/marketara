const API_BASE = '/api/v1';
const TOKEN_KEY = 'marketara.token';
const PROFILE_KEY = 'marketara.profile';

const VIEW_TITLES = {
  overview: 'Ringkasan',
  markets: 'Pasar',
  merchants: 'Pedagang',
  products: 'Produk',
  commerce: 'Commerce',
  orders: 'Pesanan',
  payments: 'Pembayaran',
  pos: 'POS',
  inventory: 'Inventori',
  'supply-chain': 'Rantai Pasok',
  logistics: 'Logistik',
  wholesale: 'Grosir',
  services: 'Layanan',
  intelligence: 'Intelijen',
  'cross-commerce': 'Afiliasi',
  engagement: 'Publik',
  marketing: 'Pemasaran',
  crm: 'CRM',
  business: 'Bisnis',
  funding: 'Pendanaan',
  integrations: 'Integrasi',
  notifications: 'Notifikasi',
  config: 'Konfigurasi',
  ai: 'AI',
  analytics: 'Analitik',
  governance: 'Tata Kelola',
  audit: 'Audit log',
};

const STATUS_LABELS = {
  active: 'Aktif',
  planned: 'Direncanakan',
  maintenance: 'Pemeliharaan',
  inactive: 'Nonaktif',
  closed: 'Ditutup',
  draft: 'Draft',
  pending_verification: 'Menunggu verifikasi',
  verified: 'Terverifikasi',
  rejected: 'Ditolak',
  suspended: 'Ditangguhkan',
  archived: 'Diarsipkan',
  published: 'Publik',
  paused: 'Dijeda',
  ended: 'Berakhir',
  pending: 'Menunggu',
  confirmed: 'Dikonfirmasi',
  processing: 'Diproses',
  requested: 'Diajukan',
  approved: 'Disetujui',
  received: 'Diterima',
  unopened: 'Belum dibuka',
  opened: 'Sudah dibuka',
  damaged: 'Rusak',
  defective: 'Cacat',
  other: 'Lainnya',
  cancelled: 'Dibatalkan',
  completed: 'Selesai',
  returned: 'Dikembalikan',
  expired: 'Kedaluwarsa',
  authorized: 'Diotorisasi',
  paid: 'Lunas',
  failed: 'Gagal',
  partially_refunded: 'Refund sebagian',
  refunded: 'Direfund',
  discrepancy: 'Selisih',
  open: 'Terbuka',
  voided: 'Dibatalkan',
  synced: 'Tersinkronisasi',
  conflict: 'Konflik',
  success: 'Berhasil',
  counting: 'Sedang dihitung',
  depleted: 'Habis',
  quarantined: 'Karantina',
  inbound: 'Barang masuk',
  outbound: 'Barang keluar',
  transfer: 'Transfer',
  adjustment: 'Penyesuaian',
  stock_count: 'Opname',
  return: 'Retur',
  increase: 'Penambahan',
  decrease: 'Pengurangan',
  correction: 'Koreksi',
  damage: 'Rusak',
  loss: 'Kehilangan',
  out: 'Habis',
  low: 'Menipis',
  ok: 'Aman',
  safe: 'Aman',
  none: 'Tanpa kedaluwarsa',
  storage: 'Penyimpanan',
  receiving: 'Penerimaan',
  picking: 'Pengambilan',
  staging: 'Staging',
  returns: 'Retur',
  quarantine: 'Karantina',
  discontinued: 'Dihentikan',
  blocked: 'Diblokir',
  submitted: 'Diajukan',
  accepted: 'Diterima vendor',
  converted: 'Dikonversi',
  ordered: 'Dipesan',
  pending_approval: 'Menunggu persetujuan',
  partially_received: 'Diterima sebagian',
  in_progress: 'Sedang diproses',
  picked: 'Sudah dipicking',
  packing: 'Sedang packing',
  packed: 'Siap kirim',
  allocated: 'Dialokasikan',
  released: 'Dilepas',
  restocked: 'Kembali ke stok',
  dispatched: 'Diberangkatkan',
  in_transit: 'Dalam perjalanan',
  delivered: 'Terkirim',
  put_away: 'Sudah put-away',
  urgent: 'Mendesak',
  scheduled: 'Dijadwalkan',
  resolved: 'Diselesaikan',
  exhausted: 'Kuota habis',
  bronze: 'Bronze',
  silver: 'Silver',
  gold: 'Gold',
  platinum: 'Platinum',
  percentage: 'Persentase',
  fixed_amount: 'Nominal tetap',
  free_shipping: 'Gratis ongkir',
  earn: 'Perolehan',
  redeem: 'Penukaran',
  expire: 'Kedaluwarsa',
  bonus: 'Bonus',
  manual: 'Manual',
  dynamic: 'Dinamis',
  internal: 'Internal',
  referral: 'Referensi',
  storefront: 'Storefront',
  pos: 'POS',
  import: 'Impor',
  marketplace: 'Marketplace',
  note: 'Catatan',
  call: 'Telepon',
  email: 'Email',
  whatsapp: 'WhatsApp',
  meeting: 'Pertemuan',
  complaint: 'Keluhan',
  follow_up: 'Tindak lanjut',
  awareness: 'Awareness',
  acquisition: 'Akuisisi',
  retention: 'Retensi',
  engagement: 'Engagement',
};

const STATUS_COLORS = {
  active: '#218867',
  planned: '#d5a03f',
  maintenance: '#8b9a90',
  inactive: '#b6beb4',
  closed: '#bd6260',
};

const ACTION_LABELS = {
  'auth.register': 'Pengguna baru mendaftar',
  'auth.change_password': 'Password pengguna diubah',
  'market.create': 'Pasar baru dibuat',
  'market.update': 'Data pasar diperbarui',
  'market.archive': 'Pasar diarsipkan',
  'merchant.create': 'Pedagang baru ditambahkan',
  'merchant.update': 'Data pedagang diperbarui',
  'merchant.verify': 'Pedagang diverifikasi',
  'merchant.submit': 'Pengajuan verifikasi pedagang',
  'store.create': 'Toko baru dibuat',
  'store.update': 'Data toko diperbarui',
  'store.archive': 'Toko diarsipkan',
  'product.create': 'Produk baru ditambahkan',
  'product.update': 'Produk diperbarui',
  'product.archive': 'Produk diarsipkan',
  'product_catalog.create': 'Katalog baru dibuat',
  'storefront.create': 'Storefront baru dibuat',
  'storefront.update': 'Storefront diperbarui',
  'storefront.archive': 'Storefront diarsipkan',
  'storefront.product.add': 'Produk ditambahkan ke storefront',
  'sales_channel.create': 'Kanal penjualan dibuat',
  'sales_channel.update': 'Kanal penjualan diperbarui',
  'sales_channel.deactivate': 'Kanal penjualan dinonaktifkan',
  'channel_listing.create': 'Listing kanal dibuat',
  'checkout.create': 'Checkout dibuat',
  'order.create': 'Pesanan dibuat dari checkout',
  'order.status.update': 'Status pesanan diperbarui',
  'order.cancel': 'Pesanan dibatalkan',
  'order.note.create': 'Catatan pesanan ditambahkan',
  'return.create': 'Pengajuan retur dibuat',
  'return.status.update': 'Status retur diperbarui',
  'payment.create': 'Pembayaran dibuat',
  'payment.retry': 'Percobaan pembayaran diulang',
  'payment.confirm': 'Pembayaran dikonfirmasi',
  'payment.cancel': 'Pembayaran dibatalkan',
  'payment_provider.create': 'Provider pembayaran dibuat',
  'payment_provider.update': 'Provider pembayaran diperbarui',
  'payment_method.create': 'Metode pembayaran dibuat',
  'payment_method.update': 'Metode pembayaran diperbarui',
  'payment_account.create': 'Akun pembayaran merchant dibuat',
  'payment_account.update': 'Akun pembayaran merchant diperbarui',
  'refund.create': 'Refund diajukan',
  'refund.status.update': 'Status refund diperbarui',
  'settlement.create': 'Settlement dibuat',
  'settlement.status.update': 'Status settlement diperbarui',
  'reconciliation.create': 'Rekonsiliasi dibuat',
  'pos_terminal.create': 'Terminal POS dibuat',
  'pos_terminal.update': 'Terminal POS diperbarui',
  'pos_register.create': 'Cash register dibuat',
  'pos_register.update': 'Cash register diperbarui',
  'pos_shift.open': 'Shift kasir dibuka',
  'pos_shift.close': 'Shift kasir ditutup',
  'pos_cash_movement.create': 'Pergerakan kas dicatat',
  'pos_transaction.create': 'Transaksi POS dibuat',
  'pos_transaction.void': 'Transaksi POS dibatalkan',
  'pos_transaction.sync': 'Transaksi POS disinkronkan',
  'pos_sync.upload': 'Sinkronisasi offline diunggah',
  'inventory.warehouse.create': 'Gudang dibuat',
  'inventory.warehouse.update': 'Gudang diperbarui',
  'inventory.warehouse.delete': 'Gudang dihapus',
  'inventory.location.create': 'Lokasi gudang dibuat',
  'inventory.location.update': 'Lokasi gudang diperbarui',
  'inventory.location.delete': 'Lokasi gudang dihapus',
  'inventory.item.create': 'Item persediaan dibuat',
  'inventory.item.update': 'Item persediaan diperbarui',
  'inventory.item.delete': 'Item persediaan dihapus',
  'inventory.movement.create': 'Pergerakan stok dicatat',
  'inventory.adjustment.create': 'Penyesuaian stok dibuat',
  'inventory.stock_count.create': 'Opname stok dimulai',
  'inventory.stock_count.complete': 'Opname stok diselesaikan',
  'inventory.stock_count.cancel': 'Opname stok dibatalkan',
  'inventory.batch.update': 'Batch persediaan diperbarui',
  'organization.create': 'Organisasi baru dibuat',
  'occupancy.create': 'Okupansi unit dibuat',
  'occupancy.end': 'Okupansi unit diakhiri',
};

const ENTITY_LABELS = {
  market: 'Market',
  merchant: 'Merchant',
  product: 'Product',
  product_catalog: 'Catalog',
  organization: 'Organization',
  user: 'User',
  store: 'Store',
  unit: 'Unit',
  storefront: 'Storefront',
  storefront_product: 'Storefront product',
  sales_channel: 'Sales channel',
  channel_listing: 'Channel listing',
  checkout_session: 'Checkout',
  order: 'Pesanan',
  return: 'Retur',
  sales_transaction: 'Transaksi penjualan',
  payment: 'Pembayaran',
  payment_provider: 'Provider pembayaran',
  payment_method: 'Metode pembayaran',
  payment_account: 'Akun pembayaran',
  refund: 'Refund',
  settlement: 'Settlement',
  reconciliation: 'Rekonsiliasi',
  pos_terminal: 'Terminal POS',
  pos_register: 'Cash register',
  pos_shift: 'Shift kasir',
  pos_cash_movement: 'Pergerakan kas',
  pos_transaction: 'Transaksi POS',
  warehouse: 'Gudang',
  warehouse_location: 'Lokasi gudang',
  inventory_item: 'Item persediaan',
  stock_movement: 'Pergerakan stok',
  stock_adjustment: 'Penyesuaian stok',
  stock_count: 'Opname stok',
  inventory_batch: 'Batch persediaan',
  supplier: 'Supplier',
  purchase_requisition: 'Permintaan pembelian',
  supplier_quotation: 'Penawaran supplier',
  purchase_order: 'Purchase order',
  goods_receipt: 'Penerimaan barang',
  warehouse_receipt: 'Penerimaan gudang',
  putaway_task: 'Tugas put-away',
  warehouse_allocation: 'Alokasi gudang',
  picking_task: 'Tugas picking',
  packing_task: 'Tugas packing',
  dispatch_record: 'Pengiriman',
  warehouse_return: 'Retur gudang',
  collective_purchase_group: 'Grup pembelian',
};

const state = {
  profile: null,
  activeView: 'overview',
  modalClose: null,
  overview: null,
  markets: null,
  merchants: null,
  products: null,
  commerce: null,
  orders: null,
  payments: null,
  pos: null,
  inventory: null,
  supplyChain: null,
  marketing: null,
  crm: null,
  business: null,
  funding: null,
  integrations: null,
  notifications: null,
  config: null,
  ai: null,
  analytics: null,
  governance: null,
  logistics: null,
  wholesale: null,
  services: null,
  intelligence: null,
  crossCommerce: null,
  engagement: null,
  audit: null,
  pendingCount: 0,
  canWriteCommerce: false,
  canManageCommerce: false,
  canWritePayments: false,
  canManagePayments: false,
  canWritePos: false,
  canManagePos: false,
  canWriteInventory: false,
  canManageInventory: false,
  canWriteSupplyChain: false,
  canManageSupplyChain: false,
  canWriteMarketing: false,
  canManageMarketing: false,
  canWriteCrm: false,
  canManageCrm: false,
  canWriteBusiness: false,
  canManageBusiness: false,
  canWriteFunding: false,
  canManageFunding: false,
  canWriteIntegrations: false,
  canManageIntegrations: false,
  canWriteNotifications: false,
  canManageNotifications: false,
  canWriteConfig: false,
  canManageConfig: false,
  canWriteAi: false,
  canManageAi: false,
  canWriteAnalytics: false,
  canManageAnalytics: false,
  canWriteGovernance: false,
  canManageGovernance: false,
  canWriteLogistics: false,
  canManageLogistics: false,
  canWriteWholesale: false,
  canManageWholesale: false,
  canWriteServices: false,
  canManageServices: false,
  canWriteIntelligence: false,
  canManageIntelligence: false,
  canWriteCrossCommerce: false,
  canManageCrossCommerce: false,
  canWriteEngagement: false,
  canManageEngagement: false,
  sequences: {
    overview: 0,
    markets: 0,
    merchants: 0,
    products: 0,
    commerce: 0,
    orders: 0,
    payments: 0,
    pos: 0,
    inventory: 0,
    supplyChain: 0,
    marketing: 0,
    crm: 0,
    business: 0,
    funding: 0,
    integrations: 0,
    notifications: 0,
    config: 0,
    ai: 0,
    analytics: 0,
    governance: 0,
    logistics: 0,
    wholesale: 0,
    services: 0,
    intelligence: 0,
    crossCommerce: 0,
    engagement: 0,
    audit: 0,
  },
  filters: {
    markets: { search: '', status: '' },
    merchants: { search: '', status: '' },
    products: { search: '', status: '' },
    commerce: { search: '', status: '' },
    orders: { search: '', status: '' },
    payments: { search: '', status: '' },
    pos: {
      terminalSearch: '',
      terminalStatus: '',
      registerSearch: '',
      shiftSearch: '',
      shiftStatus: '',
      transactionSearch: '',
      transactionStatus: '',
      transactionSync: '',
      syncSearch: '',
      syncStatus: '',
    },
    inventory: {
      itemSearch: '',
      itemStatus: '',
      balanceSearch: '',
      balanceLow: '',
      movementSearch: '',
      movementType: '',
      adjustmentSearch: '',
      adjustmentType: '',
      countSearch: '',
      countStatus: '',
      batchSearch: '',
      batchExpiry: '',
    },
    marketing: { search: '' },
    crm: { search: '' },
    audit: { search: '', entityType: '' },
  },
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

/* ------------------------------ Utilities ----------------------------- */

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[char];
  });
}

function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
}

function getToken() {
  return localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY);
}

function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(PROFILE_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(PROFILE_KEY);
}

function getCachedProfile() {
  for (const storage of [localStorage, sessionStorage]) {
    const raw = storage.getItem(PROFILE_KEY);
    if (!raw) continue;
    try {
      return JSON.parse(raw);
    } catch {
      storage.removeItem(PROFILE_KEY);
    }
  }
  return null;
}

function initials(name) {
  const parts = String(name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatNumber(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return '—';
  return new Intl.NumberFormat('id-ID').format(number);
}

function formatMoney(value, currency = 'IDR') {
  const number = Number(value);
  if (!Number.isFinite(number)) return '—';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: currency || 'IDR',
    maximumFractionDigits: 0,
  }).format(number);
}

function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function formatDateTime(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
    .format(date)
    .replace('.', ':');
}

function relativeTime(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  const diff = Date.now() - date.getTime();
  if (diff < 45_000) return 'baru saja';
  const minutes = Math.round(diff / 60_000);
  if (minutes < 60) return `${minutes} menit lalu`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days} hari lalu`;
  return formatDate(value);
}

function shortId(value) {
  if (!value) return '—';
  return `${String(value).slice(0, 8)}…`;
}

function statusLabel(status) {
  return STATUS_LABELS[status] ?? status ?? '—';
}

function statusBadge(status) {
  return `<span class="status status-${escapeHtml(status)}">${escapeHtml(statusLabel(status))}</span>`;
}

function entityLabel(type) {
  return ENTITY_LABELS[type] ?? type ?? '—';
}

function actionLabel(action) {
  return ACTION_LABELS[action] ?? action ?? 'Aktivitas';
}

function emptyState(title, text, action = '') {
  return `
    <div class="empty-state">
      <div>
        <span class="empty-icon">${icon('empty')}</span>
        <p class="empty-title">${escapeHtml(title)}</p>
        <p class="empty-text">${escapeHtml(text)}</p>
        ${action}
      </div>
    </div>
  `;
}

function errorState(message, retryAttribute = '') {
  return `
    <div class="error-state">
      <div>
        <span class="empty-icon">${icon('alert')}</span>
        <p class="empty-title">Gagal memuat data</p>
        <p class="empty-text">${escapeHtml(message)}</p>
        ${retryAttribute ? `<button class="button button-ghost empty-action" type="button" ${retryAttribute}>${icon('refresh')} Coba lagi</button>` : ''}
      </div>
    </div>
  `;
}

function tableLoading(rows = 4) {
  return `<div class="table-loading">${Array.from({ length: rows }, () => '<span class="skeleton skeleton-row"></span>').join('')}</div>`;
}

function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function animateNumber(element, target) {
  if (!element) return '';
  const value = Number(target);
  if (!Number.isFinite(value)) {
    element.textContent = '—';
    element.dataset.value = '0';
    return '';
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = Number(element.dataset.value ?? 0);
  element.dataset.value = String(value);

  if (reduced || start === value) {
    element.textContent = formatNumber(value);
    return '';
  }

  const duration = 450;
  const startedAt = performance.now();

  function frame(now) {
    const progress = Math.min((now - startedAt) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = formatNumber(Math.round(start + (value - start) * eased));
    if (progress < 1) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
  return '';
}

/* -------------------------------- API --------------------------------- */

async function api(path, options = {}) {
  const token = options.token ?? getToken();
  const headers = { ...(options.headers ?? {}) };
  if (options.body !== undefined) headers['content-type'] = 'application/json';
  if (token) headers.authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method: options.method ?? 'GET',
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    throw new Error('Tidak dapat terhubung ke server. Periksa koneksi Anda.');
  }

  const body = await response.json().catch(() => null);

  if (response.status === 401) {
    clearSession();
    window.location.replace('/login?expired=1');
    throw new Error('Sesi berakhir');
  }

  if (!response.ok) {
    const error = new Error(body?.error?.message ?? `Permintaan gagal (${response.status})`);
    error.status = response.status;
    error.code = body?.error?.code;
    throw error;
  }

  return body;
}

function buildQuery(params) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, value);
    }
  }
  const query = search.toString();
  return query ? `?${query}` : '';
}

/* ------------------------------ Profile ------------------------------- */

function isAdminProfile(profile) {
  const permissions = Array.isArray(profile?.permissions) ? profile.permissions : [];
  return permissions.includes('*') || permissions.includes('audit:read');
}

function applyProfile(profile) {
  state.profile = profile;
  const user = profile.user ?? {};
  const name = user.fullName || user.email || 'Administrator';
  const role = profile.permissions?.includes('*')
    ? 'Platform Administrator'
    : 'Market Administrator';

  $('#sidebar-name').textContent = name;
  $('#sidebar-role').textContent = role;
  $('#topbar-name').textContent = name;
  $('#topbar-role').textContent = role;
  const avatar = initials(name);
  $('#sidebar-avatar').textContent = avatar;
  $('#topbar-avatar').textContent = avatar;

  const permissions = Array.isArray(profile.permissions) ? profile.permissions : [];
  const canCommerce = permissions.includes('*') || permissions.includes('commerce:read');
  const canPayments = permissions.includes('*') || permissions.includes('payment:read');
  const canPos = permissions.includes('*') || permissions.includes('pos:read');
  const canInventory = permissions.includes('*') || permissions.includes('inventory:read');
  const canSupplyChain =
    permissions.includes('*') || permissions.includes('supply_chain:read');
  const canMarketing = permissions.includes('*') || permissions.includes('marketing:read');
  const canCrm = permissions.includes('*') || permissions.includes('crm:read');
  const canBusiness = permissions.includes('*') || permissions.includes('business:read');
  const canFunding = permissions.includes('*') || permissions.includes('funding:read');
  const canIntegrations =
    permissions.includes('*') || permissions.includes('integration:read');
  const canNotifications =
    permissions.includes('*') || permissions.includes('notification:read');
  const canConfig = permissions.includes('*') || permissions.includes('config:read');
  const canAi = permissions.includes('*') || permissions.includes('ai:read');
  const canAnalytics = permissions.includes('*') || permissions.includes('analytics:read');
  const canGovernance = permissions.includes('*') || permissions.includes('governance:read');
  const canLogistics =
    permissions.includes('*') || permissions.includes('logistics:read');
  const canWholesale =
    permissions.includes('*') || permissions.includes('wholesale:read');
  const canServices =
    permissions.includes('*') || permissions.includes('service:read');
  const canIntelligence =
    permissions.includes('*') || permissions.includes('intelligence:read');
  const canCrossCommerce =
    permissions.includes('*') || permissions.includes('cross_commerce:read');
  const canEngagement =
    permissions.includes('*') ||
    permissions.includes('community:read') ||
    permissions.includes('government:read');
  state.canWriteCommerce = permissions.includes('*') || permissions.includes('commerce:write');
  state.canManageCommerce = permissions.includes('*') || permissions.includes('commerce:manage');
  state.canWritePayments = permissions.includes('*') || permissions.includes('payment:write');
  state.canManagePayments = permissions.includes('*') || permissions.includes('payment:manage');
  state.canWritePos = permissions.includes('*') || permissions.includes('pos:write');
  state.canManagePos = permissions.includes('*') || permissions.includes('pos:manage');
  state.canWriteInventory = permissions.includes('*') || permissions.includes('inventory:write');
  state.canManageInventory = permissions.includes('*') || permissions.includes('inventory:manage');
  state.canWriteSupplyChain =
    permissions.includes('*') || permissions.includes('supply_chain:write');
  state.canManageSupplyChain =
    permissions.includes('*') || permissions.includes('supply_chain:manage');
  state.canWriteMarketing = permissions.includes('*') || permissions.includes('marketing:write');
  state.canManageMarketing = permissions.includes('*') || permissions.includes('marketing:manage');
  state.canWriteCrm = permissions.includes('*') || permissions.includes('crm:write');
  state.canManageCrm = permissions.includes('*') || permissions.includes('crm:manage');
  state.canWriteBusiness = permissions.includes('*') || permissions.includes('business:write');
  state.canManageBusiness = permissions.includes('*') || permissions.includes('business:manage');
  state.canWriteFunding = permissions.includes('*') || permissions.includes('funding:write');
  state.canManageFunding = permissions.includes('*') || permissions.includes('funding:manage');
  state.canWriteIntegrations =
    permissions.includes('*') || permissions.includes('integration:write');
  state.canManageIntegrations =
    permissions.includes('*') || permissions.includes('integration:manage');
  state.canWriteNotifications =
    permissions.includes('*') || permissions.includes('notification:write');
  state.canManageNotifications =
    permissions.includes('*') || permissions.includes('notification:manage');
  state.canWriteConfig = permissions.includes('*') || permissions.includes('config:write');
  state.canManageConfig = permissions.includes('*') || permissions.includes('config:manage');
  state.canWriteAi = permissions.includes('*') || permissions.includes('ai:write');
  state.canManageAi = permissions.includes('*') || permissions.includes('ai:manage');
  state.canWriteAnalytics =
    permissions.includes('*') || permissions.includes('analytics:write');
  state.canManageAnalytics =
    permissions.includes('*') || permissions.includes('analytics:manage');
  state.canWriteGovernance =
    permissions.includes('*') || permissions.includes('governance:write');
  state.canManageGovernance =
    permissions.includes('*') || permissions.includes('governance:manage');
  state.canWriteLogistics =
    permissions.includes('*') || permissions.includes('logistics:write');
  state.canManageLogistics =
    permissions.includes('*') || permissions.includes('logistics:manage');
  state.canWriteWholesale =
    permissions.includes('*') || permissions.includes('wholesale:write');
  state.canManageWholesale =
    permissions.includes('*') || permissions.includes('wholesale:manage');
  state.canWriteServices =
    permissions.includes('*') || permissions.includes('service:write');
  state.canManageServices =
    permissions.includes('*') || permissions.includes('service:manage');
  state.canWriteIntelligence =
    permissions.includes('*') || permissions.includes('intelligence:write');
  state.canManageIntelligence =
    permissions.includes('*') || permissions.includes('intelligence:manage');
  state.canWriteCrossCommerce =
    permissions.includes('*') || permissions.includes('cross_commerce:write');
  state.canManageCrossCommerce =
    permissions.includes('*') || permissions.includes('cross_commerce:manage');
  state.canWriteEngagement =
    permissions.includes('*') ||
    permissions.includes('community:write') ||
    permissions.includes('government:write');
  state.canManageEngagement =
    permissions.includes('*') ||
    permissions.includes('community:manage') ||
    permissions.includes('government:manage');
  const commerceNav = $('[data-view="commerce"]');
  if (commerceNav) commerceNav.hidden = !canCommerce;
  const ordersNav = $('[data-view="orders"]');
  if (ordersNav) ordersNav.hidden = !canCommerce;
  const paymentsNav = $('[data-view="payments"]');
  if (paymentsNav) paymentsNav.hidden = !canPayments;
  const posNav = $('[data-view="pos"]');
  if (posNav) posNav.hidden = !canPos;
  const inventoryNav = $('[data-view="inventory"]');
  if (inventoryNav) inventoryNav.hidden = !canInventory;
  const supplyChainNav = $('[data-view="supply-chain"]');
  if (supplyChainNav) supplyChainNav.hidden = !canSupplyChain;
  const marketingNav = $('[data-view="marketing"]');
  if (marketingNav) marketingNav.hidden = !canMarketing;
  const crmNav = $('[data-view="crm"]');
  if (crmNav) crmNav.hidden = !canCrm;
  const businessNav = $('[data-view="business"]');
  if (businessNav) businessNav.hidden = !canBusiness;
  const fundingNav = $('[data-view="funding"]');
  if (fundingNav) fundingNav.hidden = !canFunding;
  const integrationsNav = $('[data-view="integrations"]');
  if (integrationsNav) integrationsNav.hidden = !canIntegrations;
  const notificationsNav = $('[data-view="notifications"]');
  if (notificationsNav) notificationsNav.hidden = !canNotifications;
  const configNav = $('[data-view="config"]');
  if (configNav) configNav.hidden = !canConfig;
  const aiNav = $('[data-view="ai"]');
  if (aiNav) aiNav.hidden = !canAi;
  const analyticsNav = $('[data-view="analytics"]');
  if (analyticsNav) analyticsNav.hidden = !canAnalytics;
  const governanceNav = $('[data-view="governance"]');
  if (governanceNav) governanceNav.hidden = !canGovernance;
  const logisticsNav = $('[data-view="logistics"]');
  if (logisticsNav) logisticsNav.hidden = !canLogistics;
  const wholesaleNav = $('[data-view="wholesale"]');
  if (wholesaleNav) wholesaleNav.hidden = !canWholesale;
  const servicesNav = $('[data-view="services"]');
  if (servicesNav) servicesNav.hidden = !canServices;
  const intelligenceNav = $('[data-view="intelligence"]');
  if (intelligenceNav) intelligenceNav.hidden = !canIntelligence;
  const crossCommerceNav = $('[data-view="cross-commerce"]');
  if (crossCommerceNav) crossCommerceNav.hidden = !canCrossCommerce;
  const engagementNav = $('[data-view="engagement"]');
  if (engagementNav) engagementNav.hidden = !canEngagement;
  for (const selector of [
    '#create-mkt-campaign-button',
    '#create-mkt-promotion-button',
    '#create-mkt-coupon-button',
    '#create-mkt-ad-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canWriteMarketing;
  }
  for (const selector of [
    '#create-crm-customer-button',
    '#create-crm-group-button',
    '#create-crm-segment-button',
    '#create-crm-loyalty-button',
    '#create-crm-interaction-button',
    '#create-crm-complaint-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canWriteCrm;
  }
  for (const selector of [
    '#create-biz-period-button',
    '#create-biz-kpi-button',
    '#create-biz-kpi-value-button',
    '#create-biz-target-button',
    '#create-biz-report-button',
    '#create-biz-profile-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canWriteBusiness;
  }
  for (const selector of [
    '#create-fund-proposal-button',
    '#create-fund-opportunity-button',
    '#create-fund-application-button',
    '#create-fund-financing-button',
    '#create-fund-risk-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canWriteFunding;
  }
  for (const selector of [
    '#create-int-provider-button',
    '#create-int-connection-button',
    '#create-int-client-button',
    '#create-int-endpoint-button',
    '#create-int-webhook-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canWriteIntegrations;
  }
  for (const selector of [
    '#create-notif-template-button',
    '#create-notif-message-button',
    '#create-notif-channel-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canWriteNotifications;
  }
  for (const selector of [
    '#create-cfg-group-button',
    '#create-cfg-setting-button',
    '#create-cfg-reference-button',
    '#create-cfg-flag-button',
    '#create-cfg-parameter-button',
    '#create-cfg-localization-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canWriteConfig;
  }
  for (const selector of [
    '#create-ai-model-button',
    '#create-ai-session-button',
    '#create-ai-recommendation-button',
    '#create-ai-forecast-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canWriteAi;
  }
  for (const selector of [
    '#create-ana-source-button',
    '#create-ana-job-button',
    '#create-ana-mart-button',
    '#create-ana-report-button',
    '#create-ana-snapshot-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canWriteAnalytics;
  }
  for (const selector of [
    '#create-gov-classification-button',
    '#create-gov-consent-button',
    '#create-gov-policy-button',
    '#create-gov-access-log-button',
    '#create-gov-retention-button',
    '#create-gov-incident-button',
    '#create-gov-privacy-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canWriteGovernance;
  }
  for (const selector of [
    '#create-log-shipment-button',
    '#create-log-driver-button',
    '#create-log-vehicle-button',
    '#create-log-provider-button',
    '#create-log-zone-button',
    '#create-log-shift-button',
    '#create-log-incident-button',
    '#create-log-tracking-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canWriteLogistics;
  }
  for (const selector of [
    '#create-wh-order-button',
    '#create-wh-customer-button',
    '#create-wh-tier-button',
    '#create-wh-product-button',
    '#create-wh-pricelist-button',
    '#create-wh-priceitem-button',
    '#create-wh-document-button',
    '#create-wh-contact-button',
    '#create-wh-orderitem-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canWriteWholesale;
  }
  for (const selector of [
    '#create-sv-listing-button',
    '#create-sv-provider-button',
    '#create-sv-category-button',
    '#create-sv-package-button',
    '#create-sv-request-button',
    '#create-sv-quote-button',
    '#create-sv-contract-button',
    '#create-sv-review-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canWriteServices;
  }
  for (const selector of [
    '#create-in-dashboard-button',
    '#create-in-widget-button',
    '#create-in-metric-button',
    '#create-in-snapshot-button',
    '#create-in-insight-button',
    '#create-in-report-button',
    '#create-in-benchmark-button',
    '#create-in-prediction-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canWriteIntelligence;
  }
  for (const selector of [
    '#create-cc-bundle-button',
    '#create-cc-bundle-item-button',
    '#create-cc-bundle-order-button',
    '#create-cc-program-button',
    '#create-cc-affiliate-button',
    '#create-cc-enrollment-button',
    '#create-cc-link-button',
    '#create-cc-conversion-button',
    '#create-cc-payout-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canWriteCrossCommerce;
  }
  for (const selector of [
    '#create-eg-group-button',
    '#create-eg-member-button',
    '#create-eg-post-button',
    '#create-eg-comment-button',
    '#create-eg-event-button',
    '#create-eg-registration-button',
    '#create-eg-agency-button',
    '#create-eg-program-button',
    '#create-eg-application-button',
    '#create-eg-report-button',
    '#create-eg-license-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canWriteEngagement;
  }
  for (const selector of [
    '#create-sc-supplier-button',
    '#create-sc-requisition-button',
    '#create-sc-allocation-button',
    '#create-sc-picking-button',
    '#create-sc-packing-button',
    '#create-sc-dispatch-button',
    '#create-sc-return-button',
    '#create-sc-group-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canManageSupplyChain;
  }
  const createChannelButton = $('#create-channel-button');
  if (createChannelButton) createChannelButton.hidden = !state.canManageCommerce;

  const createSettlementButton = $('#create-settlement-button');
  if (createSettlementButton) createSettlementButton.hidden = !state.canWritePayments;
  const createMethodButton = $('#create-payment-method-button');
  if (createMethodButton) createMethodButton.hidden = !state.canManagePayments;
  const createProviderButton = $('#create-payment-provider-button');
  if (createProviderButton) createProviderButton.hidden = !state.canManagePayments;
  const createReconciliationButton = $('#create-reconciliation-button');
  if (createReconciliationButton) {
    createReconciliationButton.hidden = !state.canManagePayments;
  }
  const reconciliationPanel = $('#reconciliation-panel');
  if (reconciliationPanel) reconciliationPanel.hidden = !state.canManagePayments;

  const canCreatePos = state.canManagePos || state.canWritePos;
  for (const selector of [
    '#create-pos-terminal-button',
    '#create-pos-register-button',
    '#open-pos-shift-button',
    '#create-pos-transaction-button',
  ]) {
    const button = $(selector);
    if (!button) continue;
    button.hidden =
      selector === '#create-pos-terminal-button' || selector === '#create-pos-register-button'
        ? !state.canManagePos
        : !canCreatePos;
  }
  const syncOfflineButton = $('#sync-pos-offline-button');
  if (syncOfflineButton) syncOfflineButton.hidden = !state.canManagePos;

  for (const selector of [
    '#create-inventory-warehouse-button',
    '#create-inventory-location-button',
    '#create-inventory-item-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canManageInventory;
  }
  for (const selector of [
    '#create-inventory-movement-button',
    '#create-inventory-adjustment-button',
    '#create-inventory-count-button',
  ]) {
    const button = $(selector);
    if (button) button.hidden = !state.canWriteInventory;
  }

  const hour = new Date().getHours();
  const greeting =
    hour < 4
      ? 'Selamat malam'
      : hour < 11
        ? 'Selamat pagi'
        : hour < 15
          ? 'Selamat siang'
          : hour < 18
            ? 'Selamat sore'
            : 'Selamat malam';
  const greetingName = name.length <= 28 ? name : name.split(/\s+/)[0];
  $('#overview-greeting').textContent = `${greeting}, ${greetingName}`;
  $('#overview-date').textContent = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
}

/* ------------------------------- Modals ------------------------------- */

function closeModal() {
  const root = $('#modal-root');
  root.hidden = true;
  root.innerHTML = '';
  document.body.style.overflow = '';
  state.modalClose = null;
}

function openModal({ title, kicker = '', subtitle = '', body = '', footer = '', wide = false }) {
  const root = $('#modal-root');
  root.innerHTML = `
    <div class="modal${wide ? ' modal-wide' : ''}" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal-header">
        <div>
          ${kicker ? `<p class="panel-kicker">${escapeHtml(kicker)}</p>` : ''}
          <h3 id="modal-title">${escapeHtml(title)}</h3>
          ${subtitle ? `<p class="modal-sub">${escapeHtml(subtitle)}</p>` : ''}
        </div>
        <button class="modal-close" type="button" data-modal-close aria-label="Tutup dialog">
          ${icon('close')}
        </button>
      </div>
      <div class="modal-body">${body}</div>
      ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
    </div>
  `;
  root.hidden = false;
  document.body.style.overflow = 'hidden';
  state.modalClose = closeModal;

  const focusTarget = root.querySelector('input, select, textarea, button:not([data-modal-close])');
  focusTarget?.focus();
  return root.querySelector('.modal');
}

function showToast(title, message = '', type = 'success') {
  const root = $('#toast-root');
  const toast = document.createElement('div');
  toast.className = `toast${type === 'error' ? ' error' : ''}`;
  toast.innerHTML = `
    <span class="toast-icon">${icon(type === 'error' ? 'alert' : 'check')}</span>
    <div>
      <strong>${escapeHtml(title)}</strong>
      ${message ? `<p>${escapeHtml(message)}</p>` : ''}
    </div>
  `;
  root.append(toast);
  setTimeout(() => {
    toast.classList.add('is-leaving');
    setTimeout(() => toast.remove(), 230);
  }, 3_800);
}

/* ----------------------------- Navigation ----------------------------- */

function getViewFromHash() {
  const value = window.location.hash.replace('#', '');
  return VIEW_TITLES[value] ? value : 'overview';
}

function setView(view, updateHash = true) {
  if (!VIEW_TITLES[view]) view = 'overview';
  state.activeView = view;

  $$('.view').forEach((section) => {
    section.hidden = section.id !== `view-${view}`;
  });

  $$('.nav-item').forEach((item) => {
    item.classList.toggle('is-active', item.dataset.view === view);
  });

  $('#page-title').textContent = VIEW_TITLES[view];
  document.title = `${VIEW_TITLES[view]} — Marketara Admin`;
  if (updateHash && window.location.hash !== `#${view}`) {
    // Biarkan event hashchange yang memuat data agar tidak terjadi request ganda.
    location.hash = view;
    closeSidebar();
    return;
  }

  closeSidebar();
  loadView(view);
}

function loadView(view) {
  if (view === 'overview') return loadOverview();
  if (view === 'markets') return loadMarkets();
  if (view === 'merchants') return loadMerchants();
  if (view === 'products') return loadProducts();
  if (view === 'commerce') return loadCommerce();
  if (view === 'orders') return loadOrders();
  if (view === 'payments') return loadPayments();
  if (view === 'pos') return loadPos();
  if (view === 'inventory') return loadInventory();
  if (view === 'supply-chain') return loadSupplyChain(true);
  if (view === 'marketing') return loadMarketing(true);
  if (view === 'crm') return loadCrm(true);
  if (view === 'business') return loadBusiness(true);
  if (view === 'funding') return loadFunding(true);
  if (view === 'integrations') return loadIntegrations(true);
  if (view === 'notifications') return loadNotifications(true);
  if (view === 'config') return loadConfig(true);
  if (view === 'ai') return loadAi(true);
  if (view === 'analytics') return loadAnalytics(true);
  if (view === 'governance') return loadGovernance(true);
  if (view === 'logistics') return loadLogistics(true);
  if (view === 'wholesale') return loadWholesale(true);
  if (view === 'services') return loadServices(true);
  if (view === 'intelligence') return loadIntelligence(true);
  if (view === 'cross-commerce') return loadCrossCommerce(true);
  if (view === 'engagement') return loadEngagement(true);
  if (view === 'audit') return loadAudit();
  return undefined;
}

/* ------------------------------- Overview ----------------------------- */

async function loadOverview(force = false) {
  const sequence = ++state.sequences.overview;
  if (force) {
    $('#overview-subtitle').textContent = 'Menyegarkan ringkasan ekosistem…';
  }

  try {
    const [markets, merchants, products, audits, pending, activeProducts] = await Promise.all([
      api('/markets?limit=100'),
      api('/merchants?limit=100'),
      api('/catalog/products?limit=100'),
      api('/audit-logs?limit=8'),
      api('/merchants?status=pending_verification&limit=1'),
      api('/catalog/products?status=active&limit=1'),
    ]);

    if (sequence !== state.sequences.overview) return;

    state.overview = {
      markets,
      merchants,
      products,
      audits,
      pendingTotal: Number(pending.meta?.total ?? 0),
      activeProductTotal: Number(activeProducts.meta?.total ?? 0),
    };
    state.pendingCount = state.overview.pendingTotal;
    state.markets = markets;
    state.merchants = merchants;
    state.products = products;
    state.audit = audits;
    renderOverview();
  } catch (error) {
    if (sequence !== state.sequences.overview) return;
    renderOverviewError(error.message);
  }
}

function renderOverview() {
  const data = state.overview;
  if (!data) return;

  const markets = data.markets.data ?? [];
  const merchants = data.merchants.data ?? [];
  const products = data.products.data ?? [];
  const auditRows = data.audits.data ?? [];
  const totalMarkets = Number(data.markets.meta?.total ?? markets.length);
  const totalMerchants = Number(data.merchants.meta?.total ?? merchants.length);
  const totalProducts = Number(data.products.meta?.total ?? products.length);
  const pendingTotal = data.pendingTotal;
  const activeProducts = data.activeProductTotal;
  const activeMarkets = markets.filter((m) => m.status === 'active').length;
  const verifiedMerchants = merchants.filter((m) => m.status === 'verified').length;

  animateNumber($('#stat-markets'), totalMarkets);
  animateNumber($('#stat-merchants'), totalMerchants);
  animateNumber($('#stat-products'), totalProducts);
  animateNumber($('#stat-pending'), pendingTotal);

  $('#stat-markets-trend').textContent = `${formatNumber(activeMarkets)} aktif`;
  $('#stat-merchants-trend').textContent = `${formatNumber(verifiedMerchants)} verified`;
  $('#stat-products-trend').textContent = `${formatNumber(activeProducts)} aktif`;
  $('#stat-pending-trend').textContent = pendingTotal > 0 ? 'perlu tindakan' : 'bersih';

  $('#stat-markets-sub').textContent = totalMarkets > 0 ? `${formatNumber(activeMarkets)} dari ${formatNumber(totalMarkets)} pasar aktif` : 'Belum ada pasar terdaftar';
  $('#stat-merchants-sub').textContent = totalMerchants > 0 ? `${formatNumber(verifiedMerchants)} pedagang terverifikasi` : 'Belum ada pedagang terdaftar';
  $('#stat-products-sub').textContent = totalProducts > 0 ? `${formatNumber(activeProducts)} produk siap tampil` : 'Belum ada produk terdaftar';
  $('#stat-pending-sub').textContent = pendingTotal > 0 ? 'Buka menu pedagang untuk meninjau' : 'Semua pengajuan sudah ditinjau';

  $('#overview-subtitle').textContent =
    pendingTotal > 0
      ? `Ada ${formatNumber(pendingTotal)} pedagang menunggu verifikasi dan ${formatNumber(totalMarkets)} pasar dalam pantauan.`
      : `Semua pengajuan sudah ditinjau. ${formatNumber(totalMarkets)} pasar dan ${formatNumber(totalMerchants)} pedagang dalam pantauan.`;

  renderStatusChart(markets, totalMarkets);
  renderActivity(auditRows);
  renderRecentMerchants(merchants);
  updatePendingBadges(pendingTotal);
}

function renderOverviewError(message) {
  $('#overview-subtitle').textContent = 'Ringkasan belum dapat dimuat.';
  ['#stat-markets', '#stat-merchants', '#stat-products', '#stat-pending'].forEach((id) => {
    const el = $(id);
    el.textContent = '—';
    el.dataset.value = '0';
  });
  ['#stat-markets-sub', '#stat-merchants-sub', '#stat-products-sub', '#stat-pending-sub'].forEach((id) => {
    $(id).textContent = 'Data tidak tersedia';
  });
  $('#market-status-chart').innerHTML = errorState(message, 'data-retry-overview');
  $('#activity-list').innerHTML = errorState(message, 'data-retry-overview');
  $('#recent-merchants').innerHTML = errorState(message, 'data-retry-overview');
}

function renderStatusChart(markets, total) {
  const container = $('#market-status-chart');
  if (!markets.length) {
    container.innerHTML = emptyState(
      'Belum ada pasar',
      'Tambahkan pasar pertama untuk mulai memantau sebaran status.',
      '<button class="button button-ghost empty-action" type="button" data-create-market>Tambah pasar</button>',
    );
    return;
  }

  const order = ['active', 'planned', 'maintenance', 'inactive', 'closed'];
  const counts = new Map(order.map((status) => [status, 0]));
  for (const market of markets) {
    counts.set(market.status, (counts.get(market.status) ?? 0) + 1);
  }

  const denominator = markets.length || 1;
  let current = 0;
  const segments = [];
  for (const status of order) {
    const value = counts.get(status) ?? 0;
    if (value === 0) continue;
    const start = (current / denominator) * 360;
    current += value;
    const end = (current / denominator) * 360;
    segments.push(`${STATUS_COLORS[status] ?? '#dbe4db'} ${start}deg ${end}deg`);
  }

  const gradient = segments.length
    ? `conic-gradient(${segments.join(', ')})`
    : 'conic-gradient(#e6ece4 0deg 360deg)';

  const legend = order
    .map((status) => {
      const value = counts.get(status) ?? 0;
      const percent = Math.round((value / denominator) * 100);
      return `
        <div class="legend-row">
          <span class="legend-swatch" style="--color:${STATUS_COLORS[status]}"></span>
          <span class="legend-name">${escapeHtml(statusLabel(status))}</span>
          <span class="legend-value">${formatNumber(value)} <small>${percent}%</small></span>
        </div>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="donut" style="background:${gradient}">
      <span class="donut-center">
        <span class="donut-value">${formatNumber(total)}</span>
        <span class="donut-label">total pasar</span>
      </span>
    </div>
    <div class="status-legend">${legend}</div>
  `;
}

function auditVisual(row) {
  const action = row.action ?? '';
  if (action.startsWith('market')) return { icon: 'market', tone: 'green' };
  if (action.startsWith('merchant')) return { icon: 'merchants', tone: 'blue' };
  if (action.startsWith('product')) return { icon: 'product', tone: 'gold' };
  if (action.startsWith('auth') || action.startsWith('user')) return { icon: 'user', tone: 'rose' };
  return { icon: 'audit', tone: 'blue' };
}

function renderActivity(rows) {
  const container = $('#activity-list');
  if (!rows.length) {
    container.innerHTML = emptyState('Belum ada aktivitas', 'Aktivitas penting akan muncul di sini.');
    return;
  }

  container.innerHTML = rows
    .slice(0, 6)
    .map((row) => {
      const visual = auditVisual(row);
      return `
        <div class="activity-item">
          <span class="activity-icon" data-tone="${visual.tone}">${icon(visual.icon)}</span>
          <div class="activity-copy">
            <p class="activity-title">${escapeHtml(actionLabel(row.action))}</p>
            <div class="activity-meta">
              <span class="activity-code">${escapeHtml(entityLabel(row.entityType))}</span>
              <span class="meta-dot"></span>
              <span>${escapeHtml(shortId(row.entityId))}</span>
              <span class="meta-dot"></span>
              <time title="${escapeHtml(formatDateTime(row.createdAt))}">${escapeHtml(relativeTime(row.createdAt))}</time>
            </div>
          </div>
        </div>
      `;
    })
    .join('');
}

function merchantAction(merchant) {
  if (merchant.status === 'pending_verification') {
    return `<button class="action-link gold" type="button" data-verify-merchant="${escapeHtml(merchant.id)}" data-merchant-name="${escapeHtml(merchant.businessName)}">Verifikasi</button>`;
  }
  return '<span class="cell-muted">—</span>';
}

function renderRecentMerchants(merchants) {
  const container = $('#recent-merchants');
  if (!merchants.length) {
    container.innerHTML = emptyState(
      'Belum ada pedagang',
      'Pedagang yang mendaftar akan tampil di sini beserta status verifikasinya.',
    );
    return;
  }

  const rows = [...merchants]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  container.innerHTML = `
    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr>
            <th>Pedagang</th>
            <th>Kategori</th>
            <th>Status</th>
            <th>Terdaftar</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (merchant) => `
                <tr>
                  <td>
                    <div class="name-cell">
                      <span class="name-avatar">${escapeHtml(initials(merchant.businessName))}</span>
                      <span>
                        <span class="cell-main">${escapeHtml(merchant.businessName)}</span>
                        <span class="cell-sub">${escapeHtml(merchant.code)}</span>
                      </span>
                    </div>
                  </td>
                  <td>${escapeHtml(merchant.categoryName ?? '—')}</td>
                  <td>${statusBadge(merchant.status)}</td>
                  <td class="cell-muted cell-nowrap">${escapeHtml(formatDate(merchant.createdAt))}</td>
                  <td>${merchantAction(merchant)}</td>
                </tr>
              `,
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function updatePendingBadges(count) {
  const badge = $('#nav-pending-count');
  badge.textContent = formatNumber(count);
  badge.hidden = !count;

  const sectionBadge = $('#merchant-pending-badge');
  sectionBadge.textContent = `${formatNumber(count)} menunggu verifikasi`;
  sectionBadge.hidden = !count;
}

async function refreshPendingCount() {
  try {
    const result = await api('/merchants?status=pending_verification&limit=1');
    state.pendingCount = Number(result.meta?.total ?? 0);
    updatePendingBadges(state.pendingCount);
  } catch {
    // Badge bersifat opsional; kegagalan di sini tidak menghambat dashboard.
  }
}

/* -------------------------------- Markets ----------------------------- */

async function loadMarkets(force = false) {
  const sequence = ++state.sequences.markets;
  const filters = state.filters.markets;

  if (!state.markets || force) {
    $('#markets-table').innerHTML = tableLoading(5);
  }
  $('#market-count').textContent = 'Memuat…';
  setSpinner('#refresh-markets', true);

  try {
    const result = await api(
      `/markets${buildQuery({ page: 1, limit: 100, search: filters.search, status: filters.status })}`,
    );
    if (sequence !== state.sequences.markets) return;
    state.markets = result;
    renderMarkets();
  } catch (error) {
    if (sequence !== state.sequences.markets) return;
    $('#market-count').textContent = 'Gagal memuat';
    $('#markets-table').innerHTML = errorState(error.message, 'data-retry-markets');
  } finally {
    if (sequence === state.sequences.markets) setSpinner('#refresh-markets', false);
  }
}

function renderMarkets() {
  const result = state.markets;
  if (!result) return;
  const rows = result.data ?? [];
  const total = Number(result.meta?.total ?? rows.length);
  $('#market-count').textContent = `${formatNumber(total)} pasar`;

  if (!rows.length) {
    $('#markets-table').innerHTML = emptyState(
      'Tidak ada pasar ditemukan',
      state.filters.markets.search || state.filters.markets.status
        ? 'Coba ubah kata kunci atau filter status.'
        : 'Tambahkan pasar pertama untuk mulai mengelola ekosistem.',
      '<button class="button button-ghost empty-action" type="button" data-create-market>Tambah pasar</button>',
    );
    return;
  }

  $('#markets-table').innerHTML = `
    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr>
            <th>Pasar</th>
            <th>Kota / Wilayah</th>
            <th>Status</th>
            <th>Dibuka</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (market) => `
                <tr>
                  <td>
                    <div class="name-cell">
                      <span class="name-avatar">${escapeHtml(initials(market.name))}</span>
                      <span>
                        <span class="cell-main">${escapeHtml(market.name)}</span>
                        <span class="cell-sub"><span class="cell-code">${escapeHtml(market.code)}</span></span>
                      </span>
                    </div>
                  </td>
                  <td>
                    <span class="cell-main">${escapeHtml(market.city ?? '—')}</span>
                    <span class="cell-sub">${escapeHtml(market.province ?? 'Belum diisi')}</span>
                  </td>
                  <td>${statusBadge(market.status)}</td>
                  <td class="cell-muted cell-nowrap">${escapeHtml(formatDate(market.openedAt))}</td>
                  <td>
                    <button class="action-link" type="button" data-market-detail="${escapeHtml(market.id)}">
                      ${icon('arrow-right')} Detail
                    </button>
                  </td>
                </tr>
              `,
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

async function openMarketDetail(marketId) {
  openModal({
    title: 'Detail pasar',
    kicker: 'Market profile',
    subtitle: 'Memuat informasi pasar…',
    body: `<div class="table-loading">${'<span class="skeleton skeleton-row"></span>'.repeat(4)}</div>`,
    wide: true,
  });

  try {
    const result = await api(`/markets/${marketId}`);
    const market = result.data;
    const unitStats = market.unitStats ?? [];
    const totalUnits = unitStats.reduce((sum, item) => sum + Number(item.total), 0);
    const available = unitStats.find((item) => item.status === 'available')?.total ?? 0;
    const occupied = unitStats.find((item) => item.status === 'occupied')?.total ?? 0;

    openModal({
      title: market.name,
      kicker: 'Market profile',
      subtitle: `${market.code} · ${market.city ?? 'Kota belum diisi'}`,
      wide: true,
      body: `
        <dl class="detail-list">
          <div class="detail-row"><dt>Status</dt><dd>${statusBadge(market.status)}</dd></div>
          <div class="detail-row"><dt>Alamat</dt><dd>${escapeHtml(market.address ?? '—')}</dd></div>
          <div class="detail-row"><dt>Kota / Provinsi</dt><dd>${escapeHtml([market.city, market.province].filter(Boolean).join(', ') || '—')}</dd></div>
          <div class="detail-row"><dt>Luas area</dt><dd>${market.totalArea ? `${escapeHtml(market.totalArea)} m²` : '—'}</dd></div>
          <div class="detail-row"><dt>Tanggal dibuka</dt><dd>${escapeHtml(formatDate(market.openedAt))}</dd></div>
          <div class="detail-row"><dt>Zona</dt><dd>${formatNumber(market.zones?.length ?? 0)} zona</dd></div>
          <div class="detail-row"><dt>Fasilitas</dt><dd>${formatNumber(market.facilities?.length ?? 0)} fasilitas</dd></div>
        </dl>
        <div class="detail-stats">
          <div class="detail-stat"><strong>${formatNumber(totalUnits)}</strong><span>Total unit</span></div>
          <div class="detail-stat"><strong>${formatNumber(available)}</strong><span>Tersedia</span></div>
          <div class="detail-stat"><strong>${formatNumber(occupied)}</strong><span>Terisi</span></div>
        </div>
      `,
      footer: '<button class="button button-ghost" type="button" data-modal-close>Tutup</button>',
    });
  } catch (error) {
    showToast('Gagal memuat detail pasar', error.message, 'error');
    closeModal();
  }
}

function openCreateMarketModal() {
  const modal = openModal({
    title: 'Tambah pasar',
    kicker: 'Market management',
    subtitle: 'Lengkapi informasi dasar pasar. Kode dan slug dibuat otomatis.',
    body: `
      <form id="create-market-form" novalidate>
        <div class="form-grid">
          <div class="form-field full">
            <label for="market-name">Nama pasar <span>*</span></label>
            <input id="market-name" name="name" type="text" placeholder="Contoh: Pasar Rakyat Sukamaju" required />
          </div>
          <div class="form-field">
            <label for="market-city">Kota</label>
            <input id="market-city" name="city" type="text" placeholder="Bandung" />
          </div>
          <div class="form-field">
            <label for="market-province">Provinsi</label>
            <input id="market-province" name="province" type="text" placeholder="Jawa Barat" />
          </div>
          <div class="form-field full">
            <label for="market-address">Alamat</label>
            <input id="market-address" name="address" type="text" placeholder="Jl. Merdeka No. 10" />
          </div>
          <div class="form-field">
            <label for="market-status">Status awal</label>
            <select id="market-status" name="status">
              <option value="planned">Direncanakan</option>
              <option value="active">Aktif</option>
              <option value="maintenance">Pemeliharaan</option>
            </select>
          </div>
          <div class="form-field">
            <label for="market-area">Luas area (m²)</label>
            <input id="market-area" name="totalArea" type="number" min="0" step="0.01" placeholder="1500" />
          </div>
          <div class="form-field full">
            <label for="market-description">Deskripsi</label>
            <textarea id="market-description" name="description" placeholder="Catatan singkat tentang pasar…"></textarea>
          </div>
        </div>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" id="create-market-submit" type="submit" form="create-market-form">
        ${icon('plus')} Simpan pasar
      </button>
    `,
  });

  const form = modal.querySelector('#create-market-form');
  const submit = modal.querySelector('#create-market-submit');
  const errorBox = document.createElement('p');
  errorBox.className = 'form-error';
  errorBox.hidden = true;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    if (name.length < 2) {
      form.querySelector('#market-name').focus();
      return;
    }

    const payload = { name, status: String(data.get('status') ?? 'planned') };
    for (const key of ['city', 'province', 'address', 'description', 'totalArea']) {
      const value = String(data.get(key) ?? '').trim();
      if (value) payload[key] = value;
    }

    submit.disabled = true;
    submit.innerHTML = `<span class="spinner"></span> Menyimpan…`;

    try {
      await api('/markets', { method: 'POST', body: payload });
      closeModal();
      showToast('Pasar berhasil dibuat', `${name} sudah masuk ke daftar pasar.`);
      if (state.activeView !== 'markets') {
        setView('markets');
      } else {
        await loadMarkets(true);
      }
      void loadOverview(false);
    } catch (error) {
      errorBox.textContent = error.message;
      errorBox.hidden = false;
      if (!errorBox.isConnected) form.append(errorBox);
      submit.disabled = false;
      submit.innerHTML = `${icon('plus')} Simpan pasar`;
    }
  });
}

/* ------------------------------- Merchants ---------------------------- */

async function loadMerchants(force = false) {
  const sequence = ++state.sequences.merchants;
  const filters = state.filters.merchants;

  if (!state.merchants || force) {
    $('#merchants-table').innerHTML = tableLoading(5);
  }
  $('#merchant-count').textContent = 'Memuat…';
  setSpinner('#refresh-merchants', true);

  try {
    const result = await api(
      `/merchants${buildQuery({ page: 1, limit: 100, search: filters.search, status: filters.status })}`,
    );
    if (sequence !== state.sequences.merchants) return;
    state.merchants = result;
    renderMerchants();
  } catch (error) {
    if (sequence !== state.sequences.merchants) return;
    $('#merchant-count').textContent = 'Gagal memuat';
    $('#merchants-table').innerHTML = errorState(error.message, 'data-retry-merchants');
  } finally {
    if (sequence === state.sequences.merchants) setSpinner('#refresh-merchants', false);
  }
}

function renderMerchants() {
  const result = state.merchants;
  if (!result) return;
  const rows = result.data ?? [];
  const total = Number(result.meta?.total ?? rows.length);
  $('#merchant-count').textContent = `${formatNumber(total)} pedagang`;

  if (!rows.length) {
    $('#merchants-table').innerHTML = emptyState(
      'Tidak ada pedagang ditemukan',
      state.filters.merchants.search || state.filters.merchants.status
        ? 'Coba ubah kata kunci atau filter status.'
        : 'Pedagang yang mendaftar melalui aplikasi akan tampil di sini.',
    );
    return;
  }

  $('#merchants-table').innerHTML = `
    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr>
            <th>Pedagang</th>
            <th>Kontak</th>
            <th>Kategori</th>
            <th>Status</th>
            <th>Terdaftar</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (merchant) => `
                <tr>
                  <td>
                    <div class="name-cell">
                      <span class="name-avatar" data-tone="blue">${escapeHtml(initials(merchant.businessName))}</span>
                      <span>
                        <span class="cell-main">${escapeHtml(merchant.businessName)}</span>
                        <span class="cell-sub"><span class="cell-code">${escapeHtml(merchant.code)}</span></span>
                      </span>
                    </div>
                  </td>
                  <td>
                    <span class="cell-main">${escapeHtml(merchant.email ?? '—')}</span>
                    <span class="cell-sub">${escapeHtml(merchant.phone ?? 'Telepon belum diisi')}</span>
                  </td>
                  <td>${escapeHtml(merchant.categoryName ?? '—')}</td>
                  <td>${statusBadge(merchant.status)}</td>
                  <td class="cell-muted cell-nowrap">${escapeHtml(formatDate(merchant.createdAt))}</td>
                  <td>${merchantAction(merchant)}</td>
                </tr>
              `,
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function openVerifyModal(merchantId, merchantName) {
  const modal = openModal({
    title: 'Verifikasi pedagang',
    kicker: 'Merchant review',
    subtitle: `Tinjau pengajuan ${merchantName}.`,
    body: `
      <form id="verify-merchant-form">
        <div class="verify-choice">
          <label class="verify-option">
            <input type="radio" name="status" value="verified" checked />
            <span class="verify-radio"></span>
            <span>
              <strong>Setujui</strong>
              <small>Pedagang dapat mulai berjualan di ekosistem.</small>
            </span>
          </label>
          <label class="verify-option">
            <input type="radio" name="status" value="rejected" />
            <span class="verify-radio"></span>
            <span>
              <strong>Tolak</strong>
              <small>Berikan catatan agar pedagang dapat memperbaiki data.</small>
            </span>
          </label>
        </div>
        <div class="form-field">
          <label for="verify-note">Catatan</label>
          <textarea id="verify-note" name="note" placeholder="Catatan verifikasi (opsional)…"></textarea>
          <p class="form-hint">Catatan akan tersimpan pada riwayat status pedagang.</p>
        </div>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" id="verify-merchant-submit" type="submit" form="verify-merchant-form">
        ${icon('check')} Simpan keputusan
      </button>
    `,
  });

  const form = modal.querySelector('#verify-merchant-form');
  const submit = modal.querySelector('#verify-merchant-submit');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const status = String(data.get('status') ?? 'verified');
    const note = String(data.get('note') ?? '').trim();

    submit.disabled = true;
    submit.innerHTML = `<span class="spinner"></span> Memproses…`;

    try {
      await api(`/merchants/${merchantId}/verify`, {
        method: 'POST',
        body: { status, ...(note ? { note } : {}) },
      });
      closeModal();
      showToast(
        status === 'verified' ? 'Pedagang terverifikasi' : 'Pengajuan ditolak',
        status === 'verified'
          ? `${merchantName} sekarang berstatus terverifikasi.`
          : `${merchantName} menerima catatan penolakan.`,
      );
      await loadMerchants(true);
      void loadOverview(false);
    } catch (error) {
      showToast('Verifikasi gagal', error.message, 'error');
      submit.disabled = false;
      submit.innerHTML = `${icon('check')} Simpan keputusan`;
    }
  });
}

/* -------------------------------- Products ---------------------------- */

async function loadProducts(force = false) {
  const sequence = ++state.sequences.products;
  const filters = state.filters.products;

  if (!state.products || force) {
    $('#products-table').innerHTML = tableLoading(5);
  }
  $('#product-count').textContent = 'Memuat…';
  setSpinner('#refresh-products', true);

  try {
    const result = await api(
      `/catalog/products${buildQuery({ page: 1, limit: 100, search: filters.search, status: filters.status })}`,
    );
    if (sequence !== state.sequences.products) return;
    state.products = result;
    renderProducts();
  } catch (error) {
    if (sequence !== state.sequences.products) return;
    $('#product-count').textContent = 'Gagal memuat';
    $('#products-table').innerHTML = errorState(error.message, 'data-retry-products');
  } finally {
    if (sequence === state.sequences.products) setSpinner('#refresh-products', false);
  }
}

function renderProducts() {
  const result = state.products;
  if (!result) return;
  const rows = result.data ?? [];
  const total = Number(result.meta?.total ?? rows.length);
  const active = rows.filter((row) => row.status === 'active').length;
  $('#product-count').textContent = `${formatNumber(total)} produk`;
  const badge = $('#product-active-badge');
  badge.textContent = `${formatNumber(active)} produk aktif di halaman ini`;
  badge.hidden = !rows.length;

  if (!rows.length) {
    $('#products-table').innerHTML = emptyState(
      'Tidak ada produk ditemukan',
      state.filters.products.search || state.filters.products.status
        ? 'Coba ubah kata kunci atau filter status.'
        : 'Produk yang ditambahkan pedagang akan tampil di sini.',
    );
    return;
  }

  $('#products-table').innerHTML = `
    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr>
            <th>Produk</th>
            <th>Pedagang</th>
            <th>Kategori</th>
            <th>Harga</th>
            <th>Status</th>
            <th>Dibuat</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (product) => `
                <tr>
                  <td>
                    <div class="name-cell">
                      <span class="name-avatar" data-tone="gold">${escapeHtml(initials(product.name))}</span>
                      <span>
                        <span class="cell-main">${escapeHtml(product.name)}</span>
                        <span class="cell-sub">${escapeHtml(product.slug)}</span>
                      </span>
                    </div>
                  </td>
                  <td>${escapeHtml(product.merchantName ?? '—')}</td>
                  <td>${escapeHtml(product.categoryName ?? '—')}</td>
                  <td class="money">${escapeHtml(formatMoney(product.basePrice, product.currency))}</td>
                  <td>${statusBadge(product.status)}</td>
                  <td class="cell-muted cell-nowrap">${escapeHtml(formatDate(product.createdAt))}</td>
                  <td>
                    <button class="action-link" type="button" data-product-detail="${escapeHtml(product.id)}">
                      ${icon('arrow-right')} Detail
                    </button>
                  </td>
                </tr>
              `,
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

async function openProductDetail(productId) {
  openModal({
    title: 'Detail produk',
    kicker: 'Catalog item',
    subtitle: 'Memuat informasi produk…',
    body: `<div class="table-loading">${'<span class="skeleton skeleton-row"></span>'.repeat(4)}</div>`,
    wide: true,
  });

  try {
    const result = await api(`/catalog/products/${productId}`);
    const product = result.data;
    const variants = product.variants ?? [];
    const skus = product.skus ?? [];
    const images = product.images ?? [];

    const variantHtml = variants.length
      ? variants
          .map(
            (variant) => `
              <div class="detail-row">
                <dt>${escapeHtml(variant.name)}</dt>
                <dd>${variant.price ? escapeHtml(formatMoney(variant.price, product.currency)) : 'Mengikuti harga dasar'} · ${escapeHtml(variant.code ?? 'tanpa kode')}</dd>
              </div>
            `,
          )
          .join('')
      : '<div class="detail-row"><dt>Varian</dt><dd>Belum ada varian</dd></div>';

    const skuHtml = skus.length
      ? skus
          .map(
            (sku) => `
              <div class="detail-row">
                <dt><span class="cell-code">${escapeHtml(sku.skuCode)}</span></dt>
                <dd>${escapeHtml(formatMoney(sku.price, product.currency))} · ${escapeHtml(statusLabel(sku.status))}</dd>
              </div>
            `,
          )
          .join('')
      : '<div class="detail-row"><dt>SKU</dt><dd>Belum ada SKU</dd></div>';

    openModal({
      title: product.name,
      kicker: 'Catalog item',
      subtitle: `${product.merchantName ?? 'Merchant'} · ${product.categoryName ?? 'Tanpa kategori'}`,
      wide: true,
      body: `
        <dl class="detail-list">
          <div class="detail-row"><dt>Status</dt><dd>${statusBadge(product.status)}</dd></div>
          <div class="detail-row"><dt>Harga dasar</dt><dd class="money">${escapeHtml(formatMoney(product.basePrice, product.currency))}</dd></div>
          <div class="detail-row"><dt>Brand</dt><dd>${escapeHtml(product.brandName ?? '—')}</dd></div>
          <div class="detail-row"><dt>Berat</dt><dd>${product.weightGram ? `${formatNumber(product.weightGram)} gram` : '—'}</dd></div>
          <div class="detail-row"><dt>Deskripsi</dt><dd>${escapeHtml(product.shortDescription ?? '—')}</dd></div>
          <div class="detail-row"><dt>Dibuat</dt><dd>${escapeHtml(formatDateTime(product.createdAt))}</dd></div>
        </dl>
        <div class="detail-stats">
          <div class="detail-stat"><strong>${formatNumber(variants.length)}</strong><span>Varian</span></div>
          <div class="detail-stat"><strong>${formatNumber(skus.length)}</strong><span>SKU</span></div>
          <div class="detail-stat"><strong>${formatNumber(images.length)}</strong><span>Gambar</span></div>
        </div>
        <div class="detail-list" style="margin-top:14px">
          ${variantHtml}
          ${skuHtml}
        </div>
      `,
      footer: '<button class="button button-ghost" type="button" data-modal-close>Tutup</button>',
    });
  } catch (error) {
    showToast('Gagal memuat detail produk', error.message, 'error');
    closeModal();
  }
}

/* ------------------------------- Commerce ----------------------------- */

async function loadCommerce(force = false) {
  const sequence = ++state.sequences.commerce;
  const filters = state.filters.commerce;

  if (!state.commerce || force) {
    $('#storefronts-table').innerHTML = tableLoading(4);
  }
  $('#storefront-count').textContent = 'Memuat...';
  setSpinner('#refresh-commerce', true);

  try {
    const [storefronts, channels] = await Promise.all([
      api(
        `/commerce/storefronts${buildQuery({
          page: 1,
          limit: 100,
          search: filters.search,
          status: filters.status,
        })}`,
      ),
      api('/commerce/channels?limit=100'),
    ]);
    if (sequence !== state.sequences.commerce) return;
    state.commerce = { storefronts, channels };
    renderCommerce();
  } catch (error) {
    if (sequence !== state.sequences.commerce) return;
    $('#storefront-count').textContent = 'Gagal memuat';
    $('#storefronts-table').innerHTML = errorState(error.message, 'data-retry-commerce');
    $('#channels-table').innerHTML = errorState(error.message, 'data-retry-commerce');
  } finally {
    if (sequence === state.sequences.commerce) setSpinner('#refresh-commerce', false);
  }
}

function renderCommerce() {
  const data = state.commerce;
  if (!data) return;

  const storefronts = data.storefronts.data ?? [];
  const channels = data.channels.data ?? [];
  const totalStorefronts = Number(data.storefronts.meta?.total ?? storefronts.length);
  const totalChannels = Number(data.channels.meta?.total ?? channels.length);
  const publishedCount = storefronts.filter((row) => row.status === 'published').length;

  $('#storefront-count').textContent = `${formatNumber(totalStorefronts)} storefront - ${formatNumber(publishedCount)} publik`;
  const channelBadge = $('#channel-count-badge');
  channelBadge.textContent = `${formatNumber(totalChannels)} kanal`;
  channelBadge.hidden = false;

  if (!storefronts.length) {
    $('#storefronts-table').innerHTML = emptyState(
      'Belum ada storefront',
      state.filters.commerce.search || state.filters.commerce.status
        ? 'Coba ubah kata kunci atau filter status.'
        : 'Storefront dibuat oleh pedagang melalui API commerce. Data akan muncul di sini setelah tersedia.',
    );
  } else {
    $('#storefronts-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Storefront</th>
              <th>Pedagang</th>
              <th>Kanal</th>
              <th>Produk</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${storefronts
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="name-cell">
                        <span class="name-avatar">${escapeHtml(initials(row.name))}</span>
                        <span>
                          <span class="cell-main">${escapeHtml(row.name)}</span>
                          <span class="cell-sub"><span class="cell-code">/${escapeHtml(row.slug)}</span></span>
                        </span>
                      </div>
                    </td>
                    <td>
                      <span class="cell-main">${escapeHtml(row.merchantName ?? '-')}</span>
                      <span class="cell-sub">${escapeHtml(row.storeName ?? 'Tanpa toko fisik')}</span>
                    </td>
                    <td class="cell-muted">${escapeHtml(row.salesChannelName ?? 'Website')}</td>
                    <td class="cell-nowrap">${formatNumber(row.productCount ?? 0)}</td>
                    <td>${statusBadge(row.status)}</td>
                    <td>
                      <div class="row-actions">
                        <button class="action-link" type="button" data-storefront-detail="${escapeHtml(row.id)}">
                          ${icon('arrow-right')} Detail
                        </button>
                        ${
                          state.canWriteCommerce
                            ? `<button
                                class="action-link"
                                type="button"
                                data-storefront-status="${escapeHtml(row.id)}"
                                data-next-status="${row.status === 'published' ? 'inactive' : 'published'}"
                                data-storefront-name="${escapeHtml(row.name)}"
                              >
                                ${row.status === 'published' ? 'Nonaktifkan' : 'Publikasikan'}
                              </button>`
                            : ''
                        }
                      </div>
                    </td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (!channels.length) {
    $('#channels-table').innerHTML = emptyState(
      'Belum ada kanal',
      'Tambahkan kanal penjualan untuk menghubungkan storefront ke marketplace.',
      '<button class="button button-ghost empty-action" type="button" data-create-channel>Tambah kanal</button>',
    );
  } else {
    $('#channels-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Kanal</th>
              <th>Tipe</th>
              <th>Status</th>
              <th>Urutan</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${channels
              .map(
                (channel) => `
                  <tr>
                    <td>
                      <span class="cell-main">${escapeHtml(channel.name)}</span>
                      <span class="cell-sub"><span class="cell-code">${escapeHtml(channel.code)}</span></span>
                    </td>
                    <td class="cell-muted">${escapeHtml(channel.type)}</td>
                    <td>${statusBadge(channel.status)}</td>
                    <td class="cell-muted">${formatNumber(channel.sortOrder ?? 0)}</td>
                    <td>
                      ${
                        state.canManageCommerce
                          ? `<button
                              class="action-link"
                              type="button"
                              data-channel-toggle="${escapeHtml(channel.id)}"
                              data-next-status="${channel.status === 'active' ? 'inactive' : 'active'}"
                              data-channel-name="${escapeHtml(channel.name)}"
                            >
                              ${channel.status === 'active' ? 'Nonaktifkan' : 'Aktifkan'}
                            </button>`
                          : '<span class="cell-muted">-</span>'
                      }
                    </td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }
}

async function openStorefrontDetail(storefrontId) {
  openModal({
    title: 'Detail storefront',
    kicker: 'Commerce',
    subtitle: 'Memuat informasi storefront...',
    body: `<div class="table-loading">${'<span class="skeleton skeleton-row"></span>'.repeat(4)}</div>`,
    wide: true,
  });

  try {
    const result = await api(`/commerce/storefronts/${storefrontId}`);
    const storefront = result.data;
    const products = storefront.products ?? [];

    openModal({
      title: storefront.name,
      kicker: 'Storefront',
      subtitle: `/${storefront.slug} - ${storefront.merchant?.businessName ?? 'Pedagang'}`,
      wide: true,
      body: `
        <dl class="detail-list">
          <div class="detail-row"><dt>Status</dt><dd>${statusBadge(storefront.status)}</dd></div>
          <div class="detail-row"><dt>Pedagang</dt><dd>${escapeHtml(storefront.merchant?.businessName ?? '-')}</dd></div>
          <div class="detail-row"><dt>Kanal</dt><dd>${escapeHtml(storefront.salesChannel?.name ?? 'Website')}</dd></div>
          <div class="detail-row"><dt>Toko fisik</dt><dd>${escapeHtml(storefront.store?.name ?? 'Tidak ditautkan')}</dd></div>
          <div class="detail-row"><dt>Mata uang</dt><dd>${escapeHtml(storefront.currency ?? 'IDR')}</dd></div>
          <div class="detail-row"><dt>Publikasi</dt><dd>${escapeHtml(formatDateTime(storefront.publishedAt))}</dd></div>
          <div class="detail-row"><dt>Deskripsi</dt><dd>${escapeHtml(storefront.description ?? '-')}</dd></div>
        </dl>
        <div class="detail-stats">
          <div class="detail-stat"><strong>${formatNumber(products.length)}</strong><span>Produk terdaftar</span></div>
          <div class="detail-stat"><strong>${formatNumber(products.filter((item) => item.isVisible).length)}</strong><span>Produk tampil</span></div>
          <div class="detail-stat"><strong>${formatNumber(products.filter((item) => item.isFeatured).length)}</strong><span>Unggulan</span></div>
        </div>
        <div class="table-host" style="margin-top:18px">
          ${
            products.length
              ? `<div class="table-wrap">
                  <table class="table">
                    <thead><tr><th>Produk</th><th>Harga dasar</th><th>Harga tampil</th><th>Status</th></tr></thead>
                    <tbody>
                      ${products
                        .map(
                          (item) => `
                            <tr>
                              <td>
                                <span class="cell-main">${escapeHtml(item.productName)}</span>
                                <span class="cell-sub">${escapeHtml(item.categoryName ?? 'Tanpa kategori')}</span>
                              </td>
                              <td class="cell-muted">${escapeHtml(formatMoney(item.basePrice, item.currency))}</td>
                              <td class="cell-main">${escapeHtml(formatMoney(item.effectivePrice, item.currency))}</td>
                              <td>${item.isVisible ? '<span class="status status-active">Tampil</span>' : '<span class="status status-inactive">Disembunyikan</span>'}</td>
                            </tr>
                          `,
                        )
                        .join('')}
                    </tbody>
                  </table>
                </div>`
              : '<p class="cell-muted">Belum ada produk di storefront ini.</p>'
          }
        </div>
      `,
      footer: '<button class="button button-ghost" type="button" data-modal-close>Tutup</button>',
    });
  } catch (error) {
    showToast('Gagal memuat storefront', error.message, 'error');
    closeModal();
  }
}

async function updateStorefrontStatus(storefrontId, status, name) {
  try {
    await api(`/commerce/storefronts/${storefrontId}`, {
      method: 'PATCH',
      body: { status },
    });
    showToast(
      status === 'published' ? 'Storefront dipublikasikan' : 'Storefront dinonaktifkan',
      `${name} sekarang berstatus ${statusLabel(status).toLowerCase()}.`,
    );
    await loadCommerce(true);
  } catch (error) {
    showToast('Gagal mengubah storefront', error.message, 'error');
  }
}

async function updateChannelStatus(channelId, status, name) {
  try {
    await api(`/commerce/channels/${channelId}`, {
      method: 'PATCH',
      body: { status },
    });
    showToast(
      status === 'active' ? 'Kanal diaktifkan' : 'Kanal dinonaktifkan',
      `${name} sekarang berstatus ${statusLabel(status).toLowerCase()}.`,
    );
    await loadCommerce(true);
  } catch (error) {
    showToast('Gagal mengubah kanal', error.message, 'error');
  }
}

function openCreateChannelModal() {
  const modal = openModal({
    title: 'Tambah kanal penjualan',
    kicker: 'Omnichannel',
    subtitle: 'Kanal digunakan storefront untuk menandai asal penjualan.',
    body: `
      <form id="create-channel-form" novalidate>
        <div class="form-grid">
          <div class="form-field full">
            <label for="channel-name">Nama kanal <span>*</span></label>
            <input id="channel-name" name="name" type="text" placeholder="Contoh: Tokopedia" required />
          </div>
          <div class="form-field">
            <label for="channel-code">Kode</label>
            <input id="channel-code" name="code" type="text" placeholder="tokopedia" />
          </div>
          <div class="form-field">
            <label for="channel-type">Tipe</label>
            <select id="channel-type" name="type">
              <option value="marketplace">Marketplace</option>
              <option value="web">Website</option>
              <option value="social">Social commerce</option>
              <option value="pos">Point of sale</option>
              <option value="other">Lainnya</option>
            </select>
          </div>
          <div class="form-field full">
            <label for="channel-description">Deskripsi</label>
            <textarea id="channel-description" name="description" placeholder="Catatan singkat tentang kanal..."></textarea>
          </div>
          <div class="form-field">
            <label for="channel-sort">Urutan</label>
            <input id="channel-sort" name="sortOrder" type="number" min="0" step="1" value="50" />
          </div>
        </div>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" id="create-channel-submit" type="submit" form="create-channel-form">
        ${icon('plus')} Simpan kanal
      </button>
    `,
  });

  const form = modal.querySelector('#create-channel-form');
  const submit = modal.querySelector('#create-channel-submit');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    if (name.length < 2) {
      form.querySelector('#channel-name').focus();
      return;
    }

    const payload = {
      name,
      type: String(data.get('type') ?? 'marketplace'),
      sortOrder: Number(data.get('sortOrder') ?? 50),
    };
    const code = String(data.get('code') ?? '').trim();
    const description = String(data.get('description') ?? '').trim();
    if (code) payload.code = code;
    if (description) payload.description = description;

    submit.disabled = true;
    submit.innerHTML = `<span class="spinner"></span> Menyimpan...`;

    try {
      await api('/commerce/channels', { method: 'POST', body: payload });
      closeModal();
      showToast('Kanal berhasil dibuat', `${name} siap dipakai storefront.`);
      await loadCommerce(true);
    } catch (error) {
      showToast('Gagal membuat kanal', error.message, 'error');
    } finally {
      submit.disabled = false;
      submit.innerHTML = `${icon('plus')} Simpan kanal`;
    }
  });
}

/* ------------------------------- Pesanan ------------------------------ */

const ORDER_ACTIONS = {
  pending: { status: 'confirmed', label: 'Konfirmasi' },
  confirmed: { status: 'processing', label: 'Proses' },
  processing: { status: 'completed', label: 'Selesaikan' },
};

const CANCELLABLE_ORDER_STATUSES = ['pending', 'confirmed', 'processing'];

const RETURN_ACTIONS = {
  requested: [
    { status: 'approved', label: 'Setujui' },
    { status: 'rejected', label: 'Tolak' },
    { status: 'cancelled', label: 'Batalkan' },
  ],
  approved: [
    { status: 'received', label: 'Barang diterima' },
    { status: 'cancelled', label: 'Batalkan' },
  ],
  received: [{ status: 'completed', label: 'Selesaikan retur' }],
};

const TRANSACTION_TYPE_LABELS = {
  sale: 'Penjualan',
  cancellation: 'Pembatalan',
  return: 'Retur',
};

function detailRow(label, value) {
  return `<div class="detail-row"><dt>${escapeHtml(label)}</dt><dd>${value}</dd></div>`;
}

async function loadOrders(force = false) {
  const sequence = ++state.sequences.orders;
  const filters = state.filters.orders;

  if (!state.orders || force) {
    $('#orders-table').innerHTML = tableLoading(5);
    $('#returns-table').innerHTML = tableLoading(3);
    $('#transactions-table').innerHTML = tableLoading(4);
  }
  $('#order-count').textContent = 'Memuat...';
  setSpinner('#refresh-orders', true);

  try {
    const [orders, returns, transactions] = await Promise.all([
      api(
        `/commerce/orders${buildQuery({
          page: 1,
          limit: 100,
          search: filters.search,
          status: filters.status,
        })}`,
      ),
      api('/commerce/returns?page=1&limit=100'),
      api('/commerce/transactions?page=1&limit=100'),
    ]);
    if (sequence !== state.sequences.orders) return;
    state.orders = { orders, returns, transactions };
    renderOrders();
  } catch (error) {
    if (sequence !== state.sequences.orders) return;
    $('#order-count').textContent = 'Gagal memuat';
    $('#orders-table').innerHTML = errorState(error.message, 'data-retry-orders');
    $('#returns-table').innerHTML = errorState(error.message, 'data-retry-orders');
    $('#transactions-table').innerHTML = errorState(error.message, 'data-retry-orders');
  } finally {
    if (sequence === state.sequences.orders) setSpinner('#refresh-orders', false);
  }
}

function renderOrders() {
  const data = state.orders;
  if (!data) return;

  const orders = data.orders.data ?? [];
  const returns = data.returns.data ?? [];
  const transactions = data.transactions.data ?? [];
  const totalOrders = Number(data.orders.meta?.total ?? orders.length);
  const completed = orders.filter((row) => row.status === 'completed').length;
  const totalReturns = Number(data.returns.meta?.total ?? returns.length);
  const totalTransactions = Number(data.transactions.meta?.total ?? transactions.length);

  $('#order-count').textContent = `${formatNumber(totalOrders)} pesanan`;
  const completedBadge = $('#order-completed-badge');
  if (completedBadge) {
    completedBadge.hidden = orders.length === 0;
    completedBadge.textContent = `${formatNumber(completed)} selesai`;
  }
  const returnBadge = $('#return-count-badge');
  if (returnBadge) {
    returnBadge.hidden = returns.length === 0;
    returnBadge.textContent = `${formatNumber(totalReturns)} retur`;
  }
  const transactionBadge = $('#transaction-count-badge');
  if (transactionBadge) {
    transactionBadge.hidden = transactions.length === 0;
    transactionBadge.textContent = `${formatNumber(totalTransactions)} transaksi`;
  }

  if (!orders.length) {
    $('#orders-table').innerHTML = emptyState(
      'Belum ada pesanan',
      state.filters.orders.search || state.filters.orders.status
        ? 'Coba ubah kata kunci atau filter status.'
        : 'Pesanan muncul setelah checkout pelanggan dikonversi menjadi order.',
    );
  } else {
    $('#orders-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Pesanan</th>
              <th>Pelanggan</th>
              <th>Pedagang</th>
              <th>Status</th>
              <th>Total</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${orders
              .map((row) => {
                const next = ORDER_ACTIONS[row.status];
                const canCancel = CANCELLABLE_ORDER_STATUSES.includes(row.status);
                return `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.orderNumber)}</div>
                      <div class="cell-muted">${escapeHtml(formatDateTime(row.placedAt))}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.customerName ?? row.contactName ?? '-')}</div>
                      <div class="cell-muted">${escapeHtml(row.contactPhone ?? '')}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.merchantName ?? '-')}</div>
                      <div class="cell-muted">${escapeHtml(row.storefrontName ?? '-')}</div>
                    </td>
                    <td>${statusBadge(row.status)}</td>
                    <td>
                      <div class="cell-title">${escapeHtml(formatMoney(row.grandTotal, row.currency))}</div>
                      <div class="cell-muted">${formatNumber(row.itemCount)} item</div>
                    </td>
                    <td>
                      <div class="row-actions">
                        <button class="action-link" type="button" data-order-detail="${escapeHtml(row.id)}">
                          ${icon('arrow-right')} Detail
                        </button>
                        ${
                          state.canWriteCommerce && next
                            ? `<button
                                class="action-link"
                                type="button"
                                data-order-status="${escapeHtml(row.id)}"
                                data-next-status="${next.status}"
                                data-order-number="${escapeHtml(row.orderNumber)}"
                              >${escapeHtml(next.label)}</button>`
                            : ''
                        }
                        ${
                          state.canWriteCommerce && canCancel
                            ? `<button
                                class="action-link"
                                type="button"
                                data-order-cancel="${escapeHtml(row.id)}"
                                data-order-number="${escapeHtml(row.orderNumber)}"
                              >Batalkan</button>`
                            : ''
                        }
                      </div>
                    </td>
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (!returns.length) {
    $('#returns-table').innerHTML = emptyState(
      'Belum ada retur',
      'Pengajuan retur dari pesanan yang sudah selesai akan tampil di sini.',
    );
  } else {
    $('#returns-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Retur</th>
              <th>Pesanan</th>
              <th>Pelanggan</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${returns
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.returnNumber)}</div>
                      <div class="cell-muted">${escapeHtml(formatDateTime(row.requestedAt))}</div>
                    </td>
                    <td>${escapeHtml(row.orderNumber)}</td>
                    <td>${escapeHtml(row.customerName ?? '-')}</td>
                    <td>${statusBadge(row.status)}</td>
                    <td>
                      <button class="action-link" type="button" data-return-detail="${escapeHtml(row.id)}">
                        ${icon('arrow-right')} Detail
                      </button>
                    </td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (!transactions.length) {
    $('#transactions-table').innerHTML = emptyState(
      'Belum ada transaksi',
      'Ledger penjualan mencatat nilai order, pembatalan, dan retur.',
    );
  } else {
    $('#transactions-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Transaksi</th>
              <th>Pesanan</th>
              <th>Pedagang</th>
              <th>Tipe</th>
              <th>Nominal</th>
            </tr>
          </thead>
          <tbody>
            ${transactions
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.transactionNumber)}</div>
                      <div class="cell-muted">${escapeHtml(formatDateTime(row.occurredAt))}</div>
                    </td>
                    <td>${escapeHtml(row.orderNumber)}</td>
                    <td>${escapeHtml(row.merchantName ?? '-')}</td>
                    <td>${escapeHtml(TRANSACTION_TYPE_LABELS[row.type] ?? row.type)}</td>
                    <td>${escapeHtml(formatMoney(row.amount, row.currency))}</td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }
}

/* ------------------------------- Payments ----------------------------- */

const PAYMENT_METHOD_TYPE_LABELS = {
  qris: 'QRIS',
  ewallet: 'E-wallet',
  bank_transfer: 'Transfer bank',
  virtual_account: 'Virtual account',
  credit_card: 'Kartu kredit',
  cash: 'Tunai',
  other: 'Lainnya',
};

const PAYMENT_EVENT_LABELS = {
  created: 'Dibuat',
  authorized: 'Diotorisasi',
  paid: 'Lunas',
  failed: 'Gagal',
  expired: 'Kedaluwarsa',
  cancelled: 'Dibatalkan',
  refund: 'Refund',
  settlement: 'Settlement',
  callback: 'Callback',
  other: 'Lainnya',
};

const REFUND_NEXT_ACTIONS = {
  requested: [
    ['approved', 'Setujui'],
    ['rejected', 'Tolak'],
    ['cancelled', 'Batalkan'],
  ],
  approved: [
    ['processing', 'Proses'],
    ['cancelled', 'Batalkan'],
  ],
  processing: [
    ['completed', 'Selesaikan'],
    ['failed', 'Tandai gagal'],
  ],
  failed: [
    ['processing', 'Proses ulang'],
    ['cancelled', 'Batalkan'],
  ],
};

const SETTLEMENT_NEXT_ACTIONS = {
  draft: [
    ['pending', 'Ajukan'],
    ['cancelled', 'Batalkan'],
  ],
  pending: [
    ['processing', 'Proses'],
    ['cancelled', 'Batalkan'],
  ],
  processing: [
    ['completed', 'Selesaikan'],
    ['cancelled', 'Batalkan'],
  ],
};

function dateTimeLocalValue(value) {
  const date = value ? new Date(value) : new Date();
  const pad = (number) => String(number).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

async function loadPayments(force = false) {
  const sequence = ++state.sequences.payments;
  const filters = state.filters.payments;

  if (!state.payments || force) {
    $('#payments-table').innerHTML = tableLoading(5);
    $('#refunds-table').innerHTML = tableLoading(3);
    $('#settlements-table').innerHTML = tableLoading(3);
    $('#reconciliations-table').innerHTML = tableLoading(3);
    $('#payment-methods-table').innerHTML = tableLoading(3);
  }
  $('#payment-count').textContent = 'Memuat...';
  setSpinner('#refresh-payments', true);

  try {
    const [payments, refunds, settlements, reconciliations, methods, providers] =
      await Promise.all([
        api(
          `/payments${buildQuery({
            page: 1,
            limit: 100,
            search: filters.search,
            status: filters.status,
          })}`,
        ),
        api('/payments/refunds?page=1&limit=100'),
        api('/payments/settlements?page=1&limit=100'),
        state.canManagePayments
          ? api('/payments/reconciliations?page=1&limit=100')
          : Promise.resolve({ data: [], meta: { total: 0 } }),
        api('/payments/methods?page=1&limit=100'),
        api('/payments/providers?page=1&limit=100'),
      ]);
    if (sequence !== state.sequences.payments) return;
    state.payments = {
      payments,
      refunds,
      settlements,
      reconciliations,
      methods,
      providers,
    };
    renderPayments();
  } catch (error) {
    if (sequence !== state.sequences.payments) return;
    $('#payment-count').textContent = 'Gagal memuat';
    for (const selector of [
      '#payments-table',
      '#refunds-table',
      '#settlements-table',
      '#reconciliations-table',
      '#payment-methods-table',
    ]) {
      $(selector).innerHTML = errorState(error.message, 'data-retry-payments');
    }
  } finally {
    if (sequence === state.sequences.payments) setSpinner('#refresh-payments', false);
  }
}

function renderPayments() {
  const data = state.payments;
  if (!data) return;

  const payments = data.payments.data ?? [];
  const refunds = data.refunds.data ?? [];
  const settlements = data.settlements.data ?? [];
  const reconciliations = data.reconciliations.data ?? [];
  const methods = data.methods.data ?? [];
  const totalPayments = Number(data.payments.meta?.total ?? payments.length);
  const paidCount = payments.filter((row) => row.status === 'paid').length;

  $('#payment-count').textContent = `${formatNumber(totalPayments)} pembayaran`;
  const paidBadge = $('#payment-paid-badge');
  if (paidBadge) {
    paidBadge.hidden = payments.length === 0;
    paidBadge.textContent = `${formatNumber(paidCount)} lunas`;
  }
  const setBadge = (selector, count, label) => {
    const badge = $(selector);
    if (badge) {
      badge.hidden = count === 0;
      badge.textContent = `${formatNumber(count)} ${label}`;
    }
  };
  setBadge('#refund-count-badge', Number(data.refunds.meta?.total ?? refunds.length), 'refund');
  setBadge(
    '#settlement-count-badge',
    Number(data.settlements.meta?.total ?? settlements.length),
    'settlement',
  );
  setBadge(
    '#reconciliation-count-badge',
    Number(data.reconciliations.meta?.total ?? reconciliations.length),
    'rekonsiliasi',
  );
  setBadge(
    '#payment-method-count-badge',
    Number(data.methods.meta?.total ?? methods.length),
    'metode',
  );

  if (!payments.length) {
    $('#payments-table').innerHTML = emptyState(
      'Belum ada pembayaran',
      state.filters.payments.search || state.filters.payments.status
        ? 'Coba ubah kata kunci atau filter status.'
        : 'Pembayaran muncul setelah dibuat dari pesanan.',
    );
  } else {
    $('#payments-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Pembayaran</th>
              <th>Pesanan / pelanggan</th>
              <th>Metode</th>
              <th>Nominal</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${payments
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.paymentNumber)}</div>
                      <div class="cell-muted">${escapeHtml(formatDateTime(row.createdAt))}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.orderNumber)}</div>
                      <div class="cell-muted">${escapeHtml(row.customerName ?? row.merchantName ?? '-')}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.methodName ?? '-')}</div>
                      <div class="cell-muted">${escapeHtml(row.providerName ?? '-')}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(formatMoney(row.amount, row.currency))}</div>
                      <div class="cell-muted">Biaya ${escapeHtml(formatMoney(row.feeAmount, row.currency))}</div>
                    </td>
                    <td>${statusBadge(row.status)}</td>
                    <td>
                      <div class="row-actions">
                        <button class="action-link" type="button" data-payment-detail="${escapeHtml(row.id)}">
                          ${icon('arrow-right')} Detail
                        </button>
                        ${
                          state.canWritePayments && ['pending', 'authorized'].includes(row.status)
                            ? `<button class="action-link" type="button" data-payment-confirm="${escapeHtml(row.id)}" data-payment-number="${escapeHtml(row.paymentNumber)}">Lunas</button>`
                            : ''
                        }
                      </div>
                    </td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (!refunds.length) {
    $('#refunds-table').innerHTML = emptyState(
      'Belum ada refund',
      'Refund untuk pembayaran lunas akan tampil di sini.',
    );
  } else {
    $('#refunds-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Refund</th><th>Pembayaran</th><th>Pedagang</th><th>Nominal</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${refunds
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.refundNumber)}</div>
                      <div class="cell-muted">${escapeHtml(formatDateTime(row.requestedAt))}</div>
                    </td>
                    <td>${escapeHtml(row.paymentNumber)}</td>
                    <td>${escapeHtml(row.merchantName ?? '-')}</td>
                    <td>${escapeHtml(formatMoney(row.amount, row.currency))}</td>
                    <td>${statusBadge(row.status)}</td>
                    <td>
                      <button class="action-link" type="button" data-refund-detail="${escapeHtml(row.id)}">
                        ${icon('arrow-right')} Detail
                      </button>
                    </td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (!settlements.length) {
    $('#settlements-table').innerHTML = emptyState(
      'Belum ada settlement',
      'Settlement dibuat dari pembayaran lunas pada periode tertentu.',
    );
  } else {
    $('#settlements-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Settlement</th><th>Pedagang</th><th>Periode</th><th>Net</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${settlements
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.settlementNumber)}</div>
                      <div class="cell-muted">${formatNumber(row.paymentCount)} pembayaran</div>
                    </td>
                    <td>${escapeHtml(row.merchantName ?? '-')}</td>
                    <td>${escapeHtml(formatDate(row.periodStart))} - ${escapeHtml(formatDate(row.periodEnd))}</td>
                    <td>${escapeHtml(formatMoney(row.netAmount, row.currency))}</td>
                    <td>${statusBadge(row.status)}</td>
                    <td>
                      <button class="action-link" type="button" data-settlement-detail="${escapeHtml(row.id)}">
                        ${icon('arrow-right')} Detail
                      </button>
                    </td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (state.canManagePayments) {
    if (!reconciliations.length) {
      $('#reconciliations-table').innerHTML = emptyState(
        'Belum ada rekonsiliasi',
        'Buat rekonsiliasi untuk membandingkan pembayaran internal dengan data provider.',
      );
    } else {
      $('#reconciliations-table').innerHTML = `
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Rekonsiliasi</th><th>Provider</th><th>Periode</th><th>Selisih</th><th>Status</th><th>Aksi</th></tr></thead>
            <tbody>
              ${reconciliations
                .map(
                  (row) => `
                    <tr>
                      <td>
                        <div class="cell-title">${escapeHtml(row.reconciliationNumber)}</div>
                        <div class="cell-muted">${escapeHtml(formatDateTime(row.createdAt))}</div>
                      </td>
                      <td>${escapeHtml(row.providerName ?? '-')}</td>
                      <td>${escapeHtml(formatDate(row.periodStart))} - ${escapeHtml(formatDate(row.periodEnd))}</td>
                      <td>${escapeHtml(formatMoney(row.differenceAmount, row.currency))}</td>
                      <td>${statusBadge(row.status)}</td>
                      <td>
                        <button class="action-link" type="button" data-reconciliation-detail="${escapeHtml(row.id)}">
                          ${icon('arrow-right')} Detail
                        </button>
                      </td>
                    </tr>
                  `,
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  if (!methods.length) {
    $('#payment-methods-table').innerHTML = emptyState(
      'Belum ada metode pembayaran',
      'Tambahkan provider dan metode pembayaran untuk mulai menerima pembayaran.',
    );
  } else {
    $('#payment-methods-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Metode</th><th>Provider</th><th>Tipe</th><th>Biaya</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${methods
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.name)}</div>
                      <div class="cell-muted">${escapeHtml(row.code)}</div>
                    </td>
                    <td>${escapeHtml(row.providerName ?? '-')}</td>
                    <td>${escapeHtml(PAYMENT_METHOD_TYPE_LABELS[row.type] ?? row.type)}</td>
                    <td>
                      <div class="cell-title">${escapeHtml(formatMoney(row.feeFlat, 'IDR'))}</div>
                      <div class="cell-muted">${escapeHtml(String(row.feePercent ?? '0'))}%</div>
                    </td>
                    <td>${statusBadge(row.status)}</td>
                    <td>
                      ${
                        state.canManagePayments
                          ? `<button class="action-link" type="button" data-payment-method-toggle="${escapeHtml(row.id)}" data-next-status="${row.status === 'active' ? 'inactive' : 'active'}" data-method-name="${escapeHtml(row.name)}">${row.status === 'active' ? 'Nonaktifkan' : 'Aktifkan'}</button>`
                          : '<span class="cell-muted">-</span>'
                      }
                    </td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }
}

function paymentActionButtons(payment) {
  if (!state.canWritePayments) return '';
  const actions = [];
  if (['pending', 'authorized'].includes(payment.status)) {
    actions.push(
      `<button class="button button-primary" type="button" data-payment-confirm="${escapeHtml(payment.id)}" data-payment-number="${escapeHtml(payment.paymentNumber)}">Tandai lunas</button>`,
    );
    actions.push(
      `<button class="button button-ghost" type="button" data-payment-cancel="${escapeHtml(payment.id)}" data-payment-number="${escapeHtml(payment.paymentNumber)}">Batalkan</button>`,
    );
  }
  if (['failed', 'expired', 'cancelled'].includes(payment.status)) {
    actions.push(
      `<button class="button button-primary" type="button" data-payment-retry="${escapeHtml(payment.id)}" data-payment-number="${escapeHtml(payment.paymentNumber)}">Coba lagi</button>`,
    );
  }
  if (['paid', 'partially_refunded'].includes(payment.status)) {
    actions.push(
      `<button class="button button-primary" type="button" data-payment-refund="${escapeHtml(payment.id)}" data-payment-amount="${escapeHtml(payment.amount)}" data-payment-refunded="${escapeHtml(payment.amountRefunded)}" data-payment-currency="${escapeHtml(payment.currency)}">Buat refund</button>`,
    );
  }
  return actions.join('');
}

async function openPaymentDetail(paymentId) {
  openModal({
    title: 'Detail pembayaran',
    kicker: 'Payment',
    subtitle: 'Memuat informasi pembayaran...',
    body: tableLoading(5),
  });

  try {
    const result = await api(`/payments/${paymentId}`);
    const payment = result.data;
    const attempts = payment.attempts ?? [];
    const events = payment.events ?? [];
    const refunds = payment.refunds ?? [];

    const attemptsTable = attempts.length
      ? `
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Percobaan</th><th>Status</th><th>Reference</th><th>Waktu</th></tr></thead>
            <tbody>
              ${attempts
                .map(
                  (row) => `
                    <tr>
                      <td>#${formatNumber(row.attemptNumber)}</td>
                      <td>${statusBadge(row.status)}</td>
                      <td><span class="cell-code">${escapeHtml(row.providerReference ?? '-')}</span></td>
                      <td>${escapeHtml(formatDateTime(row.createdAt))}</td>
                    </tr>
                  `,
                )
                .join('')}
            </tbody>
          </table>
        </div>`
      : '<p class="cell-muted">Belum ada percobaan pembayaran.</p>';

    const eventsBlock = events.length
      ? `<div class="detail-list">${events
          .map(
            (row) =>
              detailRow(
                formatDateTime(row.createdAt),
                `${escapeHtml(PAYMENT_EVENT_LABELS[row.eventType] ?? row.eventType)}${row.note ? ` - ${escapeHtml(row.note)}` : ''}`,
              ),
          )
          .join('')}</div>`
      : '<p class="cell-muted">Belum ada event pembayaran.</p>';

    const refundsBlock = refunds.length
      ? `<div class="detail-list">${refunds
          .map(
            (row) =>
              detailRow(
                row.refundNumber,
                `${statusBadge(row.status)} - ${escapeHtml(formatMoney(row.amount, payment.currency))} - ${escapeHtml(formatDateTime(row.requestedAt))}`,
              ),
          )
          .join('')}</div>`
      : '<p class="cell-muted">Belum ada refund.</p>';

    openModal({
      title: payment.paymentNumber,
      kicker: 'Detail pembayaran',
      subtitle: `${payment.merchantName ?? 'Pedagang'} - ${formatDateTime(payment.createdAt)}`,
      wide: true,
      body: `
        <dl class="detail-list">
          ${detailRow('Status', statusBadge(payment.status))}
          ${detailRow('Pesanan', `${escapeHtml(payment.orderNumber ?? '-')} (${escapeHtml(statusLabel(payment.orderStatus))})`)}
          ${detailRow('Pelanggan', escapeHtml(payment.customerName ?? '-'))}
          ${detailRow('Kontak', `${escapeHtml(payment.customerPhone ?? '-')} ${payment.customerEmail ? `- ${escapeHtml(payment.customerEmail)}` : ''}`)}
          ${detailRow('Metode', `${escapeHtml(payment.methodName ?? '-')} - ${escapeHtml(payment.providerName ?? '-')}`)}
          ${detailRow('Nominal', escapeHtml(formatMoney(payment.amount, payment.currency)))}
          ${detailRow('Biaya / net', `${escapeHtml(formatMoney(payment.feeAmount, payment.currency))} / ${escapeHtml(formatMoney(payment.netAmount, payment.currency))}`)}
          ${detailRow('Dibayar / refund', `${escapeHtml(formatMoney(payment.amountPaid, payment.currency))} / ${escapeHtml(formatMoney(payment.amountRefunded, payment.currency))}`)}
          ${detailRow('Kedaluwarsa', escapeHtml(formatDateTime(payment.expiresAt)))}
          ${detailRow('Reference', escapeHtml(payment.externalReference ?? '-'))}
          ${payment.failureReason ? detailRow('Catatan gagal', escapeHtml(payment.failureReason)) : ''}
        </dl>
        <div class="panel-header" style="margin-top:24px"><div><p class="panel-kicker">Gateway</p><h3>Percobaan pembayaran</h3></div></div>
        ${attemptsTable}
        <div class="panel-header" style="margin-top:24px"><div><p class="panel-kicker">Timeline</p><h3>Event pembayaran</h3></div></div>
        ${eventsBlock}
        <div class="panel-header" style="margin-top:24px"><div><p class="panel-kicker">Refund</p><h3>Refund terkait</h3></div></div>
        ${refundsBlock}
      `,
      footer: `<button class="button button-ghost" type="button" data-modal-close>Tutup</button>${paymentActionButtons(payment)}`,
    });
  } catch (error) {
    showToast('Gagal memuat pembayaran', error.message, 'error');
    closeModal();
  }
}

async function confirmPayment(paymentId, paymentNumber) {
  try {
    await api(`/payments/${paymentId}/confirm`, {
      method: 'POST',
      body: { status: 'succeeded' },
    });
    closeModal();
    showToast('Pembayaran lunas', `${paymentNumber} berhasil dikonfirmasi.`);
    await loadPayments(true);
  } catch (error) {
    showToast('Gagal mengonfirmasi pembayaran', error.message, 'error');
  }
}

async function cancelPayment(paymentId, paymentNumber) {
  try {
    await api(`/payments/${paymentId}/cancel`, {
      method: 'POST',
      body: { note: 'Dibatalkan dari dashboard admin' },
    });
    closeModal();
    showToast('Pembayaran dibatalkan', `${paymentNumber} telah dibatalkan.`);
    await loadPayments(true);
  } catch (error) {
    showToast('Gagal membatalkan pembayaran', error.message, 'error');
  }
}

async function retryPayment(paymentId, paymentNumber) {
  try {
    await api(`/payments/${paymentId}/retry`, { method: 'POST', body: {} });
    closeModal();
    showToast('Percobaan baru dibuat', `${paymentNumber} siap dibayar kembali.`);
    await loadPayments(true);
  } catch (error) {
    showToast('Gagal mengulang pembayaran', error.message, 'error');
  }
}

function openRefundModal(paymentId, amount, refunded, currency) {
  const remaining = Math.max(0, Number(amount) - Number(refunded));
  const modal = openModal({
    title: 'Buat refund',
    kicker: 'Refund',
    subtitle: `Sisa yang dapat direfund ${formatMoney(remaining, currency)}.`,
    body: `
      <form id="payment-refund-form" class="form-grid">
        <label class="field field-span">
          <span>Nominal refund</span>
          <input name="amount" type="number" min="0.01" step="0.01" max="${remaining}" value="${remaining.toFixed(2)}" required />
        </label>
        <label class="field field-span">
          <span>Alasan</span>
          <textarea name="reason" rows="3" maxlength="2000" required placeholder="Jelaskan alasan refund..."></textarea>
        </label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" type="submit" form="payment-refund-form">Ajukan refund</button>
    `,
  });
  const form = modal?.querySelector('#payment-refund-form');
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submit = modal.querySelector('button[type="submit"]');
    const formData = new FormData(form);
    submit.disabled = true;
    try {
      await api(`/payments/${paymentId}/refunds`, {
        method: 'POST',
        body: {
          amount: String(formData.get('amount')),
          reason: String(formData.get('reason')),
        },
      });
      closeModal();
      showToast('Refund diajukan', 'Refund berhasil dibuat dan menunggu persetujuan.');
      await loadPayments(true);
    } catch (error) {
      showToast('Gagal membuat refund', error.message, 'error');
    } finally {
      submit.disabled = false;
    }
  });
}

async function openRefundDetail(refundId) {
  openModal({
    title: 'Detail refund',
    kicker: 'Refund',
    subtitle: 'Memuat informasi refund...',
    body: tableLoading(4),
  });
  try {
    const result = await api(`/payments/refunds/${refundId}`);
    const refund = result.data;
    const nextActions = state.canWritePayments ? (REFUND_NEXT_ACTIONS[refund.status] ?? []) : [];
    openModal({
      title: refund.refundNumber,
      kicker: 'Detail refund',
      subtitle: `${refund.merchantName ?? 'Pedagang'} - ${formatDateTime(refund.requestedAt)}`,
      wide: true,
      body: `
        <dl class="detail-list">
          ${detailRow('Status', statusBadge(refund.status))}
          ${detailRow('Pembayaran', escapeHtml(refund.paymentNumber ?? '-'))}
          ${detailRow('Pesanan', escapeHtml(refund.orderNumber ?? '-'))}
          ${detailRow('Pelanggan', escapeHtml(refund.customerName ?? '-'))}
          ${detailRow('Nominal', escapeHtml(formatMoney(refund.amount, refund.currency)))}
          ${detailRow('Alasan', escapeHtml(refund.reason))}
          ${detailRow('Retur', escapeHtml(refund.returnNumber ?? '-'))}
          ${detailRow('Reference', escapeHtml(refund.externalReference ?? '-'))}
          ${refund.failureReason ? detailRow('Catatan gagal', escapeHtml(refund.failureReason)) : ''}
        </dl>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Tutup</button>
        ${nextActions
          .map(
            ([status, label]) =>
              `<button class="button ${status === 'cancelled' || status === 'rejected' || status === 'failed' ? 'button-ghost' : 'button-primary'}" type="button" data-refund-status="${escapeHtml(refund.id)}" data-next-status="${status}" data-refund-number="${escapeHtml(refund.refundNumber)}">${escapeHtml(label)}</button>`,
          )
          .join('')}
      `,
    });
  } catch (error) {
    showToast('Gagal memuat refund', error.message, 'error');
    closeModal();
  }
}

async function updateRefundStatus(refundId, status, refundNumber) {
  try {
    await api(`/payments/refunds/${refundId}/status`, {
      method: 'PATCH',
      body: { status },
    });
    closeModal();
    showToast('Status refund diperbarui', `${refundNumber} sekarang ${statusLabel(status).toLowerCase()}.`);
    await loadPayments(true);
  } catch (error) {
    showToast('Gagal memperbarui refund', error.message, 'error');
  }
}

async function openSettlementDetail(settlementId) {
  openModal({
    title: 'Detail settlement',
    kicker: 'Settlement',
    subtitle: 'Memuat informasi settlement...',
    body: tableLoading(5),
  });
  try {
    const result = await api(`/payments/settlements/${settlementId}`);
    const settlement = result.data;
    const items = settlement.items ?? [];
    const nextActions = state.canWritePayments
      ? (SETTLEMENT_NEXT_ACTIONS[settlement.status] ?? [])
      : [];
    const itemsTable = items.length
      ? `
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Pembayaran</th><th>Pesanan</th><th>Nominal</th><th>Biaya</th><th>Refund</th><th>Net</th></tr></thead>
            <tbody>
              ${items
                .map(
                  (row) => `
                    <tr>
                      <td>${escapeHtml(row.paymentNumber)}</td>
                      <td>${escapeHtml(row.orderNumber)}</td>
                      <td>${escapeHtml(formatMoney(row.amount, settlement.currency))}</td>
                      <td>${escapeHtml(formatMoney(row.feeAmount, settlement.currency))}</td>
                      <td>${escapeHtml(formatMoney(row.refundAmount, settlement.currency))}</td>
                      <td>${escapeHtml(formatMoney(row.netAmount, settlement.currency))}</td>
                    </tr>
                  `,
                )
                .join('')}
            </tbody>
          </table>
        </div>`
      : '<p class="cell-muted">Tidak ada item settlement.</p>';

    openModal({
      title: settlement.settlementNumber,
      kicker: 'Detail settlement',
      subtitle: `${settlement.merchantName ?? 'Pedagang'} - ${formatDate(settlement.periodStart)} s.d. ${formatDate(settlement.periodEnd)}`,
      wide: true,
      body: `
        <dl class="detail-list">
          ${detailRow('Status', statusBadge(settlement.status))}
          ${detailRow('Pedagang', escapeHtml(settlement.merchantName ?? '-'))}
          ${detailRow('Akun', escapeHtml(settlement.accountName ? `${settlement.accountName} - ${settlement.accountNumber}` : '-'))}
          ${detailRow('Gross / biaya', `${escapeHtml(formatMoney(settlement.grossAmount, settlement.currency))} / ${escapeHtml(formatMoney(settlement.feeAmount, settlement.currency))}`)}
          ${detailRow('Refund', escapeHtml(formatMoney(settlement.refundAmount, settlement.currency)))}
          ${detailRow('Net', escapeHtml(formatMoney(settlement.netAmount, settlement.currency)))}
          ${detailRow('Jumlah pembayaran', formatNumber(settlement.paymentCount))}
          ${settlement.notes ? detailRow('Catatan', escapeHtml(settlement.notes)) : ''}
        </dl>
        <div class="panel-header" style="margin-top:24px"><div><p class="panel-kicker">Rincian</p><h3>Pembayaran dalam settlement</h3></div></div>
        ${itemsTable}
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Tutup</button>
        ${nextActions
          .map(
            ([status, label]) =>
              `<button class="button ${status === 'cancelled' ? 'button-ghost' : 'button-primary'}" type="button" data-settlement-status="${escapeHtml(settlement.id)}" data-next-status="${status}" data-settlement-number="${escapeHtml(settlement.settlementNumber)}">${escapeHtml(label)}</button>`,
          )
          .join('')}
      `,
    });
  } catch (error) {
    showToast('Gagal memuat settlement', error.message, 'error');
    closeModal();
  }
}

async function updateSettlementStatus(settlementId, status, settlementNumber) {
  try {
    await api(`/payments/settlements/${settlementId}/status`, {
      method: 'PATCH',
      body: { status },
    });
    closeModal();
    showToast('Status settlement diperbarui', `${settlementNumber} sekarang ${statusLabel(status).toLowerCase()}.`);
    await loadPayments(true);
  } catch (error) {
    showToast('Gagal memperbarui settlement', error.message, 'error');
  }
}

async function openSettlementCreateModal() {
  let merchants = [];
  try {
    const result = await api('/merchants?page=1&limit=100&status=verified');
    merchants = result.data ?? [];
  } catch (error) {
    showToast('Gagal memuat pedagang', error.message, 'error');
    return;
  }
  if (!merchants.length) {
    showToast('Belum ada pedagang terverifikasi', 'Verifikasi pedagang terlebih dahulu.', 'error');
    return;
  }
  const now = new Date();
  const start = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const modal = openModal({
    title: 'Buat settlement',
    kicker: 'Settlement',
    subtitle: 'Pilih pedagang dan periode pembayaran yang akan disettlekan.',
    body: `
      <form id="settlement-form" class="form-grid">
        <label class="field field-span">
          <span>Pedagang</span>
          <select name="merchantId" required>
            ${merchants.map((row) => `<option value="${escapeHtml(row.id)}">${escapeHtml(row.businessName)}</option>`).join('')}
          </select>
        </label>
        <label class="field">
          <span>Periode mulai</span>
          <input name="periodStart" type="datetime-local" value="${dateTimeLocalValue(start)}" required />
        </label>
        <label class="field">
          <span>Periode akhir</span>
          <input name="periodEnd" type="datetime-local" value="${dateTimeLocalValue(now)}" required />
        </label>
        <label class="field field-span">
          <span>Catatan</span>
          <textarea name="notes" rows="2" maxlength="2000" placeholder="Opsional"></textarea>
        </label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" type="submit" form="settlement-form">Buat settlement</button>
    `,
  });
  const form = modal?.querySelector('#settlement-form');
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submit = modal.querySelector('button[type="submit"]');
    const formData = new FormData(form);
    submit.disabled = true;
    try {
      await api('/payments/settlements', {
        method: 'POST',
        body: {
          merchantId: String(formData.get('merchantId')),
          periodStart: new Date(String(formData.get('periodStart'))).toISOString(),
          periodEnd: new Date(String(formData.get('periodEnd'))).toISOString(),
          notes: String(formData.get('notes') || '') || undefined,
        },
      });
      closeModal();
      showToast('Settlement dibuat', 'Settlement berhasil dibuat sebagai draft.');
      await loadPayments(true);
    } catch (error) {
      showToast('Gagal membuat settlement', error.message, 'error');
    } finally {
      submit.disabled = false;
    }
  });
}

async function openReconciliationCreateModal() {
  const providers = state.payments?.providers?.data ?? [];
  if (!providers.length) {
    showToast('Provider belum tersedia', 'Tambahkan provider pembayaran terlebih dahulu.', 'error');
    return;
  }
  const now = new Date();
  const start = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const modal = openModal({
    title: 'Buat rekonsiliasi',
    kicker: 'Reconciliation',
    subtitle: 'Bandingkan total pembayaran internal dengan laporan provider.',
    body: `
      <form id="reconciliation-form" class="form-grid">
        <label class="field field-span">
          <span>Provider</span>
          <select name="providerId" required>
            ${providers.map((row) => `<option value="${escapeHtml(row.id)}">${escapeHtml(row.name)}</option>`).join('')}
          </select>
        </label>
        <label class="field">
          <span>Periode mulai</span>
          <input name="periodStart" type="datetime-local" value="${dateTimeLocalValue(start)}" required />
        </label>
        <label class="field">
          <span>Periode akhir</span>
          <input name="periodEnd" type="datetime-local" value="${dateTimeLocalValue(now)}" required />
        </label>
        <label class="field field-span">
          <span>Total eksternal (opsional)</span>
          <input name="externalAmount" type="number" min="0" step="0.01" placeholder="Kosongkan untuk memakai total internal" />
        </label>
        <label class="field field-span">
          <span>Catatan</span>
          <textarea name="notes" rows="2" maxlength="2000" placeholder="Opsional"></textarea>
        </label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" type="submit" form="reconciliation-form">Buat rekonsiliasi</button>
    `,
  });
  const form = modal?.querySelector('#reconciliation-form');
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submit = modal.querySelector('button[type="submit"]');
    const formData = new FormData(form);
    const externalAmount = String(formData.get('externalAmount') || '').trim();
    submit.disabled = true;
    try {
      await api('/payments/reconciliations', {
        method: 'POST',
        body: {
          providerId: String(formData.get('providerId')),
          periodStart: new Date(String(formData.get('periodStart'))).toISOString(),
          periodEnd: new Date(String(formData.get('periodEnd'))).toISOString(),
          externalAmount: externalAmount || undefined,
          notes: String(formData.get('notes') || '') || undefined,
        },
      });
      closeModal();
      showToast('Rekonsiliasi dibuat', 'Rekonsiliasi berhasil dijalankan.');
      await loadPayments(true);
    } catch (error) {
      showToast('Gagal membuat rekonsiliasi', error.message, 'error');
    } finally {
      submit.disabled = false;
    }
  });
}

async function openReconciliationDetail(reconciliationId) {
  openModal({
    title: 'Detail rekonsiliasi',
    kicker: 'Reconciliation',
    subtitle: 'Memuat informasi rekonsiliasi...',
    body: tableLoading(4),
  });
  try {
    const result = await api(`/payments/reconciliations/${reconciliationId}`);
    const row = result.data;
    const details = row.details ?? {};
    const paymentRows = Array.isArray(details.payments) ? details.payments : [];
    openModal({
      title: row.reconciliationNumber,
      kicker: 'Detail rekonsiliasi',
      subtitle: `${formatDate(row.periodStart)} s.d. ${formatDate(row.periodEnd)}`,
      wide: true,
      body: `
        <dl class="detail-list">
          ${detailRow('Status', statusBadge(row.status))}
          ${detailRow('Internal', escapeHtml(formatMoney(row.internalAmount, row.currency)))}
          ${detailRow('Eksternal', escapeHtml(formatMoney(row.externalAmount, row.currency)))}
          ${detailRow('Selisih', escapeHtml(formatMoney(row.differenceAmount, row.currency)))}
          ${detailRow('Cocok / tidak cocok', `${formatNumber(row.matchedCount)} / ${formatNumber(row.unmatchedCount)}`)}
          ${row.notes ? detailRow('Catatan', escapeHtml(row.notes)) : ''}
        </dl>
        <div class="panel-header" style="margin-top:24px"><div><p class="panel-kicker">Rincian</p><h3>Pembayaran dibandingkan</h3></div></div>
        ${
          paymentRows.length
            ? `<div class="table-wrap"><table class="table"><thead><tr><th>Pembayaran</th><th>Reference</th><th>Nominal</th><th>Status</th></tr></thead><tbody>${paymentRows
                .map(
                  (item) => `<tr><td>${escapeHtml(item.paymentNumber)}</td><td>${escapeHtml(item.externalReference ?? '-')}</td><td>${escapeHtml(formatMoney(item.amount, row.currency))}</td><td>${item.matched ? statusBadge('completed') : statusBadge('discrepancy')}</td></tr>`,
                )
                .join('')}</tbody></table></div>`
            : '<p class="cell-muted">Tidak ada pembayaran pada periode ini.</p>'
        }
      `,
      footer: '<button class="button button-ghost" type="button" data-modal-close>Tutup</button>',
    });
  } catch (error) {
    showToast('Gagal memuat rekonsiliasi', error.message, 'error');
    closeModal();
  }
}

async function openCreatePaymentProviderModal() {
  const modal = openModal({
    title: 'Tambah provider',
    kicker: 'Payment gateway',
    subtitle: 'Provider menjadi induk dari metode pembayaran.',
    body: `
      <form id="payment-provider-form" class="form-grid">
        <label class="field"><span>Kode</span><input name="code" required maxlength="64" placeholder="contoh: gateway_baru" /></label>
        <label class="field"><span>Nama</span><input name="name" required maxlength="128" placeholder="Nama provider" /></label>
        <label class="field"><span>Tipe</span><select name="type"><option value="gateway">Gateway</option><option value="bank">Bank</option><option value="ewallet">E-wallet</option><option value="qris">QRIS</option><option value="manual">Manual</option><option value="other">Lainnya</option></select></label>
        <label class="field"><span>Status</span><select name="status"><option value="active">Aktif</option><option value="inactive">Nonaktif</option></select></label>
        <label class="field field-span"><span>Deskripsi</span><textarea name="description" rows="2" maxlength="2000" placeholder="Opsional"></textarea></label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" type="submit" form="payment-provider-form">Simpan provider</button>
    `,
  });
  const form = modal?.querySelector('#payment-provider-form');
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submit = modal.querySelector('button[type="submit"]');
    const formData = new FormData(form);
    submit.disabled = true;
    try {
      await api('/payments/providers', {
        method: 'POST',
        body: {
          code: String(formData.get('code')),
          name: String(formData.get('name')),
          type: String(formData.get('type')),
          status: String(formData.get('status')),
          description: String(formData.get('description') || '') || undefined,
        },
      });
      closeModal();
      showToast('Provider dibuat', 'Provider pembayaran berhasil ditambahkan.');
      await loadPayments(true);
    } catch (error) {
      showToast('Gagal membuat provider', error.message, 'error');
    } finally {
      submit.disabled = false;
    }
  });
}

async function openCreatePaymentMethodModal() {
  const providers = state.payments?.providers?.data ?? [];
  if (!providers.length) {
    showToast('Provider belum tersedia', 'Tambahkan provider pembayaran terlebih dahulu.', 'error');
    return;
  }
  const modal = openModal({
    title: 'Tambah metode',
    kicker: 'Payment method',
    subtitle: 'Atur biaya dan batas nominal metode pembayaran.',
    body: `
      <form id="payment-method-form" class="form-grid">
        <label class="field field-span"><span>Provider</span><select name="providerId" required>${providers.map((row) => `<option value="${escapeHtml(row.id)}">${escapeHtml(row.name)}</option>`).join('')}</select></label>
        <label class="field"><span>Kode</span><input name="code" required maxlength="64" placeholder="contoh: qris_baru" /></label>
        <label class="field"><span>Nama</span><input name="name" required maxlength="128" placeholder="Nama metode" /></label>
        <label class="field"><span>Tipe</span><select name="type"><option value="qris">QRIS</option><option value="ewallet">E-wallet</option><option value="bank_transfer">Transfer bank</option><option value="virtual_account">Virtual account</option><option value="credit_card">Kartu kredit</option><option value="cash">Tunai</option><option value="other">Lainnya</option></select></label>
        <label class="field"><span>Status</span><select name="status"><option value="active">Aktif</option><option value="inactive">Nonaktif</option></select></label>
        <label class="field"><span>Biaya tetap</span><input name="feeFlat" type="number" min="0" step="0.01" value="0" /></label>
        <label class="field"><span>Biaya persen</span><input name="feePercent" type="number" min="0" step="0.01" value="0" /></label>
        <label class="field"><span>Minimum</span><input name="minimumAmount" type="number" min="0" step="0.01" value="0" /></label>
        <label class="field"><span>Maksimum</span><input name="maximumAmount" type="number" min="0" step="0.01" placeholder="Opsional" /></label>
        <label class="field field-span"><span>Instruksi</span><textarea name="instructions" rows="2" maxlength="4000" placeholder="Opsional"></textarea></label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" type="submit" form="payment-method-form">Simpan metode</button>
    `,
  });
  const form = modal?.querySelector('#payment-method-form');
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submit = modal.querySelector('button[type="submit"]');
    const formData = new FormData(form);
    const maximumAmount = String(formData.get('maximumAmount') || '').trim();
    submit.disabled = true;
    try {
      await api('/payments/methods', {
        method: 'POST',
        body: {
          providerId: String(formData.get('providerId')),
          code: String(formData.get('code')),
          name: String(formData.get('name')),
          type: String(formData.get('type')),
          status: String(formData.get('status')),
          feeFlat: String(formData.get('feeFlat') || '0'),
          feePercent: String(formData.get('feePercent') || '0'),
          minimumAmount: String(formData.get('minimumAmount') || '0'),
          maximumAmount: maximumAmount || undefined,
          instructions: String(formData.get('instructions') || '') || undefined,
        },
      });
      closeModal();
      showToast('Metode dibuat', 'Metode pembayaran berhasil ditambahkan.');
      await loadPayments(true);
    } catch (error) {
      showToast('Gagal membuat metode', error.message, 'error');
    } finally {
      submit.disabled = false;
    }
  });
}

async function togglePaymentMethod(methodId, nextStatus, methodName) {
  try {
    await api(`/payments/methods/${methodId}`, {
      method: 'PATCH',
      body: { status: nextStatus },
    });
    showToast(
      nextStatus === 'active' ? 'Metode diaktifkan' : 'Metode dinonaktifkan',
      `${methodName} sekarang ${statusLabel(nextStatus).toLowerCase()}.`,
    );
    await loadPayments(true);
  } catch (error) {
    showToast('Gagal memperbarui metode', error.message, 'error');
  }
}

async function openOrderDetail(orderId) {
  openModal({
    title: 'Detail pesanan',
    kicker: 'Order',
    subtitle: 'Memuat informasi pesanan...',
    body: tableLoading(5),
  });

  try {
    const result = await api(`/commerce/orders/${orderId}`);
    const order = result.data;
    const address = order.addresses?.[0];
    const next = ORDER_ACTIONS[order.status];
    const canCancel = CANCELLABLE_ORDER_STATUSES.includes(order.status);
    const items = order.items ?? [];
    const returns = order.returns ?? [];
    const transactions = order.transactions ?? [];
    const statusHistory = order.statusHistory ?? [];
    const notes = order.notes ?? [];

    const itemsTable = items.length
      ? `
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Produk</th><th>SKU</th><th>Qty</th><th>Harga</th><th>Total</th></tr></thead>
            <tbody>
              ${items
                .map(
                  (item) => `
                    <tr>
                      <td>${escapeHtml(item.productName)}</td>
                      <td>${escapeHtml(item.skuCode ?? '-')}</td>
                      <td>${formatNumber(item.quantity)}</td>
                      <td>${escapeHtml(formatMoney(item.unitPrice, item.currency))}</td>
                      <td>${escapeHtml(formatMoney(item.lineTotal, item.currency))}</td>
                    </tr>
                  `,
                )
                .join('')}
            </tbody>
          </table>
        </div>`
      : '<p class="cell-muted">Tidak ada item.</p>';

    const returnsBlock = returns.length
      ? `<div class="detail-list">${returns
          .map(
            (row) =>
              detailRow(
                row.returnNumber,
                `${statusBadge(row.status)} - ${escapeHtml(formatDateTime(row.requestedAt))} - ${escapeHtml(row.reason)}`,
              ),
          )
          .join('')}</div>`
      : '<p class="cell-muted">Belum ada retur.</p>';

    const transactionsBlock = transactions.length
      ? `<div class="detail-list">${transactions
          .map(
            (row) =>
              detailRow(
                row.transactionNumber,
                `${escapeHtml(TRANSACTION_TYPE_LABELS[row.type] ?? row.type)} - ${escapeHtml(formatMoney(row.amount, row.currency))} - ${escapeHtml(formatDateTime(row.occurredAt))}`,
              ),
          )
          .join('')}</div>`
      : '<p class="cell-muted">Belum ada transaksi.</p>';

    const notesBlock = notes.length
      ? `<div class="detail-list">${notes
          .map(
            (note) =>
              detailRow(
                note.visibility === 'internal' ? 'Internal' : 'Pelanggan',
                `${escapeHtml(note.body)} <span class="cell-muted">(${escapeHtml(note.authorName ?? '-')} - ${escapeHtml(formatDateTime(note.createdAt))})</span>`,
              ),
          )
          .join('')}</div>`
      : '<p class="cell-muted">Belum ada catatan.</p>';

    const historyBlock = statusHistory.length
      ? `<div class="detail-list">${statusHistory
          .map(
            (row) =>
              detailRow(
                formatDateTime(row.createdAt),
                `${row.fromStatus ? `${escapeHtml(statusLabel(row.fromStatus))} &rarr; ` : ''}${statusBadge(row.toStatus)}${row.note ? ` - ${escapeHtml(row.note)}` : ''}`,
              ),
          )
          .join('')}</div>`
      : '<p class="cell-muted">Belum ada riwayat status.</p>';

    openModal({
      title: order.orderNumber,
      kicker: 'Detail pesanan',
      subtitle: `${order.merchantName ?? 'Pedagang'} - ${formatDateTime(order.placedAt)}`,
      wide: true,
      body: `
        <dl class="detail-list">
          ${detailRow('Status', statusBadge(order.status))}
          ${detailRow('Pelanggan', escapeHtml(order.customerName ?? order.contactName ?? '-'))}
          ${detailRow('Kontak', `${escapeHtml(order.contactPhone ?? '-')} ${order.contactEmail ? `- ${escapeHtml(order.contactEmail)}` : ''}`)}
          ${detailRow('Pedagang', escapeHtml(order.merchantName ?? '-'))}
          ${detailRow('Storefront', escapeHtml(order.storefrontName ?? '-'))}
          ${detailRow('Total', `${escapeHtml(formatMoney(order.grandTotal, order.currency))} (${formatNumber(order.itemCount)} item)`)}
          ${detailRow(
            'Alamat kirim',
            address
              ? escapeHtml(
                  `${address.recipientName}, ${address.phone}, ${address.addressLine1}${address.addressLine2 ? `, ${address.addressLine2}` : ''}, ${address.city}, ${address.province} ${address.postalCode ?? ''}`,
                )
              : '-',
          )}
        </dl>
        <div class="panel-header" style="margin-top:24px">
          <div><p class="panel-kicker">Line item</p><h3>Item pesanan</h3></div>
        </div>
        ${itemsTable}
        <div class="panel-header" style="margin-top:24px">
          <div><p class="panel-kicker">Riwayat</p><h3>Status pesanan</h3></div>
        </div>
        ${historyBlock}
        <div class="panel-header" style="margin-top:24px">
          <div><p class="panel-kicker">Retur</p><h3>Pengajuan retur</h3></div>
        </div>
        ${returnsBlock}
        <div class="panel-header" style="margin-top:24px">
          <div><p class="panel-kicker">Ledger</p><h3>Transaksi</h3></div>
        </div>
        ${transactionsBlock}
        <div class="panel-header" style="margin-top:24px">
          <div><p class="panel-kicker">Catatan</p><h3>Catatan pesanan</h3></div>
        </div>
        ${notesBlock}
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Tutup</button>
        ${
          state.canWriteCommerce && next
            ? `<button class="button button-primary" type="button" data-order-status="${escapeHtml(order.id)}" data-next-status="${next.status}" data-order-number="${escapeHtml(order.orderNumber)}">${escapeHtml(next.label)}</button>`
            : ''
        }
        ${
          state.canWriteCommerce && canCancel
            ? `<button class="button button-ghost" type="button" data-order-cancel="${escapeHtml(order.id)}" data-order-number="${escapeHtml(order.orderNumber)}">Batalkan pesanan</button>`
            : ''
        }
      `,
    });
  } catch (error) {
    showToast('Gagal memuat pesanan', error.message, 'error');
    closeModal();
  }
}

async function updateOrderStatus(orderId, status, orderNumber) {
  try {
    await api(`/commerce/orders/${orderId}/status`, {
      method: 'PATCH',
      body: { status },
    });
    closeModal();
    showToast('Status pesanan diperbarui', `${orderNumber} sekarang ${statusLabel(status).toLowerCase()}.`);
    await loadOrders(true);
  } catch (error) {
    showToast('Gagal memperbarui pesanan', error.message, 'error');
  }
}

function openCancelOrderModal(orderId, orderNumber) {
  const modal = openModal({
    title: 'Batalkan pesanan',
    kicker: 'Order',
    subtitle: `${orderNumber} akan dibatalkan dan dicatat di ledger penjualan.`,
    body: `
      <form id="cancel-order-form" class="form-grid">
        <label class="field field-span">
          <span>Alasan pembatalan</span>
          <textarea name="reason" rows="3" maxlength="1000" required placeholder="Tuliskan alasan pembatalan..."></textarea>
        </label>
        <label class="field field-span">
          <span>Catatan internal (opsional)</span>
          <textarea name="notes" rows="2" maxlength="2000" placeholder="Catatan tambahan untuk tim..."></textarea>
        </label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" id="cancel-order-submit" type="submit" form="cancel-order-form">Batalkan pesanan</button>
    `,
  });

  const form = modal.querySelector('#cancel-order-form');
  const submit = modal.querySelector('#cancel-order-submit');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const reason = String(data.get('reason') ?? '').trim();
    const notes = String(data.get('notes') ?? '').trim();
    if (reason.length < 3) {
      form.querySelector('[name="reason"]').focus();
      return;
    }

    submit.disabled = true;
    submit.innerHTML = `<span class="spinner"></span> Memproses...`;
    try {
      await api(`/commerce/orders/${orderId}/cancel`, {
        method: 'POST',
        body: { reason, ...(notes ? { notes } : {}) },
      });
      closeModal();
      showToast('Pesanan dibatalkan', `${orderNumber} sudah dibatalkan.`);
      await loadOrders(true);
    } catch (error) {
      showToast('Gagal membatalkan pesanan', error.message, 'error');
    } finally {
      submit.disabled = false;
      submit.innerHTML = 'Batalkan pesanan';
    }
  });
}

async function openReturnDetail(returnId) {
  openModal({
    title: 'Detail retur',
    kicker: 'Return',
    subtitle: 'Memuat informasi retur...',
    body: tableLoading(4),
  });

  try {
    const result = await api(`/commerce/returns/${returnId}`);
    const ret = result.data;
    const items = ret.items ?? [];
    const actions = state.canWriteCommerce ? RETURN_ACTIONS[ret.status] ?? [] : [];

    const itemsTable = items.length
      ? `
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Produk</th><th>Qty</th><th>Kondisi</th><th>Total</th></tr></thead>
            <tbody>
              ${items
                .map(
                  (item) => `
                    <tr>
                      <td>
                        <div class="cell-title">${escapeHtml(item.productName)}</div>
                        <div class="cell-muted">${escapeHtml(item.skuCode ?? '-')}${item.reason ? ` - ${escapeHtml(item.reason)}` : ''}</div>
                      </td>
                      <td>${formatNumber(item.quantity)}</td>
                      <td>${escapeHtml(statusLabel(item.condition))}</td>
                      <td>${escapeHtml(formatMoney(item.lineTotal, ret.currency ?? 'IDR'))}</td>
                    </tr>
                  `,
                )
                .join('')}
            </tbody>
          </table>
        </div>`
      : '<p class="cell-muted">Tidak ada item retur.</p>';

    openModal({
      title: ret.returnNumber,
      kicker: 'Detail retur',
      subtitle: `${ret.orderNumber} - ${ret.customerName ?? '-'}`,
      wide: true,
      body: `
        <dl class="detail-list">
          ${detailRow('Status', statusBadge(ret.status))}
          ${detailRow('Pesanan', escapeHtml(ret.orderNumber))}
          ${detailRow('Pedagang', escapeHtml(ret.merchantName ?? '-'))}
          ${detailRow('Pelanggan', escapeHtml(ret.customerName ?? '-'))}
          ${detailRow('Diajukan', escapeHtml(formatDateTime(ret.requestedAt)))}
          ${detailRow('Alasan', escapeHtml(ret.reason))}
          ${detailRow('Catatan resolusi', escapeHtml(ret.resolutionNote ?? '-'))}
          ${detailRow('Disetujui', escapeHtml(formatDateTime(ret.approvedAt)))}
          ${detailRow('Diterima', escapeHtml(formatDateTime(ret.receivedAt)))}
          ${detailRow('Selesai', escapeHtml(formatDateTime(ret.completedAt)))}
        </dl>
        <div class="panel-header" style="margin-top:24px">
          <div><p class="panel-kicker">Return item</p><h3>Item retur</h3></div>
        </div>
        ${itemsTable}
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Tutup</button>
        ${actions
          .map(
            (action) =>
              `<button class="button ${action.status === 'rejected' || action.status === 'cancelled' ? 'button-ghost' : 'button-primary'}" type="button" data-return-status="${escapeHtml(ret.id)}" data-next-status="${action.status}" data-return-number="${escapeHtml(ret.returnNumber)}">${escapeHtml(action.label)}</button>`,
          )
          .join('')}
      `,
    });
  } catch (error) {
    showToast('Gagal memuat retur', error.message, 'error');
    closeModal();
  }
}

async function updateReturnStatus(returnId, status, returnNumber) {
  try {
    await api(`/commerce/returns/${returnId}/status`, {
      method: 'PATCH',
      body: { status },
    });
    closeModal();
    showToast('Status retur diperbarui', `${returnNumber} sekarang ${statusLabel(status).toLowerCase()}.`);
    await loadOrders(true);
  } catch (error) {
    showToast('Gagal memperbarui retur', error.message, 'error');
  }
}

/* ---------------------------------- POS ------------------------------- */

const POS_PAYMENT_METHOD_LABELS = {
  cash: 'Tunai',
  qris: 'QRIS',
  debit_card: 'Kartu debit',
  credit_card: 'Kartu kredit',
  ewallet: 'E-wallet',
  bank_transfer: 'Transfer bank',
  other: 'Lainnya',
};

const POS_CASH_MOVEMENT_LABELS = {
  opening: 'Saldo awal',
  sale: 'Penjualan tunai',
  refund: 'Refund / pembatalan',
  cash_in: 'Kas masuk',
  cash_out: 'Kas keluar',
  adjustment: 'Penyesuaian',
};

function posPaymentMethodLabel(value) {
  return POS_PAYMENT_METHOD_LABELS[value] ?? value ?? '-';
}

function posCashMovementLabel(value) {
  return POS_CASH_MOVEMENT_LABELS[value] ?? value ?? '-';
}

function posProductOptions(productList, selectedId = '') {
  return (
    '<option value="">Pilih produk</option>' +
    productList
      .map(
        (product) =>
          `<option value="${escapeHtml(product.id)}" ${product.id === selectedId ? 'selected' : ''}>${escapeHtml(product.name)} - ${escapeHtml(product.merchantName ?? '')}</option>`,
      )
      .join('')
  );
}

function posTerminalOptions(terminalList, selectedId = '') {
  return (
    '<option value="">Pilih terminal</option>' +
    terminalList
      .map(
        (terminal) =>
          `<option value="${escapeHtml(terminal.id)}" ${terminal.id === selectedId ? 'selected' : ''}>${escapeHtml(terminal.code)} - ${escapeHtml(terminal.name)}</option>`,
      )
      .join('')
  );
}

function posRegisterOptions(registerList, selectedId = '', terminalId = '') {
  const filtered = terminalId
    ? registerList.filter(
        (register) => !register.terminalId || register.terminalId === terminalId,
      )
    : registerList;
  return (
    '<option value="">Pilih cash register</option>' +
    filtered
      .map(
        (register) =>
          `<option value="${escapeHtml(register.id)}" ${register.id === selectedId ? 'selected' : ''}>${escapeHtml(register.code)} - ${escapeHtml(register.name)}</option>`,
      )
      .join('')
  );
}

async function loadPos(force = false) {
  const sequence = ++state.sequences.pos;
  const filters = state.filters.pos;

  if (!state.pos || force) {
    $('#pos-terminals-table').innerHTML = tableLoading(3);
    $('#pos-registers-table').innerHTML = tableLoading(3);
    $('#pos-shifts-table').innerHTML = tableLoading(3);
    $('#pos-transactions-table').innerHTML = tableLoading(4);
    $('#pos-sync-table').innerHTML = tableLoading(3);
  }
  $('#pos-terminal-count').textContent = 'Memuat...';
  $('#pos-register-count').textContent = 'Memuat...';
  $('#pos-shift-count').textContent = 'Memuat...';
  $('#pos-transaction-count').textContent = 'Memuat...';
  $('#pos-sync-count').textContent = 'Memuat...';
  setSpinner('#refresh-pos-transactions', true);

  try {
    const [terminals, registers, shifts, transactions, syncLogs] = await Promise.all([
      api(
        `/pos/terminals${buildQuery({
          limit: 100,
          search: filters.terminalSearch,
          status: filters.terminalStatus,
        })}`,
      ),
      api(
        `/pos/registers${buildQuery({
          limit: 100,
          search: filters.registerSearch,
        })}`,
      ),
      api(
        `/pos/shifts${buildQuery({
          limit: 100,
          search: filters.shiftSearch,
          status: filters.shiftStatus,
        })}`,
      ),
      api(
        `/pos/transactions${buildQuery({
          limit: 100,
          search: filters.transactionSearch,
          status: filters.transactionStatus,
          syncStatus: filters.transactionSync,
        })}`,
      ),
      api(
        `/pos/sync-logs${buildQuery({
          limit: 100,
          search: filters.syncSearch,
          status: filters.syncStatus,
        })}`,
      ),
    ]);
    if (sequence !== state.sequences.pos) return;
    state.pos = { terminals, registers, shifts, transactions, syncLogs };
    renderPos();
  } catch (error) {
    if (sequence !== state.sequences.pos) return;
    for (const selector of [
      '#pos-terminal-count',
      '#pos-register-count',
      '#pos-shift-count',
      '#pos-transaction-count',
      '#pos-sync-count',
    ]) {
      $(selector).textContent = 'Gagal memuat';
    }
    for (const selector of [
      '#pos-terminals-table',
      '#pos-registers-table',
      '#pos-shifts-table',
      '#pos-transactions-table',
      '#pos-sync-table',
    ]) {
      $(selector).innerHTML = errorState(error.message, 'data-retry-pos');
    }
  } finally {
    if (sequence === state.sequences.pos) setSpinner('#refresh-pos-transactions', false);
  }
}

function renderPos() {
  const data = state.pos;
  if (!data) return;

  const terminals = data.terminals.data ?? [];
  const registers = data.registers.data ?? [];
  const shifts = data.shifts.data ?? [];
  const transactions = data.transactions.data ?? [];
  const syncLogs = data.syncLogs.data ?? [];
  const terminalTotal = Number(data.terminals.meta?.total ?? terminals.length);
  const registerTotal = Number(data.registers.meta?.total ?? registers.length);
  const shiftTotal = Number(data.shifts.meta?.total ?? shifts.length);
  const transactionTotal = Number(data.transactions.meta?.total ?? transactions.length);
  const syncTotal = Number(data.syncLogs.meta?.total ?? syncLogs.length);
  const openShifts = shifts.filter((row) => row.status === 'open').length;

  $('#pos-terminal-count').textContent = `${formatNumber(terminalTotal)} terminal`;
  $('#pos-register-count').textContent = `${formatNumber(registerTotal)} register`;
  $('#pos-shift-count').textContent = `${formatNumber(shiftTotal)} shift`;
  $('#pos-transaction-count').textContent = `${formatNumber(transactionTotal)} transaksi`;
  $('#pos-sync-count').textContent = `${formatNumber(syncTotal)} log`;

  const setBadge = (selector, count, label) => {
    const badge = $(selector);
    if (!badge) return;
    badge.hidden = count === 0;
    badge.textContent = `${formatNumber(count)} ${label}`;
  };
  setBadge('#pos-terminal-count-badge', terminalTotal, 'terminal');
  setBadge('#pos-register-count-badge', registerTotal, 'register');
  setBadge('#pos-shift-count-badge', shiftTotal, 'shift');
  setBadge('#pos-transaction-count-badge', transactionTotal, 'transaksi');
  setBadge('#pos-sync-count-badge', syncTotal, 'log');
  setBadge('#pos-open-shift-badge', openShifts, 'shift terbuka');

  if (!terminals.length) {
    $('#pos-terminals-table').innerHTML = emptyState(
      'Belum ada terminal POS',
      state.filters.pos.terminalSearch || state.filters.pos.terminalStatus
        ? 'Coba ubah kata kunci atau filter status.'
        : 'Tambahkan terminal untuk mulai mencatat penjualan toko fisik.',
    );
  } else {
    $('#pos-terminals-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Terminal</th><th>Pedagang / toko</th><th>Lokasi</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${terminals
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.name)}</div>
                      <div class="cell-muted">${escapeHtml(row.code)}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.merchantName)}</div>
                      <div class="cell-muted">${escapeHtml(row.storeName)}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.location ?? '-')}</div>
                      <div class="cell-muted">${escapeHtml(row.deviceIdentifier ?? 'Tanpa device ID')}</div>
                    </td>
                    <td>${statusBadge(row.status)}</td>
                    <td>
                      <button class="action-link" type="button" data-pos-terminal-edit="${escapeHtml(row.id)}">
                        ${icon('arrow-right')} Ubah
                      </button>
                    </td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (!registers.length) {
    $('#pos-registers-table').innerHTML = emptyState(
      'Belum ada cash register',
      state.filters.pos.registerSearch
        ? 'Coba ubah kata kunci pencarian.'
        : 'Cash register mewakili laci kas pada terminal POS.',
    );
  } else {
    $('#pos-registers-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Register</th><th>Terminal</th><th>Pedagang / toko</th><th>Shift aktif</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${registers
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.name)}</div>
                      <div class="cell-muted">${escapeHtml(row.code)}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.terminalCode ?? '-')}</div>
                      <div class="cell-muted">${escapeHtml(row.terminalName ?? 'Tanpa terminal')}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.merchantName)}</div>
                      <div class="cell-muted">${escapeHtml(row.storeName)}</div>
                    </td>
                    <td>
                      ${row.activeShiftNumber ? `<div class="cell-title">${escapeHtml(row.activeShiftNumber)}</div><div class="cell-muted">${escapeHtml(row.activeCashierName ?? '-')}</div>` : '<span class="cell-muted">Tidak ada</span>'}
                    </td>
                    <td>${statusBadge(row.status)}</td>
                    <td>
                      <button class="action-link" type="button" data-pos-register-edit="${escapeHtml(row.id)}">
                        ${icon('arrow-right')} Ubah
                      </button>
                    </td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (!shifts.length) {
    $('#pos-shifts-table').innerHTML = emptyState(
      'Belum ada shift kasir',
      state.filters.pos.shiftSearch || state.filters.pos.shiftStatus
        ? 'Coba ubah kata kunci atau filter status.'
        : 'Buka shift sebelum kasir membuat transaksi POS.',
    );
  } else {
    $('#pos-shifts-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Shift</th><th>Kasir</th><th>Terminal / register</th><th>Penjualan</th><th>Kas</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${shifts
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.shiftNumber)}</div>
                      <div class="cell-muted">${escapeHtml(formatDateTime(row.openedAt))}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.cashierName)}</div>
                      <div class="cell-muted">${escapeHtml(row.cashierEmail ?? '-')}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.terminalCode)}</div>
                      <div class="cell-muted">${escapeHtml(row.registerCode)}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(formatMoney(row.totalSales))}</div>
                      <div class="cell-muted">${formatNumber(row.transactionCount)} transaksi</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(formatMoney(row.expectedCash))}</div>
                      <div class="cell-muted">Awal ${escapeHtml(formatMoney(row.openingFloat))}</div>
                    </td>
                    <td>${statusBadge(row.status)}</td>
                    <td>
                      <div class="row-actions">
                        <button class="action-link" type="button" data-pos-shift-detail="${escapeHtml(row.id)}">${icon('arrow-right')} Detail</button>
                        ${row.status === 'open' && state.canWritePos ? `<button class="action-link" type="button" data-pos-shift-close="${escapeHtml(row.id)}" data-pos-shift-number="${escapeHtml(row.shiftNumber)}">Tutup</button>` : ''}
                      </div>
                    </td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (!transactions.length) {
    $('#pos-transactions-table').innerHTML = emptyState(
      'Belum ada transaksi POS',
      state.filters.pos.transactionSearch ||
        state.filters.pos.transactionStatus ||
        state.filters.pos.transactionSync
        ? 'Coba ubah kata kunci atau filter.'
        : 'Transaksi muncul setelah dibuat dari terminal POS atau sinkronisasi offline.',
    );
  } else {
    $('#pos-transactions-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Transaksi</th><th>Pelanggan</th><th>Terminal / kasir</th><th>Total</th><th>Metode</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${transactions
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.transactionNumber)}</div>
                      <div class="cell-muted">${escapeHtml(formatDateTime(row.completedAt))}</div>
                      ${row.clientTransactionId ? `<div class="cell-muted">Offline: ${escapeHtml(row.clientTransactionId)}</div>` : ''}
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.customerName ?? 'Pelanggan umum')}</div>
                      <div class="cell-muted">${formatNumber(row.itemCount)} item${row.customerPhone ? ` - ${escapeHtml(row.customerPhone)}` : ''}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.terminalCode)}</div>
                      <div class="cell-muted">${escapeHtml(row.registerCode)} - ${escapeHtml(row.cashierName)}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(formatMoney(row.total, row.currency))}</div>
                      <div class="cell-muted">Bayar ${escapeHtml(formatMoney(row.paidAmount, row.currency))}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(posPaymentMethodLabel(row.paymentMethod))}</div>
                      <div class="cell-muted">${statusBadge(row.syncStatus)}</div>
                    </td>
                    <td>${statusBadge(row.status)}</td>
                    <td>
                      <div class="row-actions">
                        <button class="action-link" type="button" data-pos-transaction-detail="${escapeHtml(row.id)}">${icon('arrow-right')} Detail</button>
                        ${row.status === 'completed' && state.canWritePos ? `<button class="action-link" type="button" data-pos-transaction-void="${escapeHtml(row.id)}" data-pos-transaction-number="${escapeHtml(row.transactionNumber)}">Batalkan</button>` : ''}
                        ${row.syncStatus !== 'synced' && state.canManagePos ? `<button class="action-link" type="button" data-pos-transaction-sync="${escapeHtml(row.id)}" data-pos-transaction-number="${escapeHtml(row.transactionNumber)}">Sinkron</button>` : ''}
                      </div>
                    </td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (!syncLogs.length) {
    $('#pos-sync-table').innerHTML = emptyState(
      'Belum ada log sinkronisasi',
      state.filters.pos.syncSearch || state.filters.pos.syncStatus
        ? 'Coba ubah kata kunci atau filter status.'
        : 'Log muncul saat transaksi POS dibuat atau diunggah dari mode offline.',
    );
  } else {
    $('#pos-sync-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Waktu</th><th>Terminal</th><th>Status</th><th>Record</th><th>Pesan</th></tr></thead>
          <tbody>
            ${syncLogs
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(formatDateTime(row.createdAt))}</div>
                      <div class="cell-muted">${escapeHtml(row.direction === 'upload' ? 'Upload' : 'Download')}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.terminalCode)}</div>
                      <div class="cell-muted">${escapeHtml(row.merchantName)}</div>
                    </td>
                    <td>${statusBadge(row.status)}</td>
                    <td>${formatNumber(row.recordsCount)}</td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.message ?? '-')}</div>
                      <div class="cell-muted">${escapeHtml(row.transactionNumber ?? 'Batch')}</div>
                    </td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }
}

async function fillPosStoreOptions(merchantId, select, selectedId = '') {
  select.innerHTML = '<option value="">Pilih toko</option>';
  if (!merchantId) return;
  const result = await api(`/merchants/${merchantId}/stores?limit=100`);
  select.innerHTML =
    '<option value="">Pilih toko</option>' +
    (result.data ?? [])
      .map(
        (store) =>
          `<option value="${escapeHtml(store.id)}" ${store.id === selectedId ? 'selected' : ''}>${escapeHtml(store.name)}</option>`,
      )
      .join('');
}

async function openPosTerminalModal(terminalId) {
  openModal({
    title: terminalId ? 'Ubah terminal POS' : 'Tambah terminal POS',
    kicker: 'Perangkat',
    subtitle: 'Memuat daftar pedagang...',
    body: tableLoading(3),
  });
  try {
    const merchants = await api('/merchants?limit=100');
    const merchantList = merchants.data ?? [];
    if (!merchantList.length) {
      closeModal();
      showToast('Pedagang belum tersedia', 'Tambahkan pedagang sebelum membuat terminal POS.', 'error');
      return;
    }
    const record = terminalId
      ? (state.pos?.terminals?.data ?? []).find((row) => row.id === terminalId)
      : null;
    const selectedMerchantId = record?.merchantId ?? merchantList[0].id;
    const modal = openModal({
      title: terminalId ? 'Ubah terminal POS' : 'Tambah terminal POS',
      kicker: 'Perangkat',
      subtitle: terminalId
        ? 'Perbarui identitas dan status perangkat kasir.'
        : 'Terminal POS mewakili perangkat kasir pada satu toko.',
      body: `
        <form id="pos-terminal-form" class="form-grid">
          <label class="field field-span">
            <span>Pedagang *</span>
            <select name="merchantId" id="pos-terminal-merchant" required ${terminalId ? 'disabled' : ''}>
              ${merchantList
                .map(
                  (merchant) =>
                    `<option value="${escapeHtml(merchant.id)}" ${merchant.id === selectedMerchantId ? 'selected' : ''}>${escapeHtml(merchant.businessName)}</option>`,
                )
                .join('')}
            </select>
          </label>
          <label class="field field-span">
            <span>Toko *</span>
            <select name="storeId" id="pos-terminal-store" required></select>
          </label>
          <label class="field">
            <span>Kode terminal</span>
            <input name="code" type="text" maxlength="64" value="${escapeHtml(record?.code ?? '')}" placeholder="Otomatis jika kosong" />
          </label>
          <label class="field">
            <span>Status</span>
            <select name="status">
              <option value="active" ${record?.status === 'active' || !record ? 'selected' : ''}>Aktif</option>
              <option value="maintenance" ${record?.status === 'maintenance' ? 'selected' : ''}>Pemeliharaan</option>
              <option value="inactive" ${record?.status === 'inactive' ? 'selected' : ''}>Nonaktif</option>
            </select>
          </label>
          <label class="field field-span">
            <span>Nama terminal *</span>
            <input name="name" type="text" maxlength="255" required value="${escapeHtml(record?.name ?? '')}" placeholder="Contoh: Kasir utama" />
          </label>
          <label class="field field-span">
            <span>Lokasi</span>
            <input name="location" type="text" maxlength="255" value="${escapeHtml(record?.location ?? '')}" placeholder="Contoh: Depan gerai" />
          </label>
          <label class="field field-span">
            <span>Device identifier</span>
            <input name="deviceIdentifier" type="text" maxlength="128" value="${escapeHtml(record?.deviceIdentifier ?? '')}" placeholder="Android POS-01 / tablet kasir" />
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" id="pos-terminal-submit" type="submit" form="pos-terminal-form">
          ${icon('plus')} ${terminalId ? 'Simpan perubahan' : 'Simpan terminal'}
        </button>
      `,
    });
    const form = modal.querySelector('#pos-terminal-form');
    const merchantSelect = modal.querySelector('#pos-terminal-merchant');
    const storeSelect = modal.querySelector('#pos-terminal-store');
    const submit = modal.querySelector('#pos-terminal-submit');

    await fillPosStoreOptions(selectedMerchantId, storeSelect, record?.storeId ?? '');
    merchantSelect.addEventListener('change', async () => {
      await fillPosStoreOptions(merchantSelect.value, storeSelect);
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const payload = {
        storeId: String(data.get('storeId') ?? ''),
        name: String(data.get('name') ?? '').trim(),
        location: String(data.get('location') ?? '').trim() || undefined,
        deviceIdentifier: String(data.get('deviceIdentifier') ?? '').trim() || undefined,
        status: String(data.get('status') ?? 'active'),
      };
      const code = String(data.get('code') ?? '').trim();
      if (!payload.storeId || payload.name.length < 2) {
        showToast('Data belum lengkap', 'Pilih toko dan isi nama terminal.', 'error');
        return;
      }
      if (!terminalId) {
        payload.merchantId = String(data.get('merchantId') ?? '');
        if (code) payload.code = code;
      }
      submit.disabled = true;
      try {
        await api(terminalId ? `/pos/terminals/${terminalId}` : '/pos/terminals', {
          method: terminalId ? 'PATCH' : 'POST',
          body: payload,
        });
        closeModal();
        showToast('Terminal tersimpan', `${payload.name} berhasil disimpan.`);
        await loadPos(true);
      } catch (error) {
        showToast('Gagal menyimpan terminal', error.message, 'error');
      } finally {
        submit.disabled = false;
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat terminal', error.message, 'error');
  }
}

async function openPosRegisterModal(registerId) {
  openModal({
    title: registerId ? 'Ubah cash register' : 'Tambah cash register',
    kicker: 'Laci kas',
    subtitle: 'Memuat data terminal...',
    body: tableLoading(3),
  });
  try {
    const merchants = await api('/merchants?limit=100');
    const merchantList = merchants.data ?? [];
    if (!merchantList.length) {
      closeModal();
      showToast('Pedagang belum tersedia', 'Tambahkan pedagang sebelum membuat cash register.', 'error');
      return;
    }
    const record = registerId
      ? (state.pos?.registers?.data ?? []).find((row) => row.id === registerId)
      : null;
    const selectedMerchantId = record?.merchantId ?? merchantList[0].id;
    const terminalsResult = await api(
      `/pos/terminals?limit=100&merchantId=${encodeURIComponent(selectedMerchantId)}`,
    );
    let terminalList = terminalsResult.data ?? [];
    const modal = openModal({
      title: registerId ? 'Ubah cash register' : 'Tambah cash register',
      kicker: 'Laci kas',
      subtitle: 'Cash register menampung shift kasir dan pergerakan uang tunai.',
      body: `
        <form id="pos-register-form" class="form-grid">
          <label class="field field-span">
            <span>Pedagang *</span>
            <select name="merchantId" id="pos-register-merchant" required ${registerId ? 'disabled' : ''}>
              ${merchantList
                .map(
                  (merchant) =>
                    `<option value="${escapeHtml(merchant.id)}" ${merchant.id === selectedMerchantId ? 'selected' : ''}>${escapeHtml(merchant.businessName)}</option>`,
                )
                .join('')}
            </select>
          </label>
          <label class="field field-span">
            <span>Toko *</span>
            <select name="storeId" id="pos-register-store" required></select>
          </label>
          <label class="field field-span">
            <span>Terminal POS</span>
            <select name="terminalId" id="pos-register-terminal"></select>
          </label>
          <label class="field">
            <span>Kode register</span>
            <input name="code" type="text" maxlength="64" value="${escapeHtml(record?.code ?? '')}" placeholder="Otomatis jika kosong" />
          </label>
          <label class="field">
            <span>Status</span>
            <select name="status">
              <option value="active" ${record?.status === 'active' || !record ? 'selected' : ''}>Aktif</option>
              <option value="inactive" ${record?.status === 'inactive' ? 'selected' : ''}>Nonaktif</option>
            </select>
          </label>
          <label class="field field-span">
            <span>Nama register *</span>
            <input name="name" type="text" maxlength="255" required value="${escapeHtml(record?.name ?? '')}" placeholder="Contoh: Laci kasir utama" />
          </label>
          <label class="field field-span">
            <span>Catatan</span>
            <textarea name="notes" rows="3" maxlength="2000">${escapeHtml(record?.notes ?? '')}</textarea>
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" id="pos-register-submit" type="submit" form="pos-register-form">
          ${icon('plus')} ${registerId ? 'Simpan perubahan' : 'Simpan register'}
        </button>
      `,
    });
    const form = modal.querySelector('#pos-register-form');
    const merchantSelect = modal.querySelector('#pos-register-merchant');
    const storeSelect = modal.querySelector('#pos-register-store');
    const terminalSelect = modal.querySelector('#pos-register-terminal');
    const submit = modal.querySelector('#pos-register-submit');

    const renderTerminals = (selectedId = record?.terminalId ?? '') => {
      terminalSelect.innerHTML = posTerminalOptions(
        terminalList.filter(
          (terminal) => !storeSelect.value || terminal.storeId === storeSelect.value,
        ),
        selectedId,
      );
    };

    await fillPosStoreOptions(selectedMerchantId, storeSelect, record?.storeId ?? '');
    renderTerminals();
    storeSelect.addEventListener('change', () => renderTerminals());
    merchantSelect.addEventListener('change', async () => {
      await fillPosStoreOptions(merchantSelect.value, storeSelect);
      const result = await api(
        `/pos/terminals?limit=100&merchantId=${encodeURIComponent(merchantSelect.value)}`,
      );
      terminalList = result.data ?? [];
      renderTerminals('');
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const payload = {
        storeId: String(data.get('storeId') ?? ''),
        terminalId: String(data.get('terminalId') ?? '') || null,
        name: String(data.get('name') ?? '').trim(),
        status: String(data.get('status') ?? 'active'),
        notes: String(data.get('notes') ?? '').trim() || undefined,
      };
      const code = String(data.get('code') ?? '').trim();
      if (!payload.storeId || payload.name.length < 2) {
        showToast('Data belum lengkap', 'Pilih toko dan isi nama register.', 'error');
        return;
      }
      if (!registerId) {
        payload.merchantId = String(data.get('merchantId') ?? '');
        if (code) payload.code = code;
      }
      submit.disabled = true;
      try {
        await api(registerId ? `/pos/registers/${registerId}` : '/pos/registers', {
          method: registerId ? 'PATCH' : 'POST',
          body: payload,
        });
        closeModal();
        showToast('Cash register tersimpan', `${payload.name} berhasil disimpan.`);
        await loadPos(true);
      } catch (error) {
        showToast('Gagal menyimpan cash register', error.message, 'error');
      } finally {
        submit.disabled = false;
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat cash register', error.message, 'error');
  }
}

async function openPosShiftModal() {
  try {
    const [terminalsResult, registersResult] = await Promise.all([
      api('/pos/terminals?limit=100&status=active'),
      api('/pos/registers?limit=100&status=active'),
    ]);
    const terminals = terminalsResult.data ?? [];
    const registers = (registersResult.data ?? []).filter((row) => !row.activeShiftId);
    if (!terminals.length || !registers.length) {
      showToast(
        'Belum dapat membuka shift',
        'Pastikan terminal aktif dan cash register belum memiliki shift terbuka.',
        'error',
      );
      return;
    }
    const modal = openModal({
      title: 'Buka shift kasir',
      kicker: 'Shift',
      subtitle: 'Saldo awal dan pergerakan kas dicatat per shift.',
      body: `
        <form id="pos-shift-form" class="form-grid">
          <label class="field field-span">
            <span>Terminal POS *</span>
            <select name="terminalId" id="pos-shift-terminal" required>
              ${posTerminalOptions(terminals, terminals[0].id)}
            </select>
          </label>
          <label class="field field-span">
            <span>Cash register *</span>
            <select name="registerId" id="pos-shift-register" required></select>
          </label>
          <label class="field field-span">
            <span>Saldo awal kas</span>
            <input name="openingFloat" type="number" min="0" step="0.01" value="0" />
          </label>
          <label class="field field-span">
            <span>Catatan</span>
            <textarea name="notes" rows="3" maxlength="2000" placeholder="Contoh: Shift pagi"></textarea>
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" id="pos-shift-submit" type="submit" form="pos-shift-form">${icon('check')} Buka shift</button>
      `,
    });
    const form = modal.querySelector('#pos-shift-form');
    const terminalSelect = modal.querySelector('#pos-shift-terminal');
    const registerSelect = modal.querySelector('#pos-shift-register');
    const submit = modal.querySelector('#pos-shift-submit');

    const renderRegisters = (selectedId = '') => {
      registerSelect.innerHTML = posRegisterOptions(
        registers,
        selectedId,
        terminalSelect.value,
      );
    };
    renderRegisters();
    terminalSelect.addEventListener('change', () => renderRegisters());

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const payload = {
        terminalId: String(data.get('terminalId') ?? ''),
        registerId: String(data.get('registerId') ?? ''),
        openingFloat: String(data.get('openingFloat') ?? '0'),
        notes: String(data.get('notes') ?? '').trim() || undefined,
      };
      if (!payload.terminalId || !payload.registerId) {
        showToast('Data belum lengkap', 'Pilih terminal dan cash register.', 'error');
        return;
      }
      submit.disabled = true;
      try {
        const result = await api('/pos/shifts', { method: 'POST', body: payload });
        closeModal();
        showToast('Shift dibuka', `${result.data.shiftNumber} siap menerima transaksi.`);
        await loadPos(true);
      } catch (error) {
        showToast('Gagal membuka shift', error.message, 'error');
      } finally {
        submit.disabled = false;
      }
    });
  } catch (error) {
    showToast('Gagal memuat data shift', error.message, 'error');
  }
}

async function openPosShiftDetail(shiftId) {
  openModal({
    title: 'Detail shift',
    kicker: 'Shift kasir',
    subtitle: 'Memuat shift...',
    body: tableLoading(5),
  });
  try {
    const result = await api(`/pos/shifts/${shiftId}`);
    const shift = result.data;
    const movements = shift.movements ?? [];
    const movementRows = movements.length
      ? `
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Waktu</th><th>Tipe</th><th>Nominal</th><th>Saldo</th><th>Catatan</th></tr></thead>
            <tbody>
              ${movements
                .map(
                  (movement) => `
                    <tr>
                      <td>${escapeHtml(formatDateTime(movement.occurredAt))}</td>
                      <td>${escapeHtml(posCashMovementLabel(movement.type))}</td>
                      <td>${escapeHtml(formatMoney(movement.amount))}</td>
                      <td>${escapeHtml(formatMoney(movement.balanceAfter))}</td>
                      <td>${escapeHtml(movement.note ?? movement.referenceNumber ?? '-')}</td>
                    </tr>
                  `,
                )
                .join('')}
            </tbody>
          </table>
        </div>`
      : '<p class="cell-muted">Belum ada pergerakan kas.</p>';

    const actions = [];
    if (shift.status === 'open' && state.canWritePos) {
      actions.push(
        `<button class="button button-ghost" type="button" data-pos-cash-movement="${escapeHtml(shift.id)}" data-pos-shift-number="${escapeHtml(shift.shiftNumber)}" data-pos-cash-type="cash_in">Kas masuk</button>`,
        `<button class="button button-ghost" type="button" data-pos-cash-movement="${escapeHtml(shift.id)}" data-pos-shift-number="${escapeHtml(shift.shiftNumber)}" data-pos-cash-type="cash_out">Kas keluar</button>`,
        `<button class="button button-primary" type="button" data-pos-shift-close="${escapeHtml(shift.id)}" data-pos-shift-number="${escapeHtml(shift.shiftNumber)}">Tutup shift</button>`,
      );
    }

    openModal({
      title: shift.shiftNumber,
      kicker: 'Detail shift kasir',
      subtitle: `${shift.terminalCode} - ${shift.registerCode} - ${formatDateTime(shift.openedAt)}`,
      wide: true,
      body: `
        <dl class="detail-list">
          ${detailRow('Status', statusBadge(shift.status))}
          ${detailRow('Kasir', escapeHtml(shift.cashierName))}
          ${detailRow('Pedagang / toko', `${escapeHtml(shift.merchantName)} / ${escapeHtml(shift.storeName)}`)}
          ${detailRow('Saldo awal', escapeHtml(formatMoney(shift.openingFloat)))}
          ${detailRow('Penjualan', `${escapeHtml(formatMoney(shift.totalSales))} (${formatNumber(shift.transactionCount)} transaksi)`)}
          ${detailRow('Tunai / non-tunai', `${escapeHtml(formatMoney(shift.totalCashSales))} / ${escapeHtml(formatMoney(shift.totalNonCashSales))}`)}
          ${detailRow('Kas sistem', escapeHtml(formatMoney(shift.expectedCash)))}
          ${detailRow('Kas dihitung', shift.countedCash === null ? '-' : escapeHtml(formatMoney(shift.countedCash)))}
          ${detailRow('Selisih', shift.cashDifference === null ? '-' : escapeHtml(formatMoney(shift.cashDifference)))}
          ${detailRow('Ditutup', shift.closedAt ? escapeHtml(formatDateTime(shift.closedAt)) : '-')}
          ${shift.notes ? detailRow('Catatan', escapeHtml(shift.notes)) : ''}
        </dl>
        <div class="panel-header" style="margin-top:24px"><div><p class="panel-kicker">Kas</p><h3>Pergerakan kas</h3></div></div>
        ${movementRows}
      `,
      footer: `<button class="button button-ghost" type="button" data-modal-close>Tutup</button>${actions.join('')}`,
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat shift', error.message, 'error');
  }
}

function openPosCloseShiftModal(shiftId, shiftNumber) {
  const modal = openModal({
    title: 'Tutup shift',
    kicker: 'Rekonsiliasi kas',
    subtitle: `${shiftNumber} - masukkan jumlah kas fisik yang dihitung.`,
    body: `
      <form id="pos-close-shift-form" class="form-grid">
        <label class="field field-span">
          <span>Kas dihitung *</span>
          <input name="countedCash" type="number" min="0" step="0.01" required placeholder="0" />
        </label>
        <label class="field field-span">
          <span>Catatan</span>
          <textarea name="notes" rows="3" maxlength="2000" placeholder="Catatan penutupan shift..."></textarea>
        </label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" id="pos-close-shift-submit" type="submit" form="pos-close-shift-form">Tutup shift</button>
    `,
  });
  const form = modal.querySelector('#pos-close-shift-form');
  const submit = modal.querySelector('#pos-close-shift-submit');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    submit.disabled = true;
    try {
      const result = await api(`/pos/shifts/${shiftId}/close`, {
        method: 'POST',
        body: {
          countedCash: String(data.get('countedCash') ?? '0'),
          notes: String(data.get('notes') ?? '').trim() || undefined,
        },
      });
      closeModal();
      showToast('Shift ditutup', `Selisih kas ${formatMoney(result.data.cashDifference)}.`);
      await loadPos(true);
    } catch (error) {
      showToast('Gagal menutup shift', error.message, 'error');
    } finally {
      submit.disabled = false;
    }
  });
}

function openPosCashMovementModal(shiftId, shiftNumber, defaultType = 'cash_in') {
  const modal = openModal({
    title: 'Catat pergerakan kas',
    kicker: 'Kas shift',
    subtitle: `${shiftNumber} - catat uang masuk atau keluar.`,
    body: `
      <form id="pos-cash-movement-form" class="form-grid">
        <label class="field field-span">
          <span>Tipe *</span>
          <select name="type">
            <option value="cash_in" ${defaultType === 'cash_in' ? 'selected' : ''}>Kas masuk</option>
            <option value="cash_out" ${defaultType === 'cash_out' ? 'selected' : ''}>Kas keluar</option>
            <option value="adjustment" ${defaultType === 'adjustment' ? 'selected' : ''}>Penyesuaian</option>
          </select>
        </label>
        <label class="field field-span">
          <span>Nominal *</span>
          <input name="amount" type="number" min="0.01" step="0.01" required />
        </label>
        <label class="field field-span">
          <span>Referensi</span>
          <input name="referenceNumber" type="text" maxlength="128" placeholder="Nomor bukti / catatan" />
        </label>
        <label class="field field-span">
          <span>Catatan</span>
          <textarea name="note" rows="3" maxlength="2000"></textarea>
        </label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" id="pos-cash-movement-submit" type="submit" form="pos-cash-movement-form">Simpan</button>
    `,
  });
  const form = modal.querySelector('#pos-cash-movement-form');
  const submit = modal.querySelector('#pos-cash-movement-submit');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    submit.disabled = true;
    try {
      await api(`/pos/shifts/${shiftId}/cash-movements`, {
        method: 'POST',
        body: {
          type: String(data.get('type') ?? 'cash_in'),
          amount: String(data.get('amount') ?? ''),
          referenceNumber: String(data.get('referenceNumber') ?? '').trim() || undefined,
          note: String(data.get('note') ?? '').trim() || undefined,
        },
      });
      closeModal();
      showToast('Pergerakan kas dicatat', 'Saldo kas shift berhasil diperbarui.');
      await loadPos(true);
    } catch (error) {
      showToast('Gagal mencatat pergerakan kas', error.message, 'error');
    } finally {
      submit.disabled = false;
    }
  });
}

async function openPosTransactionModal() {
  try {
    const [productsResult, terminalsResult, registersResult] = await Promise.all([
      api('/catalog/products?limit=100&status=active'),
      api('/pos/terminals?limit=100&status=active'),
      api('/pos/registers?limit=100&status=active'),
    ]);
    const products = productsResult.data ?? [];
    const terminals = terminalsResult.data ?? [];
    const registers = (registersResult.data ?? []).filter((row) => row.activeShiftId);
    if (!products.length) {
      showToast('Produk belum tersedia', 'Tambahkan produk aktif sebelum transaksi POS.', 'error');
      return;
    }
    if (!registers.length) {
      showToast('Belum ada shift terbuka', 'Buka shift kasir sebelum membuat transaksi.', 'error');
      return;
    }
    const terminalIds = new Set(registers.map((row) => row.terminalId).filter(Boolean));
    const matchedTerminals = terminals.filter((row) => terminalIds.has(row.id));
    const availableTerminals = matchedTerminals.length ? matchedTerminals : terminals;
    const defaultTerminal = availableTerminals[0]?.id ?? '';
    const defaultRegister = registers.find((row) => row.terminalId === defaultTerminal)?.id ?? '';

    const modal = openModal({
      title: 'Transaksi POS baru',
      kicker: 'Penjualan toko fisik',
      subtitle: 'Transaksi akan tercatat pada shift kasir yang sedang terbuka.',
      wide: true,
      body: `
        <form id="pos-transaction-form" class="form-grid">
          <label class="field">
            <span>Terminal *</span>
            <select name="terminalId" id="pos-transaction-terminal" required>
              ${posTerminalOptions(availableTerminals, defaultTerminal)}
            </select>
          </label>
          <label class="field">
            <span>Cash register *</span>
            <select name="registerId" id="pos-transaction-register" required>
              ${posRegisterOptions(registers, defaultRegister, defaultTerminal)}
            </select>
          </label>
          <label class="field">
            <span>Metode pembayaran *</span>
            <select name="paymentMethod">
              ${Object.entries(POS_PAYMENT_METHOD_LABELS)
                .map(([value, label]) => `<option value="${value}">${label}</option>`)
                .join('')}
            </select>
          </label>
          <label class="field">
            <span>Jumlah dibayar</span>
            <input name="paidAmount" type="number" min="0" step="0.01" placeholder="Kosongkan untuk total" />
          </label>
          <label class="field">
            <span>Nama pelanggan</span>
            <input name="customerName" type="text" maxlength="255" />
          </label>
          <label class="field">
            <span>Telepon pelanggan</span>
            <input name="customerPhone" type="text" maxlength="32" />
          </label>
          <label class="field">
            <span>Diskon transaksi</span>
            <input name="discountTotal" type="number" min="0" step="0.01" value="0" />
          </label>
          <label class="field">
            <span>Pajak</span>
            <input name="taxTotal" type="number" min="0" step="0.01" value="0" />
          </label>
        </form>
        <div class="panel-header" style="margin-top:20px">
          <div><p class="panel-kicker">Item</p><h3>Daftar item</h3></div>
          <button class="button button-ghost button-sm" type="button" id="pos-add-item">${icon('plus')} Tambah item</button>
        </div>
        <div id="pos-transaction-items" style="display:grid;gap:12px"></div>
        <label class="field field-span" style="margin-top:16px">
          <span>Catatan</span>
          <textarea name="notes" id="pos-transaction-notes" rows="3" maxlength="2000" placeholder="Catatan transaksi..."></textarea>
        </label>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" id="pos-transaction-submit" type="submit" form="pos-transaction-form">${icon('check')} Simpan transaksi</button>
      `,
    });
    const form = modal.querySelector('#pos-transaction-form');
    const terminalSelect = modal.querySelector('#pos-transaction-terminal');
    const registerSelect = modal.querySelector('#pos-transaction-register');
    const itemsContainer = modal.querySelector('#pos-transaction-items');
    const submit = modal.querySelector('#pos-transaction-submit');

    const addItemRow = () => {
      const row = document.createElement('div');
      row.className = 'pos-item-row';
      row.style.cssText =
        'display:grid;grid-template-columns:minmax(0,1fr) 92px 110px auto;gap:8px;align-items:end';
      row.innerHTML = `
        <label class="field"><span>Produk *</span><select name="productId" required>${posProductOptions(products)}</select></label>
        <label class="field"><span>Qty *</span><input name="quantity" type="number" min="1" step="1" value="1" required /></label>
        <label class="field"><span>Diskon</span><input name="discountAmount" type="number" min="0" step="0.01" value="0" /></label>
        <button class="icon-button" type="button" data-pos-remove-item aria-label="Hapus item">${icon('close')}</button>
      `;
      itemsContainer.append(row);
    };
    const renderRegisters = (selectedId = '') => {
      registerSelect.innerHTML = posRegisterOptions(
        registers,
        selectedId,
        terminalSelect.value,
      );
    };

    addItemRow();
    renderRegisters(defaultRegister);
    terminalSelect.addEventListener('change', () => renderRegisters());
    modal.querySelector('#pos-add-item').addEventListener('click', addItemRow);
    itemsContainer.addEventListener('click', (event) => {
      const remove = event.target.closest('[data-pos-remove-item]');
      if (!remove) return;
      if (itemsContainer.querySelectorAll('.pos-item-row').length > 1) {
        remove.closest('.pos-item-row')?.remove();
      }
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const items = [...itemsContainer.querySelectorAll('.pos-item-row')]
        .map((row) => {
          const productId = row.querySelector('[name="productId"]')?.value;
          if (!productId) return null;
          return {
            productId,
            quantity: Number(row.querySelector('[name="quantity"]')?.value ?? 1),
            discountAmount: String(row.querySelector('[name="discountAmount"]')?.value ?? '0'),
          };
        })
        .filter(Boolean);
      if (!items.length) {
        showToast('Item belum dipilih', 'Tambahkan minimal satu produk.', 'error');
        return;
      }
      const payload = {
        terminalId: String(data.get('terminalId') ?? ''),
        registerId: String(data.get('registerId') ?? ''),
        paymentMethod: String(data.get('paymentMethod') ?? 'cash'),
        discountTotal: String(data.get('discountTotal') ?? '0'),
        taxTotal: String(data.get('taxTotal') ?? '0'),
        customerName: String(data.get('customerName') ?? '').trim() || undefined,
        customerPhone: String(data.get('customerPhone') ?? '').trim() || undefined,
        notes: String(modal.querySelector('#pos-transaction-notes')?.value ?? '').trim() || undefined,
        items,
      };
      const paidAmount = String(data.get('paidAmount') ?? '').trim();
      if (paidAmount) payload.paidAmount = paidAmount;
      if (!payload.terminalId || !payload.registerId) {
        showToast('Data belum lengkap', 'Pilih terminal dan cash register.', 'error');
        return;
      }
      submit.disabled = true;
      try {
        const result = await api('/pos/transactions', { method: 'POST', body: payload });
        closeModal();
        showToast(
          'Transaksi POS dibuat',
          `${result.data.transactionNumber} - ${formatMoney(result.data.total)}`,
        );
        await loadPos(true);
      } catch (error) {
        showToast('Gagal membuat transaksi POS', error.message, 'error');
      } finally {
        submit.disabled = false;
      }
    });
  } catch (error) {
    showToast('Gagal memuat transaksi POS', error.message, 'error');
  }
}

async function openPosSyncModal() {
  try {
    const [productsResult, terminalsResult, registersResult] = await Promise.all([
      api('/catalog/products?limit=100&status=active'),
      api('/pos/terminals?limit=100&status=active'),
      api('/pos/registers?limit=100&status=active'),
    ]);
    const products = productsResult.data ?? [];
    const terminals = terminalsResult.data ?? [];
    const registers = (registersResult.data ?? []).filter((row) => row.activeShiftId);
    if (!products.length || !registers.length) {
      showToast(
        'Belum dapat sinkronisasi',
        'Butuh produk aktif dan shift kasir yang masih terbuka.',
        'error',
      );
      return;
    }
    const terminalIds = new Set(registers.map((row) => row.terminalId).filter(Boolean));
    const matchedTerminals = terminals.filter((row) => terminalIds.has(row.id));
    const availableTerminals = matchedTerminals.length ? matchedTerminals : terminals;
    const defaultTerminal = availableTerminals[0]?.id ?? '';
    const defaultRegister = registers.find((row) => row.terminalId === defaultTerminal)?.id ?? '';
    const modal = openModal({
      title: 'Sinkronisasi transaksi offline',
      kicker: 'Offline sync',
      subtitle: 'Unggah transaksi yang dibuat saat perangkat POS offline.',
      body: `
        <form id="pos-sync-form" class="form-grid">
          <label class="field">
            <span>Terminal *</span>
            <select name="terminalId" id="pos-sync-terminal" required>${posTerminalOptions(availableTerminals, defaultTerminal)}</select>
          </label>
          <label class="field">
            <span>Cash register *</span>
            <select name="registerId" id="pos-sync-register" required>${posRegisterOptions(registers, defaultRegister, defaultTerminal)}</select>
          </label>
          <label class="field field-span">
            <span>Client transaction ID *</span>
            <input name="clientTransactionId" type="text" maxlength="128" required value="offline-${Date.now()}" />
          </label>
          <label class="field field-span">
            <span>Produk *</span>
            <select name="productId" required>${posProductOptions(products)}</select>
          </label>
          <label class="field">
            <span>Qty *</span>
            <input name="quantity" type="number" min="1" step="1" value="1" required />
          </label>
          <label class="field">
            <span>Metode *</span>
            <select name="paymentMethod">
              ${Object.entries(POS_PAYMENT_METHOD_LABELS)
                .map(([value, label]) => `<option value="${value}">${label}</option>`)
                .join('')}
            </select>
          </label>
          <label class="field">
            <span>Jumlah dibayar</span>
            <input name="paidAmount" type="number" min="0" step="0.01" />
          </label>
          <label class="field">
            <span>Nama pelanggan</span>
            <input name="customerName" type="text" maxlength="255" />
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" id="pos-sync-submit" type="submit" form="pos-sync-form">${icon('refresh')} Sinkronkan</button>
      `,
    });
    const form = modal.querySelector('#pos-sync-form');
    const terminalSelect = modal.querySelector('#pos-sync-terminal');
    const registerSelect = modal.querySelector('#pos-sync-register');
    const submit = modal.querySelector('#pos-sync-submit');
    terminalSelect.addEventListener('change', () => {
      registerSelect.innerHTML = posRegisterOptions(registers, '', terminalSelect.value);
    });
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const transaction = {
        clientTransactionId: String(data.get('clientTransactionId') ?? '').trim(),
        paymentMethod: String(data.get('paymentMethod') ?? 'cash'),
        customerName: String(data.get('customerName') ?? '').trim() || undefined,
        items: [
          {
            productId: String(data.get('productId') ?? ''),
            quantity: Number(data.get('quantity') ?? 1),
          },
        ],
      };
      const paidAmount = String(data.get('paidAmount') ?? '').trim();
      if (paidAmount) transaction.paidAmount = paidAmount;
      submit.disabled = true;
      try {
        const result = await api('/pos/sync', {
          method: 'POST',
          body: {
            terminalId: String(data.get('terminalId') ?? ''),
            registerId: String(data.get('registerId') ?? ''),
            transactions: [transaction],
          },
        });
        closeModal();
        showToast(
          'Sinkronisasi selesai',
          `${result.data.created} dibuat, ${result.data.skipped} dilewati, ${result.data.failed} gagal.`,
        );
        await loadPos(true);
      } catch (error) {
        showToast('Gagal sinkronisasi', error.message, 'error');
      } finally {
        submit.disabled = false;
      }
    });
  } catch (error) {
    showToast('Gagal memuat sinkronisasi', error.message, 'error');
  }
}

async function openPosTransactionDetail(transactionId) {
  openModal({
    title: 'Detail transaksi POS',
    kicker: 'Transaksi',
    subtitle: 'Memuat transaksi...',
    body: tableLoading(5),
  });
  try {
    const result = await api(`/pos/transactions/${transactionId}`);
    const transaction = result.data;
    const items = transaction.items ?? [];
    const itemTable = items.length
      ? `
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Produk</th><th>SKU</th><th>Qty</th><th>Harga</th><th>Diskon</th><th>Total</th></tr></thead>
            <tbody>
              ${items
                .map(
                  (item) => `
                    <tr>
                      <td>${escapeHtml(item.productName)}</td>
                      <td>${escapeHtml(item.skuCode ?? '-')}</td>
                      <td>${formatNumber(item.quantity)}</td>
                      <td>${escapeHtml(formatMoney(item.unitPrice))}</td>
                      <td>${escapeHtml(formatMoney(item.discountAmount))}</td>
                      <td>${escapeHtml(formatMoney(item.lineTotal))}</td>
                    </tr>
                  `,
                )
                .join('')}
            </tbody>
          </table>
        </div>`
      : '<p class="cell-muted">Tidak ada item.</p>';

    const actions = [];
    if (transaction.status === 'completed' && state.canWritePos) {
      actions.push(
        `<button class="button button-ghost" type="button" data-pos-transaction-void="${escapeHtml(transaction.id)}" data-pos-transaction-number="${escapeHtml(transaction.transactionNumber)}">Batalkan transaksi</button>`,
      );
    }
    if (transaction.syncStatus !== 'synced' && state.canManagePos) {
      actions.push(
        `<button class="button button-primary" type="button" data-pos-transaction-sync="${escapeHtml(transaction.id)}" data-pos-transaction-number="${escapeHtml(transaction.transactionNumber)}">Sinkronkan</button>`,
      );
    }

    openModal({
      title: transaction.transactionNumber,
      kicker: 'Detail transaksi POS',
      subtitle: `${transaction.terminalCode} - ${transaction.registerCode} - ${formatDateTime(transaction.completedAt)}`,
      wide: true,
      body: `
        <dl class="detail-list">
          ${detailRow('Status', statusBadge(transaction.status))}
          ${detailRow('Sinkronisasi', statusBadge(transaction.syncStatus))}
          ${detailRow('Kasir', escapeHtml(transaction.cashierName))}
          ${detailRow('Pelanggan', `${escapeHtml(transaction.customerName ?? 'Pelanggan umum')}${transaction.customerPhone ? ` - ${escapeHtml(transaction.customerPhone)}` : ''}`)}
          ${detailRow('Shift', escapeHtml(transaction.shiftNumber))}
          ${detailRow('Metode', escapeHtml(posPaymentMethodLabel(transaction.paymentMethod)))}
          ${detailRow('Subtotal', escapeHtml(formatMoney(transaction.subtotal, transaction.currency)))}
          ${detailRow('Diskon / pajak', `${escapeHtml(formatMoney(transaction.discountTotal, transaction.currency))} / ${escapeHtml(formatMoney(transaction.taxTotal, transaction.currency))}`)}
          ${detailRow('Total', escapeHtml(formatMoney(transaction.total, transaction.currency)))}
          ${detailRow('Dibayar / kembalian', `${escapeHtml(formatMoney(transaction.paidAmount, transaction.currency))} / ${escapeHtml(formatMoney(transaction.changeAmount, transaction.currency))}`)}
          ${transaction.clientTransactionId ? detailRow('Client ID', escapeHtml(transaction.clientTransactionId)) : ''}
          ${transaction.offlineCreatedAt ? detailRow('Dibuat offline', escapeHtml(formatDateTime(transaction.offlineCreatedAt))) : ''}
          ${transaction.voidedAt ? detailRow('Dibatalkan', `${escapeHtml(formatDateTime(transaction.voidedAt))} - ${escapeHtml(transaction.voidReason ?? '-')}`) : ''}
          ${transaction.notes ? detailRow('Catatan', escapeHtml(transaction.notes)) : ''}
        </dl>
        <div class="panel-header" style="margin-top:24px"><div><p class="panel-kicker">Item</p><h3>Rincian item</h3></div></div>
        ${itemTable}
      `,
      footer: `<button class="button button-ghost" type="button" data-modal-close>Tutup</button>${actions.join('')}`,
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat transaksi POS', error.message, 'error');
  }
}

function openPosVoidModal(transactionId, transactionNumber) {
  const modal = openModal({
    title: 'Batalkan transaksi',
    kicker: 'Pembatalan',
    subtitle: `${transactionNumber} akan ditandai batal dan kas dikembalikan jika tunai.`,
    body: `
      <form id="pos-void-form" class="form-grid">
        <label class="field field-span">
          <span>Alasan pembatalan *</span>
          <textarea name="reason" rows="3" maxlength="1000" required placeholder="Jelaskan alasan pembatalan..."></textarea>
        </label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" id="pos-void-submit" type="submit" form="pos-void-form">Batalkan transaksi</button>
    `,
  });
  const form = modal.querySelector('#pos-void-form');
  const submit = modal.querySelector('#pos-void-submit');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    submit.disabled = true;
    try {
      await api(`/pos/transactions/${transactionId}/void`, {
        method: 'POST',
        body: { reason: String(data.get('reason') ?? '').trim() },
      });
      closeModal();
      showToast('Transaksi dibatalkan', `${transactionNumber} berhasil dibatalkan.`);
      await loadPos(true);
    } catch (error) {
      showToast('Gagal membatalkan transaksi', error.message, 'error');
    } finally {
      submit.disabled = false;
    }
  });
}

async function syncPosTransaction(transactionId, transactionNumber) {
  try {
    await api(`/pos/transactions/${transactionId}/sync`, { method: 'POST', body: {} });
    closeModal();
    showToast('Transaksi tersinkronisasi', `${transactionNumber} berhasil disinkronkan.`);
    await loadPos(true);
  } catch (error) {
    showToast('Gagal sinkronisasi', error.message, 'error');
  }
}


/* ------------------------------ Inventory ----------------------------- */

function inventoryMerchantOptions(merchants, selectedId = '') {
  return (
    '<option value="">Pilih pedagang</option>' +
    merchants
      .map(
        (merchant) =>
          `<option value="${escapeHtml(merchant.id)}" ${merchant.id === selectedId ? 'selected' : ''}>${escapeHtml(merchant.businessName)}</option>`,
      )
      .join('')
  );
}

function inventoryWarehouseOptions(warehouseList, selectedId = '', merchantId = '') {
  const filtered = merchantId
    ? warehouseList.filter((row) => row.merchantId === merchantId)
    : warehouseList;
  return (
    '<option value="">Pilih gudang</option>' +
    filtered
      .map(
        (row) =>
          `<option value="${escapeHtml(row.id)}" ${row.id === selectedId ? 'selected' : ''}>${escapeHtml(row.code)} - ${escapeHtml(row.name)}</option>`,
      )
      .join('')
  );
}

async function inventoryLocationOptions(warehouseId, selectedId = '') {
  if (!warehouseId) return '<option value="">Pilih lokasi</option>';
  const result = await api(`/inventory/warehouses/${warehouseId}/locations`);
  const rows = result.data ?? [];
  return (
    '<option value="">Pilih lokasi</option>' +
    rows
      .map(
        (row) =>
          `<option value="${escapeHtml(row.id)}" ${row.id === selectedId ? 'selected' : ''}>${escapeHtml(row.code)} - ${escapeHtml(row.name)}</option>`,
      )
      .join('')
  );
}

function inventoryItemOptions(itemList, merchantId = '', selectedId = '') {
  const filtered = merchantId
    ? itemList.filter((row) => row.merchantId === merchantId)
    : itemList;
  return (
    '<option value="">Pilih item</option>' +
    filtered
      .map(
        (row) =>
          `<option value="${escapeHtml(row.id)}" ${row.id === selectedId ? 'selected' : ''}>${escapeHtml(row.productName)} - ${escapeHtml(row.skuCode)}</option>`,
      )
      .join('')
  );
}

function inventoryProductOptions(productList, merchantId = '', selectedId = '') {
  const filtered = merchantId
    ? productList.filter((row) => row.merchantId === merchantId)
    : productList;
  return (
    '<option value="">Pilih produk</option>' +
    filtered
      .map(
        (row) =>
          `<option value="${escapeHtml(row.id)}" ${row.id === selectedId ? 'selected' : ''}>${escapeHtml(row.name)}</option>`,
      )
      .join('')
  );
}

async function loadInventory(force = false) {
  const sequence = ++state.sequences.inventory;
  const filters = state.filters.inventory;

  if (!state.inventory || force) {
    for (const selector of [
      '#inventory-warehouses-table',
      '#inventory-locations-table',
      '#inventory-items-table',
      '#inventory-balances-table',
      '#inventory-movements-table',
      '#inventory-adjustments-table',
      '#inventory-counts-table',
      '#inventory-batches-table',
    ]) {
      const host = $(selector);
      if (host) host.innerHTML = tableLoading(3);
    }
  }
  for (const selector of [
    '#inventory-warehouse-count',
    '#inventory-location-count',
    '#inventory-item-count',
    '#inventory-balance-count',
    '#inventory-movement-count',
    '#inventory-adjustment-count',
    '#inventory-count-count',
    '#inventory-batch-count',
  ]) {
    const node = $(selector);
    if (node) node.textContent = 'Memuat...';
  }
  setSpinner('#refresh-inventory-movements', true);

  try {
    const [
      summary,
      warehouses,
      locations,
      items,
      balances,
      movements,
      adjustments,
      counts,
      batches,
    ] = await Promise.all([
      api('/inventory/summary'),
      api('/inventory/warehouses?limit=100'),
      api('/inventory/locations?limit=100'),
      api(
        `/inventory/items${buildQuery({
          limit: 100,
          search: filters.itemSearch,
          status: filters.itemStatus,
        })}`,
      ),
      api(
        `/inventory/balances${buildQuery({
          limit: 100,
          search: filters.balanceSearch,
          lowStock: filters.balanceLow,
        })}`,
      ),
      api(
        `/inventory/movements${buildQuery({
          limit: 100,
          search: filters.movementSearch,
          type: filters.movementType,
        })}`,
      ),
      api(
        `/inventory/adjustments${buildQuery({
          limit: 100,
          search: filters.adjustmentSearch,
          type: filters.adjustmentType,
        })}`,
      ),
      api(
        `/inventory/stock-counts${buildQuery({
          limit: 100,
          search: filters.countSearch,
          status: filters.countStatus,
        })}`,
      ),
      api(
        `/inventory/batches${buildQuery({
          limit: 100,
          search: filters.batchSearch,
          expiry: filters.batchExpiry,
        })}`,
      ),
    ]);
    if (sequence !== state.sequences.inventory) return;
    state.inventory = {
      summary,
      warehouses,
      locations,
      items,
      balances,
      movements,
      adjustments,
      counts,
      batches,
    };
    renderInventory();
  } catch (error) {
    if (sequence !== state.sequences.inventory) return;
    for (const selector of [
      '#inventory-warehouse-count',
      '#inventory-location-count',
      '#inventory-item-count',
      '#inventory-balance-count',
      '#inventory-movement-count',
      '#inventory-adjustment-count',
      '#inventory-count-count',
      '#inventory-batch-count',
    ]) {
      const node = $(selector);
      if (node) node.textContent = 'Gagal memuat';
    }
    for (const selector of [
      '#inventory-warehouses-table',
      '#inventory-locations-table',
      '#inventory-items-table',
      '#inventory-balances-table',
      '#inventory-movements-table',
      '#inventory-adjustments-table',
      '#inventory-counts-table',
      '#inventory-batches-table',
    ]) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-retry-inventory');
    }
  } finally {
    if (sequence === state.sequences.inventory) {
      setSpinner('#refresh-inventory-movements', false);
    }
  }
}

function renderInventory() {
  const data = state.inventory;
  if (!data) return;

  const warehouses = data.warehouses.data ?? [];
  const locations = data.locations.data ?? [];
  const items = data.items.data ?? [];
  const balances = data.balances.data ?? [];
  const movements = data.movements.data ?? [];
  const adjustments = data.adjustments.data ?? [];
  const counts = data.counts.data ?? [];
  const batches = data.batches.data ?? [];
  const summary = data.summary.data ?? {};

  const setText = (selector, value) => {
    const node = $(selector);
    if (node) node.textContent = value;
  };
  const setBadge = (selector, count, label) => {
    const badge = $(selector);
    if (!badge) return;
    badge.hidden = Number(count) === 0;
    badge.textContent = `${formatNumber(count)} ${label}`;
  };

  setText('#inventory-stat-warehouses', formatNumber(summary.warehouses ?? warehouses.length));
  setText('#inventory-stat-items', formatNumber(summary.inventoryItems ?? items.length));
  setText('#inventory-stat-lowstock', formatNumber(summary.lowStock ?? 0));
  setText('#inventory-stat-expiring', formatNumber(summary.expiringBatches ?? 0));
  setText('#inventory-stat-stock', `${formatNumber(Number(summary.totalStock ?? 0))} unit`);
  setBadge('#inventory-summary-badge', summary.openCounts ?? 0, 'opname berjalan');

  const totals = {
    warehouses: Number(data.warehouses.meta?.total ?? warehouses.length),
    locations: Number(data.locations.meta?.total ?? locations.length),
    items: Number(data.items.meta?.total ?? items.length),
    balances: Number(data.balances.meta?.total ?? balances.length),
    movements: Number(data.movements.meta?.total ?? movements.length),
    adjustments: Number(data.adjustments.meta?.total ?? adjustments.length),
    counts: Number(data.counts.meta?.total ?? counts.length),
    batches: Number(data.batches.meta?.total ?? batches.length),
  };
  const setCount = (id, text) => {
    const badge = $(id);
    if (badge) {
      badge.hidden = false;
      badge.textContent = text;
    }
    const label = $(`${id}-label`);
    if (label) label.textContent = text;
  };
  setCount('#inventory-warehouse-count', `${formatNumber(totals.warehouses)} gudang`);
  setCount('#inventory-location-count', `${formatNumber(totals.locations)} lokasi`);
  setCount('#inventory-item-count', `${formatNumber(totals.items)} item`);
  setCount('#inventory-balance-count', `${formatNumber(totals.balances)} saldo`);
  setCount('#inventory-movement-count', `${formatNumber(totals.movements)} pergerakan`);
  setCount('#inventory-adjustment-count', `${formatNumber(totals.adjustments)} penyesuaian`);
  setCount('#inventory-count-count', `${formatNumber(totals.counts)} opname`);
  setCount('#inventory-batch-count', `${formatNumber(totals.batches)} batch`);

  if (!warehouses.length) {
    $('#inventory-warehouses-table').innerHTML = emptyState(
      'Belum ada gudang',
      'Tambahkan gudang untuk mulai menata lokasi dan saldo persediaan.',
    );
  } else {
    $('#inventory-warehouses-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Gudang</th><th>Pedagang</th><th>Alamat</th><th>Lokasi</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${warehouses
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.name)}</div>
                      <div class="cell-muted">${escapeHtml(row.code)}${row.isDefault ? ' · Utama' : ''}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.merchantName)}</div>
                      <div class="cell-muted">${escapeHtml(row.storeName ?? 'Tanpa toko')}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.city ?? '-')}</div>
                      <div class="cell-muted">${escapeHtml(row.province ?? '-')}</div>
                    </td>
                    <td>${formatNumber(locations.filter((loc) => loc.warehouseId === row.id).length)}</td>
                    <td>${statusBadge(row.status)}</td>
                    <td>${state.canManageInventory ? `<button class="action-link" type="button" data-inventory-warehouse-edit="${escapeHtml(row.id)}">${icon('arrow-right')} Ubah</button>` : '—'}</td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (!locations.length) {
    $('#inventory-locations-table').innerHTML = emptyState(
      'Belum ada lokasi',
      'Lokasi menentukan posisi stok di dalam gudang, misalnya rak atau area penerimaan.',
    );
  } else {
    $('#inventory-locations-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Lokasi</th><th>Gudang</th><th>Tipe</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${locations
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.name)}</div>
                      <div class="cell-muted">${escapeHtml(row.code)}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.warehouseName)}</div>
                      <div class="cell-muted">${escapeHtml(row.merchantName)}</div>
                    </td>
                    <td>${statusLabel(row.type)}</td>
                    <td>${statusBadge(row.status)}</td>
                    <td>${state.canManageInventory ? `<button class="action-link" type="button" data-inventory-location-edit="${escapeHtml(row.id)}">${icon('arrow-right')} Ubah</button>` : '—'}</td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (!items.length) {
    $('#inventory-items-table').innerHTML = emptyState(
      'Belum ada item persediaan',
      state.filters.inventory.itemSearch || state.filters.inventory.itemStatus
        ? 'Coba ubah kata kunci atau filter status.'
        : 'Daftarkan SKU produk sebagai item agar stok dapat dicatat.',
    );
  } else {
    $('#inventory-items-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Produk / SKU</th><th>Pedagang</th><th>Batas stok</th><th>Total stok</th><th>Batch / expiry</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${items
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.productName)}</div>
                      <div class="cell-muted">${escapeHtml(row.skuCode)}${row.barcode ? ` · ${escapeHtml(row.barcode)}` : ''}</div>
                    </td>
                    <td>${escapeHtml(row.merchantName)}</td>
                    <td>
                      <div class="cell-title">Min ${formatNumber(Number(row.minStock))}</div>
                      <div class="cell-muted">Reorder ${row.reorderPoint === null ? '-' : formatNumber(Number(row.reorderPoint))}</div>
                    </td>
                    <td>
                      <div class="cell-title">${formatNumber(Number(row.totalStock))}</div>
                      <div class="cell-muted">Biaya ${formatMoney(row.unitCost)}</div>
                    </td>
                    <td>
                      <div class="cell-title">${row.trackBatches ? 'Batch' : 'Tanpa batch'}${row.trackExpiry ? ' · expiry' : ''}</div>
                      <div class="cell-muted">${row.trackBatches || row.trackExpiry ? 'Dilacak' : 'Tidak dilacak'}</div>
                    </td>
                    <td>${statusBadge(row.status)}</td>
                    <td>${state.canManageInventory ? `<button class="action-link" type="button" data-inventory-item-edit="${escapeHtml(row.id)}">${icon('arrow-right')} Ubah</button>` : '—'}</td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (!balances.length) {
    $('#inventory-balances-table').innerHTML = emptyState(
      'Belum ada saldo stok',
      state.filters.inventory.balanceSearch || state.filters.inventory.balanceLow
        ? 'Coba ubah kata kunci atau filter stok menipis.'
        : 'Saldo muncul setelah barang masuk atau penyesuaian stok dicatat.',
    );
  } else {
    $('#inventory-balances-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Produk</th><th>Lokasi</th><th>Jumlah</th><th>Min / max</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${balances
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.productName)}</div>
                      <div class="cell-muted">${escapeHtml(row.skuCode)}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.warehouseName)}</div>
                      <div class="cell-muted">${escapeHtml(row.locationName)}</div>
                    </td>
                    <td>
                      <div class="cell-title">${formatNumber(Number(row.quantity))}</div>
                      <div class="cell-muted">Dipesan ${formatNumber(Number(row.reservedQuantity))}</div>
                    </td>
                    <td>
                      <div class="cell-title">${formatNumber(Number(row.minStock))}</div>
                      <div class="cell-muted">${row.maxStock === null ? '-' : formatNumber(Number(row.maxStock))}</div>
                    </td>
                    <td>${statusBadge(row.stockStatus)}</td>
                    <td>
                      <div class="row-actions">
                        ${state.canWriteInventory ? `<button class="action-link" type="button" data-inventory-adjust-item="${escapeHtml(row.inventoryItemId)}" data-inventory-adjust-warehouse="${escapeHtml(row.warehouseId)}" data-inventory-adjust-location="${escapeHtml(row.warehouseLocationId)}">Sesuaikan</button>` : ''}
                        <span class="cell-muted">${formatDateTime(row.lastMovementAt)}</span>
                      </div>
                    </td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (!movements.length) {
    $('#inventory-movements-table').innerHTML = emptyState(
      'Belum ada pergerakan stok',
      state.filters.inventory.movementSearch || state.filters.inventory.movementType
        ? 'Coba ubah kata kunci atau filter tipe.'
        : 'Catat barang masuk, keluar, atau transfer untuk membentuk saldo.',
    );
  } else {
    $('#inventory-movements-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Pergerakan</th><th>Tipe</th><th>Asal → tujuan</th><th>Jumlah</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${movements
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.movementNumber)}</div>
                      <div class="cell-muted">${escapeHtml(formatDateTime(row.completedAt))}</div>
                    </td>
                    <td>${statusBadge(row.type)}</td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.sourceWarehouseName ?? '—')}</div>
                      <div class="cell-muted">→ ${escapeHtml(row.destinationWarehouseName ?? '—')}</div>
                    </td>
                    <td>
                      <div class="cell-title">${formatNumber(Number(row.totalQuantity))} unit</div>
                      <div class="cell-muted">${formatMoney(row.totalCost)}</div>
                    </td>
                    <td>${statusBadge(row.status)}</td>
                    <td><button class="action-link" type="button" data-inventory-movement-detail="${escapeHtml(row.id)}">${icon('arrow-right')} Detail</button></td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (!adjustments.length) {
    $('#inventory-adjustments-table').innerHTML = emptyState(
      'Belum ada penyesuaian',
      state.filters.inventory.adjustmentSearch || state.filters.inventory.adjustmentType
        ? 'Coba ubah kata kunci atau filter tipe.'
        : 'Penyesuaian mencatat koreksi stok, kerusakan, atau kehilangan.',
    );
  } else {
    $('#inventory-adjustments-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Penyesuaian</th><th>Produk</th><th>Lokasi</th><th>Tipe</th><th>Stok</th><th>Aksi</th></tr></thead>
          <tbody>
            ${adjustments
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.adjustmentNumber)}</div>
                      <div class="cell-muted">${escapeHtml(formatDateTime(row.createdAt))}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.productName)}</div>
                      <div class="cell-muted">${escapeHtml(row.skuCode)}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.warehouseName)}</div>
                      <div class="cell-muted">${escapeHtml(row.locationName)}</div>
                    </td>
                    <td>${statusBadge(row.type)}</td>
                    <td>
                      <div class="cell-title">${formatNumber(Number(row.beforeQuantity))} → ${formatNumber(Number(row.afterQuantity))}</div>
                      <div class="cell-muted">${escapeHtml(row.reason)}</div>
                    </td>
                    <td>${row.movementId ? `<button class="action-link" type="button" data-inventory-movement-detail="${escapeHtml(row.movementId)}">${icon('arrow-right')} Pergerakan</button>` : '—'}</td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (!counts.length) {
    $('#inventory-counts-table').innerHTML = emptyState(
      'Belum ada opname',
      state.filters.inventory.countSearch || state.filters.inventory.countStatus
        ? 'Coba ubah kata kunci atau filter status.'
        : 'Mulai opname untuk mencocokkan stok sistem dengan hitungan fisik.',
    );
  } else {
    $('#inventory-counts-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Opname</th><th>Lokasi</th><th>Progress</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${counts
              .map((row) => {
                const total = Number(row.itemCount ?? 0);
                const counted = Number(row.countedCount ?? 0);
                const percent = total > 0 ? Math.round((counted / total) * 100) : 0;
                return `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.countNumber)}</div>
                      <div class="cell-muted">${escapeHtml(formatDateTime(row.startedAt))}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.warehouseName)}</div>
                      <div class="cell-muted">${escapeHtml(row.locationName)}</div>
                    </td>
                    <td>
                      <div class="cell-title">${formatNumber(counted)} / ${formatNumber(total)} item</div>
                      <div class="cell-muted">${percent}% dihitung</div>
                    </td>
                    <td>${statusBadge(row.status)}</td>
                    <td><button class="action-link" type="button" data-inventory-count-detail="${escapeHtml(row.id)}">${icon('arrow-right')} Detail</button></td>
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  if (!batches.length) {
    $('#inventory-batches-table').innerHTML = emptyState(
      'Belum ada batch',
      state.filters.inventory.batchSearch || state.filters.inventory.batchExpiry
        ? 'Coba ubah kata kunci atau filter kedaluwarsa.'
        : 'Batch tercatat saat barang masuk menyertakan nomor batch.',
    );
  } else {
    $('#inventory-batches-table').innerHTML = `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Batch</th><th>Produk</th><th>Lokasi</th><th>Jumlah</th><th>Kedaluwarsa</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${batches
              .map(
                (row) => `
                  <tr>
                    <td>
                      <div class="cell-title">${escapeHtml(row.batchNumber)}</div>
                      <div class="cell-muted">${escapeHtml(row.supplierReference ?? 'Tanpa referensi')}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.productName)}</div>
                      <div class="cell-muted">${escapeHtml(row.skuCode)}</div>
                    </td>
                    <td>
                      <div class="cell-title">${escapeHtml(row.warehouseName)}</div>
                      <div class="cell-muted">${escapeHtml(row.locationName)}</div>
                    </td>
                    <td>${formatNumber(Number(row.quantity))}</td>
                    <td>
                      <div class="cell-title">${row.expiryDate ? escapeHtml(formatDate(row.expiryDate)) : '—'}</div>
                      <div class="cell-muted">${row.daysToExpiry === null ? 'Tanpa expiry' : row.daysToExpiry < 0 ? `Lewat ${Math.abs(row.daysToExpiry)} hari` : `${row.daysToExpiry} hari lagi`}</div>
                    </td>
                    <td>${statusBadge(row.status)}</td>
                    <td>${state.canManageInventory ? `<button class="action-link" type="button" data-inventory-batch-edit="${escapeHtml(row.id)}">${icon('arrow-right')} Ubah</button>` : '—'}</td>
                  </tr>
                `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }
}

async function openInventoryWarehouseModal(warehouseId) {
  openModal({
    title: warehouseId ? 'Ubah gudang' : 'Tambah gudang',
    kicker: 'Persediaan',
    subtitle: 'Memuat daftar pedagang...',
    body: tableLoading(3),
  });
  try {
    const merchants = await api('/merchants?limit=100');
    const merchantList = merchants.data ?? [];
    if (!merchantList.length) {
      closeModal();
      showToast('Pedagang belum tersedia', 'Tambahkan pedagang sebelum membuat gudang.', 'error');
      return;
    }
    const record = warehouseId
      ? (state.inventory?.warehouses?.data ?? []).find((row) => row.id === warehouseId)
      : null;
    const selectedMerchantId = record?.merchantId ?? merchantList[0].id;
    const modal = openModal({
      title: warehouseId ? 'Ubah gudang' : 'Tambah gudang',
      kicker: 'Persediaan',
      subtitle: warehouseId
        ? 'Perbarui identitas dan status gudang.'
        : 'Gudang menampung lokasi penyimpanan dan saldo stok.',
      body: `
        <form id="inventory-warehouse-form" class="form-grid">
          <label class="field field-span">
            <span>Pedagang *</span>
            <select name="merchantId" required ${warehouseId ? 'disabled' : ''}>
              ${inventoryMerchantOptions(merchantList, selectedMerchantId)}
            </select>
          </label>
          <label class="field">
            <span>Kode gudang</span>
            <input name="code" maxlength="64" value="${escapeHtml(record?.code ?? '')}" placeholder="Otomatis jika kosong" />
          </label>
          <label class="field">
            <span>Status</span>
            <select name="status">
              <option value="active" ${record?.status !== 'inactive' ? 'selected' : ''}>Aktif</option>
              <option value="inactive" ${record?.status === 'inactive' ? 'selected' : ''}>Nonaktif</option>
            </select>
          </label>
          <label class="field field-span">
            <span>Nama gudang *</span>
            <input name="name" required maxlength="255" value="${escapeHtml(record?.name ?? '')}" placeholder="Contoh: Gudang utama" />
          </label>
          <label class="field">
            <span>Kota</span>
            <input name="city" maxlength="120" value="${escapeHtml(record?.city ?? '')}" />
          </label>
          <label class="field">
            <span>Provinsi</span>
            <input name="province" maxlength="120" value="${escapeHtml(record?.province ?? '')}" />
          </label>
          <label class="field field-span">
            <span>Alamat</span>
            <textarea name="address" rows="2" maxlength="2000">${escapeHtml(record?.address ?? '')}</textarea>
          </label>
          <label class="field field-span checkbox-field">
            <input name="isDefault" type="checkbox" ${record?.isDefault ? 'checked' : ''} />
            <span>Jadikan gudang utama pedagang</span>
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" id="inventory-warehouse-submit" type="submit" form="inventory-warehouse-form">
          ${icon('plus')} ${warehouseId ? 'Simpan perubahan' : 'Simpan gudang'}
        </button>
      `,
    });
    const form = modal.querySelector('#inventory-warehouse-form');
    const submit = modal.querySelector('#inventory-warehouse-submit');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const payload = {
        code: String(data.get('code') ?? '').trim() || undefined,
        name: String(data.get('name') ?? '').trim(),
        city: String(data.get('city') ?? '').trim() || undefined,
        province: String(data.get('province') ?? '').trim() || undefined,
        address: String(data.get('address') ?? '').trim() || undefined,
        status: String(data.get('status') ?? 'active'),
        isDefault: data.get('isDefault') === 'on',
      };
      if (!payload.name || payload.name.length < 2) {
        showToast('Data belum lengkap', 'Isi nama gudang minimal 2 karakter.', 'error');
        return;
      }
      if (!warehouseId) {
        payload.merchantId = String(data.get('merchantId') ?? '');
        if (!payload.merchantId) {
          showToast('Data belum lengkap', 'Pilih pedagang pemilik gudang.', 'error');
          return;
        }
      }
      submit.disabled = true;
      try {
        await api(warehouseId ? `/inventory/warehouses/${warehouseId}` : '/inventory/warehouses', {
          method: warehouseId ? 'PATCH' : 'POST',
          body: payload,
        });
        closeModal();
        showToast('Gudang tersimpan', `${payload.name} berhasil disimpan.`);
        await loadInventory(true);
      } catch (error) {
        showToast('Gagal menyimpan gudang', error.message, 'error');
      } finally {
        submit.disabled = false;
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat gudang', error.message, 'error');
  }
}

async function openInventoryLocationModal(locationId) {
  openModal({
    title: locationId ? 'Ubah lokasi' : 'Tambah lokasi',
    kicker: 'Persediaan',
    subtitle: 'Memuat daftar gudang...',
    body: tableLoading(3),
  });
  try {
    const warehouses = await api('/inventory/warehouses?limit=100');
    const warehouseList = warehouses.data ?? [];
    if (!warehouseList.length) {
      closeModal();
      showToast('Gudang belum tersedia', 'Tambahkan gudang sebelum membuat lokasi.', 'error');
      return;
    }
    const record = locationId
      ? (state.inventory?.locations?.data ?? []).find((row) => row.id === locationId)
      : null;
    const selectedWarehouseId = record?.warehouseId ?? warehouseList[0].id;
    const modal = openModal({
      title: locationId ? 'Ubah lokasi gudang' : 'Tambah lokasi gudang',
      kicker: 'Persediaan',
      subtitle: 'Lokasi adalah posisi fisik stok, seperti rak, area terima, atau karantina.',
      body: `
        <form id="inventory-location-form" class="form-grid">
          <label class="field field-span">
            <span>Gudang *</span>
            <select name="warehouseId" required ${locationId ? 'disabled' : ''}>
              ${inventoryWarehouseOptions(warehouseList, selectedWarehouseId)}
            </select>
          </label>
          <label class="field">
            <span>Kode lokasi</span>
            <input name="code" maxlength="64" value="${escapeHtml(record?.code ?? '')}" placeholder="Otomatis jika kosong" />
          </label>
          <label class="field">
            <span>Tipe</span>
            <select name="type">
              ${['storage', 'receiving', 'picking', 'staging', 'returns', 'quarantine', 'other']
                .map(
                  (type) =>
                    `<option value="${type}" ${record?.type === type ? 'selected' : ''}>${escapeHtml(statusLabel(type))}</option>`,
                )
                .join('')}
            </select>
          </label>
          <label class="field field-span">
            <span>Nama lokasi *</span>
            <input name="name" required maxlength="255" value="${escapeHtml(record?.name ?? '')}" placeholder="Contoh: Rak A1" />
          </label>
          <label class="field">
            <span>Status</span>
            <select name="status">
              ${['active', 'inactive', 'blocked']
                .map(
                  (status) =>
                    `<option value="${status}" ${(record?.status ?? 'active') === status ? 'selected' : ''}>${escapeHtml(statusLabel(status))}</option>`,
                )
                .join('')}
            </select>
          </label>
          <label class="field field-span">
            <span>Catatan</span>
            <textarea name="notes" rows="2" maxlength="2000">${escapeHtml(record?.notes ?? '')}</textarea>
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" id="inventory-location-submit" type="submit" form="inventory-location-form">
          ${icon('plus')} ${locationId ? 'Simpan perubahan' : 'Simpan lokasi'}
        </button>
      `,
    });
    const form = modal.querySelector('#inventory-location-form');
    const submit = modal.querySelector('#inventory-location-submit');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const payload = {
        code: String(data.get('code') ?? '').trim() || undefined,
        name: String(data.get('name') ?? '').trim(),
        type: String(data.get('type') ?? 'storage'),
        status: String(data.get('status') ?? 'active'),
        notes: String(data.get('notes') ?? '').trim() || undefined,
      };
      if (!payload.name) {
        showToast('Data belum lengkap', 'Isi nama lokasi.', 'error');
        return;
      }
      submit.disabled = true;
      try {
        if (locationId) {
          await api(`/inventory/locations/${locationId}`, { method: 'PATCH', body: payload });
        } else {
          const warehouseId = String(data.get('warehouseId') ?? '');
          if (!warehouseId) throw new Error('Pilih gudang.');
          await api(`/inventory/warehouses/${warehouseId}/locations`, {
            method: 'POST',
            body: payload,
          });
        }
        closeModal();
        showToast('Lokasi tersimpan', `${payload.name} berhasil disimpan.`);
        await loadInventory(true);
      } catch (error) {
        showToast('Gagal menyimpan lokasi', error.message, 'error');
      } finally {
        submit.disabled = false;
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat lokasi', error.message, 'error');
  }
}

async function fillInventorySkuOptions(productId, select, selectedId = '') {
  select.innerHTML = '<option value="">Pilih SKU</option>';
  if (!productId) return;
  const result = await api(`/catalog/products/${productId}`);
  const skus = result.data?.skus ?? [];
  select.innerHTML =
    '<option value="">Pilih SKU</option>' +
    skus
      .map(
        (sku) =>
          `<option value="${escapeHtml(sku.id)}" ${sku.id === selectedId ? 'selected' : ''}>${escapeHtml(sku.skuCode)}</option>`,
      )
      .join('');
}

async function openInventoryItemModal(itemId) {
  openModal({
    title: itemId ? 'Ubah item persediaan' : 'Tambah item persediaan',
    kicker: 'Persediaan',
    subtitle: 'Memuat produk dan pedagang...',
    body: tableLoading(3),
  });
  try {
    const [merchants, products] = await Promise.all([
      api('/merchants?limit=100'),
      api('/catalog/products?limit=100'),
    ]);
    const merchantList = merchants.data ?? [];
    const productList = products.data ?? [];
    if (!merchantList.length) {
      closeModal();
      showToast('Pedagang belum tersedia', 'Tambahkan pedagang sebelum membuat item.', 'error');
      return;
    }
    const record = itemId
      ? (state.inventory?.items?.data ?? []).find((row) => row.id === itemId)
      : null;
    const selectedMerchantId = record?.merchantId ?? merchantList[0].id;
    const modal = openModal({
      title: itemId ? 'Ubah item persediaan' : 'Tambah item persediaan',
      kicker: 'Persediaan',
      subtitle: 'Item persediaan menghubungkan stok dengan SKU produk.',
      body: `
        <form id="inventory-item-form" class="form-grid">
          <label class="field field-span">
            <span>Pedagang *</span>
            <select name="merchantId" id="inventory-item-merchant" required ${itemId ? 'disabled' : ''}>
              ${inventoryMerchantOptions(merchantList, selectedMerchantId)}
            </select>
          </label>
          <label class="field field-span">
            <span>Produk *</span>
            <select name="productId" id="inventory-item-product" required ${itemId ? 'disabled' : ''}>
              ${inventoryProductOptions(productList, selectedMerchantId, record?.productId ?? '')}
            </select>
          </label>
          <label class="field field-span">
            <span>SKU *</span>
            <select name="skuId" id="inventory-item-sku" required ${itemId ? 'disabled' : ''}></select>
          </label>
          <label class="field">
            <span>Stok minimum</span>
            <input name="minStock" type="number" min="0" step="0.001" value="${escapeHtml(record?.minStock ?? '0')}" />
          </label>
          <label class="field">
            <span>Stok maksimum</span>
            <input name="maxStock" type="number" min="0" step="0.001" value="${escapeHtml(record?.maxStock ?? '')}" />
          </label>
          <label class="field">
            <span>Titik pesan ulang</span>
            <input name="reorderPoint" type="number" min="0" step="0.001" value="${escapeHtml(record?.reorderPoint ?? '')}" />
          </label>
          <label class="field">
            <span>Biaya satuan</span>
            <input name="unitCost" type="number" min="0" step="0.01" value="${escapeHtml(record?.unitCost ?? '0')}" />
          </label>
          <label class="field">
            <span>Status</span>
            <select name="status">
              ${['active', 'inactive', 'discontinued']
                .map(
                  (status) =>
                    `<option value="${status}" ${(record?.status ?? 'active') === status ? 'selected' : ''}>${escapeHtml(statusLabel(status))}</option>`,
                )
                .join('')}
            </select>
          </label>
          <div class="field checkbox-field">
            <label><input name="trackBatches" type="checkbox" ${record?.trackBatches ? 'checked' : ''} /> Lacak batch</label>
            <label><input name="trackExpiry" type="checkbox" ${record?.trackExpiry ? 'checked' : ''} /> Lacak kedaluwarsa</label>
          </div>
          <label class="field field-span">
            <span>Catatan</span>
            <textarea name="notes" rows="2" maxlength="2000">${escapeHtml(record?.notes ?? '')}</textarea>
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" id="inventory-item-submit" type="submit" form="inventory-item-form">
          ${icon('plus')} ${itemId ? 'Simpan perubahan' : 'Simpan item'}
        </button>
      `,
    });

    const form = modal.querySelector('#inventory-item-form');
    const merchantSelect = modal.querySelector('#inventory-item-merchant');
    const productSelect = modal.querySelector('#inventory-item-product');
    const skuSelect = modal.querySelector('#inventory-item-sku');
    const submit = modal.querySelector('#inventory-item-submit');

    await fillInventorySkuOptions(record?.productId ?? productSelect.value, skuSelect, record?.skuId ?? '');
    merchantSelect.addEventListener('change', () => {
      productSelect.innerHTML = inventoryProductOptions(productList, merchantSelect.value);
      skuSelect.innerHTML = '<option value="">Pilih SKU</option>';
    });
    productSelect.addEventListener('change', async () => {
      await fillInventorySkuOptions(productSelect.value, skuSelect);
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const payload = {
        status: String(data.get('status') ?? 'active'),
        minStock: String(data.get('minStock') ?? '0'),
        maxStock: String(data.get('maxStock') ?? '').trim() || undefined,
        reorderPoint: String(data.get('reorderPoint') ?? '').trim() || undefined,
        unitCost: String(data.get('unitCost') ?? '0'),
        trackBatches: data.get('trackBatches') === 'on',
        trackExpiry: data.get('trackExpiry') === 'on',
        notes: String(data.get('notes') ?? '').trim() || undefined,
      };
      if (!itemId) {
        payload.merchantId = String(data.get('merchantId') ?? '');
        payload.productId = String(data.get('productId') ?? '');
        payload.skuId = String(data.get('skuId') ?? '');
        if (!payload.merchantId || !payload.productId || !payload.skuId) {
          showToast('Data belum lengkap', 'Pilih pedagang, produk, dan SKU.', 'error');
          return;
        }
      }
      submit.disabled = true;
      try {
        await api(itemId ? `/inventory/items/${itemId}` : '/inventory/items', {
          method: itemId ? 'PATCH' : 'POST',
          body: payload,
        });
        closeModal();
        showToast('Item tersimpan', 'Item persediaan berhasil disimpan.');
        await loadInventory(true);
      } catch (error) {
        showToast('Gagal menyimpan item', error.message, 'error');
      } finally {
        submit.disabled = false;
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat item', error.message, 'error');
  }
}

async function openInventoryMovementModal() {
  openModal({
    title: 'Catat pergerakan stok',
    kicker: 'Persediaan',
    subtitle: 'Memuat gudang dan item...',
    body: tableLoading(4),
  });
  try {
    const [warehouses, items] = await Promise.all([
      api('/inventory/warehouses?limit=100'),
      api('/inventory/items?limit=100'),
    ]);
    const warehouseList = warehouses.data ?? [];
    const itemList = items.data ?? [];
    if (!warehouseList.length || !itemList.length) {
      closeModal();
      showToast(
        'Data belum tersedia',
        'Tambahkan gudang, lokasi, dan item persediaan terlebih dahulu.',
        'error',
      );
      return;
    }
    const merchantIds = [...new Set(warehouseList.map((row) => row.merchantId))];
    const merchantNames = new Map();
    for (const row of warehouseList) merchantNames.set(row.merchantId, row.merchantName);
    const firstMerchant = merchantIds[0];
    const modal = openModal({
      title: 'Catat pergerakan stok',
      kicker: 'Persediaan',
      subtitle: 'Pergerakan langsung mengubah saldo stok pada lokasi terkait.',
      wide: true,
      body: `
        <form id="inventory-movement-form" class="form-grid">
          <label class="field">
            <span>Pedagang *</span>
            <select name="merchantId" id="inventory-movement-merchant" required>
              ${merchantIds
                .map(
                  (id) =>
                    `<option value="${escapeHtml(id)}" ${id === firstMerchant ? 'selected' : ''}>${escapeHtml(merchantNames.get(id))}</option>`,
                )
                .join('')}
            </select>
          </label>
          <label class="field">
            <span>Tipe *</span>
            <select name="type" id="inventory-movement-type">
              <option value="inbound">Barang masuk</option>
              <option value="outbound">Barang keluar</option>
              <option value="transfer">Transfer antar lokasi</option>
              <option value="return">Retur masuk</option>
            </select>
          </label>
          <div class="field field-span" id="inventory-source-block" hidden>
            <div class="form-grid">
              <label class="field">
                <span>Gudang sumber</span>
                <select name="sourceWarehouseId" id="inventory-source-warehouse"></select>
              </label>
              <label class="field">
                <span>Lokasi sumber</span>
                <select name="sourceLocationId" id="inventory-source-location"></select>
              </label>
            </div>
          </div>
          <div class="field field-span" id="inventory-destination-block">
            <div class="form-grid">
              <label class="field">
                <span>Gudang tujuan</span>
                <select name="destinationWarehouseId" id="inventory-destination-warehouse"></select>
              </label>
              <label class="field">
                <span>Lokasi tujuan</span>
                <select name="destinationLocationId" id="inventory-destination-location"></select>
              </label>
            </div>
          </div>
          <label class="field field-span">
            <span>Item *</span>
            <select name="inventoryItemId" id="inventory-movement-item" required></select>
          </label>
          <label class="field">
            <span>Jumlah *</span>
            <input name="quantity" type="number" min="0.001" step="0.001" required placeholder="0" />
          </label>
          <label class="field">
            <span>Biaya satuan</span>
            <input name="unitCost" type="number" min="0" step="0.01" placeholder="Mengikuti biaya item" />
          </label>
          <label class="field">
            <span>Nomor batch</span>
            <input name="batchNumber" maxlength="100" placeholder="Opsional" />
          </label>
          <label class="field">
            <span>Kedaluwarsa batch</span>
            <input name="expiryDate" type="date" />
          </label>
          <label class="field field-span">
            <span>Catatan</span>
            <input name="notes" maxlength="2000" placeholder="Referensi atau keterangan" />
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" id="inventory-movement-submit" type="submit" form="inventory-movement-form">
          ${icon('plus')} Simpan pergerakan
        </button>
      `,
    });

    const form = modal.querySelector('#inventory-movement-form');
    const merchantSelect = modal.querySelector('#inventory-movement-merchant');
    const typeSelect = modal.querySelector('#inventory-movement-type');
    const sourceBlock = modal.querySelector('#inventory-source-block');
    const destinationBlock = modal.querySelector('#inventory-destination-block');
    const sourceWarehouse = modal.querySelector('#inventory-source-warehouse');
    const sourceLocation = modal.querySelector('#inventory-source-location');
    const destinationWarehouse = modal.querySelector('#inventory-destination-warehouse');
    const destinationLocation = modal.querySelector('#inventory-destination-location');
    const itemSelect = modal.querySelector('#inventory-movement-item');
    const submit = modal.querySelector('#inventory-movement-submit');

    const refreshLocations = async (warehouseSelect, locationSelect, selectedId = '') => {
      locationSelect.innerHTML = await inventoryLocationOptions(warehouseSelect.value, selectedId);
    };
    const refreshForm = async () => {
      const merchantId = merchantSelect.value;
      sourceWarehouse.innerHTML = inventoryWarehouseOptions(warehouseList, '', merchantId);
      destinationWarehouse.innerHTML = inventoryWarehouseOptions(warehouseList, '', merchantId);
      itemSelect.innerHTML = inventoryItemOptions(itemList, merchantId);
      await refreshLocations(sourceWarehouse, sourceLocation);
      await refreshLocations(destinationWarehouse, destinationLocation);
      updateVisibility();
    };
    const updateVisibility = () => {
      const type = typeSelect.value;
      sourceBlock.hidden = type !== 'outbound' && type !== 'transfer';
      destinationBlock.hidden = type === 'outbound';
    };

    merchantSelect.addEventListener('change', refreshForm);
    typeSelect.addEventListener('change', updateVisibility);
    sourceWarehouse.addEventListener('change', () => refreshLocations(sourceWarehouse, sourceLocation));
    destinationWarehouse.addEventListener('change', () =>
      refreshLocations(destinationWarehouse, destinationLocation),
    );

    await refreshForm();

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const type = String(data.get('type') ?? 'inbound');
      const itemId = String(data.get('inventoryItemId') ?? '');
      const quantity = String(data.get('quantity') ?? '');
      if (!itemId || !quantity || Number(quantity) <= 0) {
        showToast('Data belum lengkap', 'Pilih item dan isi jumlah lebih dari 0.', 'error');
        return;
      }
      const payload = {
        type,
        inventoryItemId: itemId,
        quantity,
        unitCost: String(data.get('unitCost') ?? '').trim() || undefined,
        batchNumber: String(data.get('batchNumber') ?? '').trim() || undefined,
        expiryDate: String(data.get('expiryDate') ?? '').trim() || undefined,
        notes: String(data.get('notes') ?? '').trim() || undefined,
      };
      if (type === 'outbound' || type === 'transfer') {
        payload.sourceWarehouseId = String(data.get('sourceWarehouseId') ?? '');
        payload.sourceLocationId = String(data.get('sourceLocationId') ?? '');
      }
      if (type !== 'outbound') {
        payload.destinationWarehouseId = String(data.get('destinationWarehouseId') ?? '');
        payload.destinationLocationId = String(data.get('destinationLocationId') ?? '');
      }
      if (
        (payload.sourceWarehouseId && !payload.sourceLocationId) ||
        (payload.destinationWarehouseId && !payload.destinationLocationId)
      ) {
        showToast('Lokasi belum lengkap', 'Pilih lokasi sumber dan tujuan dengan lengkap.', 'error');
        return;
      }
      if (type === 'transfer' && payload.sourceLocationId === payload.destinationLocationId) {
        showToast('Lokasi tidak valid', 'Lokasi sumber dan tujuan tidak boleh sama.', 'error');
        return;
      }
      submit.disabled = true;
      try {
        await api('/inventory/movements', {
          method: 'POST',
          body: {
            ...payload,
            items: [
              {
                inventoryItemId: payload.inventoryItemId,
                quantity: payload.quantity,
                unitCost: payload.unitCost,
                batchNumber: payload.batchNumber,
                expiryDate: payload.expiryDate,
                notes: payload.notes,
              },
            ],
          },
        });
        closeModal();
        showToast('Pergerakan tersimpan', 'Saldo stok berhasil diperbarui.');
        await loadInventory(true);
      } catch (error) {
        showToast('Gagal menyimpan pergerakan', error.message, 'error');
      } finally {
        submit.disabled = false;
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat pergerakan', error.message, 'error');
  }
}

async function openInventoryAdjustmentModal(prefill = {}) {
  openModal({
    title: 'Penyesuaian stok',
    kicker: 'Persediaan',
    subtitle: 'Memuat gudang dan item...',
    body: tableLoading(3),
  });
  try {
    const [warehouses, items] = await Promise.all([
      api('/inventory/warehouses?limit=100'),
      api('/inventory/items?limit=100'),
    ]);
    const warehouseList = warehouses.data ?? [];
    const itemList = items.data ?? [];
    if (!warehouseList.length || !itemList.length) {
      closeModal();
      showToast('Data belum tersedia', 'Tambahkan gudang dan item terlebih dahulu.', 'error');
      return;
    }
    const prefillWarehouse = prefill.warehouseId
      ? warehouseList.find((row) => row.id === prefill.warehouseId)
      : null;
    const merchantId = prefillWarehouse?.merchantId ?? warehouseList[0].merchantId;
    const merchantIds = [...new Set(warehouseList.map((row) => row.merchantId))];
    const merchantNames = new Map();
    for (const row of warehouseList) merchantNames.set(row.merchantId, row.merchantName);

    const modal = openModal({
      title: 'Penyesuaian stok',
      kicker: 'Persediaan',
      subtitle: 'Catat koreksi stok, kerusakan, kehilangan, atau hasil hitung fisik.',
      body: `
        <form id="inventory-adjustment-form" class="form-grid">
          <label class="field field-span">
            <span>Pedagang *</span>
            <select name="merchantId" id="inventory-adjustment-merchant">
              ${merchantIds
                .map(
                  (id) =>
                    `<option value="${escapeHtml(id)}" ${id === merchantId ? 'selected' : ''}>${escapeHtml(merchantNames.get(id))}</option>`,
                )
                .join('')}
            </select>
          </label>
          <label class="field">
            <span>Gudang *</span>
            <select name="warehouseId" id="inventory-adjustment-warehouse" required>
              ${inventoryWarehouseOptions(warehouseList, prefill.warehouseId ?? '', merchantId)}
            </select>
          </label>
          <label class="field">
            <span>Lokasi *</span>
            <select name="warehouseLocationId" id="inventory-adjustment-location" required></select>
          </label>
          <label class="field field-span">
            <span>Item *</span>
            <select name="inventoryItemId" id="inventory-adjustment-item" required>
              ${inventoryItemOptions(itemList, merchantId, prefill.itemId ?? '')}
            </select>
          </label>
          <label class="field">
            <span>Tipe *</span>
            <select name="type" id="inventory-adjustment-type">
              <option value="correction">Koreksi ke stok hasil hitung</option>
              <option value="increase">Penambahan stok</option>
              <option value="decrease">Pengurangan stok</option>
              <option value="damage">Barang rusak</option>
              <option value="loss">Kehilangan</option>
              <option value="other">Lainnya</option>
            </select>
          </label>
          <label class="field">
            <span id="inventory-adjustment-quantity-label">Stok hasil hitung *</span>
            <input name="quantity" id="inventory-adjustment-quantity" type="number" min="0" step="0.001" required value="0" />
          </label>
          <label class="field field-span">
            <span>Alasan *</span>
            <input name="reason" required minlength="3" maxlength="2000" placeholder="Contoh: hasil opname rak A1" />
          </label>
          <label class="field field-span">
            <span>Catatan</span>
            <textarea name="notes" rows="2" maxlength="2000"></textarea>
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" id="inventory-adjustment-submit" type="submit" form="inventory-adjustment-form">
          ${icon('check')} Simpan penyesuaian
        </button>
      `,
    });

    const form = modal.querySelector('#inventory-adjustment-form');
    const merchantSelect = modal.querySelector('#inventory-adjustment-merchant');
    const warehouseSelect = modal.querySelector('#inventory-adjustment-warehouse');
    const locationSelect = modal.querySelector('#inventory-adjustment-location');
    const itemSelect = modal.querySelector('#inventory-adjustment-item');
    const typeSelect = modal.querySelector('#inventory-adjustment-type');
    const quantityInput = modal.querySelector('#inventory-adjustment-quantity');
    const quantityLabel = modal.querySelector('#inventory-adjustment-quantity-label');
    const submit = modal.querySelector('#inventory-adjustment-submit');

    const refreshLocations = async (selectedId = '') => {
      locationSelect.innerHTML = await inventoryLocationOptions(warehouseSelect.value, selectedId);
    };
    const refreshWarehouses = async () => {
      warehouseSelect.innerHTML = inventoryWarehouseOptions(
        warehouseList,
        '',
        merchantSelect.value,
      );
      itemSelect.innerHTML = inventoryItemOptions(itemList, merchantSelect.value);
      await refreshLocations();
    };

    merchantSelect.addEventListener('change', refreshWarehouses);
    warehouseSelect.addEventListener('change', () => refreshLocations());
    typeSelect.addEventListener('change', () => {
      quantityLabel.textContent =
        typeSelect.value === 'correction' ? 'Stok hasil hitung *' : 'Jumlah penyesuaian *';
      quantityInput.min = typeSelect.value === 'correction' ? '0' : '0.001';
    });

    await refreshLocations(prefill.locationId ?? '');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const payload = {
        warehouseId: String(data.get('warehouseId') ?? ''),
        warehouseLocationId: String(data.get('warehouseLocationId') ?? ''),
        inventoryItemId: String(data.get('inventoryItemId') ?? ''),
        type: String(data.get('type') ?? 'correction'),
        quantity: String(data.get('quantity') ?? '0'),
        reason: String(data.get('reason') ?? '').trim(),
        notes: String(data.get('notes') ?? '').trim() || undefined,
      };
      if (!payload.warehouseId || !payload.warehouseLocationId || !payload.inventoryItemId) {
        showToast('Data belum lengkap', 'Pilih gudang, lokasi, dan item.', 'error');
        return;
      }
      if (payload.type !== 'correction' && Number(payload.quantity) <= 0) {
        showToast('Jumlah tidak valid', 'Jumlah penyesuaian harus lebih dari 0.', 'error');
        return;
      }
      if (payload.reason.length < 3) {
        showToast('Alasan belum lengkap', 'Isi alasan minimal 3 karakter.', 'error');
        return;
      }
      submit.disabled = true;
      try {
        await api('/inventory/adjustments', { method: 'POST', body: payload });
        closeModal();
        showToast('Penyesuaian tersimpan', 'Stok berhasil disesuaikan.');
        await loadInventory(true);
      } catch (error) {
        showToast('Gagal menyimpan penyesuaian', error.message, 'error');
      } finally {
        submit.disabled = false;
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat penyesuaian', error.message, 'error');
  }
}

async function openInventoryCountModal() {
  openModal({
    title: 'Mulai opname stok',
    kicker: 'Persediaan',
    subtitle: 'Memuat gudang...',
    body: tableLoading(3),
  });
  try {
    const warehouses = await api('/inventory/warehouses?limit=100');
    const warehouseList = warehouses.data ?? [];
    if (!warehouseList.length) {
      closeModal();
      showToast('Gudang belum tersedia', 'Tambahkan gudang dan stok sebelum opname.', 'error');
      return;
    }
    const merchantIds = [...new Set(warehouseList.map((row) => row.merchantId))];
    const merchantNames = new Map();
    for (const row of warehouseList) merchantNames.set(row.merchantId, row.merchantName);
    const firstMerchant = merchantIds[0];
    const modal = openModal({
      title: 'Mulai opname stok',
      kicker: 'Persediaan',
      subtitle: 'Item opname otomatis diambil dari saldo stok pada lokasi yang dipilih.',
      body: `
        <form id="inventory-count-form" class="form-grid">
          <label class="field field-span">
            <span>Pedagang *</span>
            <select name="merchantId" id="inventory-count-merchant">
              ${merchantIds
                .map(
                  (id) =>
                    `<option value="${escapeHtml(id)}" ${id === firstMerchant ? 'selected' : ''}>${escapeHtml(merchantNames.get(id))}</option>`,
                )
                .join('')}
            </select>
          </label>
          <label class="field">
            <span>Gudang *</span>
            <select name="warehouseId" id="inventory-count-warehouse" required>
              ${inventoryWarehouseOptions(warehouseList, '', firstMerchant)}
            </select>
          </label>
          <label class="field">
            <span>Lokasi *</span>
            <select name="warehouseLocationId" id="inventory-count-location" required></select>
          </label>
          <label class="field field-span">
            <span>Catatan</span>
            <textarea name="notes" rows="2" maxlength="2000" placeholder="Contoh: opname akhir bulan"></textarea>
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" id="inventory-count-submit" type="submit" form="inventory-count-form">
          ${icon('plus')} Mulai opname
        </button>
      `,
    });

    const form = modal.querySelector('#inventory-count-form');
    const merchantSelect = modal.querySelector('#inventory-count-merchant');
    const warehouseSelect = modal.querySelector('#inventory-count-warehouse');
    const locationSelect = modal.querySelector('#inventory-count-location');
    const submit = modal.querySelector('#inventory-count-submit');

    const refreshLocations = async () => {
      locationSelect.innerHTML = await inventoryLocationOptions(warehouseSelect.value);
    };
    merchantSelect.addEventListener('change', async () => {
      warehouseSelect.innerHTML = inventoryWarehouseOptions(warehouseList, '', merchantSelect.value);
      await refreshLocations();
    });
    warehouseSelect.addEventListener('change', refreshLocations);
    await refreshLocations();

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const payload = {
        warehouseId: String(data.get('warehouseId') ?? ''),
        warehouseLocationId: String(data.get('warehouseLocationId') ?? ''),
        notes: String(data.get('notes') ?? '').trim() || undefined,
      };
      if (!payload.warehouseId || !payload.warehouseLocationId) {
        showToast('Data belum lengkap', 'Pilih gudang dan lokasi opname.', 'error');
        return;
      }
      submit.disabled = true;
      try {
        const result = await api('/inventory/stock-counts', { method: 'POST', body: payload });
        closeModal();
        showToast('Opname dimulai', result.data.countNumber);
        await loadInventory(true);
        await openInventoryCountDetail(result.data.id);
      } catch (error) {
        showToast('Gagal memulai opname', error.message, 'error');
      } finally {
        submit.disabled = false;
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat opname', error.message, 'error');
  }
}

async function openInventoryMovementDetail(movementId) {
  openModal({
    title: 'Detail pergerakan stok',
    kicker: 'Persediaan',
    subtitle: 'Memuat detail...',
    wide: true,
    body: tableLoading(3),
  });
  try {
    const result = await api(`/inventory/movements/${movementId}`);
    const row = result.data;
    const items = row.items ?? [];
    const modal = openModal({
      title: row.movementNumber,
      kicker: 'Detail pergerakan stok',
      subtitle: `${statusLabel(row.type)} · ${formatDateTime(row.completedAt)}`,
      wide: true,
      body: `
        <dl class="detail-list">
          <div class="detail-row"><dt>Pedagang</dt><dd>${escapeHtml(row.merchantName)}</dd></div>
          <div class="detail-row"><dt>Asal</dt><dd>${escapeHtml(row.sourceWarehouseName ?? '—')}${row.sourceLocationName ? ` · ${escapeHtml(row.sourceLocationName)}` : ''}</dd></div>
          <div class="detail-row"><dt>Tujuan</dt><dd>${escapeHtml(row.destinationWarehouseName ?? '—')}${row.destinationLocationName ? ` · ${escapeHtml(row.destinationLocationName)}` : ''}</dd></div>
          <div class="detail-row"><dt>Referensi</dt><dd>${escapeHtml(row.referenceNumber ?? row.referenceType ?? '—')}</dd></div>
          <div class="detail-row"><dt>Catatan</dt><dd>${escapeHtml(row.notes ?? '—')}</dd></div>
          <div class="detail-row"><dt>Total</dt><dd>${formatNumber(Number(row.totalQuantity))} unit · ${formatMoney(row.totalCost)}</dd></div>
          <div class="detail-row"><dt>Oleh</dt><dd>${escapeHtml(row.createdByName ?? 'Sistem')}</dd></div>
        </dl>
        <div class="table-wrap" style="margin-top:16px">
          <table class="table">
            <thead><tr><th>Produk</th><th>SKU</th><th>Jumlah</th><th>Biaya satuan</th><th>Total</th></tr></thead>
            <tbody>
              ${items
                .map(
                  (item) => `
                    <tr>
                      <td>${escapeHtml(item.productName)}</td>
                      <td>${escapeHtml(item.skuCode)}</td>
                      <td>${formatNumber(Number(item.quantity))}</td>
                      <td>${formatMoney(item.unitCost)}</td>
                      <td>${formatMoney(item.totalCost)}</td>
                    </tr>
                  `,
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `,
      footer: '<button class="button button-ghost" type="button" data-modal-close>Tutup</button>',
    });
    return modal;
  } catch (error) {
    closeModal();
    showToast('Gagal memuat detail', error.message, 'error');
  }
}

async function openInventoryCountDetail(countId) {
  openModal({
    title: 'Detail opname stok',
    kicker: 'Persediaan',
    subtitle: 'Memuat item opname...',
    wide: true,
    body: tableLoading(4),
  });
  try {
    const result = await api(`/inventory/stock-counts/${countId}`);
    const row = result.data;
    const items = row.items ?? [];
    const editable = (row.status === 'counting' || row.status === 'draft') && state.canWriteInventory;
    const modal = openModal({
      title: row.countNumber,
      kicker: 'Opname stok',
      subtitle: `${row.warehouseName} · ${row.locationName} · ${statusLabel(row.status)}`,
      wide: true,
      body: `
        <div class="toolbar" style="margin-bottom:14px">
          <span class="toolbar-count">${formatNumber(items.filter((item) => item.countedQuantity !== null).length)} dari ${formatNumber(items.length)} item dihitung</span>
          ${editable ? '<span class="cell-muted">Isi jumlah fisik pada kolom hitung, lalu simpan.</span>' : ''}
        </div>
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Produk</th><th>SKU</th><th>Stok sistem</th><th>Jumlah fisik</th><th>Selisih</th><th>Catatan</th></tr></thead>
            <tbody>
              ${items
                .map(
                  (item) => `
                    <tr data-count-row="${escapeHtml(item.id)}">
                      <td>${escapeHtml(item.productName)}</td>
                      <td>${escapeHtml(item.skuCode)}</td>
                      <td>${formatNumber(Number(item.systemQuantity))}</td>
                      <td>
                        ${
                          editable
                            ? `<input class="table-input" type="number" min="0" step="0.001" data-count-input value="${item.countedQuantity === null ? '' : escapeHtml(item.countedQuantity)}" placeholder="0" />`
                            : item.countedQuantity === null
                              ? '—'
                              : formatNumber(Number(item.countedQuantity))
                        }
                      </td>
                      <td>${item.differenceQuantity === null ? '—' : `<span class="${Number(item.differenceQuantity) < 0 ? 'cell-danger' : ''}">${Number(item.differenceQuantity) > 0 ? '+' : ''}${formatNumber(Number(item.differenceQuantity))}</span>`}</td>
                      <td><input class="table-input" type="text" maxlength="1000" data-count-note value="${escapeHtml(item.notes ?? '')}" ${editable ? '' : 'disabled'} placeholder="Opsional" /></td>
                    </tr>
                  `,
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Tutup</button>
        ${editable ? `<button class="button button-primary" id="inventory-count-save" type="button">${icon('check')} Simpan hitungan</button>` : ''}
        ${editable ? `<button class="button button-primary" id="inventory-count-complete" type="button">${icon('check')} Selesaikan opname</button>` : ''}
        ${row.status !== 'completed' && row.status !== 'cancelled' && state.canWriteInventory ? '<button class="button button-ghost" id="inventory-count-cancel" type="button">Batalkan opname</button>' : ''}
      `,
    });

    const readRows = () =>
      [...modal.querySelectorAll('[data-count-row]')].map((tr) => {
        const input = tr.querySelector('[data-count-input]');
        const note = tr.querySelector('[data-count-note]');
        return {
          itemId: tr.dataset.countRow,
          countedQuantity: input?.value.trim() ?? '',
          notes: note?.value.trim() ?? '',
        };
      });

    modal.querySelector('#inventory-count-save')?.addEventListener('click', async (event) => {
      const button = event.currentTarget;
      const rows = readRows().filter((item) => item.countedQuantity !== '');
      if (!rows.length) {
        showToast('Belum ada hitungan', 'Isi minimal satu jumlah fisik.', 'error');
        return;
      }
      button.disabled = true;
      try {
        for (const item of rows) {
          await api(`/inventory/stock-counts/${countId}/items/${item.itemId}`, {
            method: 'PATCH',
            body: {
              countedQuantity: item.countedQuantity,
              notes: item.notes || undefined,
            },
          });
        }
        showToast('Hitungan tersimpan', `${rows.length} item diperbarui.`);
        await loadInventory(true);
        await openInventoryCountDetail(countId);
      } catch (error) {
        showToast('Gagal menyimpan hitungan', error.message, 'error');
      } finally {
        button.disabled = false;
      }
    });

    modal.querySelector('#inventory-count-complete')?.addEventListener('click', async (event) => {
      if (!window.confirm('Selesaikan opname? Selisih stok akan dibuat sebagai penyesuaian.')) {
        return;
      }
      const button = event.currentTarget;
      button.disabled = true;
      try {
        await api(`/inventory/stock-counts/${countId}/complete`, { method: 'POST' });
        closeModal();
        showToast('Opname selesai', 'Penyesuaian stok telah dibuat.');
        await loadInventory(true);
      } catch (error) {
        showToast('Gagal menyelesaikan opname', error.message, 'error');
        button.disabled = false;
      }
    });

    modal.querySelector('#inventory-count-cancel')?.addEventListener('click', async (event) => {
      if (!window.confirm('Batalkan opname ini?')) return;
      const button = event.currentTarget;
      button.disabled = true;
      try {
        await api(`/inventory/stock-counts/${countId}/cancel`, { method: 'POST' });
        closeModal();
        showToast('Opname dibatalkan');
        await loadInventory(true);
      } catch (error) {
        showToast('Gagal membatalkan opname', error.message, 'error');
        button.disabled = false;
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat opname', error.message, 'error');
  }
}

function openInventoryBatchModal(batchId) {
  const record = (state.inventory?.batches?.data ?? []).find((row) => row.id === batchId);
  if (!record) return;
  const modal = openModal({
    title: 'Ubah batch',
    kicker: 'Persediaan',
    subtitle: `${record.productName} · ${record.batchNumber}`,
    body: `
      <form id="inventory-batch-form" class="form-grid">
        <label class="field">
          <span>Status</span>
          <select name="status">
            ${['active', 'depleted', 'expired', 'quarantined']
              .map(
                (status) =>
                  `<option value="${status}" ${record.status === status ? 'selected' : ''}>${escapeHtml(statusLabel(status))}</option>`,
              )
              .join('')}
          </select>
        </label>
        <label class="field">
          <span>Kedaluwarsa</span>
          <input name="expiryDate" type="date" value="${escapeHtml(record.expiryDate ?? '')}" />
        </label>
        <label class="field field-span">
          <span>Referensi pemasok</span>
          <input name="supplierReference" maxlength="255" value="${escapeHtml(record.supplierReference ?? '')}" />
        </label>
        <label class="field field-span">
          <span>Catatan</span>
          <textarea name="notes" rows="2" maxlength="2000">${escapeHtml(record.notes ?? '')}</textarea>
        </label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" id="inventory-batch-submit" type="submit" form="inventory-batch-form">
        ${icon('check')} Simpan perubahan
      </button>
    `,
  });
  const form = modal.querySelector('#inventory-batch-form');
  const submit = modal.querySelector('#inventory-batch-submit');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    submit.disabled = true;
    try {
      await api(`/inventory/batches/${batchId}`, {
        method: 'PATCH',
        body: {
          status: String(data.get('status') ?? 'active'),
          expiryDate: String(data.get('expiryDate') ?? '').trim() || null,
          supplierReference: String(data.get('supplierReference') ?? '').trim() || null,
          notes: String(data.get('notes') ?? '').trim() || null,
        },
      });
      closeModal();
      showToast('Batch tersimpan', 'Perubahan batch berhasil disimpan.');
      await loadInventory(true);
    } catch (error) {
      showToast('Gagal menyimpan batch', error.message, 'error');
    } finally {
      submit.disabled = false;
    }
  });
}


/* ---------------------------- Supply chain ---------------------------- */

const SC_PRIORITY_LABELS = {
  low: 'Rendah',
  normal: 'Normal',
  high: 'Tinggi',
  urgent: 'Mendesak',
};

const SC_TABLE_HOSTS = [
  '#sc-suppliers-table',
  '#sc-requisitions-table',
  '#sc-quotations-table',
  '#sc-orders-table',
  '#sc-receipts-table',
  '#sc-warehouse-receipts-table',
  '#sc-putaway-table',
  '#sc-allocations-table',
  '#sc-picking-table',
  '#sc-packing-table',
  '#sc-dispatch-table',
  '#sc-returns-table',
  '#sc-groups-table',
  '#sc-history-table',
];

function scPriority(value) {
  return `<span class="status status-${escapeHtml(value)}">${escapeHtml(SC_PRIORITY_LABELS[value] ?? value ?? '—')}</span>`;
}

function scActions(items) {
  const html = items.filter(Boolean).join(' ');
  return html || '—';
}

function scButton(label, attributes) {
  return `<button class="action-link" type="button" ${attributes}>${icon('arrow-right')} ${escapeHtml(label)}</button>`;
}

function scSetText(selector, value) {
  const element = $(selector);
  if (element) element.textContent = value;
}

function scSetBadge(selector, count, noun) {
  const element = $(selector);
  if (!element) return;
  element.hidden = count <= 0;
  element.textContent = `${formatNumber(count)} ${noun}`;
}

function scRenderTable(hostSelector, columns, rows, renderRow, emptyTitle, emptyText) {
  const host = $(hostSelector);
  if (!host) return;
  if (!rows.length) {
    host.innerHTML = emptyState(emptyTitle, emptyText);
    return;
  }
  host.innerHTML = `
    <div class="table-wrap">
      <table class="table">
        <thead><tr>${columns.map((column) => `<th>${escapeHtml(column)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(renderRow).join('')}</tbody>
      </table>
    </div>
  `;
}

function scSupplierOptions(suppliers, selectedId = '') {
  return (
    '<option value="">Pilih supplier</option>' +
    suppliers
      .map(
        (row) =>
          `<option value="${escapeHtml(row.id)}" ${row.id === selectedId ? 'selected' : ''}>${escapeHtml(row.name)} (${escapeHtml(row.code)})</option>`,
      )
      .join('')
  );
}

async function scCommonData() {
  const [merchants, warehouses, items] = await Promise.all([
    api('/merchants?limit=100'),
    api('/inventory/warehouses?limit=100'),
    api('/inventory/items?limit=100'),
  ]);
  return {
    merchants: merchants.data ?? [],
    warehouses: warehouses.data ?? [],
    items: items.data ?? [],
  };
}

async function loadSupplyChain(force = false) {
  const sequence = ++state.sequences.supplyChain;
  if (!force && state.supplyChain) {
    renderSupplyChain();
    return;
  }

  for (const selector of SC_TABLE_HOSTS) {
    const host = $(selector);
    if (host) host.innerHTML = tableLoading(2);
  }
  for (const selector of [
    '#sc-stat-suppliers',
    '#sc-stat-requisitions',
    '#sc-stat-orders',
    '#sc-stat-fulfillment',
  ]) {
    scSetText(selector, '-');
  }

  try {
    const paths = [
      '/supply-chain/suppliers?limit=50',
      '/supply-chain/purchase-requisitions?limit=50',
      '/supply-chain/supplier-quotations?limit=50',
      '/supply-chain/purchase-orders?limit=50',
      '/supply-chain/goods-receipts?limit=50',
      '/supply-chain/warehouse-receipts?limit=50',
      '/supply-chain/putaway-tasks?limit=50',
      '/supply-chain/warehouse-allocations?limit=50',
      '/supply-chain/picking-tasks?limit=50',
      '/supply-chain/packing-tasks?limit=50',
      '/supply-chain/dispatch-records?limit=50',
      '/supply-chain/warehouse-returns?limit=50',
      '/supply-chain/collective-purchase-groups?limit=50',
      '/supply-chain/fulfillment-status-histories?limit=50',
    ];
    const results = await Promise.all(paths.map((path) => api(path)));
    if (sequence !== state.sequences.supplyChain) return;
    state.supplyChain = {
      suppliers: results[0].data ?? [],
      requisitions: results[1].data ?? [],
      quotations: results[2].data ?? [],
      orders: results[3].data ?? [],
      receipts: results[4].data ?? [],
      warehouseReceipts: results[5].data ?? [],
      putaway: results[6].data ?? [],
      allocations: results[7].data ?? [],
      picking: results[8].data ?? [],
      packing: results[9].data ?? [],
      dispatch: results[10].data ?? [],
      returns: results[11].data ?? [],
      groups: results[12].data ?? [],
      histories: results[13].data ?? [],
    };
    renderSupplyChain();
  } catch (error) {
    if (sequence !== state.sequences.supplyChain) return;
    for (const selector of SC_TABLE_HOSTS) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-sc-retry');
    }
    showToast('Gagal memuat rantai pasok', error.message, 'error');
  }
}

function renderSupplyChain() {
  const data = state.supplyChain;
  if (!data) return;

  const activeSuppliers = data.suppliers.filter((row) => row.status === 'active').length;
  const activeRequisitions = data.requisitions.filter(
    (row) => !['converted', 'cancelled', 'rejected'].includes(row.status),
  ).length;
  const activeOrders = data.orders.filter((row) =>
    ['ordered', 'partially_received'].includes(row.status),
  ).length;
  const activeTasks =
    data.putaway.filter((row) => ['pending', 'in_progress'].includes(row.status)).length +
    data.picking.filter((row) => ['pending', 'in_progress'].includes(row.status)).length +
    data.packing.filter((row) => ['pending', 'packing'].includes(row.status)).length;

  scSetText('#sc-stat-suppliers', formatNumber(activeSuppliers));
  scSetText('#sc-stat-requisitions', formatNumber(activeRequisitions));
  scSetText('#sc-stat-orders', formatNumber(activeOrders));
  scSetText('#sc-stat-fulfillment', formatNumber(activeTasks));
  const summaryBadge = $('#sc-summary-badge');
  if (summaryBadge) {
    summaryBadge.hidden = activeTasks <= 0;
    summaryBadge.textContent = `${formatNumber(activeTasks)} tugas aktif`;
  }
  scSetBadge('#sc-supplier-count', data.suppliers.length, 'supplier');
  scSetBadge('#sc-requisition-count', data.requisitions.length, 'permintaan');
  scSetBadge('#sc-quotation-count', data.quotations.length, 'penawaran');
  scSetBadge('#sc-order-count', data.orders.length, 'order');
  scSetBadge('#sc-receipt-count', data.receipts.length, 'penerimaan');
  scSetBadge('#sc-warehouse-receipt-count', data.warehouseReceipts.length, 'penerimaan');
  scSetBadge('#sc-putaway-count', data.putaway.length, 'tugas');
  scSetBadge('#sc-allocation-count', data.allocations.length, 'alokasi');
  scSetBadge('#sc-picking-count', data.picking.length, 'tugas');
  scSetBadge('#sc-packing-count', data.packing.length, 'tugas');
  scSetBadge('#sc-dispatch-count', data.dispatch.length, 'pengiriman');
  scSetBadge('#sc-return-count', data.returns.length, 'retur');
  scSetBadge('#sc-group-count', data.groups.length, 'grup');
  scSetBadge('#sc-history-count', data.histories.length, 'riwayat');

  scRenderTable(
    '#sc-suppliers-table',
    ['Supplier', 'Kontak', 'Termin', 'Status', 'Aksi'],
    data.suppliers,
    (row) => `
      <tr>
        <td>
          <div class="cell-title">${escapeHtml(row.name)}</div>
          <div class="cell-muted">${escapeHtml(row.code)} • ${escapeHtml(row.merchantName)}</div>
        </td>
        <td>
          <div class="cell-title">${escapeHtml(row.contactName || '—')}</div>
          <div class="cell-muted">${escapeHtml(row.contactEmail || row.contactPhone || row.city || '—')}</div>
        </td>
        <td>${formatNumber(row.paymentTermDays)} hari</td>
        <td>${statusBadge(row.status)}</td>
        <td>—</td>
      </tr>
    `,
    'Belum ada supplier',
    'Tambahkan supplier agar pengadaan dan purchase order dapat dibuat.',
  );

  scRenderTable(
    '#sc-requisitions-table',
    ['Permintaan', 'Pedagang', 'Prioritas', 'Status', 'Aksi'],
    data.requisitions,
    (row) => {
      const actions = [];
      if (row.status === 'draft' && state.canWriteSupplyChain) {
        actions.push(
          scButton('Ajukan', `data-sc-pr-submit="${escapeHtml(row.id)}"`),
        );
      }
      if (row.status === 'submitted' && state.canManageSupplyChain) {
        actions.push(
          scButton('Setujui', `data-sc-pr-approve="${escapeHtml(row.id)}"`),
        );
      }
      if (row.status === 'approved' && state.canManageSupplyChain) {
        actions.push(
          scButton('Penawaran', `data-sc-pr-quote="${escapeHtml(row.id)}"`),
          scButton('Buat PO', `data-sc-pr-convert="${escapeHtml(row.id)}"`),
        );
      }
      return `
        <tr>
          <td>
            <div class="cell-title">${escapeHtml(row.requisitionNumber)}</div>
            <div class="cell-muted">${escapeHtml(row.title)} • ${escapeHtml(formatDate(row.createdAt))}</div>
          </td>
          <td>
            <div class="cell-title">${escapeHtml(row.merchantName)}</div>
            <div class="cell-muted">${escapeHtml(row.requesterName || '—')}</div>
          </td>
          <td>${scPriority(row.priority)}</td>
          <td>${statusBadge(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada permintaan pembelian',
    'Buat permintaan untuk memulai alur pengadaan.',
  );

  scRenderTable(
    '#sc-quotations-table',
    ['Penawaran', 'Supplier', 'Nilai', 'Status', 'Aksi'],
    data.quotations,
    (row) => {
      const actions = [];
      if (['requested'].includes(row.status) && state.canWriteSupplyChain) {
        actions.push(scButton('Ajukan', `data-sc-quote-submit="${escapeHtml(row.id)}"`));
      }
      if (row.status === 'submitted' && state.canManageSupplyChain) {
        actions.push(scButton('Terima', `data-sc-quote-accept="${escapeHtml(row.id)}"`));
      }
      if (row.status === 'accepted' && state.canManageSupplyChain) {
        actions.push(scButton('Buat PO', `data-sc-quote-convert="${escapeHtml(row.id)}"`));
      }
      return `
        <tr>
          <td>
            <div class="cell-title">${escapeHtml(row.quotationNumber)}</div>
            <div class="cell-muted">${escapeHtml(row.merchantName)} • ${escapeHtml(formatDate(row.createdAt))}</div>
          </td>
          <td>${escapeHtml(row.supplierName)}</td>
          <td>
            <div class="cell-title">${formatMoney(row.grandTotal, row.currency)}</div>
            <div class="cell-muted">Berlaku s.d. ${escapeHtml(formatDate(row.validUntil))}</div>
          </td>
          <td>${statusBadge(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada penawaran supplier',
    'Buat penawaran dari permintaan pembelian yang sudah disetujui.',
  );

  scRenderTable(
    '#sc-orders-table',
    ['Purchase order', 'Supplier', 'Nilai', 'Status', 'Aksi'],
    data.orders,
    (row) => {
      const actions = [];
      if (row.status === 'draft' && state.canWriteSupplyChain) {
        actions.push(scButton('Ajukan', `data-sc-po-submit="${escapeHtml(row.id)}"`));
      }
      if (row.status === 'pending_approval' && state.canManageSupplyChain) {
        actions.push(scButton('Setujui', `data-sc-po-approve="${escapeHtml(row.id)}"`));
      }
      if (row.status === 'approved' && state.canWriteSupplyChain) {
        actions.push(scButton('Kirim', `data-sc-po-send="${escapeHtml(row.id)}"`));
      }
      if (['ordered', 'partially_received'].includes(row.status) && state.canManageSupplyChain) {
        actions.push(scButton('Terima', `data-sc-po-receive="${escapeHtml(row.id)}"`));
      }
      if (row.status === 'received' && state.canManageSupplyChain) {
        actions.push(scButton('Tutup', `data-sc-po-close="${escapeHtml(row.id)}"`));
      }
      if (['draft', 'pending_approval', 'approved'].includes(row.status) && state.canManageSupplyChain) {
        actions.push(scButton('Batal', `data-sc-po-cancel="${escapeHtml(row.id)}"`));
      }
      return `
        <tr>
          <td>
            <div class="cell-title">${escapeHtml(row.orderNumber)}</div>
            <div class="cell-muted">${escapeHtml(row.merchantName)} • ${escapeHtml(formatDate(row.createdAt))}</div>
          </td>
          <td>
            <div class="cell-title">${escapeHtml(row.supplierName)}</div>
            <div class="cell-muted">ETA ${escapeHtml(formatDate(row.expectedDeliveryDate))}</div>
          </td>
          <td class="cell-nowrap">${formatMoney(row.grandTotal, row.currency)}</td>
          <td>${statusBadge(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada purchase order',
    'Konversi permintaan atau penawaran supplier menjadi purchase order.',
  );

  scRenderTable(
    '#sc-receipts-table',
    ['Penerimaan', 'PO / Supplier', 'Status', 'Aksi'],
    data.receipts,
    (row) => `
      <tr>
        <td>
          <div class="cell-title">${escapeHtml(row.receiptNumber)}</div>
          <div class="cell-muted">${escapeHtml(row.merchantName)} • ${escapeHtml(formatDateTime(row.createdAt))}</div>
        </td>
        <td>
          <div class="cell-title">${escapeHtml(row.purchaseOrderNumber || 'Tanpa PO')}</div>
          <div class="cell-muted">${escapeHtml(row.supplierName || '—')}</div>
        </td>
        <td>${statusBadge(row.status)}</td>
        <td>${scActions([
          row.status === 'draft' && state.canWriteSupplyChain
            ? scButton('Selesaikan', `data-sc-gr-complete="${escapeHtml(row.id)}"`)
            : '',
        ])}</td>
      </tr>
    `,
    'Belum ada penerimaan barang',
    'Penerimaan dibuat dari purchase order yang sudah dikirim.',
  );

  scRenderTable(
    '#sc-warehouse-receipts-table',
    ['Penerimaan', 'Gudang', 'Kuantitas', 'Status', 'Aksi'],
    data.warehouseReceipts,
    (row) => `
      <tr>
        <td>
          <div class="cell-title">${escapeHtml(row.receiptNumber)}</div>
          <div class="cell-muted">${escapeHtml(row.merchantName)} • ${escapeHtml(formatDateTime(row.createdAt))}</div>
        </td>
        <td>
          <div class="cell-title">${escapeHtml(row.warehouseName)}</div>
          <div class="cell-muted">Sumber ${escapeHtml(row.source || '—')}</div>
        </td>
        <td>
          <div class="cell-title">${formatNumber(row.receivedQuantity)} / ${formatNumber(row.expectedQuantity)}</div>
        </td>
        <td>${statusBadge(row.status)}</td>
        <td>—</td>
      </tr>
    `,
    'Belum ada penerimaan gudang',
    'Penerimaan gudang dibuat otomatis saat barang diterima dari supplier.',
  );

  scRenderTable(
    '#sc-putaway-table',
    ['Tugas', 'Barang', 'Tujuan', 'Status', 'Aksi'],
    data.putaway,
    (row) => `
      <tr>
        <td>
          <div class="cell-title">${escapeHtml(row.taskNumber)}</div>
          <div class="cell-muted">${escapeHtml(row.warehouseName)} • ${escapeHtml(formatDateTime(row.createdAt))}</div>
        </td>
        <td>
          <div class="cell-title">${escapeHtml(row.inventoryItemName)}</div>
          <div class="cell-muted">${formatNumber(row.quantity)} unit • batch ${escapeHtml(row.batchNumber || '—')}</div>
        </td>
        <td>${escapeHtml(shortId(row.destinationLocationId))}</td>
        <td>${statusBadge(row.status)}</td>
        <td>${scActions([
          ['pending', 'in_progress'].includes(row.status) && state.canWriteSupplyChain
            ? scButton('Proses', `data-sc-putaway-process="${escapeHtml(row.id)}"`)
            : '',
        ])}</td>
      </tr>
    `,
    'Belum ada tugas put-away',
    'Tugas put-away dibuat otomatis setelah penerimaan barang selesai.',
  );

  scRenderTable(
    '#sc-allocations-table',
    ['Alokasi', 'Barang', 'Jumlah', 'Status', 'Aksi'],
    data.allocations,
    (row) => `
      <tr>
        <td>
          <div class="cell-title">${escapeHtml(row.allocationNumber)}</div>
          <div class="cell-muted">${escapeHtml(row.warehouseName)} • ${escapeHtml(row.orderNumber || 'Tanpa order')}</div>
        </td>
        <td>
          <div class="cell-title">${escapeHtml(row.inventoryItemName)}</div>
          <div class="cell-muted">${escapeHtml(row.merchantName)}</div>
        </td>
        <td>${formatNumber(row.quantity)}</td>
        <td>${statusBadge(row.status)}</td>
        <td>${scActions([
          row.status === 'allocated' && state.canWriteSupplyChain
            ? scButton('Lepas', `data-sc-alloc-release="${escapeHtml(row.id)}"`)
            : '',
        ])}</td>
      </tr>
    `,
    'Belum ada alokasi gudang',
    'Alokasikan stok untuk mereservasi barang sebelum picking.',
  );

  scRenderTable(
    '#sc-picking-table',
    ['Picking', 'Gudang', 'Prioritas', 'Status', 'Aksi'],
    data.picking,
    (row) => `
      <tr>
        <td>
          <div class="cell-title">${escapeHtml(row.taskNumber)}</div>
          <div class="cell-muted">${escapeHtml(row.orderNumber || row.merchantName)}</div>
        </td>
        <td>${escapeHtml(row.warehouseName)}</td>
        <td>${scPriority(row.priority)}</td>
        <td>${statusBadge(row.status)}</td>
        <td>${scActions([
          row.status === 'pending' && state.canWriteSupplyChain
            ? scButton('Mulai', `data-sc-pick-start="${escapeHtml(row.id)}"`)
            : '',
          row.status === 'in_progress' && state.canWriteSupplyChain
            ? scButton('Selesai', `data-sc-pick-complete="${escapeHtml(row.id)}"`)
            : '',
          row.status === 'picked' && state.canManageSupplyChain
            ? scButton('Packing', `data-sc-pick-pack="${escapeHtml(row.id)}"`)
            : '',
        ])}</td>
      </tr>
    `,
    'Belum ada tugas picking',
    'Buat picking dari alokasi gudang yang masih aktif.',
  );

  scRenderTable(
    '#sc-packing-table',
    ['Packing', 'Gudang', 'Paket', 'Status', 'Aksi'],
    data.packing,
    (row) => `
      <tr>
        <td>
          <div class="cell-title">${escapeHtml(row.taskNumber)}</div>
          <div class="cell-muted">${escapeHtml(row.orderNumber || row.merchantName)}</div>
        </td>
        <td>${escapeHtml(row.warehouseName)}</td>
        <td>
          <div class="cell-title">${formatNumber(row.packageCount)} paket</div>
          <div class="cell-muted">${row.weightGram ? `${formatNumber(row.weightGram)} gram` : 'Berat belum diisi'}</div>
        </td>
        <td>${statusBadge(row.status)}</td>
        <td>${scActions([
          row.status === 'pending' && state.canWriteSupplyChain
            ? scButton('Mulai', `data-sc-pack-start="${escapeHtml(row.id)}"`)
            : '',
          row.status === 'packing' && state.canWriteSupplyChain
            ? scButton('Selesai', `data-sc-pack-complete="${escapeHtml(row.id)}"`)
            : '',
          row.status === 'packed' && state.canManageSupplyChain
            ? scButton('Kirim', `data-sc-pack-dispatch="${escapeHtml(row.id)}"`)
            : '',
        ])}</td>
      </tr>
    `,
    'Belum ada tugas packing',
    'Buat packing dari tugas picking yang sudah selesai.',
  );

  scRenderTable(
    '#sc-dispatch-table',
    ['Pengiriman', 'Kurir', 'Status', 'Aksi'],
    data.dispatch,
    (row) => `
      <tr>
        <td>
          <div class="cell-title">${escapeHtml(row.dispatchNumber)}</div>
          <div class="cell-muted">${escapeHtml(row.warehouseName)} • ${escapeHtml(row.orderNumber || row.merchantName)}</div>
        </td>
        <td>
          <div class="cell-title">${escapeHtml(row.courierName || '—')}</div>
          <div class="cell-muted">${escapeHtml(row.trackingNumber || 'Tanpa resi')}</div>
        </td>
        <td>${statusBadge(row.status)}</td>
        <td>${scActions([
          row.status === 'pending' && state.canWriteSupplyChain
            ? scButton('Berangkat', `data-sc-dispatch-send="${escapeHtml(row.id)}"`)
            : '',
          ['dispatched', 'in_transit'].includes(row.status) && state.canWriteSupplyChain
            ? scButton('Terkirim', `data-sc-dispatch-deliver="${escapeHtml(row.id)}"`)
            : '',
        ])}</td>
      </tr>
    `,
    'Belum ada pengiriman',
    'Buat pengiriman dari paket yang sudah selesai dipacking.',
  );

  scRenderTable(
    '#sc-returns-table',
    ['Retur', 'Alasan', 'Jumlah', 'Status', 'Aksi'],
    data.returns,
    (row) => `
      <tr>
        <td>
          <div class="cell-title">${escapeHtml(row.returnNumber)}</div>
          <div class="cell-muted">${escapeHtml(row.warehouseName)} • ${escapeHtml(row.orderNumber || row.merchantName)}</div>
        </td>
        <td>${escapeHtml(row.reason)}</td>
        <td>${formatNumber(row.quantity)}</td>
        <td>${statusBadge(row.status)}</td>
        <td>${scActions([
          row.status === 'requested' && state.canManageSupplyChain
            ? scButton('Setujui', `data-sc-return-approve="${escapeHtml(row.id)}"`)
            : '',
          row.status === 'approved' && state.canWriteSupplyChain
            ? scButton('Terima', `data-sc-return-receive="${escapeHtml(row.id)}"`)
            : '',
          row.status === 'received' && state.canWriteSupplyChain
            ? scButton('Restock', `data-sc-return-restock="${escapeHtml(row.id)}"`)
            : '',
          ['requested', 'approved'].includes(row.status) && state.canManageSupplyChain
            ? scButton('Tolak', `data-sc-return-reject="${escapeHtml(row.id)}"`)
            : '',
        ])}</td>
      </tr>
    `,
    'Belum ada retur gudang',
    'Catat retur pelanggan atau barang yang kembali ke gudang.',
  );

  scRenderTable(
    '#sc-groups-table',
    ['Grup', 'Target', 'Harga target', 'Status', 'Aksi'],
    data.groups,
    (row) => `
      <tr>
        <td>
          <div class="cell-title">${escapeHtml(row.groupNumber)}</div>
          <div class="cell-muted">${escapeHtml(row.title)} • ${escapeHtml(row.merchantName)}</div>
        </td>
        <td>
          <div class="cell-title">${formatNumber(row.currentQuantity)} / ${formatNumber(row.targetQuantity)} ${escapeHtml(row.unit)}</div>
          <div class="cell-muted">Tutup ${escapeHtml(formatDateTime(row.closesAt))}</div>
        </td>
        <td>${formatMoney(row.targetPrice)} / ${escapeHtml(row.unit)}</td>
        <td>${statusBadge(row.status)}</td>
        <td>${scActions([
          row.status === 'open' && state.canManageSupplyChain
            ? scButton('Tutup', `data-sc-group-close="${escapeHtml(row.id)}"`)
            : '',
        ])}</td>
      </tr>
    `,
    'Belum ada grup pembelian',
    'Buat grup pembelian kolektif untuk menyatukan kebutuhan merchant.',
  );

  scRenderTable(
    '#sc-history-table',
    ['Waktu', 'Entitas', 'Perubahan status', 'Catatan'],
    data.histories,
    (row) => `
      <tr>
        <td>
          <div class="cell-title">${escapeHtml(formatDateTime(row.createdAt))}</div>
          <div class="cell-muted">${escapeHtml(row.changedByName || 'Sistem')}</div>
        </td>
        <td>
          <div class="cell-title">${escapeHtml(entityLabel(row.entityType))}</div>
          <div class="cell-muted">${escapeHtml(shortId(row.entityId))}</div>
        </td>
        <td>
          <div class="cell-title">${escapeHtml(row.fromStatus ? statusLabel(row.fromStatus) : 'Awal')} → ${escapeHtml(statusLabel(row.toStatus))}</div>
        </td>
        <td>${escapeHtml(row.note || '—')}</td>
      </tr>
    `,
    'Belum ada riwayat fulfillment',
    'Riwayat muncul saat put-away, picking, packing, pengiriman, atau retur berubah status.',
  );
}

async function scRunAction(path, successTitle, options = {}) {
  try {
    await api(path, {
      method: options.method ?? 'POST',
      body: options.body ?? {},
    });
    showToast(successTitle);
    await loadSupplyChain(true);
  } catch (error) {
    showToast('Aksi gagal', error.message, 'error');
  }
}

/* ---------------------- Supply chain modal helpers --------------------- */

async function openScSupplierModal() {
  openModal({
    title: 'Supplier baru',
    kicker: 'Rantai pasok',
    subtitle: 'Memuat pedagang...',
    body: tableLoading(4),
  });
  try {
    const merchants = (await api('/merchants?limit=100')).data ?? [];
    if (!merchants.length) {
      closeModal();
      showToast('Data belum tersedia', 'Tambahkan pedagang terlebih dahulu.', 'error');
      return;
    }
    const modal = openModal({
      title: 'Supplier baru',
      kicker: 'Rantai pasok',
      subtitle: 'Supplier terikat pada satu pedagang dan digunakan oleh pengadaan.',
      body: `
        <form id="sc-supplier-form" class="form-grid">
          <label class="field field-span">
            <span>Pedagang *</span>
            <select name="merchantId" required>${inventoryMerchantOptions(merchants)}</select>
          </label>
          <label class="field field-span">
            <span>Nama supplier *</span>
            <input name="name" required minlength="2" maxlength="255" placeholder="Contoh: PT Sumber Pangan" />
          </label>
          <label class="field">
            <span>Nama kontak</span>
            <input name="contactName" maxlength="255" />
          </label>
          <label class="field">
            <span>Email</span>
            <input name="contactEmail" type="email" maxlength="255" />
          </label>
          <label class="field">
            <span>Telepon</span>
            <input name="contactPhone" maxlength="32" />
          </label>
          <label class="field">
            <span>Kota</span>
            <input name="city" maxlength="120" />
          </label>
          <label class="field">
            <span>Termin (hari)</span>
            <input name="paymentTermDays" type="number" min="0" max="3650" value="0" />
          </label>
          <label class="field">
            <span>Status</span>
            <select name="status">
              <option value="active">Aktif</option>
              <option value="inactive">Nonaktif</option>
              <option value="suspended">Ditangguhkan</option>
            </select>
          </label>
          <label class="field field-span">
            <span>Alamat</span>
            <textarea name="address" rows="2" maxlength="2000"></textarea>
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" type="submit" form="sc-supplier-form" id="sc-supplier-submit">${icon('check')} Simpan supplier</button>
      `,
    });
    const form = modal.querySelector('#sc-supplier-form');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const submit = modal.querySelector('#sc-supplier-submit');
      submit.disabled = true;
      try {
        await api('/supply-chain/suppliers', {
          method: 'POST',
          body: {
            merchantId: String(data.get('merchantId') ?? ''),
            name: String(data.get('name') ?? '').trim(),
            contactName: String(data.get('contactName') ?? '').trim() || undefined,
            contactEmail: String(data.get('contactEmail') ?? '').trim() || undefined,
            contactPhone: String(data.get('contactPhone') ?? '').trim() || undefined,
            city: String(data.get('city') ?? '').trim() || undefined,
            paymentTermDays: Number(data.get('paymentTermDays') ?? 0),
            status: String(data.get('status') ?? 'active'),
            address: String(data.get('address') ?? '').trim() || undefined,
          },
        });
        closeModal();
        showToast('Supplier dibuat');
        await loadSupplyChain(true);
      } catch (error) {
        submit.disabled = false;
        showToast('Gagal menyimpan', error.message, 'error');
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat data', error.message, 'error');
  }
}

async function openScRequisitionModal() {
  openModal({
    title: 'Permintaan pembelian',
    kicker: 'Pengadaan',
    subtitle: 'Memuat pedagang, gudang, dan item...',
    body: tableLoading(4),
  });
  try {
    const { merchants, warehouses, items } = await scCommonData();
    if (!merchants.length) {
      closeModal();
      showToast('Data belum tersedia', 'Tambahkan pedagang terlebih dahulu.', 'error');
      return;
    }
    const firstMerchant = merchants[0].id;
    const modal = openModal({
      title: 'Permintaan pembelian',
      kicker: 'Pengadaan',
      subtitle: 'Permintaan berisi satu baris item; dapat diajukan dan disetujui sebelum menjadi PO.',
      wide: true,
      body: `
        <form id="sc-requisition-form" class="form-grid">
          <label class="field">
            <span>Pedagang *</span>
            <select name="merchantId" id="sc-pr-merchant" required>${inventoryMerchantOptions(merchants, firstMerchant)}</select>
          </label>
          <label class="field">
            <span>Gudang tujuan</span>
            <select name="warehouseId" id="sc-pr-warehouse">${inventoryWarehouseOptions(warehouses, '', firstMerchant)}</select>
          </label>
          <label class="field field-span">
            <span>Judul permintaan *</span>
            <input name="title" required minlength="3" maxlength="255" placeholder="Contoh: Bahan baku minggu ini" />
          </label>
          <label class="field">
            <span>Prioritas</span>
            <select name="priority">
              <option value="normal">Normal</option>
              <option value="low">Rendah</option>
              <option value="high">Tinggi</option>
              <option value="urgent">Mendesak</option>
            </select>
          </label>
          <label class="field">
            <span>Dibutuhkan sebelum</span>
            <input name="neededBy" type="date" />
          </label>
          <label class="field">
            <span>Item persediaan</span>
            <select name="inventoryItemId" id="sc-pr-item">${inventoryItemOptions(items, firstMerchant)}</select>
          </label>
          <label class="field">
            <span>Jumlah *</span>
            <input name="quantity" type="number" min="0.001" step="0.001" required value="1" />
          </label>
          <label class="field">
            <span>Estimasi harga satuan</span>
            <input name="estimatedUnitPrice" type="number" min="0" step="0.01" value="0" />
          </label>
          <label class="field field-span">
            <span>Deskripsi item *</span>
            <input name="description" id="sc-pr-description" required minlength="2" maxlength="500" placeholder="Nama bahan atau barang" />
          </label>
          <label class="field field-span">
            <span>Catatan</span>
            <textarea name="notes" rows="2" maxlength="2000"></textarea>
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" type="submit" form="sc-requisition-form" id="sc-pr-submit">${icon('check')} Simpan permintaan</button>
      `,
    });
    const form = modal.querySelector('#sc-requisition-form');
    const merchantSelect = modal.querySelector('#sc-pr-merchant');
    const warehouseSelect = modal.querySelector('#sc-pr-warehouse');
    const itemSelect = modal.querySelector('#sc-pr-item');
    const descriptionInput = modal.querySelector('#sc-pr-description');
    const refreshMerchant = () => {
      warehouseSelect.innerHTML = inventoryWarehouseOptions(warehouses, '', merchantSelect.value);
      itemSelect.innerHTML = inventoryItemOptions(items, merchantSelect.value);
    };
    merchantSelect.addEventListener('change', refreshMerchant);
    itemSelect.addEventListener('change', () => {
      const item = items.find((row) => row.id === itemSelect.value);
      if (item && !descriptionInput.value.trim()) descriptionInput.value = item.productName ?? '';
    });
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const submit = modal.querySelector('#sc-pr-submit');
      const itemId = String(data.get('inventoryItemId') ?? '');
      const selectedItem = items.find((row) => row.id === itemId);
      const description =
        String(data.get('description') ?? '').trim() || selectedItem?.productName || '';
      if (!description) {
        showToast('Data belum lengkap', 'Pilih item atau isi deskripsi item.', 'error');
        return;
      }
      submit.disabled = true;
      try {
        await api('/supply-chain/purchase-requisitions', {
          method: 'POST',
          body: {
            merchantId: merchantSelect.value,
            warehouseId: warehouseSelect.value || undefined,
            title: String(data.get('title') ?? '').trim(),
            priority: String(data.get('priority') ?? 'normal'),
            neededBy: String(data.get('neededBy') ?? '').trim() || undefined,
            notes: String(data.get('notes') ?? '').trim() || undefined,
            items: [
              {
                inventoryItemId: itemId || undefined,
                description,
                quantity: String(data.get('quantity') ?? '0'),
                estimatedUnitPrice: String(data.get('estimatedUnitPrice') ?? '0'),
              },
            ],
          },
        });
        closeModal();
        showToast('Permintaan pembelian dibuat');
        await loadSupplyChain(true);
      } catch (error) {
        submit.disabled = false;
        showToast('Gagal menyimpan', error.message, 'error');
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat data', error.message, 'error');
  }
}

async function openScQuotationModal(requisitionId) {
  openModal({
    title: 'Penawaran supplier',
    kicker: 'Pengadaan',
    subtitle: 'Memuat detail permintaan...',
    body: tableLoading(4),
  });
  try {
    const requisitionResult = await api(`/supply-chain/purchase-requisitions/${requisitionId}`);
    const requisition = requisitionResult.data;
    const supplierResult = await api(
      `/supply-chain/supplier-options?merchantId=${encodeURIComponent(requisition.merchantId)}`,
    );
    const suppliers = supplierResult.data ?? [];
    if (!suppliers.length) {
      closeModal();
      showToast('Supplier belum ada', 'Tambahkan supplier untuk pedagang ini terlebih dahulu.', 'error');
      return;
    }
    const lines = requisition.items ?? [];
    if (!lines.length) {
      closeModal();
      showToast('Permintaan kosong', 'Permintaan tidak memiliki item.', 'error');
      return;
    }
    const modal = openModal({
      title: 'Penawaran supplier',
      kicker: 'Pengadaan',
      subtitle: `${requisition.requisitionNumber} • ${requisition.merchantName}`,
      wide: true,
      body: `
        <form id="sc-quotation-form" class="form-grid">
          <label class="field field-span">
            <span>Supplier *</span>
            <select name="supplierId" required>${scSupplierOptions(suppliers)}</select>
          </label>
          <label class="field">
            <span>Berlaku sampai</span>
            <input name="validUntil" type="date" />
          </label>
          <label class="field">
            <span>Termin pembayaran (hari)</span>
            <input name="paymentTermDays" type="number" min="0" max="3650" value="0" />
          </label>
          <label class="field">
            <span>Estimasi pengiriman (hari)</span>
            <input name="deliveryDays" type="number" min="0" max="3650" />
          </label>
          <label class="field field-span">
            <span>Catatan</span>
            <textarea name="notes" rows="2" maxlength="2000"></textarea>
          </label>
          <div class="field field-span">
            <span>Item penawaran</span>
            <div class="cell-muted">${lines.map((line) => `${escapeHtml(line.description)} • ${formatNumber(line.quantity)} × ${formatMoney(line.estimatedUnitPrice)}`).join('<br />')}</div>
          </div>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" type="submit" form="sc-quotation-form" id="sc-quotation-submit">${icon('check')} Simpan penawaran</button>
      `,
    });
    const form = modal.querySelector('#sc-quotation-form');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const submit = modal.querySelector('#sc-quotation-submit');
      submit.disabled = true;
      try {
        await api('/supply-chain/supplier-quotations', {
          method: 'POST',
          body: {
            merchantId: requisition.merchantId,
            supplierId: String(data.get('supplierId') ?? ''),
            requisitionId,
            validUntil: String(data.get('validUntil') ?? '').trim() || undefined,
            paymentTermDays: Number(data.get('paymentTermDays') ?? 0),
            deliveryDays: String(data.get('deliveryDays') ?? '').trim()
              ? Number(data.get('deliveryDays'))
              : undefined,
            notes: String(data.get('notes') ?? '').trim() || undefined,
            items: lines.map((line) => ({
              inventoryItemId: line.inventoryItemId ?? undefined,
              description: line.description,
              quantity: line.quantity,
              unitPrice: line.estimatedUnitPrice ?? '0',
            })),
          },
        });
        closeModal();
        showToast('Penawaran supplier dibuat');
        await loadSupplyChain(true);
      } catch (error) {
        submit.disabled = false;
        showToast('Gagal menyimpan', error.message, 'error');
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat data', error.message, 'error');
  }
}

async function openScConvertRequisitionModal(requisitionId) {
  const requisition = state.supplyChain?.requisitions.find((row) => row.id === requisitionId);
  if (!requisition) return;
  openModal({
    title: 'Buat purchase order',
    kicker: 'Pengadaan',
    subtitle: 'Memuat supplier dan gudang...',
    body: tableLoading(4),
  });
  try {
    const [{ warehouses }, suppliersResult] = await Promise.all([
      scCommonData(),
      api(`/supply-chain/supplier-options?merchantId=${encodeURIComponent(requisition.merchantId)}`),
    ]);
    const suppliers = suppliersResult.data ?? [];
    if (!suppliers.length) {
      closeModal();
      showToast('Supplier belum ada', 'Tambahkan supplier untuk pedagang ini terlebih dahulu.', 'error');
      return;
    }
    const modal = openModal({
      title: 'Buat purchase order',
      kicker: 'Pengadaan',
      subtitle: `${requisition.requisitionNumber} • ${requisition.title}`,
      body: `
        <form id="sc-convert-pr-form" class="form-grid">
          <label class="field field-span">
            <span>Supplier *</span>
            <select name="supplierId" required>${scSupplierOptions(suppliers)}</select>
          </label>
          <label class="field field-span">
            <span>Gudang tujuan</span>
            <select name="warehouseId">${inventoryWarehouseOptions(warehouses, '', requisition.merchantId)}</select>
          </label>
          <label class="field">
            <span>Perkiraan pengiriman</span>
            <input name="expectedDeliveryDate" type="date" />
          </label>
          <label class="field">
            <span>Termin pembayaran (hari)</span>
            <input name="paymentTermDays" type="number" min="0" max="3650" value="0" />
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" type="submit" form="sc-convert-pr-form" id="sc-convert-pr-submit">${icon('check')} Buat PO</button>
      `,
    });
    const form = modal.querySelector('#sc-convert-pr-form');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const submit = modal.querySelector('#sc-convert-pr-submit');
      submit.disabled = true;
      try {
        await api(`/supply-chain/purchase-requisitions/${requisitionId}/convert`, {
          method: 'POST',
          body: {
            supplierId: String(data.get('supplierId') ?? ''),
            warehouseId: String(data.get('warehouseId') ?? '').trim() || undefined,
            expectedDeliveryDate: String(data.get('expectedDeliveryDate') ?? '').trim() || undefined,
            paymentTermDays: Number(data.get('paymentTermDays') ?? 0),
          },
        });
        closeModal();
        showToast('Purchase order dibuat');
        await loadSupplyChain(true);
      } catch (error) {
        submit.disabled = false;
        showToast('Gagal membuat PO', error.message, 'error');
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat data', error.message, 'error');
  }
}

async function openScConvertQuotationModal(quotationId) {
  const quotation = state.supplyChain?.quotations.find((row) => row.id === quotationId);
  if (!quotation) return;
  openModal({
    title: 'Buat PO dari penawaran',
    kicker: 'Pengadaan',
    subtitle: 'Memuat gudang...',
    body: tableLoading(3),
  });
  try {
    const warehouses = (await api('/inventory/warehouses?limit=100')).data ?? [];
    const modal = openModal({
      title: 'Buat PO dari penawaran',
      kicker: 'Pengadaan',
      subtitle: `${quotation.quotationNumber} • ${quotation.supplierName}`,
      body: `
        <form id="sc-convert-quotation-form" class="form-grid">
          <label class="field field-span">
            <span>Gudang tujuan</span>
            <select name="warehouseId">${inventoryWarehouseOptions(warehouses, '', quotation.merchantId)}</select>
          </label>
          <label class="field field-span">
            <span>Perkiraan pengiriman</span>
            <input name="expectedDeliveryDate" type="date" />
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" type="submit" form="sc-convert-quotation-form" id="sc-convert-quotation-submit">${icon('check')} Buat PO</button>
      `,
    });
    const form = modal.querySelector('#sc-convert-quotation-form');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const submit = modal.querySelector('#sc-convert-quotation-submit');
      submit.disabled = true;
      try {
        await api(`/supply-chain/supplier-quotations/${quotationId}/convert`, {
          method: 'POST',
          body: {
            warehouseId: String(data.get('warehouseId') ?? '').trim() || undefined,
            expectedDeliveryDate: String(data.get('expectedDeliveryDate') ?? '').trim() || undefined,
          },
        });
        closeModal();
        showToast('Purchase order dibuat');
        await loadSupplyChain(true);
      } catch (error) {
        submit.disabled = false;
        showToast('Gagal membuat PO', error.message, 'error');
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat data', error.message, 'error');
  }
}

async function openScGoodsReceiptModal(orderId) {
  openModal({
    title: 'Penerimaan barang',
    kicker: 'Gudang',
    subtitle: 'Memuat purchase order...',
    body: tableLoading(4),
  });
  try {
    const orderResult = await api(`/supply-chain/purchase-orders/${orderId}`);
    const order = orderResult.data;
    const warehouses = (await api('/inventory/warehouses?limit=100')).data ?? [];
    const merchantWarehouses = warehouses.filter((row) => row.merchantId === order.merchantId);
    if (!merchantWarehouses.length) {
      closeModal();
      showToast('Gudang belum ada', 'Tambahkan gudang untuk pedagang ini terlebih dahulu.', 'error');
      return;
    }
    const lines = (order.items ?? []).filter(
      (line) => Number(line.quantity) - Number(line.receivedQuantity ?? 0) > 0,
    );
    if (!lines.length) {
      closeModal();
      showToast('Tidak ada sisa', 'Semua item purchase order sudah diterima.', 'error');
      return;
    }
    const defaultWarehouse = merchantWarehouses.find((row) => row.id === order.warehouseId) ?? merchantWarehouses[0];
    const modal = openModal({
      title: 'Penerimaan barang',
      kicker: 'Gudang',
      subtitle: `${order.orderNumber} • ${order.supplierName}`,
      wide: true,
      body: `
        <form id="sc-gr-form" class="form-grid">
          <label class="field">
            <span>Gudang *</span>
            <select name="warehouseId" id="sc-gr-warehouse" required>${inventoryWarehouseOptions(merchantWarehouses, defaultWarehouse.id)}</select>
          </label>
          <label class="field">
            <span>Lokasi penerimaan *</span>
            <select name="warehouseLocationId" id="sc-gr-location" required></select>
          </label>
          <label class="field">
            <span>Batch number</span>
            <input name="batchNumber" maxlength="100" placeholder="Opsional" />
          </label>
          <label class="field">
            <span>Catatan</span>
            <input name="notes" maxlength="2000" placeholder="Kondisi barang" />
          </label>
          <div class="field field-span">
            <span>Item diterima</span>
            <div class="table-wrap">
              <table class="table">
                <thead><tr><th>Item</th><th>Sisa</th><th>Diterima</th><th>Ditolak</th></tr></thead>
                <tbody>
                  ${lines
                    .map((line) => {
                      const remaining = Number(line.quantity) - Number(line.receivedQuantity ?? 0);
                      return `
                        <tr data-sc-gr-line data-po-item="${escapeHtml(line.id)}" data-inventory-item="${escapeHtml(line.inventoryItemId || '')}" data-description="${escapeHtml(line.description)}" data-unit-cost="${escapeHtml(line.unitPrice ?? '0')}">
                          <td>${escapeHtml(line.description)}</td>
                          <td>${formatNumber(remaining)}</td>
                          <td><input class="sc-gr-received" type="number" min="0" step="0.001" max="${remaining}" value="${remaining}" style="max-width: 110px;" /></td>
                          <td><input class="sc-gr-rejected" type="number" min="0" step="0.001" value="0" style="max-width: 110px;" /></td>
                        </tr>
                      `;
                    })
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" type="submit" form="sc-gr-form" id="sc-gr-submit">${icon('check')} Simpan penerimaan</button>
      `,
    });
    const form = modal.querySelector('#sc-gr-form');
    const locationSelect = modal.querySelector('#sc-gr-location');
    const warehouseSelect = modal.querySelector('#sc-gr-warehouse');
    const refreshLocations = async () => {
      locationSelect.innerHTML = await inventoryLocationOptions(warehouseSelect.value);
    };
    warehouseSelect.addEventListener('change', () => {
      void refreshLocations();
    });
    await refreshLocations();
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const submit = modal.querySelector('#sc-gr-submit');
      const batchNumber = String(data.get('batchNumber') ?? '').trim() || undefined;
      const items = [...form.querySelectorAll('[data-sc-gr-line]')]
        .map((line) => {
          const received = Number(line.querySelector('.sc-gr-received')?.value ?? 0);
          const rejected = Number(line.querySelector('.sc-gr-rejected')?.value ?? 0);
          if (received <= 0) return null;
          return {
            purchaseOrderItemId: line.dataset.poItem,
            inventoryItemId: line.dataset.inventoryItem || undefined,
            description: line.dataset.description,
            quantityReceived: String(received),
            quantityRejected: String(rejected || 0),
            unitCost: line.dataset.unitCost || '0',
            batchNumber,
          };
        })
        .filter(Boolean);
      if (!items.length) {
        showToast('Belum ada item', 'Isi jumlah diterima lebih dari 0.', 'error');
        return;
      }
      if (!locationSelect.value) {
        showToast('Lokasi belum dipilih', 'Pilih lokasi penerimaan barang.', 'error');
        return;
      }
      submit.disabled = true;
      try {
        await api('/supply-chain/goods-receipts', {
          method: 'POST',
          body: {
            merchantId: order.merchantId,
            warehouseId: warehouseSelect.value,
            warehouseLocationId: locationSelect.value,
            purchaseOrderId: order.id,
            notes: String(data.get('notes') ?? '').trim() || undefined,
            items,
          },
        });
        closeModal();
        showToast('Penerimaan barang dibuat');
        await loadSupplyChain(true);
      } catch (error) {
        submit.disabled = false;
        showToast('Gagal menyimpan', error.message, 'error');
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat data', error.message, 'error');
  }
}

async function openScPutawayModal(taskId) {
  const task = state.supplyChain?.putaway.find((row) => row.id === taskId);
  if (!task) return;
  openModal({
    title: 'Proses put-away',
    kicker: 'Gudang',
    subtitle: 'Memuat lokasi penyimpanan...',
    body: tableLoading(3),
  });
  try {
    const locations = await inventoryLocationOptions(task.warehouseId, task.destinationLocationId ?? '');
    const modal = openModal({
      title: 'Proses put-away',
      kicker: 'Gudang',
      subtitle: `${task.taskNumber} • ${task.inventoryItemName}`,
      body: `
        <form id="sc-putaway-form" class="form-grid">
          <label class="field field-span">
            <span>Lokasi tujuan *</span>
            <select name="destinationLocationId" required>${locations}</select>
          </label>
          <div class="field field-span">
            <div class="cell-muted">${formatNumber(task.quantity)} unit • batch ${escapeHtml(task.batchNumber || '—')}</div>
          </div>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" type="submit" form="sc-putaway-form" id="sc-putaway-submit">${icon('check')} Selesaikan put-away</button>
      `,
    });
    const form = modal.querySelector('#sc-putaway-form');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const destinationLocationId = String(data.get('destinationLocationId') ?? '');
      if (!destinationLocationId) {
        showToast('Lokasi belum dipilih', 'Pilih lokasi tujuan penyimpanan.', 'error');
        return;
      }
      const submit = modal.querySelector('#sc-putaway-submit');
      submit.disabled = true;
      try {
        await api(`/supply-chain/putaway-tasks/${taskId}`, {
          method: 'PATCH',
          body: { destinationLocationId },
        });
        await api(`/supply-chain/putaway-tasks/${taskId}/complete`, { method: 'POST', body: {} });
        closeModal();
        showToast('Put-away selesai');
        await loadSupplyChain(true);
      } catch (error) {
        submit.disabled = false;
        showToast('Gagal memproses', error.message, 'error');
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat data', error.message, 'error');
  }
}

async function openScAllocationModal() {
  openModal({
    title: 'Alokasi gudang',
    kicker: 'Gudang',
    subtitle: 'Memuat data gudang...',
    body: tableLoading(4),
  });
  try {
    const { merchants, warehouses, items } = await scCommonData();
    if (!warehouses.length || !items.length) {
      closeModal();
      showToast('Data belum tersedia', 'Tambahkan gudang dan item persediaan terlebih dahulu.', 'error');
      return;
    }
    const firstMerchant = warehouses[0].merchantId;
    const modal = openModal({
      title: 'Alokasi gudang',
      kicker: 'Gudang',
      subtitle: 'Alokasi mereservasi stok untuk order sebelum picking.',
      body: `
        <form id="sc-allocation-form" class="form-grid">
          <label class="field field-span">
            <span>Pedagang *</span>
            <select name="merchantId" id="sc-alloc-merchant" required>${inventoryMerchantOptions(merchants, firstMerchant)}</select>
          </label>
          <label class="field">
            <span>Gudang *</span>
            <select name="warehouseId" id="sc-alloc-warehouse" required>${inventoryWarehouseOptions(warehouses, '', firstMerchant)}</select>
          </label>
          <label class="field">
            <span>Lokasi *</span>
            <select name="warehouseLocationId" id="sc-alloc-location" required></select>
          </label>
          <label class="field field-span">
            <span>Item *</span>
            <select name="inventoryItemId" id="sc-alloc-item" required>${inventoryItemOptions(items, firstMerchant)}</select>
          </label>
          <label class="field">
            <span>Jumlah *</span>
            <input name="quantity" type="number" min="0.001" step="0.001" required value="1" />
          </label>
          <label class="field">
            <span>Catatan</span>
            <input name="notes" maxlength="2000" />
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" type="submit" form="sc-allocation-form" id="sc-alloc-submit">${icon('check')} Simpan alokasi</button>
      `,
    });
    const form = modal.querySelector('#sc-allocation-form');
    const merchantSelect = modal.querySelector('#sc-alloc-merchant');
    const warehouseSelect = modal.querySelector('#sc-alloc-warehouse');
    const locationSelect = modal.querySelector('#sc-alloc-location');
    const itemSelect = modal.querySelector('#sc-alloc-item');
    const refreshLocations = async () => {
      locationSelect.innerHTML = await inventoryLocationOptions(warehouseSelect.value);
    };
    const refreshMerchant = async () => {
      warehouseSelect.innerHTML = inventoryWarehouseOptions(warehouses, '', merchantSelect.value);
      itemSelect.innerHTML = inventoryItemOptions(items, merchantSelect.value);
      await refreshLocations();
    };
    merchantSelect.addEventListener('change', () => {
      void refreshMerchant();
    });
    warehouseSelect.addEventListener('change', () => {
      void refreshLocations();
    });
    await refreshLocations();
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const submit = modal.querySelector('#sc-alloc-submit');
      if (!locationSelect.value) {
        showToast('Lokasi belum dipilih', 'Pilih lokasi stok.', 'error');
        return;
      }
      submit.disabled = true;
      try {
        await api('/supply-chain/warehouse-allocations', {
          method: 'POST',
          body: {
            merchantId: merchantSelect.value,
            warehouseId: warehouseSelect.value,
            warehouseLocationId: locationSelect.value,
            inventoryItemId: itemSelect.value,
            quantity: String(data.get('quantity') ?? '0'),
            notes: String(data.get('notes') ?? '').trim() || undefined,
          },
        });
        closeModal();
        showToast('Alokasi dibuat');
        await loadSupplyChain(true);
      } catch (error) {
        submit.disabled = false;
        showToast('Gagal menyimpan', error.message, 'error');
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat data', error.message, 'error');
  }
}

async function openScPickingModal(prefillAllocationId = '') {
  openModal({
    title: 'Tugas picking',
    kicker: 'Gudang',
    subtitle: 'Memuat alokasi aktif...',
    body: tableLoading(3),
  });
  try {
    const allocations = (await api('/supply-chain/warehouse-allocations?limit=100&status=allocated')).data ?? [];
    if (!allocations.length) {
      closeModal();
      showToast('Belum ada alokasi', 'Buat alokasi gudang terlebih dahulu.', 'error');
      return;
    }
    const selected = allocations.find((row) => row.id === prefillAllocationId) ?? allocations[0];
    const modal = openModal({
      title: 'Tugas picking',
      kicker: 'Gudang',
      subtitle: 'Picking mengambil barang dari lokasi alokasi.',
      body: `
        <form id="sc-picking-form" class="form-grid">
          <label class="field field-span">
            <span>Alokasi *</span>
            <select name="allocationId" required>
              ${allocations
                .map(
                  (row) =>
                    `<option value="${escapeHtml(row.id)}" ${row.id === selected.id ? 'selected' : ''}>${escapeHtml(row.allocationNumber)} • ${escapeHtml(row.inventoryItemName)} • ${formatNumber(row.quantity)}</option>`,
                )
                .join('')}
            </select>
          </label>
          <label class="field">
            <span>Prioritas</span>
            <select name="priority">
              <option value="normal">Normal</option>
              <option value="low">Rendah</option>
              <option value="high">Tinggi</option>
              <option value="urgent">Mendesak</option>
            </select>
          </label>
          <label class="field field-span">
            <span>Catatan</span>
            <textarea name="notes" rows="2" maxlength="2000"></textarea>
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" type="submit" form="sc-picking-form" id="sc-picking-submit">${icon('check')} Buat picking</button>
      `,
    });
    const form = modal.querySelector('#sc-picking-form');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const allocationId = String(data.get('allocationId') ?? '');
      const allocation = allocations.find((row) => row.id === allocationId);
      if (!allocation) return;
      const submit = modal.querySelector('#sc-picking-submit');
      submit.disabled = true;
      try {
        await api('/supply-chain/picking-tasks', {
          method: 'POST',
          body: {
            merchantId: allocation.merchantId,
            warehouseId: allocation.warehouseId,
            allocationId,
            priority: String(data.get('priority') ?? 'normal'),
            notes: String(data.get('notes') ?? '').trim() || undefined,
          },
        });
        closeModal();
        showToast('Tugas picking dibuat');
        await loadSupplyChain(true);
      } catch (error) {
        submit.disabled = false;
        showToast('Gagal membuat picking', error.message, 'error');
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat data', error.message, 'error');
  }
}

async function openScPackingModal(prefillPickingId = '') {
  openModal({
    title: 'Tugas packing',
    kicker: 'Gudang',
    subtitle: 'Memuat picking selesai...',
    body: tableLoading(3),
  });
  try {
    const picking = (await api('/supply-chain/picking-tasks?limit=100&status=picked')).data ?? [];
    if (!picking.length) {
      closeModal();
      showToast('Belum ada picking selesai', 'Selesaikan tugas picking terlebih dahulu.', 'error');
      return;
    }
    const selected = picking.find((row) => row.id === prefillPickingId) ?? picking[0];
    const modal = openModal({
      title: 'Tugas packing',
      kicker: 'Gudang',
      subtitle: 'Packing menyiapkan paket sebelum pengiriman.',
      body: `
        <form id="sc-packing-form" class="form-grid">
          <label class="field field-span">
            <span>Picking *</span>
            <select name="pickingTaskId" required>
              ${picking
                .map(
                  (row) =>
                    `<option value="${escapeHtml(row.id)}" ${row.id === selected.id ? 'selected' : ''}>${escapeHtml(row.taskNumber)} • ${escapeHtml(row.merchantName)}</option>`,
                )
                .join('')}
            </select>
          </label>
          <label class="field">
            <span>Jumlah paket *</span>
            <input name="packageCount" type="number" min="1" max="1000" value="1" required />
          </label>
          <label class="field">
            <span>Berat (gram)</span>
            <input name="weightGram" type="number" min="0" />
          </label>
          <label class="field">
            <span>Dimensi</span>
            <input name="dimensions" maxlength="64" placeholder="Contoh: 20x20x15" />
          </label>
          <label class="field field-span">
            <span>Catatan</span>
            <textarea name="notes" rows="2" maxlength="2000"></textarea>
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" type="submit" form="sc-packing-form" id="sc-packing-submit">${icon('check')} Buat packing</button>
      `,
    });
    const form = modal.querySelector('#sc-packing-form');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const pickingTaskId = String(data.get('pickingTaskId') ?? '');
      const pickingRow = picking.find((row) => row.id === pickingTaskId);
      if (!pickingRow) return;
      const submit = modal.querySelector('#sc-packing-submit');
      submit.disabled = true;
      try {
        await api('/supply-chain/packing-tasks', {
          method: 'POST',
          body: {
            merchantId: pickingRow.merchantId,
            warehouseId: pickingRow.warehouseId,
            pickingTaskId,
            packageCount: Number(data.get('packageCount') ?? 1),
            weightGram: String(data.get('weightGram') ?? '').trim()
              ? Number(data.get('weightGram'))
              : undefined,
            dimensions: String(data.get('dimensions') ?? '').trim() || undefined,
            notes: String(data.get('notes') ?? '').trim() || undefined,
          },
        });
        closeModal();
        showToast('Tugas packing dibuat');
        await loadSupplyChain(true);
      } catch (error) {
        submit.disabled = false;
        showToast('Gagal membuat packing', error.message, 'error');
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat data', error.message, 'error');
  }
}

async function openScDispatchModal(prefillPackingId = '') {
  openModal({
    title: 'Pengiriman',
    kicker: 'Gudang',
    subtitle: 'Memuat paket siap kirim...',
    body: tableLoading(3),
  });
  try {
    const packing = (await api('/supply-chain/packing-tasks?limit=100&status=packed')).data ?? [];
    if (!packing.length) {
      closeModal();
      showToast('Belum ada paket siap kirim', 'Selesaikan tugas packing terlebih dahulu.', 'error');
      return;
    }
    const selected = packing.find((row) => row.id === prefillPackingId) ?? packing[0];
    const modal = openModal({
      title: 'Pengiriman',
      kicker: 'Gudang',
      subtitle: 'Catat pengiriman paket ke pelanggan.',
      body: `
        <form id="sc-dispatch-form" class="form-grid">
          <label class="field field-span">
            <span>Packing *</span>
            <select name="packingTaskId" required>
              ${packing
                .map(
                  (row) =>
                    `<option value="${escapeHtml(row.id)}" ${row.id === selected.id ? 'selected' : ''}>${escapeHtml(row.taskNumber)} • ${escapeHtml(row.merchantName)}</option>`,
                )
                .join('')}
            </select>
          </label>
          <label class="field">
            <span>Kurir</span>
            <input name="courierName" maxlength="255" />
          </label>
          <label class="field">
            <span>Nomor resi</span>
            <input name="trackingNumber" maxlength="128" />
          </label>
          <label class="field">
            <span>Nomor kendaraan</span>
            <input name="vehicleNumber" maxlength="64" />
          </label>
          <label class="field">
            <span>Nama penerima</span>
            <input name="recipientName" maxlength="255" />
          </label>
          <label class="field field-span">
            <span>Catatan</span>
            <textarea name="notes" rows="2" maxlength="2000"></textarea>
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" type="submit" form="sc-dispatch-form" id="sc-dispatch-submit">${icon('check')} Buat pengiriman</button>
      `,
    });
    const form = modal.querySelector('#sc-dispatch-form');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const packingTaskId = String(data.get('packingTaskId') ?? '');
      const packingRow = packing.find((row) => row.id === packingTaskId);
      if (!packingRow) return;
      const submit = modal.querySelector('#sc-dispatch-submit');
      submit.disabled = true;
      try {
        await api('/supply-chain/dispatch-records', {
          method: 'POST',
          body: {
            merchantId: packingRow.merchantId,
            warehouseId: packingRow.warehouseId,
            packingTaskId,
            courierName: String(data.get('courierName') ?? '').trim() || undefined,
            trackingNumber: String(data.get('trackingNumber') ?? '').trim() || undefined,
            vehicleNumber: String(data.get('vehicleNumber') ?? '').trim() || undefined,
            recipientName: String(data.get('recipientName') ?? '').trim() || undefined,
            notes: String(data.get('notes') ?? '').trim() || undefined,
          },
        });
        closeModal();
        showToast('Pengiriman dibuat');
        await loadSupplyChain(true);
      } catch (error) {
        submit.disabled = false;
        showToast('Gagal membuat pengiriman', error.message, 'error');
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat data', error.message, 'error');
  }
}

async function openScReturnModal() {
  openModal({
    title: 'Retur gudang',
    kicker: 'Gudang',
    subtitle: 'Memuat data gudang...',
    body: tableLoading(4),
  });
  try {
    const { merchants, warehouses, items } = await scCommonData();
    if (!warehouses.length) {
      closeModal();
      showToast('Gudang belum ada', 'Tambahkan gudang terlebih dahulu.', 'error');
      return;
    }
    const firstMerchant = warehouses[0].merchantId;
    const modal = openModal({
      title: 'Retur gudang',
      kicker: 'Gudang',
      subtitle: 'Catat barang yang kembali ke gudang.',
      body: `
        <form id="sc-return-form" class="form-grid">
          <label class="field field-span">
            <span>Pedagang *</span>
            <select name="merchantId" id="sc-return-merchant" required>${inventoryMerchantOptions(merchants, firstMerchant)}</select>
          </label>
          <label class="field">
            <span>Gudang *</span>
            <select name="warehouseId" id="sc-return-warehouse" required>${inventoryWarehouseOptions(warehouses, '', firstMerchant)}</select>
          </label>
          <label class="field">
            <span>Lokasi *</span>
            <select name="warehouseLocationId" id="sc-return-location" required></select>
          </label>
          <label class="field field-span">
            <span>Item *</span>
            <select name="inventoryItemId" id="sc-return-item" required>${inventoryItemOptions(items, firstMerchant)}</select>
          </label>
          <label class="field">
            <span>Jumlah *</span>
            <input name="quantity" type="number" min="0.001" step="0.001" required value="1" />
          </label>
          <label class="field field-span">
            <span>Alasan *</span>
            <input name="reason" required minlength="3" maxlength="2000" placeholder="Contoh: barang rusak dari pelanggan" />
          </label>
          <label class="field field-span">
            <span>Catatan</span>
            <textarea name="notes" rows="2" maxlength="2000"></textarea>
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" type="submit" form="sc-return-form" id="sc-return-submit">${icon('check')} Simpan retur</button>
      `,
    });
    const form = modal.querySelector('#sc-return-form');
    const merchantSelect = modal.querySelector('#sc-return-merchant');
    const warehouseSelect = modal.querySelector('#sc-return-warehouse');
    const locationSelect = modal.querySelector('#sc-return-location');
    const itemSelect = modal.querySelector('#sc-return-item');
    const refreshLocations = async () => {
      locationSelect.innerHTML = await inventoryLocationOptions(warehouseSelect.value);
    };
    const refreshMerchant = async () => {
      warehouseSelect.innerHTML = inventoryWarehouseOptions(warehouses, '', merchantSelect.value);
      itemSelect.innerHTML = inventoryItemOptions(items, merchantSelect.value);
      await refreshLocations();
    };
    merchantSelect.addEventListener('change', () => {
      void refreshMerchant();
    });
    warehouseSelect.addEventListener('change', () => {
      void refreshLocations();
    });
    await refreshLocations();
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      if (!locationSelect.value || !itemSelect.value) {
        showToast('Data belum lengkap', 'Pilih lokasi dan item retur.', 'error');
        return;
      }
      const submit = modal.querySelector('#sc-return-submit');
      submit.disabled = true;
      try {
        await api('/supply-chain/warehouse-returns', {
          method: 'POST',
          body: {
            merchantId: merchantSelect.value,
            warehouseId: warehouseSelect.value,
            warehouseLocationId: locationSelect.value,
            inventoryItemId: itemSelect.value,
            quantity: String(data.get('quantity') ?? '0'),
            reason: String(data.get('reason') ?? '').trim(),
            notes: String(data.get('notes') ?? '').trim() || undefined,
          },
        });
        closeModal();
        showToast('Retur gudang dibuat');
        await loadSupplyChain(true);
      } catch (error) {
        submit.disabled = false;
        showToast('Gagal menyimpan retur', error.message, 'error');
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat data', error.message, 'error');
  }
}

async function openScGroupModal() {
  openModal({
    title: 'Grup pembelian kolektif',
    kicker: 'Pengadaan',
    subtitle: 'Memuat pedagang...',
    body: tableLoading(3),
  });
  try {
    const merchants = (await api('/merchants?limit=100')).data ?? [];
    if (!merchants.length) {
      closeModal();
      showToast('Pedagang belum ada', 'Tambahkan pedagang terlebih dahulu.', 'error');
      return;
    }
    const firstMerchant = merchants[0].id;
    const modal = openModal({
      title: 'Grup pembelian kolektif',
      kicker: 'Pengadaan',
      subtitle: 'Gabungkan kebutuhan pembelian untuk mendapatkan harga lebih baik.',
      body: `
        <form id="sc-group-form" class="form-grid">
          <label class="field">
            <span>Pedagang *</span>
            <select name="merchantId" id="sc-group-merchant" required>${inventoryMerchantOptions(merchants, firstMerchant)}</select>
          </label>
          <label class="field">
            <span>Supplier</span>
            <select name="supplierId" id="sc-group-supplier"><option value="">Pilih supplier</option></select>
          </label>
          <label class="field field-span">
            <span>Judul *</span>
            <input name="title" required minlength="3" maxlength="255" placeholder="Contoh: Pembelian minyak goreng bersama" />
          </label>
          <label class="field">
            <span>Target jumlah *</span>
            <input name="targetQuantity" type="number" min="0.001" step="0.001" required value="1" />
          </label>
          <label class="field">
            <span>Satuan</span>
            <input name="unit" maxlength="32" value="pcs" />
          </label>
          <label class="field">
            <span>Harga target</span>
            <input name="targetPrice" type="number" min="0" step="0.01" value="0" />
          </label>
          <label class="field">
            <span>Ditutup pada</span>
            <input name="closesAt" type="datetime-local" />
          </label>
          <label class="field field-span">
            <span>Deskripsi</span>
            <textarea name="description" rows="2" maxlength="2000"></textarea>
          </label>
        </form>
      `,
      footer: `
        <button class="button button-ghost" type="button" data-modal-close>Batal</button>
        <button class="button button-primary" type="submit" form="sc-group-form" id="sc-group-submit">${icon('check')} Simpan grup</button>
      `,
    });
    const form = modal.querySelector('#sc-group-form');
    const merchantSelect = modal.querySelector('#sc-group-merchant');
    const supplierSelect = modal.querySelector('#sc-group-supplier');
    const refreshSuppliers = async () => {
      supplierSelect.innerHTML = '<option value="">Pilih supplier</option>';
      if (!merchantSelect.value) return;
      const result = await api(
        `/supply-chain/supplier-options?merchantId=${encodeURIComponent(merchantSelect.value)}`,
      );
      supplierSelect.innerHTML = scSupplierOptions(result.data ?? []);
    };
    merchantSelect.addEventListener('change', () => {
      void refreshSuppliers();
    });
    await refreshSuppliers();
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const submit = modal.querySelector('#sc-group-submit');
      const closesAt = String(data.get('closesAt') ?? '').trim();
      submit.disabled = true;
      try {
        await api('/supply-chain/collective-purchase-groups', {
          method: 'POST',
          body: {
            merchantId: merchantSelect.value,
            supplierId: supplierSelect.value || undefined,
            title: String(data.get('title') ?? '').trim(),
            targetQuantity: String(data.get('targetQuantity') ?? '0'),
            unit: String(data.get('unit') ?? 'pcs').trim() || 'pcs',
            targetPrice: String(data.get('targetPrice') ?? '0'),
            closesAt: closesAt ? new Date(closesAt).toISOString() : undefined,
            description: String(data.get('description') ?? '').trim() || undefined,
          },
        });
        closeModal();
        showToast('Grup pembelian dibuat');
        await loadSupplyChain(true);
      } catch (error) {
        submit.disabled = false;
        showToast('Gagal menyimpan', error.message, 'error');
      }
    });
  } catch (error) {
    closeModal();
    showToast('Gagal memuat data', error.message, 'error');
  }
}

/* --------------------------------- Audit ------------------------------ */

async function loadAudit(force = false) {
  const sequence = ++state.sequences.audit;
  const filters = state.filters.audit;

  if (!state.audit || force) {
    $('#audit-table').innerHTML = tableLoading(6);
  }
  $('#audit-count').textContent = 'Memuat…';
  setSpinner('#refresh-audit', true);

  try {
    const result = await api(
      `/audit-logs${buildQuery({ page: 1, limit: 100, action: filters.search, entityType: filters.entityType })}`,
    );
    if (sequence !== state.sequences.audit) return;
    state.audit = result;
    renderAudit();
  } catch (error) {
    if (sequence !== state.sequences.audit) return;
    $('#audit-count').textContent = 'Gagal memuat';
    $('#audit-table').innerHTML = errorState(error.message, 'data-retry-audit');
  } finally {
    if (sequence === state.sequences.audit) setSpinner('#refresh-audit', false);
  }
}

function renderAudit() {
  const result = state.audit;
  if (!result) return;
  const rows = result.data ?? [];
  const total = Number(result.meta?.total ?? rows.length);
  $('#audit-count').textContent = `${formatNumber(total)} aktivitas`;

  if (!rows.length) {
    $('#audit-table').innerHTML = emptyState(
      'Belum ada audit log',
      state.filters.audit.search || state.filters.audit.entityType
        ? 'Tidak ada aktivitas yang cocok dengan filter ini.'
        : 'Aktivitas perubahan data akan tercatat otomatis di sini.',
    );
    return;
  }

  $('#audit-table').innerHTML = `
    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr>
            <th>Waktu</th>
            <th>Aksi</th>
            <th>Entitas</th>
            <th>Aktor</th>
            <th>IP</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (row) => `
                <tr>
                  <td class="cell-nowrap">
                    <span class="cell-main">${escapeHtml(formatDateTime(row.createdAt))}</span>
                    <span class="cell-sub">${escapeHtml(relativeTime(row.createdAt))}</span>
                  </td>
                  <td>
                    <span class="cell-main">${escapeHtml(actionLabel(row.action))}</span>
                    <span class="cell-sub"><span class="cell-code">${escapeHtml(row.action)}</span></span>
                  </td>
                  <td>
                    <span class="cell-main">${escapeHtml(entityLabel(row.entityType))}</span>
                    <span class="cell-sub">${escapeHtml(shortId(row.entityId))}</span>
                  </td>
                  <td><span class="cell-code">${escapeHtml(shortId(row.actorUserId))}</span></td>
                  <td class="cell-muted">${escapeHtml(row.ipAddress ?? '—')}</td>
                  <td>
                    <button class="action-link" type="button" data-audit-detail="${escapeHtml(row.id)}">
                      ${icon('arrow-right')} Detail
                    </button>
                  </td>
                </tr>
              `,
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function openAuditDetail(auditId) {
  const row = state.audit?.data?.find((item) => item.id === auditId);
  if (!row) return;

  const jsonBlock = (value) => {
    if (value === null || value === undefined) return '<span class="cell-muted">—</span>';
    const formatted = typeof value === 'string' ? value : JSON.stringify(value, null, 2);
    return `<pre class="json-block">${escapeHtml(formatted)}</pre>`;
  };

  openModal({
    title: actionLabel(row.action),
    kicker: 'Audit trail',
    subtitle: `${entityLabel(row.entityType)} · ${formatDateTime(row.createdAt)}`,
    wide: true,
    body: `
      <dl class="detail-list">
        <div class="detail-row"><dt>Action</dt><dd><span class="cell-code">${escapeHtml(row.action)}</span></dd></div>
        <div class="detail-row"><dt>Entity</dt><dd>${escapeHtml(entityLabel(row.entityType))} · ${escapeHtml(row.entityId ?? '—')}</dd></div>
        <div class="detail-row"><dt>Aktor</dt><dd>${escapeHtml(row.actorUserId ?? 'Sistem')}</dd></div>
        <div class="detail-row"><dt>IP address</dt><dd>${escapeHtml(row.ipAddress ?? '—')}</dd></div>
        <div class="detail-row"><dt>User agent</dt><dd>${escapeHtml(row.userAgent ?? '—')}</dd></div>
      </dl>
      <div class="detail-list" style="margin-top:14px">
        <div class="detail-row"><dt>Nilai lama</dt><dd>${jsonBlock(row.oldValues)}</dd></div>
        <div class="detail-row"><dt>Nilai baru</dt><dd>${jsonBlock(row.newValues)}</dd></div>
      </div>
    `,
    footer: '<button class="button button-ghost" type="button" data-modal-close>Tutup</button>',
  });
}

/* -------------------------------- Sidebar ----------------------------- */

function openSidebar() {
  $('#sidebar').classList.add('is-open');
  $('#sidebar-backdrop').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  $('#sidebar').classList.remove('is-open');
  $('#sidebar-backdrop').hidden = true;
  if (!state.modalClose) document.body.style.overflow = '';
}

function setSpinner(selector, active) {
  $(selector)?.classList.toggle('is-spinning', active);
}

async function refreshActiveView() {
  const button = $('#refresh-button');
  button.classList.add('is-spinning');
  try {
    await loadView(state.activeView);
  } finally {
    setTimeout(() => button.classList.remove('is-spinning'), 350);
  }
}

async function logout() {
  const token = getToken();
  const button = $('#logout-button');
  button.disabled = true;
  button.innerHTML = '<span class="spinner"></span><span>Keluar…</span>';
  try {
    if (token) {
      await fetch(`${API_BASE}/auth/logout`, {
        method: 'POST',
        headers: { authorization: `Bearer ${token}` },
      });
    }
  } catch {
    // Session lokal tetap dibersihkan walau request logout gagal.
  } finally {
    clearSession();
    window.location.replace('/login');
  }
}

/* --------------------------- Marketing & CRM -------------------------- */

const MKT_MARKETING_TABLES = [
  '#mkt-campaigns-table',
  '#mkt-promotions-table',
  '#mkt-coupons-table',
  '#mkt-ads-table',
  '#mkt-performance-table',
];

const MKT_CRM_TABLES = [
  '#crm-customers-table',
  '#crm-groups-table',
  '#crm-segments-table',
  '#crm-loyalty-table',
  '#crm-interactions-table',
  '#crm-complaints-table',
];

function mktOptions(rows, labelFn, selectedId = '') {
  const options = rows
    .map(
      (row) =>
        `<option value="${escapeHtml(row.id)}" ${row.id === selectedId ? 'selected' : ''}>${escapeHtml(labelFn(row))}</option>`,
    )
    .join('');
  return options;
}

function mktMerchantOptions(merchants, selectedId = '') {
  return (
    '<option value="">Pilih merchant</option>' +
    mktOptions(merchants, (row) => row.businessName || row.code, selectedId)
  );
}

function mktCustomerOptions(customers, selectedId = '') {
  return (
    '<option value="">Pilih pelanggan</option>' +
    mktOptions(
      customers,
      (row) => `${row.name} (${row.code})`,
      selectedId,
    )
  );
}

function mktCampaignOptions(campaigns, selectedId = '') {
  return (
    '<option value="">Tanpa kampanye</option>' +
    mktOptions(campaigns, (row) => `${row.name} (${row.code})`, selectedId)
  );
}

function mktPromotionOptions(promotions, selectedId = '') {
  return (
    '<option value="">Tanpa promosi</option>' +
    mktOptions(promotions, (row) => `${row.name} (${row.code})`, selectedId)
  );
}

function mktPeriod(start, end) {
  if (!start && !end) return '—';
  return `${formatDate(start)} – ${formatDate(end)}`;
}

function mktDiscountLabel(discountType, discountValue) {
  if (discountType === 'percentage') return `${formatNumber(discountValue)}%`;
  if (discountType === 'free_shipping') return 'Gratis ongkir';
  return formatMoney(discountValue);
}

async function mktMarketingData() {
  const [merchants, campaigns, promotions] = await Promise.all([
    api('/merchants?limit=100'),
    api('/marketing/campaigns?limit=100'),
    api('/marketing/promotions?limit=100'),
  ]);
  return {
    merchants: merchants.data ?? [],
    campaigns: campaigns.data ?? [],
    promotions: promotions.data ?? [],
  };
}

async function mktCrmData() {
  const [merchants, customers] = await Promise.all([
    api('/merchants?limit=100'),
    api('/marketing/customers?limit=100'),
  ]);
  return {
    merchants: merchants.data ?? [],
    customers: customers.data ?? [],
  };
}

/* ------------------------------- Marketing ---------------------------- */

async function loadMarketing(force = false) {
  const sequence = ++state.sequences.marketing;
  if (!force && state.marketing) {
    renderMarketing();
    return;
  }
  for (const selector of MKT_MARKETING_TABLES) {
    const host = $(selector);
    if (host) host.innerHTML = tableLoading(2);
  }
  try {
    const results = await Promise.all([
      api('/marketing/campaigns?limit=100'),
      api('/marketing/promotions?limit=100'),
      api('/marketing/coupons?limit=100'),
      api('/marketing/advertisements?limit=100'),
      api('/marketing/campaign-performance?limit=100'),
      api('/marketing/coupon-redemptions?limit=100'),
    ]);
    if (sequence !== state.sequences.marketing) return;
    state.marketing = {
      campaigns: results[0].data ?? [],
      promotions: results[1].data ?? [],
      coupons: results[2].data ?? [],
      advertisements: results[3].data ?? [],
      performance: results[4].data ?? [],
      redemptions: results[5].data ?? [],
    };
    renderMarketing();
  } catch (error) {
    if (sequence !== state.sequences.marketing) return;
    for (const selector of MKT_MARKETING_TABLES) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-mkt-retry');
    }
    showToast('Gagal memuat pemasaran', error.message, 'error');
  }
}

function renderMarketing() {
  const data = state.marketing;
  if (!data) return;
  const activeCampaigns = data.campaigns.filter((row) =>
    ['active', 'scheduled'].includes(row.status),
  ).length;
  const totalBudget = data.campaigns.reduce((sum, row) => sum + Number(row.budget ?? 0), 0);
  const activeCoupons = data.coupons.filter((row) => row.status === 'active').length;
  scSetText('#mkt-stat-campaigns', formatNumber(activeCampaigns));
  scSetText('#mkt-stat-budget', formatMoney(totalBudget));
  scSetText('#mkt-stat-coupons', formatNumber(activeCoupons));
  scSetText('#mkt-stat-redemptions', formatNumber(data.redemptions.length));
  const summary = $('#mkt-summary-badge');
  if (summary) {
    summary.hidden = activeCampaigns <= 0;
    summary.textContent = `${formatNumber(activeCampaigns)} kampanye aktif`;
  }
  scSetBadge('#mkt-campaign-count', data.campaigns.length, 'kampanye');
  scSetBadge('#mkt-promotion-count', data.promotions.length, 'promosi');
  scSetBadge('#mkt-coupon-count', data.coupons.length, 'kupon');
  scSetBadge('#mkt-ad-count', data.advertisements.length, 'iklan');
  scSetBadge('#mkt-performance-count', data.performance.length, 'catatan');

  scRenderTable(
    '#mkt-campaigns-table',
    ['Kampanye', 'Merchant', 'Anggaran', 'Periode', 'Status', 'Aksi'],
    data.campaigns,
    (row) => {
      const actions = [scButton('Detail', `data-mkt-action="campaign-detail" data-mkt-id="${escapeHtml(row.id)}"`)];
      if (state.canWriteMarketing) {
        if (['draft', 'scheduled', 'paused'].includes(row.status)) {
          actions.push(
            scButton('Aktifkan', `data-mkt-action="campaign" data-mkt-id="${escapeHtml(row.id)}" data-mkt-op="activate"`),
          );
        }
        if (row.status === 'active') {
          actions.push(
            scButton('Jeda', `data-mkt-action="campaign" data-mkt-id="${escapeHtml(row.id)}" data-mkt-op="pause"`),
          );
        }
        if (row.status === 'paused') {
          actions.push(
            scButton('Lanjutkan', `data-mkt-action="campaign" data-mkt-id="${escapeHtml(row.id)}" data-mkt-op="resume"`),
          );
        }
        if (['draft', 'scheduled', 'active', 'paused'].includes(row.status)) {
          actions.push(
            scButton('Batalkan', `data-mkt-action="campaign" data-mkt-id="${escapeHtml(row.id)}" data-mkt-op="cancel"`),
          );
        }
      }
      return `
        <tr>
          <td>
            <div class="cell-title">${escapeHtml(row.name)}</div>
            <div class="cell-muted">${escapeHtml(row.code)} • ${escapeHtml(row.objective)}</div>
          </td>
          <td>${escapeHtml(row.merchantName)}</td>
          <td>
            <div class="cell-title">${formatMoney(row.spent)} / ${formatMoney(row.budget)}</div>
            <div class="cell-muted">Target ${formatMoney(row.targetRevenue)}</div>
          </td>
          <td>${escapeHtml(mktPeriod(row.startsAt, row.endsAt))}</td>
          <td>${statusBadge(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada kampanye',
    'Buat kampanye untuk mulai merencanakan promosi dan iklan.',
  );

  scRenderTable(
    '#mkt-promotions-table',
    ['Promosi', 'Merchant', 'Tipe', 'Min. belanja', 'Status', 'Aksi'],
    data.promotions,
    (row) => {
      const actions = [];
      if (state.canWriteMarketing) {
        if (['draft', 'scheduled', 'paused'].includes(row.status)) {
          actions.push(scButton('Aktifkan', `data-mkt-action="promotion" data-mkt-id="${escapeHtml(row.id)}" data-mkt-op="activate"`));
        }
        if (row.status === 'active') {
          actions.push(scButton('Jeda', `data-mkt-action="promotion" data-mkt-id="${escapeHtml(row.id)}" data-mkt-op="pause"`));
        }
        if (['draft', 'scheduled', 'active', 'paused'].includes(row.status)) {
          actions.push(scButton('Batalkan', `data-mkt-action="promotion" data-mkt-id="${escapeHtml(row.id)}" data-mkt-op="cancel"`));
        }
      }
      return `
        <tr>
          <td>
            <div class="cell-title">${escapeHtml(row.name)}</div>
            <div class="cell-muted">${escapeHtml(row.code)}${row.campaignName ? ` • ${escapeHtml(row.campaignName)}` : ''}</div>
          </td>
          <td>${escapeHtml(row.merchantName)}</td>
          <td>${statusBadge(row.type)}</td>
          <td>${formatMoney(row.minPurchase)}</td>
          <td>${statusBadge(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada promosi',
    'Promosi dapat dikaitkan ke kampanye dan memiliki aturan diskon.',
  );

  scRenderTable(
    '#mkt-coupons-table',
    ['Kupon', 'Merchant', 'Diskon', 'Kuota', 'Periode', 'Status', 'Aksi'],
    data.coupons,
    (row) => {
      const actions = [];
      if (state.canWriteMarketing && row.status === 'active') {
        actions.push(scButton('Nonaktifkan', `data-mkt-action="coupon-deactivate" data-mkt-id="${escapeHtml(row.id)}"`));
      }
      return `
        <tr>
          <td>
            <div class="cell-title">${escapeHtml(row.code)}</div>
            <div class="cell-muted">${escapeHtml(row.name || row.promotionName || '—')}</div>
          </td>
          <td>${escapeHtml(row.merchantName)}</td>
          <td>${escapeHtml(mktDiscountLabel(row.discountType, row.discountValue))}</td>
          <td>${formatNumber(row.usedCount)} / ${row.usageLimit === null ? '∞' : formatNumber(row.usageLimit)}</td>
          <td>${escapeHtml(mktPeriod(row.startsAt, row.endsAt))}</td>
          <td>${statusBadge(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada kupon',
    'Buat kupon agar pelanggan dapat memperoleh potongan harga.',
  );

  scRenderTable(
    '#mkt-ads-table',
    ['Iklan', 'Merchant', 'Penempatan', 'Anggaran', 'Metrik', 'Status', 'Aksi'],
    data.advertisements,
    (row) => {
      const actions = [];
      if (state.canWriteMarketing && !['cancelled', 'completed'].includes(row.status)) {
        actions.push(scButton('Batalkan', `data-mkt-action="ad-cancel" data-mkt-id="${escapeHtml(row.id)}"`));
      }
      return `
        <tr>
          <td>
            <div class="cell-title">${escapeHtml(row.name)}</div>
            <div class="cell-muted">${escapeHtml(row.campaignName || row.type)}</div>
          </td>
          <td>${escapeHtml(row.merchantName)}</td>
          <td>${escapeHtml(row.placement || '—')}</td>
          <td>${formatMoney(row.spent)} / ${formatMoney(row.budget)}</td>
          <td>
            <div class="cell-title">${formatNumber(row.impressions)} tayang</div>
            <div class="cell-muted">${formatNumber(row.clicks)} klik • ${formatNumber(row.conversions)} konversi</div>
          </td>
          <td>${statusBadge(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada iklan',
    'Iklan dapat dihubungkan dengan kampanye dan penempatan tertentu.',
  );

  scRenderTable(
    '#mkt-performance-table',
    ['Kampanye', 'Channel', 'Tanggal', 'Tayangan / klik', 'Konversi', 'Belanja / pendapatan'],
    data.performance,
    (row) => `
      <tr>
        <td>
          <div class="cell-title">${escapeHtml(row.campaignName)}</div>
          <div class="cell-muted">${escapeHtml(row.merchantName)}</div>
        </td>
        <td>${escapeHtml(row.channelType || 'Semua channel')}</td>
        <td>${escapeHtml(formatDate(row.date))}</td>
        <td>${formatNumber(row.impressions)} / ${formatNumber(row.clicks)}</td>
        <td>${formatNumber(row.conversions)}</td>
        <td>
          <div class="cell-title">${formatMoney(row.spend)} / ${formatMoney(row.revenue)}</div>
          <div class="cell-muted">${formatNumber(row.orders)} order • ${formatNumber(row.newCustomers)} pelanggan baru</div>
        </td>
      </tr>
    `,
    'Belum ada data performa',
    'Catat performa harian per channel untuk mengukur hasil kampanye.',
  );
}

async function openMarketingCampaignDetail(id) {
  try {
    const result = await api(`/marketing/campaigns/${id}`);
    const campaign = result.data;
    const channels = (campaign.channels ?? [])
      .map(
        (row) => `
          <tr>
            <td>${escapeHtml(row.channelType)}</td>
            <td>${escapeHtml(row.name || '—')}</td>
            <td>${formatMoney(row.spent)} / ${formatMoney(row.budget)}</td>
            <td>${formatNumber(row.targetConversions)} target</td>
          </tr>`,
      )
      .join('');
    const performance = (campaign.performance ?? [])
      .map(
        (row) => `
          <tr>
            <td>${escapeHtml(formatDate(row.date))}</td>
            <td>${formatNumber(row.impressions)} / ${formatNumber(row.clicks)}</td>
            <td>${formatNumber(row.conversions)}</td>
            <td>${formatMoney(row.revenue)}</td>
          </tr>`,
      )
      .join('');
    openModal({
      title: campaign.name,
      kicker: 'Detail kampanye',
      subtitle: `${campaign.code} • ${campaign.merchantName ?? ''}`,
      wide: true,
      body: `
        <dl class="detail-list">
          <div class="detail-row"><dt>Status</dt><dd>${statusBadge(campaign.status)}</dd></div>
          <div class="detail-row"><dt>Objective</dt><dd>${escapeHtml(campaign.objective)}</dd></div>
          <div class="detail-row"><dt>Periode</dt><dd>${escapeHtml(mktPeriod(campaign.startsAt, campaign.endsAt))}</dd></div>
          <div class="detail-row"><dt>Anggaran</dt><dd>${formatMoney(campaign.spent)} / ${formatMoney(campaign.budget)}</dd></div>
          <div class="detail-row"><dt>Target pendapatan</dt><dd>${formatMoney(campaign.targetRevenue)}</dd></div>
          <div class="detail-row"><dt>Target audiens</dt><dd>${escapeHtml(campaign.targetAudience || '—')}</dd></div>
        </dl>
        <h4 class="detail-heading">Channel</h4>
        ${
          channels
            ? `<div class="table-wrap"><table class="table"><thead><tr><th>Channel</th><th>Nama</th><th>Belanja / anggaran</th><th>Target</th></tr></thead><tbody>${channels}</tbody></table></div>`
            : emptyState('Belum ada channel', 'Tambahkan channel agar performa dapat dipantau.')
        }
        <h4 class="detail-heading">Performa terbaru</h4>
        ${
          performance
            ? `<div class="table-wrap"><table class="table"><thead><tr><th>Tanggal</th><th>Tayangan / klik</th><th>Konversi</th><th>Pendapatan</th></tr></thead><tbody>${performance}</tbody></table></div>`
            : emptyState('Belum ada performa', 'Catat performa harian kampanye.')
        }
      `,
    });
  } catch (error) {
    showToast('Gagal memuat kampanye', error.message, 'error');
  }
}

function openMarketingCampaignModal(common) {
  const modal = openModal({
    title: 'Kampanye baru',
    kicker: 'Digital marketing',
    subtitle: 'Rencanakan kampanye multichannel untuk merchant.',
    body: `
      <form id="mkt-campaign-form" class="form-grid">
        <label class="field field-span"><span>Merchant</span><select name="merchantId" required>${mktMerchantOptions(common.merchants)}</select></label>
        <label class="field field-span"><span>Nama kampanye</span><input name="name" required maxlength="255" placeholder="contoh: Promo Ramadan 2026" /></label>
        <label class="field"><span>Objective</span><select name="objective"><option value="awareness">Awareness</option><option value="acquisition" selected>Akuisisi</option><option value="retention">Retensi</option><option value="engagement">Engagement</option></select></label>
        <label class="field"><span>Status</span><select name="status"><option value="draft">Draft</option><option value="scheduled">Dijadwalkan</option><option value="active">Aktif</option></select></label>
        <label class="field"><span>Anggaran</span><input name="budget" type="number" min="0" step="0.01" value="0" /></label>
        <label class="field"><span>Target pendapatan</span><input name="targetRevenue" type="number" min="0" step="0.01" value="0" /></label>
        <label class="field field-span"><span>Target audiens</span><textarea name="targetAudience" rows="2" maxlength="4000" placeholder="Opsional"></textarea></label>
        <label class="field field-span"><span>Deskripsi</span><textarea name="description" rows="2" maxlength="4000" placeholder="Opsional"></textarea></label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" type="submit" form="mkt-campaign-form">Simpan kampanye</button>
    `,
  });
  const form = modal?.querySelector('#mkt-campaign-form');
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const submit = modal.querySelector('button[type="submit"]');
    submit.disabled = true;
    try {
      await api('/marketing/campaigns', {
        method: 'POST',
        body: {
          merchantId: String(data.get('merchantId')),
          name: String(data.get('name')),
          objective: String(data.get('objective')),
          status: String(data.get('status')),
          budget: String(data.get('budget') || 0),
          targetRevenue: String(data.get('targetRevenue') || 0),
          targetAudience: String(data.get('targetAudience') || '') || undefined,
          description: String(data.get('description') || '') || undefined,
        },
      });
      closeModal();
      showToast('Kampanye dibuat', 'Data kampanye berhasil disimpan.');
      loadMarketing(true);
    } catch (error) {
      showToast('Gagal menyimpan kampanye', error.message, 'error');
    } finally {
      submit.disabled = false;
    }
  });
}

function openMarketingPromotionModal(common) {
  const modal = openModal({
    title: 'Promosi baru',
    kicker: 'Promotion engine',
    subtitle: 'Atur diskon dan batas pemakaian promosi.',
    body: `
      <form id="mkt-promotion-form" class="form-grid">
        <label class="field field-span"><span>Merchant</span><select name="merchantId" required>${mktMerchantOptions(common.merchants)}</select></label>
        <label class="field field-span"><span>Kampanye</span><select name="campaignId">${mktCampaignOptions(common.campaigns)}</select></label>
        <label class="field field-span"><span>Nama promosi</span><input name="name" required maxlength="255" placeholder="contoh: Diskon Akhir Pekan" /></label>
        <label class="field"><span>Tipe</span><select name="type"><option value="percentage">Persentase</option><option value="fixed_amount">Nominal tetap</option><option value="free_shipping">Gratis ongkir</option><option value="bundle">Bundle</option><option value="buy_x_get_y">Beli X dapat Y</option></select></label>
        <label class="field"><span>Status</span><select name="status"><option value="draft">Draft</option><option value="active" selected>Aktif</option></select></label>
        <label class="field"><span>Minimum belanja</span><input name="minPurchase" type="number" min="0" step="0.01" value="0" /></label>
        <label class="field"><span>Maksimum diskon</span><input name="maxDiscount" type="number" min="0" step="0.01" placeholder="Opsional" /></label>
        <label class="field"><span>Kuota pemakaian</span><input name="usageLimit" type="number" min="0" step="1" placeholder="Opsional" /></label>
        <label class="field"><span>Batas per pelanggan</span><input name="perCustomerLimit" type="number" min="0" step="1" placeholder="Opsional" /></label>
        <label class="field field-span"><span>Deskripsi</span><textarea name="description" rows="2" maxlength="4000" placeholder="Opsional"></textarea></label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" type="submit" form="mkt-promotion-form">Simpan promosi</button>
    `,
  });
  const form = modal?.querySelector('#mkt-promotion-form');
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const submit = modal.querySelector('button[type="submit"]');
    submit.disabled = true;
    try {
      await api('/marketing/promotions', {
        method: 'POST',
        body: {
          merchantId: String(data.get('merchantId')),
          campaignId: String(data.get('campaignId') || '') || undefined,
          name: String(data.get('name')),
          type: String(data.get('type')),
          status: String(data.get('status')),
          minPurchase: String(data.get('minPurchase') || 0),
          maxDiscount: String(data.get('maxDiscount') || '') || undefined,
          usageLimit: String(data.get('usageLimit') || '') || undefined,
          perCustomerLimit: String(data.get('perCustomerLimit') || '') || undefined,
          description: String(data.get('description') || '') || undefined,
        },
      });
      closeModal();
      showToast('Promosi dibuat', 'Promosi berhasil disimpan.');
      loadMarketing(true);
    } catch (error) {
      showToast('Gagal menyimpan promosi', error.message, 'error');
    } finally {
      submit.disabled = false;
    }
  });
}

function openMarketingCouponModal(common) {
  const modal = openModal({
    title: 'Kupon baru',
    kicker: 'Voucher & coupon',
    subtitle: 'Kupon dapat dipakai pada order commerce merchant.',
    body: `
      <form id="mkt-coupon-form" class="form-grid">
        <label class="field field-span"><span>Merchant</span><select name="merchantId" required>${mktMerchantOptions(common.merchants)}</select></label>
        <label class="field field-span"><span>Promosi</span><select name="promotionId">${mktPromotionOptions(common.promotions)}</select></label>
        <label class="field"><span>Kode kupon</span><input name="code" required maxlength="64" placeholder="contoh: HEMAT10" /></label>
        <label class="field"><span>Nama</span><input name="name" maxlength="255" placeholder="Opsional" /></label>
        <label class="field"><span>Tipe diskon</span><select name="discountType"><option value="percentage">Persentase</option><option value="fixed_amount">Nominal tetap</option><option value="free_shipping">Gratis ongkir</option></select></label>
        <label class="field"><span>Nilai diskon</span><input name="discountValue" type="number" min="0" step="0.01" value="0" /></label>
        <label class="field"><span>Minimum belanja</span><input name="minPurchase" type="number" min="0" step="0.01" value="0" /></label>
        <label class="field"><span>Maksimum diskon</span><input name="maxDiscount" type="number" min="0" step="0.01" placeholder="Opsional" /></label>
        <label class="field"><span>Kuota</span><input name="usageLimit" type="number" min="0" step="1" placeholder="Opsional" /></label>
        <label class="field"><span>Batas per pelanggan</span><input name="perCustomerLimit" type="number" min="0" step="1" placeholder="Opsional" /></label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" type="submit" form="mkt-coupon-form">Simpan kupon</button>
    `,
  });
  const form = modal?.querySelector('#mkt-coupon-form');
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const submit = modal.querySelector('button[type="submit"]');
    submit.disabled = true;
    try {
      await api('/marketing/coupons', {
        method: 'POST',
        body: {
          merchantId: String(data.get('merchantId')),
          promotionId: String(data.get('promotionId') || '') || undefined,
          code: String(data.get('code')).toUpperCase(),
          name: String(data.get('name') || '') || undefined,
          discountType: String(data.get('discountType')),
          discountValue: String(data.get('discountValue') || 0),
          minPurchase: String(data.get('minPurchase') || 0),
          maxDiscount: String(data.get('maxDiscount') || '') || undefined,
          usageLimit: String(data.get('usageLimit') || '') || undefined,
          perCustomerLimit: String(data.get('perCustomerLimit') || '') || undefined,
        },
      });
      closeModal();
      showToast('Kupon dibuat', 'Kupon siap digunakan pada order commerce.');
      loadMarketing(true);
    } catch (error) {
      showToast('Gagal menyimpan kupon', error.message, 'error');
    } finally {
      submit.disabled = false;
    }
  });
}

function openMarketingAdModal(common) {
  const modal = openModal({
    title: 'Iklan baru',
    kicker: 'Paid media',
    subtitle: 'Hubungkan iklan dengan kampanye dan penempatan.',
    body: `
      <form id="mkt-ad-form" class="form-grid">
        <label class="field field-span"><span>Merchant</span><select name="merchantId" required>${mktMerchantOptions(common.merchants)}</select></label>
        <label class="field field-span"><span>Kampanye</span><select name="campaignId">${mktCampaignOptions(common.campaigns)}</select></label>
        <label class="field field-span"><span>Nama iklan</span><input name="name" required maxlength="255" /></label>
        <label class="field"><span>Tipe</span><select name="type"><option value="banner">Banner</option><option value="sponsored_product">Produk sponsor</option><option value="social_post">Posting sosial</option><option value="email">Email</option><option value="other">Lainnya</option></select></label>
        <label class="field"><span>Status</span><select name="status"><option value="draft">Draft</option><option value="scheduled" selected>Dijadwalkan</option><option value="active">Aktif</option></select></label>
        <label class="field"><span>Penempatan</span><input name="placement" maxlength="128" placeholder="contoh: storefront_home" /></label>
        <label class="field"><span>Anggaran</span><input name="budget" type="number" min="0" step="0.01" value="0" /></label>
        <label class="field field-span"><span>URL kreatif</span><input name="creativeUrl" maxlength="2048" placeholder="https://..." /></label>
        <label class="field field-span"><span>URL target</span><input name="targetUrl" maxlength="2048" placeholder="https://..." /></label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" type="submit" form="mkt-ad-form">Simpan iklan</button>
    `,
  });
  const form = modal?.querySelector('#mkt-ad-form');
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const submit = modal.querySelector('button[type="submit"]');
    submit.disabled = true;
    try {
      await api('/marketing/advertisements', {
        method: 'POST',
        body: {
          merchantId: String(data.get('merchantId')),
          campaignId: String(data.get('campaignId') || '') || undefined,
          name: String(data.get('name')),
          type: String(data.get('type')),
          status: String(data.get('status')),
          placement: String(data.get('placement') || '') || undefined,
          budget: String(data.get('budget') || 0),
          creativeUrl: String(data.get('creativeUrl') || '') || undefined,
          targetUrl: String(data.get('targetUrl') || '') || undefined,
        },
      });
      closeModal();
      showToast('Iklan dibuat', 'Iklan berhasil disimpan.');
      loadMarketing(true);
    } catch (error) {
      showToast('Gagal menyimpan iklan', error.message, 'error');
    } finally {
      submit.disabled = false;
    }
  });
}

async function mktRunMarketingAction(action, id, op) {
  try {
    if (action === 'campaign') {
      await api(`/marketing/campaigns/${id}/${op}`, { method: 'POST' });
      showToast('Kampanye diperbarui', 'Status kampanye berhasil diubah.');
    } else if (action === 'promotion') {
      await api(`/marketing/promotions/${id}/${op}`, { method: 'POST' });
      showToast('Promosi diperbarui', 'Status promosi berhasil diubah.');
    } else if (action === 'coupon-deactivate') {
      await api(`/marketing/coupons/${id}`, { method: 'DELETE' });
      showToast('Kupon dinonaktifkan', 'Kupon tidak dapat dipakai lagi.');
    } else if (action === 'ad-cancel') {
      await api(`/marketing/advertisements/${id}`, { method: 'DELETE' });
      showToast('Iklan dibatalkan', 'Iklan berhasil dinonaktifkan.');
    }
    loadMarketing(true);
  } catch (error) {
    showToast('Aksi gagal', error.message, 'error');
  }
}

/* --------------------------------- CRM -------------------------------- */

async function loadCrm(force = false) {
  const sequence = ++state.sequences.crm;
  if (!force && state.crm) {
    renderCrm();
    return;
  }
  for (const selector of MKT_CRM_TABLES) {
    const host = $(selector);
    if (host) host.innerHTML = tableLoading(2);
  }
  try {
    const search = state.filters.crm.search
      ? `&search=${encodeURIComponent(state.filters.crm.search)}`
      : '';
    const results = await Promise.all([
      api(`/marketing/customers?limit=100${search}`),
      api('/marketing/customer-groups?limit=100'),
      api('/marketing/customer-segments?limit=100'),
      api('/marketing/loyalty-accounts?limit=100'),
      api('/marketing/interactions?limit=100'),
      api('/marketing/complaints?limit=100'),
    ]);
    if (sequence !== state.sequences.crm) return;
    state.crm = {
      customers: results[0].data ?? [],
      groups: results[1].data ?? [],
      segments: results[2].data ?? [],
      loyalty: results[3].data ?? [],
      interactions: results[4].data ?? [],
      complaints: results[5].data ?? [],
    };
    renderCrm();
  } catch (error) {
    if (sequence !== state.sequences.crm) return;
    for (const selector of MKT_CRM_TABLES) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-crm-retry');
    }
    showToast('Gagal memuat CRM', error.message, 'error');
  }
}

function renderCrm() {
  const data = state.crm;
  if (!data) return;
  const openComplaints = data.complaints.filter((row) =>
    ['open', 'in_progress'].includes(row.status),
  ).length;
  scSetText('#crm-stat-customers', formatNumber(data.customers.length));
  scSetText('#crm-stat-loyalty', formatNumber(data.loyalty.length));
  scSetText('#crm-stat-segments', formatNumber(data.groups.length + data.segments.length));
  scSetText('#crm-stat-complaints', formatNumber(openComplaints));
  const summary = $('#crm-summary-badge');
  if (summary) {
    summary.hidden = openComplaints <= 0;
    summary.textContent = `${formatNumber(openComplaints)} keluhan terbuka`;
  }
  scSetBadge('#crm-customer-count', data.customers.length, 'pelanggan');
  scSetBadge('#crm-group-count', data.groups.length, 'grup');
  scSetBadge('#crm-loyalty-count', data.loyalty.length, 'akun');
  scSetBadge('#crm-interaction-count', data.interactions.length, 'interaksi');
  scSetBadge('#crm-complaint-count', data.complaints.length, 'keluhan');

  scRenderTable(
    '#crm-customers-table',
    ['Pelanggan', 'Kontak', 'Merchant', 'Aktivitas', 'Status', 'Aksi'],
    data.customers,
    (row) => `
      <tr>
        <td>
          <div class="cell-title">${escapeHtml(row.name)}</div>
          <div class="cell-muted">${escapeHtml(row.code)} • ${escapeHtml(statusLabel(row.source))}</div>
        </td>
        <td>
          <div class="cell-title">${escapeHtml(row.email || '—')}</div>
          <div class="cell-muted">${escapeHtml(row.phone || '—')}</div>
        </td>
        <td>${escapeHtml(row.merchantName)}</td>
        <td>
          <div class="cell-title">${formatNumber(row.totalOrders)} order</div>
          <div class="cell-muted">${formatMoney(row.totalSpent)} • ${escapeHtml(formatDate(row.lastOrderAt))}</div>
        </td>
        <td>${statusBadge(row.status)}</td>
        <td>${scActions([
          scButton('Detail', `data-mkt-action="customer-detail" data-mkt-id="${escapeHtml(row.id)}"`),
        ])}</td>
      </tr>
    `,
    'Belum ada pelanggan',
    'Tambahkan pelanggan atau hubungkan pengguna commerce ke profil CRM.',
  );

  scRenderTable(
    '#crm-groups-table',
    ['Grup pelanggan', 'Merchant', 'Diskon', 'Status', 'Aksi'],
    data.groups,
    (row) => `
      <tr>
        <td>
          <div class="cell-title">${escapeHtml(row.name)}</div>
          <div class="cell-muted">${escapeHtml(row.code)}</div>
        </td>
        <td>${escapeHtml(row.merchantName)}</td>
        <td>${formatNumber(row.discountPercent)}%</td>
        <td>${statusBadge(row.status)}</td>
        <td>${scActions([
          scButton('Detail', `data-mkt-action="group-detail" data-mkt-id="${escapeHtml(row.id)}"`),
        ])}</td>
      </tr>
    `,
    'Belum ada grup pelanggan',
    'Grup membantu mengelompokkan pelanggan dengan benefit khusus.',
  );

  scRenderTable(
    '#crm-segments-table',
    ['Segmen pelanggan', 'Merchant', 'Tipe', 'Anggota', 'Status', 'Aksi'],
    data.segments,
    (row) => {
      const actions = [
        scButton('Detail', `data-mkt-action="segment-detail" data-mkt-id="${escapeHtml(row.id)}"`),
      ];
      if (row.type === 'dynamic' && state.canWriteCrm) {
        actions.push(
          scButton('Refresh', `data-mkt-action="segment-refresh" data-mkt-id="${escapeHtml(row.id)}"`),
        );
      }
      return `
        <tr>
          <td>
            <div class="cell-title">${escapeHtml(row.name)}</div>
            <div class="cell-muted">${escapeHtml(row.code)}</div>
          </td>
          <td>${escapeHtml(row.merchantName)}</td>
          <td>${statusBadge(row.type)}</td>
          <td>${formatNumber(row.memberCount)}</td>
          <td>${statusBadge(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada segmen',
    'Segmen dinamis diperbarui otomatis berdasarkan kriteria.',
  );

  scRenderTable(
    '#crm-loyalty-table',
    ['Member', 'Pelanggan', 'Saldo poin', 'Lifetime', 'Tier', 'Status', 'Aksi'],
    data.loyalty,
    (row) => `
      <tr>
        <td>
          <div class="cell-title">${escapeHtml(row.memberCode)}</div>
          <div class="cell-muted">${escapeHtml(row.merchantName)}</div>
        </td>
        <td>
          <div class="cell-title">${escapeHtml(row.customerName)}</div>
          <div class="cell-muted">${escapeHtml(row.customerCode)}</div>
        </td>
        <td>${formatNumber(row.pointsBalance)}</td>
        <td>
          <div class="cell-title">${formatNumber(row.lifetimePoints)} poin</div>
          <div class="cell-muted">${formatMoney(row.lifetimeSpend)}</div>
        </td>
        <td>${statusBadge(row.tier)}</td>
        <td>${statusBadge(row.status)}</td>
        <td>${scActions(
          state.canWriteCrm
            ? [scButton('Poin', `data-mkt-action="loyalty-points" data-mkt-id="${escapeHtml(row.id)}" data-mkt-name="${escapeHtml(row.customerName)}"`)]
            : [],
        )}</td>
      </tr>
    `,
    'Belum ada akun loyalty',
    'Buat akun loyalty untuk mulai mengumpulkan dan menukar poin pelanggan.',
  );

  scRenderTable(
    '#crm-interactions-table',
    ['Interaksi', 'Pelanggan', 'Arah', 'Jadwal', 'Status', 'Aksi'],
    data.interactions,
    (row) => {
      const actions = [];
      if (state.canWriteCrm && row.status === 'open') {
        actions.push(scButton('Selesai', `data-mkt-action="interaction-complete" data-mkt-id="${escapeHtml(row.id)}"`));
        actions.push(scButton('Batalkan', `data-mkt-action="interaction-cancel" data-mkt-id="${escapeHtml(row.id)}"`));
      }
      return `
        <tr>
          <td>
            <div class="cell-title">${escapeHtml(row.subject || statusLabel(row.type))}</div>
            <div class="cell-muted">${escapeHtml(row.customerName)} • ${escapeHtml(statusLabel(row.type))}</div>
          </td>
          <td>${escapeHtml(row.customerCode)}</td>
          <td>${statusBadge(row.direction)}</td>
          <td>${escapeHtml(formatDateTime(row.scheduledAt))}</td>
          <td>${statusBadge(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada interaksi',
    'Catat telepon, email, WhatsApp, dan tindak lanjut pelanggan.',
  );

  scRenderTable(
    '#crm-complaints-table',
    ['Keluhan', 'Pelanggan', 'Prioritas', 'Penugasan', 'Status', 'Aksi'],
    data.complaints,
    (row) => {
      const actions = [scButton('Detail', `data-mkt-action="complaint-detail" data-mkt-id="${escapeHtml(row.id)}"`)];
      if (state.canWriteCrm) {
        if (row.status === 'open') {
          actions.push(scButton('Proses', `data-mkt-action="complaint-start" data-mkt-id="${escapeHtml(row.id)}"`));
        }
        if (['open', 'in_progress'].includes(row.status)) {
          actions.push(scButton('Selesaikan', `data-mkt-action="complaint-resolve" data-mkt-id="${escapeHtml(row.id)}"`));
        }
        if (state.canManageCrm && ['resolved', 'rejected'].includes(row.status)) {
          actions.push(scButton('Tutup', `data-mkt-action="complaint-close" data-mkt-id="${escapeHtml(row.id)}"`));
        }
      }
      return `
        <tr>
          <td>
            <div class="cell-title">${escapeHtml(row.subject)}</div>
            <div class="cell-muted">${escapeHtml(row.complaintNumber)} • ${escapeHtml(row.category || '—')}</div>
          </td>
          <td>${escapeHtml(row.customerName)}</td>
          <td>${statusBadge(row.priority)}</td>
          <td>${escapeHtml(row.assignedToName || '—')}</td>
          <td>${statusBadge(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada keluhan',
    'Keluhan pelanggan akan muncul di sini untuk ditindaklanjuti.',
  );
}

async function openCustomerDetail(id) {
  try {
    const result = await api(`/marketing/customers/${id}`);
    const customer = result.data;
    const groups = (customer.groups ?? []).map((row) => escapeHtml(row.name)).join(', ') || '—';
    const segments = (customer.segments ?? []).map((row) => escapeHtml(row.name)).join(', ') || '—';
    openModal({
      title: customer.name,
      kicker: 'Profil pelanggan',
      subtitle: `${customer.code} • ${customer.email || customer.phone || 'tanpa kontak'}`,
      wide: true,
      body: `
        <dl class="detail-list">
          <div class="detail-row"><dt>Status</dt><dd>${statusBadge(customer.status)}</dd></div>
          <div class="detail-row"><dt>Sumber</dt><dd>${escapeHtml(statusLabel(customer.source))}</dd></div>
          <div class="detail-row"><dt>Bergabung</dt><dd>${escapeHtml(formatDate(customer.joinedAt))}</dd></div>
          <div class="detail-row"><dt>Order</dt><dd>${formatNumber(customer.totalOrders)} • ${formatMoney(customer.totalSpent)}</dd></div>
          <div class="detail-row"><dt>Order terakhir</dt><dd>${escapeHtml(formatDateTime(customer.lastOrderAt))}</dd></div>
          <div class="detail-row"><dt>Grup</dt><dd>${groups}</dd></div>
          <div class="detail-row"><dt>Segmen</dt><dd>${segments}</dd></div>
          <div class="detail-row"><dt>Loyalty</dt><dd>${customer.loyaltyAccount ? `${formatNumber(customer.loyaltyAccount.pointsBalance)} poin • ${escapeHtml(statusLabel(customer.loyaltyAccount.tier))}` : 'Belum terdaftar'}</dd></div>
          <div class="detail-row"><dt>Alamat profil</dt><dd>${escapeHtml(customer.profile?.address || '—')}</dd></div>
        </dl>
        <h4 class="detail-heading">Interaksi terbaru</h4>
        ${
          (customer.recentInteractions ?? []).length
            ? `<div class="table-wrap"><table class="table"><thead><tr><th>Jenis</th><th>Subjek</th><th>Status</th><th>Tanggal</th></tr></thead><tbody>${customer.recentInteractions
                .map(
                  (row) => `<tr><td>${escapeHtml(statusLabel(row.type))}</td><td>${escapeHtml(row.subject || '—')}</td><td>${statusBadge(row.status)}</td><td>${escapeHtml(formatDateTime(row.createdAt))}</td></tr>`,
                )
                .join('')}</tbody></table></div>`
            : emptyState('Belum ada interaksi', 'Catat interaksi agar riwayat pelanggan lengkap.')
        }
      `,
      footer: state.canWriteCrm
        ? `<button class="button button-ghost" type="button" data-modal-close>Tutup</button>
           <button class="button button-primary" type="button" data-mkt-action="customer-refresh" data-mkt-id="${escapeHtml(customer.id)}">Segarkan metrik</button>`
        : '<button class="button button-ghost" type="button" data-modal-close>Tutup</button>',
    });
  } catch (error) {
    showToast('Gagal memuat pelanggan', error.message, 'error');
  }
}

async function openGroupDetail(id) {
  try {
    const [groupResult, common] = await Promise.all([
      api(`/marketing/customer-groups/${id}`),
      mktCrmData(),
    ]);
    const group = groupResult.data;
    const members = (group.members ?? [])
      .map(
        (row) => `
          <tr>
            <td>${escapeHtml(row.name)}</td>
            <td>${escapeHtml(row.email || row.phone || '—')}</td>
            <td>${statusBadge(row.status)}</td>
            <td>${escapeHtml(formatDate(row.joinedAt))}</td>
            <td>${state.canWriteCrm ? scButton('Keluarkan', `data-mkt-action="group-member-remove" data-mkt-id="${escapeHtml(group.id)}" data-mkt-customer="${escapeHtml(row.id)}"`) : '—'}</td>
          </tr>`,
      )
      .join('');
    const modal = openModal({
      title: group.name,
      kicker: 'Grup pelanggan',
      subtitle: `${group.code} • diskon ${formatNumber(group.discountPercent)}%`,
      wide: true,
      body: `
        <dl class="detail-list">
          <div class="detail-row"><dt>Status</dt><dd>${statusBadge(group.status)}</dd></div>
          <div class="detail-row"><dt>Merchant</dt><dd>${escapeHtml(group.merchantName || '—')}</dd></div>
          <div class="detail-row"><dt>Deskripsi</dt><dd>${escapeHtml(group.description || '—')}</dd></div>
        </dl>
        ${
          members
            ? `<div class="table-wrap"><table class="table"><thead><tr><th>Pelanggan</th><th>Kontak</th><th>Status</th><th>Bergabung</th><th>Aksi</th></tr></thead><tbody>${members}</tbody></table></div>`
            : emptyState('Grup masih kosong', 'Tambahkan pelanggan ke grup ini.')
        }
        ${
          state.canWriteCrm
            ? `<form id="mkt-group-member-form" class="form-grid detail-form">
                 <label class="field field-span"><span>Tambah pelanggan</span><select name="customerId" required>${mktCustomerOptions(common.customers)}</select></label>
               </form>`
            : ''
        }
      `,
      footer: state.canWriteCrm
        ? `<button class="button button-ghost" type="button" data-modal-close>Tutup</button>
           <button class="button button-primary" type="submit" form="mkt-group-member-form">Tambah anggota</button>`
        : '<button class="button button-ghost" type="button" data-modal-close>Tutup</button>',
    });
    modal?.querySelector('#mkt-group-member-form')?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      try {
        await api(`/marketing/customer-groups/${group.id}/members`, {
          method: 'POST',
          body: { customerId: String(formData.get('customerId')) },
        });
        showToast('Anggota ditambahkan', 'Pelanggan masuk ke grup.');
        await openGroupDetail(group.id);
        loadCrm(true);
      } catch (error) {
        showToast('Gagal menambah anggota', error.message, 'error');
      }
    });
  } catch (error) {
    showToast('Gagal memuat grup', error.message, 'error');
  }
}

async function openSegmentDetail(id) {
  try {
    const [segmentResult, common] = await Promise.all([
      api(`/marketing/customer-segments/${id}`),
      mktCrmData(),
    ]);
    const segment = segmentResult.data;
    const members = (segment.members ?? [])
      .map(
        (row) => `
          <tr>
            <td>${escapeHtml(row.name)}</td>
            <td>${escapeHtml(row.email || row.phone || '—')}</td>
            <td>${formatNumber(row.totalOrders)}</td>
            <td>${formatMoney(row.totalSpent)}</td>
            <td>${state.canWriteCrm && segment.type === 'manual' ? scButton('Keluarkan', `data-mkt-action="segment-member-remove" data-mkt-id="${escapeHtml(segment.id)}" data-mkt-customer="${escapeHtml(row.id)}"`) : '—'}</td>
          </tr>`,
      )
      .join('');
    openModal({
      title: segment.name,
      kicker: 'Segmen pelanggan',
      subtitle: `${segment.code} • ${statusLabel(segment.type)}`,
      wide: true,
      body: `
        <dl class="detail-list">
          <div class="detail-row"><dt>Status</dt><dd>${statusBadge(segment.status)}</dd></div>
          <div class="detail-row"><dt>Jumlah anggota</dt><dd>${formatNumber(segment.memberCount)}</dd></div>
          <div class="detail-row"><dt>Kriteria</dt><dd>${escapeHtml(JSON.stringify(segment.criteria ?? {}, null, 0))}</dd></div>
        </dl>
        ${
          members
            ? `<div class="table-wrap"><table class="table"><thead><tr><th>Pelanggan</th><th>Kontak</th><th>Order</th><th>Belanja</th><th>Aksi</th></tr></thead><tbody>${members}</tbody></table></div>`
            : emptyState('Segmen masih kosong', 'Perbarui segmen atau tambahkan pelanggan manual.')
        }
        ${
          state.canWriteCrm && segment.type === 'manual'
            ? `<form id="mkt-segment-member-form" class="form-grid detail-form">
                 <label class="field field-span"><span>Tambah pelanggan</span><select name="customerId" required>${mktCustomerOptions(common.customers)}</select></label>
               </form>`
            : ''
        }
      `,
      footer: state.canWriteCrm
        ? `<button class="button button-ghost" type="button" data-modal-close>Tutup</button>
           ${segment.type === 'dynamic' ? `<button class="button button-primary" type="button" data-mkt-action="segment-refresh" data-mkt-id="${escapeHtml(segment.id)}">Refresh anggota</button>` : `<button class="button button-primary" type="submit" form="mkt-segment-member-form">Tambah anggota</button>`}`
        : '<button class="button button-ghost" type="button" data-modal-close>Tutup</button>',
    });
    const form = $(`#mkt-segment-member-form`);
    form?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      try {
        await api(`/marketing/customer-segments/${segment.id}/members`, {
          method: 'POST',
          body: { customerId: String(formData.get('customerId')) },
        });
        showToast('Anggota ditambahkan', 'Pelanggan masuk ke segmen.');
        await openSegmentDetail(segment.id);
        loadCrm(true);
      } catch (error) {
        showToast('Gagal menambah anggota', error.message, 'error');
      }
    });
  } catch (error) {
    showToast('Gagal memuat segmen', error.message, 'error');
  }
}

function openCustomerModal(common) {
  const modal = openModal({
    title: 'Pelanggan baru',
    kicker: 'CRM',
    subtitle: 'Buat profil pelanggan untuk merchant.',
    body: `
      <form id="crm-customer-form" class="form-grid">
        <label class="field field-span"><span>Merchant</span><select name="merchantId" required>${mktMerchantOptions(common.merchants)}</select></label>
        <label class="field field-span"><span>Nama pelanggan</span><input name="name" required maxlength="255" /></label>
        <label class="field"><span>Email</span><input name="email" type="email" maxlength="255" placeholder="Opsional" /></label>
        <label class="field"><span>Telepon</span><input name="phone" maxlength="32" placeholder="Opsional" /></label>
        <label class="field"><span>Sumber</span><select name="source"><option value="manual">Manual</option><option value="storefront">Storefront</option><option value="pos">POS</option><option value="marketplace">Marketplace</option><option value="import">Impor</option><option value="other">Lainnya</option></select></label>
        <label class="field"><span>Status</span><select name="status"><option value="active">Aktif</option><option value="inactive">Nonaktif</option><option value="blocked">Diblokir</option></select></label>
        <label class="field field-span"><span>Tag</span><input name="tags" placeholder="pisahkan dengan koma, contoh: vip, grosir" /></label>
        <label class="field field-span"><span>Catatan</span><textarea name="notes" rows="2" maxlength="4000" placeholder="Opsional"></textarea></label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" type="submit" form="crm-customer-form">Simpan pelanggan</button>
    `,
  });
  const form = modal?.querySelector('#crm-customer-form');
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const tags = String(data.get('tags') || '')
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
    const submit = modal.querySelector('button[type="submit"]');
    submit.disabled = true;
    try {
      await api('/marketing/customers', {
        method: 'POST',
        body: {
          merchantId: String(data.get('merchantId')),
          name: String(data.get('name')),
          email: String(data.get('email') || '') || undefined,
          phone: String(data.get('phone') || '') || undefined,
          source: String(data.get('source')),
          status: String(data.get('status')),
          tags: tags.length ? tags : undefined,
          notes: String(data.get('notes') || '') || undefined,
        },
      });
      closeModal();
      showToast('Pelanggan dibuat', 'Profil pelanggan berhasil disimpan.');
      loadCrm(true);
    } catch (error) {
      showToast('Gagal menyimpan pelanggan', error.message, 'error');
    } finally {
      submit.disabled = false;
    }
  });
}

function openGroupModal(common) {
  const modal = openModal({
    title: 'Grup pelanggan baru',
    kicker: 'Segmentasi',
    body: `
      <form id="crm-group-form" class="form-grid">
        <label class="field field-span"><span>Merchant</span><select name="merchantId" required>${mktMerchantOptions(common.merchants)}</select></label>
        <label class="field field-span"><span>Nama grup</span><input name="name" required maxlength="255" /></label>
        <label class="field"><span>Diskon (%)</span><input name="discountPercent" type="number" min="0" max="100" step="0.01" value="0" /></label>
        <label class="field"><span>Status</span><select name="status"><option value="active">Aktif</option><option value="inactive">Nonaktif</option></select></label>
        <label class="field field-span"><span>Deskripsi</span><textarea name="description" rows="2" maxlength="4000" placeholder="Opsional"></textarea></label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" type="submit" form="crm-group-form">Simpan grup</button>
    `,
  });
  const form = modal?.querySelector('#crm-group-form');
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    try {
      await api('/marketing/customer-groups', {
        method: 'POST',
        body: {
          merchantId: String(data.get('merchantId')),
          name: String(data.get('name')),
          discountPercent: String(data.get('discountPercent') || 0),
          status: String(data.get('status')),
          description: String(data.get('description') || '') || undefined,
        },
      });
      closeModal();
      showToast('Grup dibuat', 'Grup pelanggan berhasil disimpan.');
      loadCrm(true);
    } catch (error) {
      showToast('Gagal menyimpan grup', error.message, 'error');
    }
  });
}

function openSegmentModal(common) {
  const modal = openModal({
    title: 'Segmen pelanggan baru',
    kicker: 'Target audience',
    subtitle: 'Segmen dinamis memakai kriteria untuk memilih anggota.',
    body: `
      <form id="crm-segment-form" class="form-grid">
        <label class="field field-span"><span>Merchant</span><select name="merchantId" required>${mktMerchantOptions(common.merchants)}</select></label>
        <label class="field field-span"><span>Nama segmen</span><input name="name" required maxlength="255" /></label>
        <label class="field"><span>Tipe</span><select name="type"><option value="manual">Manual</option><option value="dynamic">Dinamis</option></select></label>
        <label class="field"><span>Status</span><select name="status"><option value="active">Aktif</option><option value="inactive">Nonaktif</option></select></label>
        <label class="field"><span>Minimum belanja</span><input name="minTotalSpent" type="number" min="0" step="0.01" placeholder="Opsional" /></label>
        <label class="field"><span>Minimum order</span><input name="minTotalOrders" type="number" min="0" step="1" placeholder="Opsional" /></label>
        <label class="field field-span"><span>Tag pelanggan</span><input name="tags" placeholder="pisahkan dengan koma, contoh: vip" /></label>
        <label class="field field-span"><span>Deskripsi</span><textarea name="description" rows="2" maxlength="4000" placeholder="Opsional"></textarea></label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" type="submit" form="crm-segment-form">Simpan segmen</button>
    `,
  });
  const form = modal?.querySelector('#crm-segment-form');
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const type = String(data.get('type'));
    const tags = String(data.get('tags') || '')
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
    const criteria = {};
    if (String(data.get('minTotalSpent') || '').trim()) {
      criteria.minTotalSpent = String(data.get('minTotalSpent'));
    }
    if (String(data.get('minTotalOrders') || '').trim()) {
      criteria.minTotalOrders = Number(data.get('minTotalOrders'));
    }
    if (tags.length) criteria.tags = tags;
    try {
      await api('/marketing/customer-segments', {
        method: 'POST',
        body: {
          merchantId: String(data.get('merchantId')),
          name: String(data.get('name')),
          type,
          status: String(data.get('status')),
          criteria: type === 'dynamic' ? criteria : undefined,
          description: String(data.get('description') || '') || undefined,
        },
      });
      closeModal();
      showToast('Segmen dibuat', 'Segmen pelanggan berhasil disimpan.');
      loadCrm(true);
    } catch (error) {
      showToast('Gagal menyimpan segmen', error.message, 'error');
    }
  });
}

function openLoyaltyModal(common) {
  const modal = openModal({
    title: 'Akun loyalty baru',
    kicker: 'Loyalty program',
    body: `
      <form id="crm-loyalty-form" class="form-grid">
        <label class="field field-span"><span>Merchant</span><select name="merchantId" required>${mktMerchantOptions(common.merchants)}</select></label>
        <label class="field field-span"><span>Pelanggan</span><select name="customerId" required>${mktCustomerOptions(common.customers)}</select></label>
        <label class="field"><span>Kode member</span><input name="memberCode" maxlength="64" placeholder="Otomatis bila kosong" /></label>
        <label class="field"><span>Tier awal</span><select name="tier"><option value="bronze">Bronze</option><option value="silver">Silver</option><option value="gold">Gold</option><option value="platinum">Platinum</option></select></label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" type="submit" form="crm-loyalty-form">Simpan akun</button>
    `,
  });
  const form = modal?.querySelector('#crm-loyalty-form');
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    try {
      await api('/marketing/loyalty-accounts', {
        method: 'POST',
        body: {
          merchantId: String(data.get('merchantId')),
          customerId: String(data.get('customerId')),
          memberCode: String(data.get('memberCode') || '') || undefined,
          tier: String(data.get('tier')),
        },
      });
      closeModal();
      showToast('Akun loyalty dibuat', 'Member dapat mulai mengumpulkan poin.');
      loadCrm(true);
    } catch (error) {
      showToast('Gagal menyimpan akun', error.message, 'error');
    }
  });
}

function openInteractionModal(common) {
  const modal = openModal({
    title: 'Interaksi baru',
    kicker: 'Customer engagement',
    body: `
      <form id="crm-interaction-form" class="form-grid">
        <label class="field field-span"><span>Merchant</span><select name="merchantId" required>${mktMerchantOptions(common.merchants)}</select></label>
        <label class="field field-span"><span>Pelanggan</span><select name="customerId" required>${mktCustomerOptions(common.customers)}</select></label>
        <label class="field"><span>Jenis</span><select name="type"><option value="note">Catatan</option><option value="call">Telepon</option><option value="email">Email</option><option value="whatsapp">WhatsApp</option><option value="meeting">Pertemuan</option><option value="follow_up">Tindak lanjut</option></select></label>
        <label class="field"><span>Arah</span><select name="direction"><option value="internal">Internal</option><option value="inbound">Masuk</option><option value="outbound">Keluar</option></select></label>
        <label class="field field-span"><span>Subjek</span><input name="subject" maxlength="255" placeholder="Opsional" /></label>
        <label class="field field-span"><span>Isi interaksi</span><textarea name="content" rows="3" required maxlength="8000"></textarea></label>
        <label class="field field-span"><span>Jadwal</span><input name="scheduledAt" type="datetime-local" /></label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" type="submit" form="crm-interaction-form">Simpan interaksi</button>
    `,
  });
  const form = modal?.querySelector('#crm-interaction-form');
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const scheduledAt = String(data.get('scheduledAt') || '');
    try {
      await api('/marketing/interactions', {
        method: 'POST',
        body: {
          merchantId: String(data.get('merchantId')),
          customerId: String(data.get('customerId')),
          type: String(data.get('type')),
          direction: String(data.get('direction')),
          subject: String(data.get('subject') || '') || undefined,
          content: String(data.get('content')),
          scheduledAt: scheduledAt ? new Date(scheduledAt).toISOString() : undefined,
        },
      });
      closeModal();
      showToast('Interaksi dibuat', 'Riwayat pelanggan berhasil dicatat.');
      loadCrm(true);
    } catch (error) {
      showToast('Gagal menyimpan interaksi', error.message, 'error');
    }
  });
}

function openComplaintModal(common) {
  const modal = openModal({
    title: 'Keluhan baru',
    kicker: 'Customer service',
    body: `
      <form id="crm-complaint-form" class="form-grid">
        <label class="field field-span"><span>Merchant</span><select name="merchantId" required>${mktMerchantOptions(common.merchants)}</select></label>
        <label class="field field-span"><span>Pelanggan</span><select name="customerId" required>${mktCustomerOptions(common.customers)}</select></label>
        <label class="field"><span>Kategori</span><input name="category" maxlength="128" placeholder="contoh: pengiriman" /></label>
        <label class="field"><span>Prioritas</span><select name="priority"><option value="low">Rendah</option><option value="normal" selected>Normal</option><option value="high">Tinggi</option><option value="urgent">Mendesak</option></select></label>
        <label class="field field-span"><span>Subjek</span><input name="subject" required maxlength="255" /></label>
        <label class="field field-span"><span>Deskripsi</span><textarea name="description" rows="3" required maxlength="8000"></textarea></label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" type="submit" form="crm-complaint-form">Simpan keluhan</button>
    `,
  });
  const form = modal?.querySelector('#crm-complaint-form');
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    try {
      await api('/marketing/complaints', {
        method: 'POST',
        body: {
          merchantId: String(data.get('merchantId')),
          customerId: String(data.get('customerId')),
          category: String(data.get('category') || '') || undefined,
          subject: String(data.get('subject')),
          description: String(data.get('description')),
          priority: String(data.get('priority')),
        },
      });
      closeModal();
      showToast('Keluhan dibuat', 'Keluhan siap ditindaklanjuti.');
      loadCrm(true);
    } catch (error) {
      showToast('Gagal menyimpan keluhan', error.message, 'error');
    }
  });
}

function openLoyaltyPointsModal(id, customerName) {
  const modal = openModal({
    title: 'Penyesuaian poin',
    kicker: 'Loyalty',
    subtitle: customerName || '',
    body: `
      <form id="crm-points-form" class="form-grid">
        <label class="field"><span>Jenis transaksi</span><select name="type"><option value="earn">Perolehan</option><option value="bonus">Bonus</option><option value="redeem">Penukaran</option><option value="adjustment">Penyesuaian</option><option value="expire">Kedaluwarsa</option></select></label>
        <label class="field"><span>Jumlah poin</span><input name="points" type="number" step="1" min="1" required value="100" /></label>
        <label class="field field-span"><span>Referensi</span><input name="reference" maxlength="128" placeholder="Opsional" /></label>
        <label class="field field-span"><span>Deskripsi</span><textarea name="description" rows="2" maxlength="4000" placeholder="Opsional"></textarea></label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" type="submit" form="crm-points-form">Simpan transaksi</button>
    `,
  });
  const form = modal?.querySelector('#crm-points-form');
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    try {
      await api(`/marketing/loyalty-accounts/${id}/transactions`, {
        method: 'POST',
        body: {
          type: String(data.get('type')),
          points: Number(data.get('points')),
          reference: String(data.get('reference') || '') || undefined,
          description: String(data.get('description') || '') || undefined,
        },
      });
      closeModal();
      showToast('Poin diperbarui', 'Saldo loyalty berhasil disesuaikan.');
      loadCrm(true);
    } catch (error) {
      showToast('Gagal memproses poin', error.message, 'error');
    }
  });
}

async function openComplaintDetail(id) {
  try {
    const result = await api(`/marketing/complaints/${id}`);
    const complaint = result.data;
    openModal({
      title: complaint.subject,
      kicker: 'Detail keluhan',
      subtitle: `${complaint.complaintNumber} • ${complaint.customer?.name ?? ''}`,
      wide: true,
      body: `
        <dl class="detail-list">
          <div class="detail-row"><dt>Status</dt><dd>${statusBadge(complaint.status)}</dd></div>
          <div class="detail-row"><dt>Prioritas</dt><dd>${statusBadge(complaint.priority)}</dd></div>
          <div class="detail-row"><dt>Kategori</dt><dd>${escapeHtml(complaint.category || '—')}</dd></div>
          <div class="detail-row"><dt>Order</dt><dd>${escapeHtml(complaint.order?.orderNumber || '—')}</dd></div>
          <div class="detail-row"><dt>Dibuat</dt><dd>${escapeHtml(formatDateTime(complaint.createdAt))}</dd></div>
          <div class="detail-row"><dt>Resolusi</dt><dd>${escapeHtml(complaint.resolution || '—')}</dd></div>
        </dl>
        <p class="detail-text">${escapeHtml(complaint.description)}</p>
      `,
      footer: state.canWriteCrm && ['open', 'in_progress'].includes(complaint.status)
        ? `<button class="button button-ghost" type="button" data-modal-close>Tutup</button>
           <button class="button button-primary" type="button" data-mkt-action="complaint-resolve" data-mkt-id="${escapeHtml(complaint.id)}">Selesaikan</button>`
        : '<button class="button button-ghost" type="button" data-modal-close>Tutup</button>',
    });
  } catch (error) {
    showToast('Gagal memuat keluhan', error.message, 'error');
  }
}

function openComplaintResolveModal(id) {
  const modal = openModal({
    title: 'Selesaikan keluhan',
    kicker: 'Customer service',
    body: `
      <form id="crm-resolve-form" class="form-grid">
        <label class="field field-span"><span>Resolusi</span><textarea name="resolution" rows="4" required maxlength="8000" placeholder="Jelaskan tindakan penyelesaian"></textarea></label>
      </form>
    `,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" type="submit" form="crm-resolve-form">Selesaikan</button>
    `,
  });
  const form = modal?.querySelector('#crm-resolve-form');
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    try {
      await api(`/marketing/complaints/${id}/resolve`, {
        method: 'POST',
        body: { resolution: String(data.get('resolution')) },
      });
      closeModal();
      showToast('Keluhan diselesaikan', 'Resolusi telah dicatat.');
      loadCrm(true);
    } catch (error) {
      showToast('Gagal menyelesaikan keluhan', error.message, 'error');
    }
  });
}

async function mktRunCrmAction(action, id) {
  try {
    if (action === 'customer-refresh') {
      await api(`/marketing/customers/${id}/refresh-metrics`, {
        method: 'POST',
        body: { syncLoyaltySpend: true },
      });
      showToast('Metrik diperbarui', 'Order dan belanja pelanggan telah disegarkan.');
      await openCustomerDetail(id);
      loadCrm(true);
      return;
    }
    if (action === 'interaction-complete') {
      await api(`/marketing/interactions/${id}/complete`, { method: 'POST' });
      showToast('Interaksi selesai', 'Tindak lanjut telah ditandai selesai.');
    } else if (action === 'interaction-cancel') {
      await api(`/marketing/interactions/${id}/cancel`, { method: 'POST' });
      showToast('Interaksi dibatalkan', 'Interaksi tidak lagi berstatus terbuka.');
    } else if (action === 'complaint-start') {
      await api(`/marketing/complaints/${id}/start`, { method: 'POST' });
      showToast('Keluhan diproses', 'Keluhan masuk ke tahap penanganan.');
    } else if (action === 'complaint-close') {
      await api(`/marketing/complaints/${id}/close`, { method: 'POST' });
      showToast('Keluhan ditutup', 'Keluhan telah ditutup.');
    } else if (action === 'segment-refresh') {
      const result = await api(`/marketing/customer-segments/${id}/refresh`, {
        method: 'POST',
        body: {},
      });
      showToast('Segmen diperbarui', `${formatNumber(result.data.memberCount)} anggota cocok.`);
      if (!$('#modal-root').hidden) {
        await openSegmentDetail(id);
      }
    }
    loadCrm(true);
  } catch (error) {
    showToast('Aksi gagal', error.message, 'error');
  }
}

/* --------------------------- Business & Funding ----------------------- */

const BIZ_TABLES = [
  '#biz-periods-table',
  '#biz-kpis-table',
  '#biz-kpi-values-table',
  '#biz-targets-table',
  '#biz-reports-table',
  '#biz-profiles-table',
];

const FUND_TABLES = [
  '#fund-proposals-table',
  '#fund-opportunities-table',
  '#fund-applications-table',
  '#fund-financings-table',
  '#fund-risks-table',
];

const BF_STATUS_LABELS = {
  open: 'Terbuka',
  closed: 'Ditutup',
  daily: 'Harian',
  weekly: 'Mingguan',
  monthly: 'Bulanan',
  quarterly: 'Triwulan',
  yearly: 'Tahunan',
  revenue: 'Pendapatan',
  transaction: 'Transaksi',
  customer: 'Pelanggan',
  margin: 'Margin',
  growth: 'Pertumbuhan',
  operational: 'Operasional',
  other: 'Lainnya',
  currency: 'Mata uang',
  number: 'Angka',
  percentage: 'Persentase',
  ratio: 'Rasio',
  higher_better: 'Makin tinggi makin baik',
  lower_better: 'Makin rendah makin baik',
  active: 'Aktif',
  achieved: 'Tercapai',
  missed: 'Tidak tercapai',
  cancelled: 'Dibatalkan',
  draft: 'Draft',
  verified: 'Terverifikasi',
  suspended: 'Ditangguhkan',
  archived: 'Diarsipkan',
  informal: 'Informal',
  micro: 'Mikro',
  small: 'Kecil',
  medium: 'Menengah',
  cooperative: 'Koperasi',
  limited_company: 'Perseroan terbatas',
  pending: 'Menunggu',
  in_review: 'Ditinjau',
  rejected: 'Ditolak',
  submitted: 'Diajukan',
  published: 'Terbit',
  funded: 'Didanai',
  under_review: 'Dalam peninjauan',
  shortlisted: 'Masuk shortlist',
  approved: 'Disetujui',
  withdrawn: 'Ditarik',
  equity: 'Ekuitas',
  debt: 'Utang',
  grant: 'Hibah',
  convertible_note: 'Convertible note',
  revenue_sharing: 'Bagi hasil',
  loan: 'Pinjaman',
  lease: 'Sewa guna usaha',
  individual: 'Perorangan',
  angel: 'Angel investor',
  venture_capital: 'Venture capital',
  private_equity: 'Private equity',
  bank: 'Bank',
  government: 'Pemerintah',
  final: 'Final',
  defaulted: 'Gagal bayar',
  disbursing: 'Pencairan',
  inactive: 'Nonaktif',
  deprecated: 'Usang',
  error: 'Galat',
  sandbox: 'Sandbox',
  production: 'Produksi',
  disabled: 'Nonaktif',
  enabled: 'Aktif',
  rollout: 'Bertahap',
  paused: 'Dijeda',
  dead_letter: 'Gagal permanen',
  delivered: 'Terkirim',
  success: 'Berhasil',
  partial: 'Sebagian',
  bounced: 'Terpantul',
  read: 'Dibaca',
  queued: 'Dalam antrean',
  scheduled: 'Terjadwal',
  processing: 'Diproses',
  sent: 'Terkirim',
  failed: 'Gagal',
  running: 'Berjalan',
  generated: 'Dihasilkan',
  viewed: 'Dilihat',
  accepted: 'Diterima',
  dismissed: 'Diabaikan',
  filtered: 'Terfilter',
  revoked: 'Dicabut',
  expired: 'Kedaluwarsa',
  low: 'Rendah',
  high: 'Tinggi',
  critical: 'Kritis',
  string: 'Teks',
  boolean: 'Boolean',
  json: 'JSON',
  secret: 'Rahasia',
  global: 'Global',
  organization: 'Organisasi',
  merchant: 'Merchant',
  user: 'Pengguna',
  email: 'Email',
  sms: 'SMS',
  whatsapp: 'WhatsApp',
  push: 'Push',
  in_app: 'Dalam aplikasi',
  webhook: 'Webhook',
  chat: 'Chat',
  embedding: 'Embedding',
  image: 'Gambar',
  speech: 'Suara',
  recommendation: 'Rekomendasi',
  forecasting: 'Forecast',
  product: 'Produk',
  market: 'Pasar',
  content: 'Konten',
  sales: 'Penjualan',
  demand: 'Permintaan',
  cashflow: 'Arus kas',
  inventory: 'Inventori',
  postgres: 'PostgreSQL',
  api: 'API',
  file: 'Berkas',
  manual: 'Manual',
  extract: 'Ekstraksi',
  transform: 'Transformasi',
  load: 'Muat',
  full: 'Penuh',
  incremental: 'Inkremental',
  table: 'Tabel',
  csv: 'CSV',
  pdf: 'PDF',
  hourly: 'Per jam',
  sales_report: 'Laporan penjualan',
  general: 'Umum',
  draft: 'Draft',
  active: 'Aktif',
  other: 'Lainnya',
  archive: 'Arsip',
  anonymize: 'Anonimisasi',
  review: 'Tinjau',
  allow: 'Izinkan',
  deny: 'Tolak',
  granted: 'Diberikan',
  public: 'Publik',
  confidential: 'Rahasia',
  restricted: 'Terbatas',
  contained: 'Terkendali',
  investigating: 'Investigasi',
  delete: 'Hapus',
  update: 'Ubah',
  export: 'Ekspor',
  share: 'Bagikan',
  access: 'Akses',
  deletion: 'Penghapusan',
  portability: 'Portabilitas',
  objection: 'Keberatan',
  restriction: 'Pembatasan',
  data_sharing: 'Berbagi data',
  profiling: 'Profil',
  terms: 'Ketentuan',
  privacy_policy: 'Kebijakan privasi',
  role_based: 'Berbasis peran',
  attribute_based: 'Berbasis atribut',
  purpose_based: 'Berbasis tujuan',
  unauthorized_access: 'Akses tidak sah',
  data_breach: 'Kebocoran data',
  misconfiguration: 'Salah konfigurasi',
  denial_of_service: 'Denial of service',
  malware: 'Malware',
  phishing: 'Phishing',
  courier: 'Kurir',
  freight: 'Kargo',
  instant: 'Instan',
  third_party: 'Pihak ketiga',
  internal: 'Internal',
  partner: 'Mitra',
  freelance: 'Lepas',
  available: 'Tersedia',
  on_delivery: 'Sedang mengantar',
  break: 'Istirahat',
  offline: 'Offline',
  motorcycle: 'Motor',
  car: 'Mobil',
  van: 'Van',
  truck: 'Truk',
  bicycle: 'Sepeda',
  maintenance: 'Perawatan',
  assigned: 'Ditugaskan',
  picked_up: 'Sudah diambil',
  in_transit: 'Dalam perjalanan',
  out_for_delivery: 'Menuju alamat',
  returned: 'Dikembalikan',
  normal: 'Normal',
  urgent: 'Mendesak',
  status_update: 'Pembaruan status',
  location_update: 'Pembaruan lokasi',
  note: 'Catatan',
  exception: 'Eksepsi',
  proof_of_delivery: 'Bukti terkirim',
  late_delivery: 'Terlambat',
  damaged: 'Rusak',
  lost: 'Hilang',
  failed_delivery: 'Gagal antar',
  accident: 'Kecelakaan',
  investigating: 'Investigasi',
  shipped: 'Dikirim',
  unpaid: 'Belum dibayar',
  legality: 'Legalitas',
  tax: 'Pajak',
  certification: 'Sertifikasi',
  insurance: 'Asuransi',
  contract: 'Kontrak',
  valid: 'Berlaku',
  expiring: 'Segera kedaluwarsa',
  revoked: 'Dicabut',
  primary: 'Utama',
  sales: 'Penjualan',
  finance: 'Keuangan',
  operations: 'Operasional',
  support: 'Dukungan',
  business: 'Bisnis',
  agency: 'Agensi',
  freelancer: 'Freelancer',
  pending_verification: 'Menunggu verifikasi',
  fixed: 'Tetap',
  package: 'Paket',
  custom: 'Kustom',
  quoted: 'Ditawar',
  disputed: 'Sengketa',
  terminated: 'Dihentikan',
  hidden: 'Disembunyikan',
  occupancy: 'Okupansi',
  traffic: 'Kunjungan',
  tenant: 'Penyewa',
  sum: 'Jumlah',
  avg: 'Rata-rata',
  min: 'Minimum',
  max: 'Maksimum',
  count: 'Hitungan',
  ratio: 'Rasio',
  line_chart: 'Grafik garis',
  bar_chart: 'Grafik batang',
  pie_chart: 'Grafik lingkaran',
  map: 'Peta',
  list: 'Daftar',
  info: 'Info',
  new: 'Baru',
  reviewed: 'Ditinjau',
  actioned: 'Ditindaklanjuti',
  dismissed: 'Diabaikan',
  generating: 'Membuat',
  ready: 'Siap',
  creator: 'Kreator',
  storefront: 'Storefront',
  bundle: 'Bundel',
  tiered: 'Bertingkat',
  ended: 'Berakhir',
  community: 'Komunitas',
  association: 'Asosiasi',
  forum: 'Forum',
  program: 'Program',
  announcement: 'Pengumuman',
  discussion: 'Diskusi',
  question: 'Pertanyaan',
  event: 'Acara',
  visible: 'Tampil',
  workshop: 'Lokakarya',
  training: 'Pelatihan',
  bazaar: 'Bazar',
  webinar: 'Webinar',
  registered: 'Terdaftar',
  attended: 'Hadir',
  no_show: 'Tidak hadir',
  national: 'Nasional',
  provincial: 'Provinsi',
  city: 'Kota',
  district: 'Kabupaten',
  subsidy: 'Subsidi',
  licensing: 'Perizinan',
  disbursed: 'Dicairkan',
  permit: 'Izin',
  food_safety: 'Keamanan pangan',
  environment: 'Lingkungan',
};

function bfStatus(value) {
  if (!value) return '—';
  return `<span class="status status-${escapeHtml(value)}">${escapeHtml(
    BF_STATUS_LABELS[value] ?? value,
  )}</span>`;
}

const BF_RISK_LABELS = {
  low: 'Rendah',
  medium: 'Sedang',
  high: 'Tinggi',
  critical: 'Kritis',
};

function bfRiskLevel(value) {
  if (!value) return '—';
  return `<span class="status status-${escapeHtml(value)}">${escapeHtml(
    BF_RISK_LABELS[value] ?? value,
  )}</span>`;
}

function bfMoney(value, currency) {
  return formatMoney(value, currency || 'IDR');
}

function bfMerchantOptions(merchants, selected = '') {
  return (
    '<option value="">Pilih merchant</option>' +
    merchants
      .map(
        (row) =>
          `<option value="${escapeHtml(row.id)}" ${
            row.id === selected ? 'selected' : ''
          }>${escapeHtml(row.businessName ?? row.name ?? row.id)}</option>`,
      )
      .join('')
  );
}

function bfNamedOptions(rows, labelKey, selected = '', placeholder = 'Pilih') {
  return (
    `<option value="">${escapeHtml(placeholder)}</option>` +
    rows
      .map(
        (row) =>
          `<option value="${escapeHtml(row.id)}" ${
            row.id === selected ? 'selected' : ''
          }>${escapeHtml(row[labelKey] ?? row.id)}</option>`,
      )
      .join('')
  );
}

function bfStatusOptions(values, selected = '') {
  return values
    .map(
      (value) =>
        `<option value="${escapeHtml(value)}" ${
          value === selected ? 'selected' : ''
        }>${escapeHtml(BF_STATUS_LABELS[value] ?? value)}</option>`,
    )
    .join('');
}

function bfFormModal({ title, kicker, subtitle, formId, fields, submitLabel, submit, success }) {
  const modal = openModal({
    title,
    kicker,
    subtitle,
    body: `<form id="${formId}"><div class="form-grid">${fields}</div></form>`,
    footer: `
      <button class="button button-ghost" type="button" data-modal-close>Batal</button>
      <button class="button button-primary" id="${formId}-submit" type="submit" form="${formId}">
        ${icon('plus')} ${escapeHtml(submitLabel)}
      </button>
    `,
  });
  const form = modal.querySelector(`#${formId}`);
  const button = modal.querySelector(`#${formId}-submit`);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const raw = {};
    for (const [key, value] of data.entries()) {
      if (typeof value === 'string') raw[key] = value.trim();
    }
    button.disabled = true;
    button.innerHTML = '<span class="spinner"></span> Menyimpan...';
    try {
      await submit(raw);
      closeModal();
      await success();
    } catch (error) {
      showToast('Aksi gagal', error.message, 'error');
    } finally {
      button.disabled = false;
      button.innerHTML = `${icon('plus')} ${escapeHtml(submitLabel)}`;
    }
  });
}

function bfNumber(value) {
  return value === undefined || value === '' ? undefined : Number(value);
}

function bfOptional(value) {
  return value === undefined || value === '' ? undefined : value;
}

async function bfBusinessData() {
  if (!state.business) await loadBusiness(true);
  return state.business;
}

async function bfFundingData() {
  if (!state.funding) await loadFunding(true);
  return state.funding;
}

async function bfIntegrationsData() {
  if (!state.integrations) await loadIntegrations(true);
  return state.integrations;
}

async function bfNotificationsData() {
  if (!state.notifications) await loadNotifications(true);
  return state.notifications;
}

async function bfConfigData() {
  if (!state.config) await loadConfig(true);
  return state.config;
}

async function bfAiData() {
  if (!state.ai) await loadAi(true);
  return state.ai;
}

async function bfAnalyticsData() {
  if (!state.analytics) await loadAnalytics(true);
  return state.analytics;
}

async function bfGovernanceData() {
  if (!state.governance) await loadGovernance(true);
  return state.governance;
}

async function bfLogisticsData() {
  if (!state.logistics) await loadLogistics(true);
  return state.logistics;
}

async function bfWholesaleData() {
  if (!state.wholesale) await loadWholesale(true);
  return state.wholesale;
}

async function bfServicesData() {
  if (!state.services) await loadServices(true);
  return state.services;
}

async function bfIntelligenceData() {
  if (!state.intelligence) await loadIntelligence(true);
  return state.intelligence;
}

async function bfCrossCommerceData() {
  if (!state.crossCommerce) await loadCrossCommerce(true);
  return state.crossCommerce;
}

async function bfEngagementData() {
  if (!state.engagement) await loadEngagement(true);
  return state.engagement;
}

/* ------------------------------- Bisnis ------------------------------- */

async function loadBusiness(force = false) {
  const sequence = ++state.sequences.business;
  if (!force && state.business) {
    renderBusiness();
    return;
  }
  for (const selector of BIZ_TABLES) {
    const host = $(selector);
    if (host) host.innerHTML = tableLoading(2);
  }
  try {
    const results = await Promise.all([
      api('/business/performance-periods?limit=100'),
      api('/business/kpis?limit=100'),
      api('/business/kpi-values?limit=100'),
      api('/business/targets?limit=100'),
      api('/business/reports?limit=100'),
      api('/business/profiles?limit=100'),
      api('/merchants?limit=100'),
    ]);
    if (sequence !== state.sequences.business) return;
    state.business = {
      periods: results[0].data ?? [],
      kpis: results[1].data ?? [],
      kpiValues: results[2].data ?? [],
      targets: results[3].data ?? [],
      reports: results[4].data ?? [],
      profiles: results[5].data ?? [],
      merchants: results[6].data ?? [],
    };
    renderBusiness();
  } catch (error) {
    if (sequence !== state.sequences.business) return;
    for (const selector of BIZ_TABLES) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-biz-retry');
    }
    showToast('Gagal memuat bisnis', error.message, 'error');
  }
}

function renderBusiness() {
  const data = state.business;
  if (!data) return;
  const activeKpis = data.kpis.filter((row) => row.isActive).length;
  const activeProfiles = data.profiles.filter((row) =>
    ['active', 'verified'].includes(row.status),
  ).length;
  scSetText('#biz-stat-periods', formatNumber(data.periods.length));
  scSetText('#biz-stat-kpis', formatNumber(activeKpis));
  scSetText('#biz-stat-profiles', formatNumber(data.profiles.length));
  scSetText('#biz-stat-reports', formatNumber(data.reports.length));
  scSetBadge('#biz-period-count', data.periods.length, 'periode');
  scSetBadge('#biz-kpi-count', data.kpis.length, 'KPI');
  scSetBadge('#biz-kpi-value-count', data.kpiValues.length, 'nilai');
  scSetBadge('#biz-target-count', data.targets.length, 'target');
  scSetBadge('#biz-report-count', data.reports.length, 'laporan');
  scSetBadge('#biz-profile-count', data.profiles.length, 'profil');
  const summary = $('#biz-summary-badge');
  if (summary) {
    summary.hidden = activeProfiles <= 0;
    summary.textContent = `${formatNumber(activeProfiles)} profil aktif`;
  }

  scRenderTable(
    '#biz-periods-table',
    ['Periode', 'Merchant', 'Tipe', 'Rentang', 'Status'],
    data.periods,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${escapeHtml(row.merchantName)}</td>
        <td>${bfStatus(row.type)}</td>
        <td>${escapeHtml(row.startDate)} – ${escapeHtml(row.endDate)}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada periode',
    'Buat periode kinerja pertama untuk mulai mencatat KPI.',
  );

  scRenderTable(
    '#biz-kpis-table',
    ['KPI', 'Merchant', 'Kategori', 'Satuan', 'Status'],
    data.kpis,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${escapeHtml(row.merchantName)}</td>
        <td>${bfStatus(row.category)}</td>
        <td>${escapeHtml(row.unit ?? '—')}</td>
        <td>${bfStatus(row.isActive ? 'active' : 'inactive')}</td>
      </tr>
    `,
    'Belum ada KPI',
    'Tambahkan indikator untuk mengukur kinerja merchant.',
  );

  scRenderTable(
    '#biz-kpi-values-table',
    ['KPI', 'Periode', 'Nilai', 'Target', 'Capaian'],
    data.kpiValues,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.kpiName)}</span><span class="cell-sub cell-code">${escapeHtml(row.kpiCode)}</span></td>
        <td>${escapeHtml(row.periodName)}</td>
        <td>${escapeHtml(formatNumber(row.value))} ${escapeHtml(row.unit ?? '')}</td>
        <td>${escapeHtml(row.targetValue === null ? '—' : formatNumber(row.targetValue))}</td>
        <td>${row.achievementPercent === null ? '—' : `${formatNumber(row.achievementPercent)}%`}</td>
      </tr>
    `,
    'Belum ada nilai KPI',
    'Isi nilai KPI untuk setiap periode pengukuran.',
  );

  scRenderTable(
    '#biz-targets-table',
    ['Target', 'Merchant', 'Periode', 'Target', 'Aktual', 'Status'],
    data.targets,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub">${escapeHtml(row.kpiName ?? 'Tanpa KPI')}</span></td>
        <td>${escapeHtml(row.merchantName)}</td>
        <td>${escapeHtml(row.periodName ?? '—')}</td>
        <td>${escapeHtml(formatNumber(row.targetValue))} ${escapeHtml(row.unit ?? '')}</td>
        <td>${escapeHtml(formatNumber(row.actualValue))} ${escapeHtml(row.unit ?? '')}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada target',
    'Tetapkan target agar capaian KPI dapat dinilai.',
  );

  scRenderTable(
    '#biz-reports-table',
    ['Laporan', 'Merchant', 'Periode', 'Pendapatan', 'Status'],
    data.reports,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.title)}</span><span class="cell-sub cell-code">${escapeHtml(row.reportNumber)}</span></td>
        <td>${escapeHtml(row.merchantName)}</td>
        <td>${escapeHtml(row.periodName)}</td>
        <td>${bfMoney(row.revenue)}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada laporan',
    'Buat laporan performa dari periode yang sudah diisi.',
  );

  scRenderTable(
    '#biz-profiles-table',
    ['Profil', 'Merchant', 'Legalitas', 'Kota', 'Kelengkapan', 'Status', 'Aksi'],
    data.profiles,
    (row) => {
      const actions = [];
      if (state.canManageBusiness && row.verificationStatus !== 'verified') {
        actions.push(
          scButton('Verifikasi', `data-biz-action="profile-verify" data-biz-id="${escapeHtml(row.id)}"`),
        );
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.displayName ?? row.merchantName)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
          <td>${escapeHtml(row.merchantName)}</td>
          <td>${bfStatus(row.legalStatus)}</td>
          <td>${escapeHtml(row.city ?? '—')}</td>
          <td>${formatNumber(row.completeness)}%</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada profil bisnis',
    'Lengkapi profil usaha merchant untuk kebutuhan pendanaan.',
  );
}

function openBizPeriodModal(data) {
  bfFormModal({
    title: 'Tambah periode kinerja',
    kicker: '2MD-01 · Business performance',
    subtitle: 'Periode menjadi wadah nilai KPI dan laporan performa.',
    formId: 'biz-period-form',
    submitLabel: 'Simpan periode',
    fields: `
      <div class="form-field full">
        <label for="biz-period-merchant">Merchant <span>*</span></label>
        <select id="biz-period-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field full">
        <label for="biz-period-name">Nama periode <span>*</span></label>
        <input id="biz-period-name" name="name" type="text" placeholder="Contoh: Januari 2026" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="biz-period-type">Tipe</label>
        <select id="biz-period-type" name="type">${bfStatusOptions(['daily', 'weekly', 'monthly', 'quarterly', 'yearly'], 'monthly')}</select>
      </div>
      <div class="form-field">
        <label for="biz-period-status">Status</label>
        <select id="biz-period-status" name="status">${bfStatusOptions(['open', 'closed'], 'open')}</select>
      </div>
      <div class="form-field">
        <label for="biz-period-start">Tanggal mulai <span>*</span></label>
        <input id="biz-period-start" name="startDate" type="date" required />
      </div>
      <div class="form-field">
        <label for="biz-period-end">Tanggal akhir <span>*</span></label>
        <input id="biz-period-end" name="endDate" type="date" required />
      </div>
    `,
    submit: (raw) =>
      api('/business/performance-periods', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          name: raw.name,
          type: raw.type,
          status: raw.status,
          startDate: raw.startDate,
          endDate: raw.endDate,
        },
      }),
    success: async () => {
      showToast('Periode dibuat', 'Periode kinerja siap dipakai.');
      await loadBusiness(true);
    },
  });
}

function openBizKpiModal(data) {
  bfFormModal({
    title: 'Tambah KPI',
    kicker: '2MD-01 · Business performance',
    subtitle: 'Tentukan indikator dan arah penilaiannya.',
    formId: 'biz-kpi-form',
    submitLabel: 'Simpan KPI',
    fields: `
      <div class="form-field full">
        <label for="biz-kpi-merchant">Merchant <span>*</span></label>
        <select id="biz-kpi-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field full">
        <label for="biz-kpi-name">Nama KPI <span>*</span></label>
        <input id="biz-kpi-name" name="name" type="text" placeholder="Contoh: Pendapatan bulanan" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="biz-kpi-category">Kategori</label>
        <select id="biz-kpi-category" name="category">${bfStatusOptions(['revenue', 'transaction', 'customer', 'product', 'margin', 'growth', 'operational', 'other'], 'revenue')}</select>
      </div>
      <div class="form-field">
        <label for="biz-kpi-type">Tipe nilai</label>
        <select id="biz-kpi-type" name="valueType">${bfStatusOptions(['currency', 'number', 'percentage', 'ratio'], 'currency')}</select>
      </div>
      <div class="form-field">
        <label for="biz-kpi-unit">Satuan</label>
        <input id="biz-kpi-unit" name="unit" type="text" placeholder="IDR / % / transaksi" />
      </div>
      <div class="form-field">
        <label for="biz-kpi-direction">Arah</label>
        <select id="biz-kpi-direction" name="direction">${bfStatusOptions(['higher_better', 'lower_better'], 'higher_better')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/business/kpis', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          name: raw.name,
          category: raw.category,
          valueType: raw.valueType,
          unit: bfOptional(raw.unit),
          direction: raw.direction,
          isActive: true,
        },
      }),
    success: async () => {
      showToast('KPI dibuat', 'Indikator siap diisi nilainya.');
      await loadBusiness(true);
    },
  });
}

function openBizKpiValueModal(data) {
  bfFormModal({
    title: 'Tambah nilai KPI',
    kicker: '2MD-01 · Business performance',
    subtitle: 'Nilai KPI dihitung per periode pengukuran.',
    formId: 'biz-kpi-value-form',
    submitLabel: 'Simpan nilai',
    fields: `
      <div class="form-field full">
        <label for="biz-kpi-value-kpi">KPI <span>*</span></label>
        <select id="biz-kpi-value-kpi" name="kpiId" required>${bfNamedOptions(data.kpis, 'name')}</select>
      </div>
      <div class="form-field full">
        <label for="biz-kpi-value-period">Periode <span>*</span></label>
        <select id="biz-kpi-value-period" name="periodId" required>${bfNamedOptions(data.periods, 'name')}</select>
      </div>
      <div class="form-field">
        <label for="biz-kpi-value-value">Nilai <span>*</span></label>
        <input id="biz-kpi-value-value" name="value" type="number" step="any" value="0" required />
      </div>
      <div class="form-field">
        <label for="biz-kpi-value-target">Target</label>
        <input id="biz-kpi-value-target" name="targetValue" type="number" step="any" />
      </div>
    `,
    submit: (raw) =>
      api('/business/kpi-values', {
        method: 'POST',
        body: {
          kpiId: raw.kpiId,
          periodId: raw.periodId,
          value: raw.value || '0',
          targetValue: bfOptional(raw.targetValue),
        },
      }),
    success: async () => {
      showToast('Nilai KPI disimpan', 'Capaian KPI telah diperbarui.');
      await loadBusiness(true);
    },
  });
}

function openBizTargetModal(data) {
  bfFormModal({
    title: 'Tambah target bisnis',
    kicker: '2MD-01 · Business performance',
    subtitle: 'Target membantu menilai capaian KPI.',
    formId: 'biz-target-form',
    submitLabel: 'Simpan target',
    fields: `
      <div class="form-field full">
        <label for="biz-target-merchant">Merchant <span>*</span></label>
        <select id="biz-target-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field">
        <label for="biz-target-period">Periode</label>
        <select id="biz-target-period" name="periodId">${bfNamedOptions(data.periods, 'name', '', 'Tanpa periode')}</select>
      </div>
      <div class="form-field">
        <label for="biz-target-kpi">KPI</label>
        <select id="biz-target-kpi" name="kpiId">${bfNamedOptions(data.kpis, 'name', '', 'Tanpa KPI')}</select>
      </div>
      <div class="form-field full">
        <label for="biz-target-name">Nama target <span>*</span></label>
        <input id="biz-target-name" name="name" type="text" required minlength="2" placeholder="Contoh: Naikkan omzet 20%" />
      </div>
      <div class="form-field">
        <label for="biz-target-value">Nilai target <span>*</span></label>
        <input id="biz-target-value" name="targetValue" type="number" step="any" required />
      </div>
      <div class="form-field">
        <label for="biz-target-actual">Nilai aktual</label>
        <input id="biz-target-actual" name="actualValue" type="number" step="any" value="0" />
      </div>
    `,
    submit: (raw) =>
      api('/business/targets', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          periodId: bfOptional(raw.periodId),
          kpiId: bfOptional(raw.kpiId),
          name: raw.name,
          targetValue: raw.targetValue,
          actualValue: raw.actualValue || '0',
          status: 'active',
        },
      }),
    success: async () => {
      showToast('Target dibuat', 'Target bisnis telah ditambahkan.');
      await loadBusiness(true);
    },
  });
}

function openBizReportModal(data) {
  bfFormModal({
    title: 'Buat laporan performa',
    kicker: '2MD-01 · Business performance',
    subtitle: 'Laporan dirangkum otomatis dari transaksi pada periode.',
    formId: 'biz-report-form',
    submitLabel: 'Buat laporan',
    fields: `
      <div class="form-field full">
        <label for="biz-report-merchant">Merchant <span>*</span></label>
        <select id="biz-report-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field full">
        <label for="biz-report-period">Periode <span>*</span></label>
        <select id="biz-report-period" name="periodId" required>${bfNamedOptions(data.periods, 'name')}</select>
      </div>
      <div class="form-field full">
        <label for="biz-report-title">Judul laporan</label>
        <input id="biz-report-title" name="title" type="text" placeholder="Contoh: Laporan performa Januari 2026" />
      </div>
    `,
    submit: (raw) =>
      api('/business/reports/generate', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          periodId: raw.periodId,
          title: bfOptional(raw.title),
        },
      }),
    success: async () => {
      showToast('Laporan dibuat', 'Laporan performa berhasil dihasilkan.');
      await loadBusiness(true);
    },
  });
}

function openBizProfileModal(data) {
  bfFormModal({
    title: 'Tambah profil bisnis',
    kicker: '2MD-02 · Merchant business profile',
    subtitle: 'Profil menjadi dasar proposal pendanaan.',
    formId: 'biz-profile-form',
    submitLabel: 'Simpan profil',
    fields: `
      <div class="form-field full">
        <label for="biz-profile-merchant">Merchant <span>*</span></label>
        <select id="biz-profile-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field full">
        <label for="biz-profile-name">Nama tampilan <span>*</span></label>
        <input id="biz-profile-name" name="displayName" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="biz-profile-legal">Legalitas</label>
        <select id="biz-profile-legal" name="legalStatus">${bfStatusOptions(['informal', 'micro', 'small', 'medium', 'cooperative', 'limited_company', 'other'], 'micro')}</select>
      </div>
      <div class="form-field">
        <label for="biz-profile-type">Jenis usaha</label>
        <input id="biz-profile-type" name="businessType" type="text" placeholder="Kuliner, ritel, jasa" />
      </div>
      <div class="form-field">
        <label for="biz-profile-city">Kota</label>
        <input id="biz-profile-city" name="city" type="text" />
      </div>
      <div class="form-field">
        <label for="biz-profile-province">Provinsi</label>
        <input id="biz-profile-province" name="province" type="text" />
      </div>
      <div class="form-field">
        <label for="biz-profile-status">Status</label>
        <select id="biz-profile-status" name="status">${bfStatusOptions(['draft', 'active', 'verified', 'suspended', 'archived'], 'active')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/business/profiles', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          displayName: raw.displayName,
          legalStatus: raw.legalStatus,
          businessType: bfOptional(raw.businessType),
          city: bfOptional(raw.city),
          province: bfOptional(raw.province),
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Profil dibuat', 'Profil bisnis merchant tersimpan.');
      await loadBusiness(true);
    },
  });
}

/* ------------------------------ Pendanaan ----------------------------- */

async function loadFunding(force = false) {
  const sequence = ++state.sequences.funding;
  if (!force && state.funding) {
    renderFunding();
    return;
  }
  for (const selector of FUND_TABLES) {
    const host = $(selector);
    if (host) host.innerHTML = tableLoading(2);
  }
  try {
    const results = await Promise.all([
      api('/funding/proposals?limit=100'),
      api('/funding/opportunities?limit=100'),
      api('/funding/applications?limit=100'),
      api('/funding/financings?limit=100'),
      api('/funding/risk-assessments?limit=100'),
      api('/merchants?limit=100'),
    ]);
    if (sequence !== state.sequences.funding) return;
    state.funding = {
      proposals: results[0].data ?? [],
      opportunities: results[1].data ?? [],
      applications: results[2].data ?? [],
      financings: results[3].data ?? [],
      risks: results[4].data ?? [],
      merchants: results[5].data ?? [],
    };
    renderFunding();
  } catch (error) {
    if (sequence !== state.sequences.funding) return;
    for (const selector of FUND_TABLES) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-fund-retry');
    }
    showToast('Gagal memuat pendanaan', error.message, 'error');
  }
}

function renderFunding() {
  const data = state.funding;
  if (!data) return;
  const activeProposals = data.proposals.filter((row) =>
    ['draft', 'in_review', 'submitted', 'published'].includes(row.status),
  ).length;
  const openOpportunities = data.opportunities.filter((row) => row.status === 'open').length;
  const runningApplications = data.applications.filter(
    (row) => !['approved', 'rejected', 'withdrawn', 'funded'].includes(row.status),
  ).length;
  const activeFinancings = data.financings.filter((row) =>
    ['active', 'disbursing'].includes(row.status),
  ).length;
  scSetText('#fund-stat-proposals', formatNumber(activeProposals));
  scSetText('#fund-stat-opportunities', formatNumber(openOpportunities));
  scSetText('#fund-stat-applications', formatNumber(runningApplications));
  scSetText('#fund-stat-financings', formatNumber(activeFinancings));
  scSetBadge('#fund-proposal-count', data.proposals.length, 'proposal');
  scSetBadge('#fund-opportunity-count', data.opportunities.length, 'peluang');
  scSetBadge('#fund-application-count', data.applications.length, 'pengajuan');
  scSetBadge('#fund-financing-count', data.financings.length, 'fasilitas');
  scSetBadge('#fund-risk-count', data.risks.length, 'penilaian');
  const summary = $('#fund-summary-badge');
  if (summary) {
    summary.hidden = activeProposals <= 0;
    summary.textContent = `${formatNumber(activeProposals)} proposal aktif`;
  }

  scRenderTable(
    '#fund-proposals-table',
    ['Proposal', 'Merchant', 'Target', 'Tipe', 'Status', 'Aksi'],
    data.proposals,
    (row) => {
      const actions = [];
      if (state.canWriteFunding) {
        if (['draft', 'in_review'].includes(row.status)) {
          actions.push(scButton('Ajukan', `data-fund-action="proposal-submit" data-fund-id="${escapeHtml(row.id)}"`));
        }
        if (['submitted', 'in_review'].includes(row.status)) {
          actions.push(scButton('Terbitkan', `data-fund-action="proposal-publish" data-fund-id="${escapeHtml(row.id)}"`));
        }
        if (!['archived', 'funded'].includes(row.status)) {
          actions.push(scButton('Arsipkan', `data-fund-action="proposal-archive" data-fund-id="${escapeHtml(row.id)}"`));
        }
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.title)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
          <td>${escapeHtml(row.merchantName)}</td>
          <td>${bfMoney(row.targetAmount, row.currency)}</td>
          <td>${bfStatus(row.fundingType)}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada proposal',
    'Buat proposal untuk membuka akses pendanaan.',
  );

  scRenderTable(
    '#fund-opportunities-table',
    ['Peluang', 'Penyedia', 'Instrumen', 'Rentang', 'Status'],
    data.opportunities,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.title)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td><span class="cell-main">${escapeHtml(row.providerName)}</span><span class="cell-sub">${bfStatus(row.providerType)}</span></td>
        <td>${bfStatus(row.instrumentType)}</td>
        <td>${bfMoney(row.minAmount, row.currency)} – ${bfMoney(row.maxAmount, row.currency)}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada peluang',
    'Peluang pendanaan dari investor akan tampil di sini.',
  );

  scRenderTable(
    '#fund-applications-table',
    ['Pengajuan', 'Merchant', 'Proposal', 'Diajukan', 'Status', 'Aksi'],
    data.applications,
    (row) => {
      const actions = [];
      if (state.canWriteFunding && row.status === 'draft') {
        actions.push(scButton('Ajukan', `data-fund-action="application-submit" data-fund-id="${escapeHtml(row.id)}"`));
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.applicationNumber)}</span><span class="cell-sub">${escapeHtml(row.investorProfileId ? 'Investor terhubung' : 'Tanpa investor')}</span></td>
          <td>${escapeHtml(row.merchantName)}</td>
          <td>${escapeHtml(row.proposalTitle)}</td>
          <td>${bfMoney(row.requestedAmount, row.currency)}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada pengajuan',
    'Ajukan proposal ke peluang pendanaan yang tersedia.',
  );

  scRenderTable(
    '#fund-financings-table',
    ['Fasilitas', 'Merchant', 'Pokok', 'Tenor', 'Status', 'Aksi'],
    data.financings,
    (row) => {
      const actions = [];
      if (state.canWriteFunding && row.status === 'draft') {
        actions.push(scButton('Aktifkan', `data-fund-action="financing-activate" data-fund-id="${escapeHtml(row.id)}"`));
      }
      if (state.canManageFunding && ['active', 'disbursing'].includes(row.status)) {
        actions.push(scButton('Tutup', `data-fund-action="financing-close" data-fund-id="${escapeHtml(row.id)}"`));
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.title)}</span><span class="cell-sub cell-code">${escapeHtml(row.facilityNumber)}</span></td>
          <td>${escapeHtml(row.merchantName)}</td>
          <td>${bfMoney(row.principalAmount, row.currency)}</td>
          <td>${row.tenorMonths ? `${formatNumber(row.tenorMonths)} bulan` : '—'}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada fasilitas',
    'Fasilitas pembiayaan muncul setelah pengajuan disetujui.',
  );

  scRenderTable(
    '#fund-risks-table',
    ['Penilaian', 'Merchant', 'Skor', 'Level', 'Status'],
    data.risks,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.indicatorName ?? 'Penilaian umum')}</span><span class="cell-sub">${escapeHtml(row.assessmentDate)}</span></td>
        <td>${escapeHtml(row.merchantName)}</td>
        <td>${formatNumber(row.score)}</td>
        <td>${bfRiskLevel(row.riskLevel)}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada penilaian risiko',
    'Catat penilaian risiko untuk memantau kesehatan pembiayaan.',
  );
}

function openFundProposalModal(data) {
  bfFormModal({
    title: 'Tambah proposal pendanaan',
    kicker: '2MD-03 · Proposal & document',
    subtitle: 'Hubungkan profil bisnis dengan kebutuhan dana.',
    formId: 'fund-proposal-form',
    submitLabel: 'Simpan proposal',
    fields: `
      <div class="form-field full">
        <label for="fund-proposal-merchant">Merchant <span>*</span></label>
        <select id="fund-proposal-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field full">
        <label for="fund-proposal-title">Judul proposal <span>*</span></label>
        <input id="fund-proposal-title" name="title" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="fund-proposal-amount">Target dana <span>*</span></label>
        <input id="fund-proposal-amount" name="targetAmount" type="number" step="any" required />
      </div>
      <div class="form-field">
        <label for="fund-proposal-type">Instrumen</label>
        <select id="fund-proposal-type" name="fundingType">${bfStatusOptions(['equity', 'debt', 'grant', 'convertible_note', 'revenue_sharing', 'other'], 'equity')}</select>
      </div>
      <div class="form-field full">
        <label for="fund-proposal-summary">Ringkasan</label>
        <textarea id="fund-proposal-summary" name="summary" placeholder="Ringkasan singkat rencana penggunaan dana..."></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/funding/proposals', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          title: raw.title,
          targetAmount: raw.targetAmount,
          fundingType: raw.fundingType,
          summary: bfOptional(raw.summary),
        },
      }),
    success: async () => {
      showToast('Proposal dibuat', 'Lengkapi dokumen lalu ajukan proposal.');
      await loadFunding(true);
    },
  });
}

function openFundOpportunityModal() {
  bfFormModal({
    title: 'Tambah peluang pendanaan',
    kicker: '2MD-04 · Funding marketplace',
    subtitle: 'Peluang terbuka dapat dilihat merchant untuk pengajuan.',
    formId: 'fund-opportunity-form',
    submitLabel: 'Simpan peluang',
    fields: `
      <div class="form-field full">
        <label for="fund-op-title">Judul peluang <span>*</span></label>
        <input id="fund-op-title" name="title" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="fund-op-provider">Nama penyedia <span>*</span></label>
        <input id="fund-op-provider" name="providerName" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="fund-op-provider-type">Tipe penyedia</label>
        <select id="fund-op-provider-type" name="providerType">${bfStatusOptions(['individual', 'angel', 'venture_capital', 'private_equity', 'bank', 'cooperative', 'government', 'other'], 'angel')}</select>
      </div>
      <div class="form-field">
        <label for="fund-op-instrument">Instrumen</label>
        <select id="fund-op-instrument" name="instrumentType">${bfStatusOptions(['equity', 'debt', 'grant', 'convertible_note', 'revenue_sharing', 'other'], 'equity')}</select>
      </div>
      <div class="form-field">
        <label for="fund-op-min">Minimum</label>
        <input id="fund-op-min" name="minAmount" type="number" step="any" value="0" />
      </div>
      <div class="form-field">
        <label for="fund-op-max">Maksimum</label>
        <input id="fund-op-max" name="maxAmount" type="number" step="any" value="0" />
      </div>
      <div class="form-field">
        <label for="fund-op-status">Status</label>
        <select id="fund-op-status" name="status">${bfStatusOptions(['draft', 'open', 'closed', 'archived'], 'open')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/funding/opportunities', {
        method: 'POST',
        body: {
          title: raw.title,
          providerName: raw.providerName,
          providerType: raw.providerType,
          instrumentType: raw.instrumentType,
          minAmount: raw.minAmount || '0',
          maxAmount: raw.maxAmount || '0',
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Peluang dibuat', 'Peluang pendanaan tersedia di marketplace.');
      await loadFunding(true);
    },
  });
}

function openFundApplicationModal(data) {
  const eligible = data.proposals.filter((row) =>
    ['submitted', 'published'].includes(row.status),
  );
  bfFormModal({
    title: 'Tambah pengajuan pendanaan',
    kicker: '2MD-04 · Funding marketplace',
    subtitle: 'Hanya proposal yang diajukan atau terbit yang dapat dipakai.',
    formId: 'fund-application-form',
    submitLabel: 'Simpan pengajuan',
    fields: `
      <div class="form-field full">
        <label for="fund-app-merchant">Merchant <span>*</span></label>
        <select id="fund-app-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field full">
        <label for="fund-app-proposal">Proposal <span>*</span></label>
        <select id="fund-app-proposal" name="proposalId" required>${bfNamedOptions(eligible, 'title')}</select>
      </div>
      <div class="form-field full">
        <label for="fund-app-opportunity">Peluang</label>
        <select id="fund-app-opportunity" name="opportunityId">${bfNamedOptions(data.opportunities.filter((row) => row.status === 'open'), 'title', '', 'Tanpa peluang')}</select>
      </div>
      <div class="form-field">
        <label for="fund-app-amount">Jumlah diminta <span>*</span></label>
        <input id="fund-app-amount" name="requestedAmount" type="number" step="any" required />
      </div>
    `,
    submit: (raw) =>
      api('/funding/applications', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          proposalId: raw.proposalId,
          opportunityId: bfOptional(raw.opportunityId),
          requestedAmount: raw.requestedAmount,
        },
      }),
    success: async () => {
      showToast('Pengajuan dibuat', 'Ajukan pengajuan untuk masuk proses review.');
      await loadFunding(true);
    },
  });
}

function openFundFinancingModal(data) {
  bfFormModal({
    title: 'Tambah fasilitas pembiayaan',
    kicker: '2MD-05 · Financing & risk',
    subtitle: 'Catat fasilitas yang disetujui investor atau lembaga.',
    formId: 'fund-financing-form',
    submitLabel: 'Simpan fasilitas',
    fields: `
      <div class="form-field full">
        <label for="fund-fin-merchant">Merchant <span>*</span></label>
        <select id="fund-fin-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field full">
        <label for="fund-fin-title">Judul fasilitas <span>*</span></label>
        <input id="fund-fin-title" name="title" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="fund-fin-type">Jenis</label>
        <select id="fund-fin-type" name="financingType">${bfStatusOptions(['loan', 'equity', 'grant', 'revenue_sharing', 'lease', 'other'], 'loan')}</select>
      </div>
      <div class="form-field">
        <label for="fund-fin-principal">Pokok <span>*</span></label>
        <input id="fund-fin-principal" name="principalAmount" type="number" step="any" required />
      </div>
      <div class="form-field">
        <label for="fund-fin-rate">Bunga (%)</label>
        <input id="fund-fin-rate" name="interestRate" type="number" step="any" />
      </div>
      <div class="form-field">
        <label for="fund-fin-tenor">Tenor (bulan)</label>
        <input id="fund-fin-tenor" name="tenorMonths" type="number" min="0" step="1" />
      </div>
    `,
    submit: (raw) =>
      api('/funding/financings', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          title: raw.title,
          financingType: raw.financingType,
          principalAmount: raw.principalAmount,
          interestRate: bfOptional(raw.interestRate),
          tenorMonths: bfNumber(raw.tenorMonths),
        },
      }),
    success: async () => {
      showToast('Fasilitas dibuat', 'Aktifkan fasilitas saat siap dicairkan.');
      await loadFunding(true);
    },
  });
}

function openFundRiskModal(data) {
  bfFormModal({
    title: 'Tambah penilaian risiko',
    kicker: '2MD-05 · Financing & risk',
    subtitle: 'Penilaian dipakai untuk memantau kesehatan pembiayaan.',
    formId: 'fund-risk-form',
    submitLabel: 'Simpan penilaian',
    fields: `
      <div class="form-field full">
        <label for="fund-risk-merchant">Merchant <span>*</span></label>
        <select id="fund-risk-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field full">
        <label for="fund-risk-financing">Fasilitas</label>
        <select id="fund-risk-financing" name="financingId">${bfNamedOptions(data.financings, 'title', '', 'Tanpa fasilitas')}</select>
      </div>
      <div class="form-field">
        <label for="fund-risk-date">Tanggal penilaian <span>*</span></label>
        <input id="fund-risk-date" name="assessmentDate" type="date" required />
      </div>
      <div class="form-field">
        <label for="fund-risk-score">Skor (0–100) <span>*</span></label>
        <input id="fund-risk-score" name="score" type="number" min="0" max="100" step="any" value="0" required />
      </div>
      <div class="form-field">
        <label for="fund-risk-level">Level risiko</label>
        <select id="fund-risk-level" name="riskLevel">
          <option value="low">Rendah</option>
          <option value="medium">Sedang</option>
          <option value="high">Tinggi</option>
          <option value="critical">Kritis</option>
        </select>
      </div>
      <div class="form-field">
        <label for="fund-risk-status">Status</label>
        <select id="fund-risk-status" name="status">${bfStatusOptions(['draft', 'final'], 'draft')}</select>
      </div>
      <div class="form-field full">
        <label for="fund-risk-findings">Temuan</label>
        <textarea id="fund-risk-findings" name="findings" placeholder="Catatan temuan penilaian..."></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/funding/risk-assessments', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          financingId: bfOptional(raw.financingId),
          assessmentDate: raw.assessmentDate,
          score: Number(raw.score || 0),
          riskLevel: raw.riskLevel,
          status: raw.status,
          findings: bfOptional(raw.findings),
        },
      }),
    success: async () => {
      showToast('Penilaian disimpan', 'Penilaian risiko berhasil dicatat.');
      await loadFunding(true);
    },
  });
}

async function bfRunBusinessAction(action, id) {
  try {
    if (action === 'profile-verify') {
      await api(`/business/profiles/${id}/verify`, {
        method: 'POST',
        body: { status: 'verified' },
      });
      showToast('Profil diverifikasi', 'Status verifikasi profil diperbarui.');
    }
    await loadBusiness(true);
  } catch (error) {
    showToast('Aksi gagal', error.message, 'error');
  }
}

async function bfRunFundingAction(action, id) {
  try {
    if (action === 'proposal-submit') {
      await api(`/funding/proposals/${id}/submit`, { method: 'POST', body: {} });
      showToast('Proposal diajukan', 'Proposal masuk tahap peninjauan.');
    } else if (action === 'proposal-publish') {
      await api(`/funding/proposals/${id}/publish`, { method: 'POST', body: {} });
      showToast('Proposal terbit', 'Proposal tersedia untuk investor.');
    } else if (action === 'proposal-archive') {
      await api(`/funding/proposals/${id}/archive`, { method: 'POST', body: {} });
      showToast('Proposal diarsipkan', 'Proposal tidak lagi aktif.');
    } else if (action === 'application-submit') {
      await api(`/funding/applications/${id}/submit`, { method: 'POST', body: {} });
      showToast('Pengajuan diajukan', 'Pengajuan masuk proses review.');
    } else if (action === 'financing-activate') {
      await api(`/funding/financings/${id}/activate`, { method: 'POST', body: {} });
      showToast('Fasilitas aktif', 'Fasilitas pembiayaan mulai berjalan.');
    } else if (action === 'financing-close') {
      await api(`/funding/financings/${id}/close`, { method: 'POST', body: {} });
      showToast('Fasilitas ditutup', 'Fasilitas pembiayaan telah selesai.');
    }
    await loadFunding(true);
  } catch (error) {
    showToast('Aksi gagal', error.message, 'error');
  }
}

/* ------------------------------ Integrasi ----------------------------- */

const INT_TABLES = [
  '#int-providers-table',
  '#int-connections-table',
  '#int-clients-table',
  '#int-endpoints-table',
  '#int-webhooks-table',
  '#int-logs-table',
];

async function loadIntegrations(force = false) {
  const sequence = ++state.sequences.integrations;
  if (!force && state.integrations) {
    renderIntegrations();
    return;
  }
  for (const selector of INT_TABLES) {
    const host = $(selector);
    if (host) host.innerHTML = tableLoading(2);
  }
  try {
    const results = await Promise.all([
      api('/integrations/providers?limit=100'),
      api('/integrations/connections?limit=100'),
      api('/integrations/clients?limit=100'),
      api('/integrations/endpoints?limit=100'),
      api('/integrations/webhooks?limit=100'),
      api('/integrations/logs?limit=50'),
    ]);
    if (sequence !== state.sequences.integrations) return;
    state.integrations = {
      providers: results[0].data ?? [],
      connections: results[1].data ?? [],
      clients: results[2].data ?? [],
      endpoints: results[3].data ?? [],
      webhooks: results[4].data ?? [],
      logs: results[5].data ?? [],
    };
    renderIntegrations();
  } catch (error) {
    if (sequence !== state.sequences.integrations) return;
    for (const selector of INT_TABLES) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-int-retry');
    }
    showToast('Gagal memuat integrasi', error.message, 'error');
  }
}

function renderIntegrations() {
  const data = state.integrations;
  if (!data) return;
  const activeConnections = data.connections.filter((row) => row.status === 'active').length;
  scSetText('#int-stat-providers', formatNumber(data.providers.length));
  scSetText('#int-stat-connections', formatNumber(activeConnections));
  scSetText('#int-stat-clients', formatNumber(data.clients.length));
  scSetText('#int-stat-webhooks', formatNumber(data.webhooks.length));
  scSetBadge('#int-provider-count', data.providers.length, 'provider');
  scSetBadge('#int-connection-count', data.connections.length, 'koneksi');
  scSetBadge('#int-client-count', data.clients.length, 'klien');
  scSetBadge('#int-endpoint-count', data.endpoints.length, 'endpoint');
  scSetBadge('#int-webhook-count', data.webhooks.length, 'webhook');
  scSetBadge('#int-log-count', data.logs.length, 'log');

  scRenderTable(
    '#int-providers-table',
    ['Provider', 'Tipe', 'Base URL', 'Status'],
    data.providers,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${bfStatus(row.type)}</td>
        <td class="cell-muted">${escapeHtml(row.baseUrl ?? '—')}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada provider',
    'Daftarkan provider untuk mulai menghubungkan layanan eksternal.',
  );

  scRenderTable(
    '#int-connections-table',
    ['Koneksi', 'Provider', 'Lingkungan', 'Sinkronisasi', 'Status', 'Aksi'],
    data.connections,
    (row) => {
      const actions = [];
      if (state.canWriteIntegrations) {
        actions.push(
          scButton('Uji', `data-int-action="test" data-int-id="${escapeHtml(row.id)}"`),
        );
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
          <td>${escapeHtml(row.providerName ?? '—')}</td>
          <td>${bfStatus(row.environment)}</td>
          <td class="cell-muted">${escapeHtml(row.lastSyncAt ? formatDateTime(row.lastSyncAt) : 'Belum pernah')}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada koneksi',
    'Buat koneksi untuk menghubungkan provider dengan organisasi.',
  );

  scRenderTable(
    '#int-clients-table',
    ['Klien', 'Batas/menit', 'Status'],
    data.clients,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${formatNumber(row.rateLimitPerMinute)}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada klien API',
    'Klien API memberi akses terukur ke endpoint platform.',
  );

  scRenderTable(
    '#int-endpoints-table',
    ['Endpoint', 'Metode', 'Path', 'Versi', 'Status'],
    data.endpoints,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${bfStatus(row.method)}</td>
        <td class="cell-code">${escapeHtml(row.path)}</td>
        <td>${escapeHtml(row.version)}</td>
        <td>${bfStatus(row.isActive ? 'active' : 'inactive')}</td>
      </tr>
    `,
    'Belum ada endpoint',
    'Daftarkan endpoint agar dapat dipakai klien API.',
  );

  scRenderTable(
    '#int-webhooks-table',
    ['Webhook', 'Klien', 'Event', 'Kegagalan', 'Status'],
    data.webhooks,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-muted">${escapeHtml(row.url)}</span></td>
        <td>${escapeHtml(row.clientName ?? '—')}</td>
        <td class="cell-muted">${escapeHtml((row.events ?? []).join(', ') || '—')}</td>
        <td>${formatNumber(row.failureCount)}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada webhook',
    'Langganan webhook menerima event dari platform.',
  );

  scRenderTable(
    '#int-logs-table',
    ['Waktu', 'Arah', 'Metode', 'Path', 'Kode', 'Durasi', 'Status'],
    data.logs,
    (row) => `
      <tr>
        <td class="cell-muted">${escapeHtml(formatDateTime(row.createdAt))}</td>
        <td>${bfStatus(row.direction)}</td>
        <td>${bfStatus(row.method)}</td>
        <td class="cell-code">${escapeHtml(row.path)}</td>
        <td>${escapeHtml(row.statusCode ?? '—')}</td>
        <td>${row.durationMs === null ? '—' : `${formatNumber(row.durationMs)} ms`}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada log',
    'Log integrasi muncul setelah terjadi pertukaran data.',
  );
}

function openIntProviderModal() {
  bfFormModal({
    title: 'Tambah provider integrasi',
    kicker: 'SYS-03 · Provider',
    subtitle: 'Provider adalah layanan eksternal yang dihubungkan ke platform.',
    formId: 'int-provider-form',
    submitLabel: 'Simpan provider',
    fields: `
      <div class="form-field full">
        <label for="int-provider-name">Nama provider <span>*</span></label>
        <input id="int-provider-name" name="name" type="text" required minlength="2" placeholder="Contoh: Payment Gateway X" />
      </div>
      <div class="form-field">
        <label for="int-provider-type">Tipe</label>
        <select id="int-provider-type" name="type">${bfStatusOptions(['marketplace', 'payment', 'logistics', 'government', 'messaging', 'analytics', 'erp', 'crm', 'other'], 'payment')}</select>
      </div>
      <div class="form-field">
        <label for="int-provider-status">Status</label>
        <select id="int-provider-status" name="status">${bfStatusOptions(['active', 'inactive', 'deprecated'], 'active')}</select>
      </div>
      <div class="form-field full">
        <label for="int-provider-url">Base URL</label>
        <input id="int-provider-url" name="baseUrl" type="url" placeholder="https://api.contoh.id" />
      </div>
    `,
    submit: (raw) =>
      api('/integrations/providers', {
        method: 'POST',
        body: {
          name: raw.name,
          type: raw.type,
          status: raw.status,
          baseUrl: bfOptional(raw.baseUrl),
        },
      }),
    success: async () => {
      showToast('Provider dibuat', 'Provider siap dihubungkan.');
      await loadIntegrations(true);
    },
  });
}

function openIntConnectionModal(data) {
  bfFormModal({
    title: 'Tambah koneksi integrasi',
    kicker: 'SYS-03 · Koneksi',
    subtitle: 'Koneksi menyimpan konfigurasi lingkungan provider.',
    formId: 'int-connection-form',
    submitLabel: 'Simpan koneksi',
    fields: `
      <div class="form-field full">
        <label for="int-connection-provider">Provider <span>*</span></label>
        <select id="int-connection-provider" name="providerId" required>${bfNamedOptions(data.providers, 'name')}</select>
      </div>
      <div class="form-field full">
        <label for="int-connection-name">Nama koneksi <span>*</span></label>
        <input id="int-connection-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="int-connection-env">Lingkungan</label>
        <select id="int-connection-env" name="environment">${bfStatusOptions(['sandbox', 'production'], 'sandbox')}</select>
      </div>
      <div class="form-field">
        <label for="int-connection-status">Status</label>
        <select id="int-connection-status" name="status">${bfStatusOptions(['pending', 'active', 'disabled', 'error'], 'pending')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/integrations/connections', {
        method: 'POST',
        body: {
          providerId: raw.providerId,
          name: raw.name,
          environment: raw.environment,
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Koneksi dibuat', 'Uji koneksi untuk memastikan siap dipakai.');
      await loadIntegrations(true);
    },
  });
}

function openIntClientModal() {
  bfFormModal({
    title: 'Tambah klien API',
    kicker: 'SYS-03 · Klien API',
    subtitle: 'Klien API mewakili aplikasi yang mengakses platform.',
    formId: 'int-client-form',
    submitLabel: 'Simpan klien',
    fields: `
      <div class="form-field full">
        <label for="int-client-name">Nama klien <span>*</span></label>
        <input id="int-client-name" name="name" type="text" required minlength="2" placeholder="Contoh: Aplikasi Mitra" />
      </div>
      <div class="form-field">
        <label for="int-client-limit">Batas per menit</label>
        <input id="int-client-limit" name="rateLimitPerMinute" type="number" min="1" value="60" />
      </div>
      <div class="form-field">
        <label for="int-client-status">Status</label>
        <select id="int-client-status" name="status">${bfStatusOptions(['active', 'suspended', 'revoked'], 'active')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/integrations/clients', {
        method: 'POST',
        body: {
          name: raw.name,
          rateLimitPerMinute: bfNumber(raw.rateLimitPerMinute) ?? 60,
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Klien dibuat', 'Klien API siap menerima kunci akses.');
      await loadIntegrations(true);
    },
  });
}

function openIntEndpointModal() {
  bfFormModal({
    title: 'Tambah endpoint API',
    kicker: 'SYS-03 · Endpoint',
    subtitle: 'Endpoint mendefinisikan rute yang dapat dipanggil klien.',
    formId: 'int-endpoint-form',
    submitLabel: 'Simpan endpoint',
    fields: `
      <div class="form-field full">
        <label for="int-endpoint-name">Nama endpoint <span>*</span></label>
        <input id="int-endpoint-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="int-endpoint-method">Metode</label>
        <select id="int-endpoint-method" name="method">${bfStatusOptions(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], 'GET')}</select>
      </div>
      <div class="form-field">
        <label for="int-endpoint-version">Versi</label>
        <input id="int-endpoint-version" name="version" type="text" value="v1" />
      </div>
      <div class="form-field full">
        <label for="int-endpoint-path">Path <span>*</span></label>
        <input id="int-endpoint-path" name="path" type="text" required placeholder="/merchants" />
      </div>
    `,
    submit: (raw) =>
      api('/integrations/endpoints', {
        method: 'POST',
        body: {
          name: raw.name,
          method: raw.method,
          version: raw.version || 'v1',
          path: raw.path,
          isActive: true,
        },
      }),
    success: async () => {
      showToast('Endpoint dibuat', 'Endpoint terdaftar pada gateway.');
      await loadIntegrations(true);
    },
  });
}

function openIntWebhookModal(data) {
  bfFormModal({
    title: 'Tambah langganan webhook',
    kicker: 'SYS-03 · Webhook',
    subtitle: 'Webhook mengirim event platform ke URL klien.',
    formId: 'int-webhook-form',
    submitLabel: 'Simpan webhook',
    fields: `
      <div class="form-field full">
        <label for="int-webhook-client">Klien API <span>*</span></label>
        <select id="int-webhook-client" name="clientId" required>${bfNamedOptions(data.clients, 'name')}</select>
      </div>
      <div class="form-field full">
        <label for="int-webhook-name">Nama webhook <span>*</span></label>
        <input id="int-webhook-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field full">
        <label for="int-webhook-url">URL <span>*</span></label>
        <input id="int-webhook-url" name="url" type="url" required placeholder="https://contoh.id/webhook" />
      </div>
      <div class="form-field full">
        <label for="int-webhook-events">Event <span>*</span></label>
        <input id="int-webhook-events" name="events" type="text" required placeholder="order.created, payment.paid" />
        <small class="form-hint">Pisahkan beberapa event dengan koma.</small>
      </div>
      <div class="form-field">
        <label for="int-webhook-status">Status</label>
        <select id="int-webhook-status" name="status">${bfStatusOptions(['active', 'paused', 'disabled'], 'active')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/integrations/webhooks', {
        method: 'POST',
        body: {
          clientId: raw.clientId,
          name: raw.name,
          url: raw.url,
          events: (raw.events || '')
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean),
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Webhook dibuat', 'Langganan webhook aktif.');
      await loadIntegrations(true);
    },
  });
}

async function intRunAction(action, id) {
  try {
    if (action === 'test') {
      await api(`/integrations/connections/${id}/test`, { method: 'POST', body: {} });
      showToast('Koneksi diuji', 'Koneksi berhasil tersambung.');
    }
    await loadIntegrations(true);
  } catch (error) {
    showToast('Aksi gagal', error.message, 'error');
  }
}

/* ------------------------------ Notifikasi ---------------------------- */

const NTF_TABLES = [
  '#notif-templates-table',
  '#notif-messages-table',
  '#notif-channels-table',
  '#notif-preferences-table',
  '#notif-logs-table',
];

async function loadNotifications(force = false) {
  const sequence = ++state.sequences.notifications;
  if (!force && state.notifications) {
    renderNotifications();
    return;
  }
  for (const selector of NTF_TABLES) {
    const host = $(selector);
    if (host) host.innerHTML = tableLoading(2);
  }
  try {
    const results = await Promise.all([
      api('/notifications/templates?limit=100'),
      api('/notifications/messages?limit=100'),
      api('/notifications/channels?limit=100'),
      api('/notifications/preferences?limit=100'),
      api('/notifications/delivery-logs?limit=50'),
    ]);
    if (sequence !== state.sequences.notifications) return;
    state.notifications = {
      templates: results[0].data ?? [],
      messages: results[1].data ?? [],
      channels: results[2].data ?? [],
      preferences: results[3].data ?? [],
      logs: results[4].data ?? [],
    };
    renderNotifications();
  } catch (error) {
    if (sequence !== state.sequences.notifications) return;
    for (const selector of NTF_TABLES) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-notif-retry');
    }
    showToast('Gagal memuat notifikasi', error.message, 'error');
  }
}

function renderNotifications() {
  const data = state.notifications;
  if (!data) return;
  const activeTemplates = data.templates.filter((row) => row.status === 'active').length;
  const sent = data.messages.filter((row) => row.status === 'sent').length;
  const activeChannels = data.channels.filter((row) => row.isActive).length;
  scSetText('#notif-stat-templates', formatNumber(activeTemplates));
  scSetText('#notif-stat-messages', formatNumber(data.messages.length));
  scSetText('#notif-stat-sent', formatNumber(sent));
  scSetText('#notif-stat-channels', formatNumber(activeChannels));
  scSetBadge('#notif-template-count', data.templates.length, 'template');
  scSetBadge('#notif-message-count', data.messages.length, 'pesan');
  scSetBadge('#notif-channel-count', data.channels.length, 'kanal');
  scSetBadge('#notif-preference-count', data.preferences.length, 'preferensi');
  scSetBadge('#notif-log-count', data.logs.length, 'log');

  scRenderTable(
    '#notif-templates-table',
    ['Template', 'Kanal', 'Kategori', 'Locale', 'Versi', 'Status'],
    data.templates,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${bfStatus(row.channelType)}</td>
        <td>${bfStatus(row.category)}</td>
        <td>${escapeHtml(row.locale)}</td>
        <td>v${formatNumber(row.version)}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada template',
    'Buat template agar pesan konsisten dan mudah dikelola.',
  );

  scRenderTable(
    '#notif-messages-table',
    ['Pesan', 'Kanal', 'Kategori', 'Jadwal', 'Status', 'Aksi'],
    data.messages,
    (row) => {
      const actions = [];
      if (state.canWriteNotifications) {
        if (['queued', 'scheduled', 'failed'].includes(row.status)) {
          actions.push(scButton('Kirim', `data-notif-action="send" data-notif-id="${escapeHtml(row.id)}"`));
        }
        if (['queued', 'scheduled'].includes(row.status)) {
          actions.push(scButton('Batal', `data-notif-action="cancel" data-notif-id="${escapeHtml(row.id)}"`));
        }
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.subject || '(tanpa subjek)')}</span><span class="cell-sub cell-code">${escapeHtml(row.messageNumber)}</span></td>
          <td>${bfStatus(row.channelType)}</td>
          <td>${bfStatus(row.category)}</td>
          <td class="cell-muted">${escapeHtml(row.scheduledAt ? formatDateTime(row.scheduledAt) : 'Sekarang')}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada pesan',
    'Pesan akan tampil setelah dibuat dari template atau manual.',
  );

  scRenderTable(
    '#notif-channels-table',
    ['Kanal', 'Tipe', 'Provider', 'Status'],
    data.channels,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${bfStatus(row.type)}</td>
        <td class="cell-muted">${escapeHtml(row.provider ?? '—')}</td>
        <td>${bfStatus(row.isActive ? 'active' : 'inactive')}</td>
      </tr>
    `,
    'Belum ada kanal',
    'Tambahkan kanal email, SMS, WhatsApp, atau push.',
  );

  scRenderTable(
    '#notif-preferences-table',
    ['Kategori', 'Kanal', 'Aktif', 'Jam tenang'],
    data.preferences,
    (row) => `
      <tr>
        <td>${bfStatus(row.category)}</td>
        <td>${bfStatus(row.channelType)}</td>
        <td>${bfStatus(row.isEnabled ? 'active' : 'inactive')}</td>
        <td class="cell-muted">${escapeHtml(row.quietHoursStart ? `${row.quietHoursStart} – ${row.quietHoursEnd ?? ''}` : '—')}</td>
      </tr>
    `,
    'Belum ada preferensi',
    'Preferensi mengatur kanal komunikasi yang diizinkan.',
  );

  scRenderTable(
    '#notif-logs-table',
    ['Waktu', 'Kanal', 'Provider', 'Status'],
    data.logs,
    (row) => `
      <tr>
        <td class="cell-muted">${escapeHtml(formatDateTime(row.attemptedAt))}</td>
        <td>${bfStatus(row.channelType)}</td>
        <td class="cell-muted">${escapeHtml(row.provider ?? '—')}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada log pengiriman',
    'Log muncul setelah pesan dikirim melalui kanal.',
  );
}

function openNtfChannelModal() {
  bfFormModal({
    title: 'Tambah kanal notifikasi',
    kicker: 'SYS-04 · Kanal',
    subtitle: 'Kanal menentukan jalur pengiriman pesan.',
    formId: 'notif-channel-form',
    submitLabel: 'Simpan kanal',
    fields: `
      <div class="form-field full">
        <label for="notif-channel-name">Nama kanal <span>*</span></label>
        <input id="notif-channel-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="notif-channel-type">Tipe</label>
        <select id="notif-channel-type" name="type">${bfStatusOptions(['email', 'sms', 'whatsapp', 'push', 'in_app', 'webhook'], 'email')}</select>
      </div>
      <div class="form-field">
        <label for="notif-channel-provider">Provider</label>
        <input id="notif-channel-provider" name="provider" type="text" placeholder="Contoh: SMTP internal" />
      </div>
    `,
    submit: (raw) =>
      api('/notifications/channels', {
        method: 'POST',
        body: {
          name: raw.name,
          type: raw.type,
          provider: bfOptional(raw.provider),
          isActive: true,
        },
      }),
    success: async () => {
      showToast('Kanal dibuat', 'Kanal siap dipakai untuk pengiriman.');
      await loadNotifications(true);
    },
  });
}

function openNtfTemplateModal(data) {
  bfFormModal({
    title: 'Tambah template notifikasi',
    kicker: 'SYS-04 · Template',
    subtitle: 'Gunakan variabel seperti {{name}} pada isi pesan.',
    formId: 'notif-template-form',
    submitLabel: 'Simpan template',
    fields: `
      <div class="form-field full">
        <label for="notif-template-name">Nama template <span>*</span></label>
        <input id="notif-template-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="notif-template-channel">Tipe kanal</label>
        <select id="notif-template-channel" name="channelType">${bfStatusOptions(['email', 'sms', 'whatsapp', 'push', 'in_app', 'webhook'], 'email')}</select>
      </div>
      <div class="form-field">
        <label for="notif-template-category">Kategori</label>
        <input id="notif-template-category" name="category" type="text" value="general" />
      </div>
      <div class="form-field full">
        <label for="notif-template-subject">Subjek</label>
        <input id="notif-template-subject" name="subject" type="text" placeholder="Subjek email" />
      </div>
      <div class="form-field full">
        <label for="notif-template-body">Isi pesan <span>*</span></label>
        <textarea id="notif-template-body" name="body" required rows="5" placeholder="Halo {{name}}, ..."></textarea>
      </div>
      <div class="form-field">
        <label for="notif-template-status">Status</label>
        <select id="notif-template-status" name="status">${bfStatusOptions(['draft', 'active', 'archived'], 'draft')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/notifications/templates', {
        method: 'POST',
        body: {
          name: raw.name,
          channelType: raw.channelType,
          category: raw.category || 'general',
          subject: bfOptional(raw.subject),
          body: raw.body,
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Template dibuat', 'Aktifkan template agar dapat dipakai.');
      await loadNotifications(true);
    },
  });
}

function openNtfMessageModal() {
  bfFormModal({
    title: 'Buat pesan notifikasi',
    kicker: 'SYS-04 · Pesan',
    subtitle: 'Pesan dapat langsung dikirim atau dijadwalkan.',
    formId: 'notif-message-form',
    submitLabel: 'Simpan pesan',
    fields: `
      <div class="form-field">
        <label for="notif-message-channel">Tipe kanal</label>
        <select id="notif-message-channel" name="channelType">${bfStatusOptions(['email', 'sms', 'whatsapp', 'push', 'in_app', 'webhook'], 'email')}</select>
      </div>
      <div class="form-field">
        <label for="notif-message-category">Kategori</label>
        <input id="notif-message-category" name="category" type="text" value="general" />
      </div>
      <div class="form-field full">
        <label for="notif-message-subject">Subjek</label>
        <input id="notif-message-subject" name="subject" type="text" />
      </div>
      <div class="form-field full">
        <label for="notif-message-body">Isi pesan <span>*</span></label>
        <textarea id="notif-message-body" name="body" required rows="4"></textarea>
      </div>
      <div class="form-field">
        <label for="notif-message-email">Email penerima <span>*</span></label>
        <input id="notif-message-email" name="email" type="email" required placeholder="penerima@contoh.id" />
      </div>
      <div class="form-field">
        <label for="notif-message-name">Nama penerima</label>
        <input id="notif-message-name" name="recipientName" type="text" />
      </div>
    `,
    submit: (raw) =>
      api('/notifications/messages', {
        method: 'POST',
        body: {
          channelType: raw.channelType,
          category: raw.category || 'general',
          subject: bfOptional(raw.subject),
          body: raw.body,
          recipients: [
            {
              email: raw.email,
              name: bfOptional(raw.recipientName),
            },
          ],
        },
      }),
    success: async () => {
      showToast('Pesan dibuat', 'Pesan masuk antrean pengiriman.');
      await loadNotifications(true);
    },
  });
}

async function ntfRunAction(action, id) {
  try {
    if (action === 'send') {
      await api(`/notifications/messages/${id}/send`, { method: 'POST', body: {} });
      showToast('Pesan dikirim', 'Pesan berhasil diproses.');
    } else if (action === 'cancel') {
      await api(`/notifications/messages/${id}/cancel`, { method: 'POST', body: {} });
      showToast('Pesan dibatalkan', 'Pesan tidak akan dikirim.');
    }
    await loadNotifications(true);
  } catch (error) {
    showToast('Aksi gagal', error.message, 'error');
  }
}

/* ------------------------------ Konfigurasi --------------------------- */

const CFG_TABLES = [
  '#cfg-groups-table',
  '#cfg-settings-table',
  '#cfg-references-table',
  '#cfg-flags-table',
  '#cfg-parameters-table',
  '#cfg-localization-table',
];

async function loadConfig(force = false) {
  const sequence = ++state.sequences.config;
  if (!force && state.config) {
    renderConfig();
    return;
  }
  for (const selector of CFG_TABLES) {
    const host = $(selector);
    if (host) host.innerHTML = tableLoading(2);
  }
  try {
    const results = await Promise.all([
      api('/config/groups?limit=100'),
      api('/config/settings?limit=100'),
      api('/config/reference-codes?limit=100'),
      api('/config/feature-flags?limit=100'),
      api('/config/service-parameters?limit=100'),
      api('/config/localization?limit=100'),
    ]);
    if (sequence !== state.sequences.config) return;
    state.config = {
      groups: results[0].data ?? [],
      settings: results[1].data ?? [],
      references: results[2].data ?? [],
      flags: results[3].data ?? [],
      parameters: results[4].data ?? [],
      localization: results[5].data ?? [],
    };
    renderConfig();
  } catch (error) {
    if (sequence !== state.sequences.config) return;
    for (const selector of CFG_TABLES) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-cfg-retry');
    }
    showToast('Gagal memuat konfigurasi', error.message, 'error');
  }
}

function renderConfig() {
  const data = state.config;
  if (!data) return;
  const enabledFlags = data.flags.filter((row) => row.status === 'enabled').length;
  scSetText('#cfg-stat-groups', formatNumber(data.groups.length));
  scSetText('#cfg-stat-settings', formatNumber(data.settings.length));
  scSetText('#cfg-stat-flags', formatNumber(enabledFlags));
  scSetText('#cfg-stat-references', formatNumber(data.references.length));
  scSetBadge('#cfg-group-count', data.groups.length, 'grup');
  scSetBadge('#cfg-setting-count', data.settings.length, 'setelan');
  scSetBadge('#cfg-reference-count', data.references.length, 'referensi');
  scSetBadge('#cfg-flag-count', data.flags.length, 'flag');
  scSetBadge('#cfg-parameter-count', data.parameters.length, 'parameter');
  scSetBadge('#cfg-localization-count', data.localization.length, 'lokalisasi');

  scRenderTable(
    '#cfg-groups-table',
    ['Grup', 'Urutan', 'Status'],
    data.groups,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${formatNumber(row.sortOrder)}</td>
        <td>${bfStatus(row.isActive ? 'active' : 'inactive')}</td>
      </tr>
    `,
    'Belum ada grup',
    'Kelompokkan pengaturan berdasarkan domain.',
  );

  scRenderTable(
    '#cfg-settings-table',
    ['Kunci', 'Grup', 'Tipe', 'Scope', 'Nilai', 'Status'],
    data.settings,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.label)}</span><span class="cell-sub cell-code">${escapeHtml(row.key)}</span></td>
        <td>${escapeHtml(row.groupName ?? '—')}</td>
        <td>${bfStatus(row.valueType)}</td>
        <td>${bfStatus(row.scope)}</td>
        <td class="cell-code">${escapeHtml(row.value ?? '—')}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada pengaturan',
    'Tambahkan pengaturan sistem untuk mengatur perilaku platform.',
  );

  scRenderTable(
    '#cfg-references-table',
    ['Referensi', 'Sistem', 'Status'],
    data.references,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${bfStatus(row.isSystem ? 'active' : 'inactive')}</td>
        <td>${bfStatus(row.isActive ? 'active' : 'inactive')}</td>
      </tr>
    `,
    'Belum ada referensi',
    'Kode referensi menyimpan daftar nilai acuan.',
  );

  scRenderTable(
    '#cfg-flags-table',
    ['Feature flag', 'Rollout', 'Status', 'Aksi'],
    data.flags,
    (row) => {
      const actions = [];
      if (state.canWriteConfig) {
        actions.push(
          scButton('Ubah', `data-cfg-action="toggle" data-cfg-id="${escapeHtml(row.id)}"`),
        );
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.key)}</span></td>
          <td>${formatNumber(row.rolloutPercentage)}%</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada feature flag',
    'Feature flag mengontrol aktivasi fitur secara bertahap.',
  );

  scRenderTable(
    '#cfg-parameters-table',
    ['Parameter', 'Layanan', 'Tipe', 'Nilai', 'Rahasia'],
    data.parameters,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.label)}</span><span class="cell-sub cell-code">${escapeHtml(row.key)}</span></td>
        <td>${escapeHtml(row.service)}</td>
        <td>${bfStatus(row.valueType)}</td>
        <td class="cell-code">${escapeHtml(row.value ?? '—')}</td>
        <td>${bfStatus(row.isSecret ? 'active' : 'inactive')}</td>
      </tr>
    `,
    'Belum ada parameter',
    'Parameter layanan mengatur batas dan perilaku integrasi.',
  );

  scRenderTable(
    '#cfg-localization-table',
    ['Locale', 'Bahasa', 'Mata uang', 'Zona waktu', 'Default', 'Status'],
    data.localization,
    (row) => `
      <tr>
        <td class="cell-code">${escapeHtml(row.locale)}</td>
        <td>${escapeHtml(row.language)}</td>
        <td>${escapeHtml(row.currency)}</td>
        <td>${escapeHtml(row.timezone)}</td>
        <td>${bfStatus(row.isDefault ? 'active' : 'inactive')}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada lokalisasi',
    'Tambahkan locale untuk mendukung banyak bahasa.',
  );
}

function openCfgGroupModal() {
  bfFormModal({
    title: 'Tambah grup konfigurasi',
    kicker: 'SYS-05 · Grup',
    subtitle: 'Grup memudahkan pengelompokan pengaturan.',
    formId: 'cfg-group-form',
    submitLabel: 'Simpan grup',
    fields: `
      <div class="form-field full">
        <label for="cfg-group-name">Nama grup <span>*</span></label>
        <input id="cfg-group-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="cfg-group-order">Urutan</label>
        <input id="cfg-group-order" name="sortOrder" type="number" min="0" value="0" />
      </div>
    `,
    submit: (raw) =>
      api('/config/groups', {
        method: 'POST',
        body: {
          name: raw.name,
          sortOrder: bfNumber(raw.sortOrder) ?? 0,
          isActive: true,
        },
      }),
    success: async () => {
      showToast('Grup dibuat', 'Grup konfigurasi siap dipakai.');
      await loadConfig(true);
    },
  });
}

function openCfgSettingModal(data) {
  bfFormModal({
    title: 'Tambah pengaturan sistem',
    kicker: 'SYS-05 · Setelan',
    subtitle: 'Gunakan kunci unik agar mudah dirujuk oleh layanan.',
    formId: 'cfg-setting-form',
    submitLabel: 'Simpan setelan',
    fields: `
      <div class="form-field full">
        <label for="cfg-setting-group">Grup</label>
        <select id="cfg-setting-group" name="groupId">${bfNamedOptions(data.groups, 'name', '', 'Tanpa grup')}</select>
      </div>
      <div class="form-field full">
        <label for="cfg-setting-key">Kunci <span>*</span></label>
        <input id="cfg-setting-key" name="key" type="text" required placeholder="app.maintenance_mode" />
      </div>
      <div class="form-field full">
        <label for="cfg-setting-label">Label <span>*</span></label>
        <input id="cfg-setting-label" name="label" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="cfg-setting-type">Tipe nilai</label>
        <select id="cfg-setting-type" name="valueType">${bfStatusOptions(['string', 'number', 'boolean', 'json', 'secret'], 'string')}</select>
      </div>
      <div class="form-field">
        <label for="cfg-setting-scope">Scope</label>
        <select id="cfg-setting-scope" name="scope">${bfStatusOptions(['global', 'organization', 'merchant', 'user'], 'global')}</select>
      </div>
      <div class="form-field full">
        <label for="cfg-setting-value">Nilai</label>
        <input id="cfg-setting-value" name="value" type="text" />
      </div>
    `,
    submit: (raw) =>
      api('/config/settings', {
        method: 'POST',
        body: {
          groupId: bfOptional(raw.groupId),
          key: raw.key,
          label: raw.label,
          valueType: raw.valueType,
          scope: raw.scope,
          value: bfOptional(raw.value),
          status: 'active',
        },
      }),
    success: async () => {
      showToast('Setelan dibuat', 'Pengaturan sistem tersimpan.');
      await loadConfig(true);
    },
  });
}

function openCfgReferenceModal() {
  bfFormModal({
    title: 'Tambah kode referensi',
    kicker: 'SYS-05 · Referensi',
    subtitle: 'Kode referensi menjadi induk dari kumpulan nilai.',
    formId: 'cfg-reference-form',
    submitLabel: 'Simpan referensi',
    fields: `
      <div class="form-field full">
        <label for="cfg-reference-name">Nama referensi <span>*</span></label>
        <input id="cfg-reference-name" name="name" type="text" required minlength="2" />
      </div>
    `,
    submit: (raw) =>
      api('/config/reference-codes', {
        method: 'POST',
        body: { name: raw.name, isActive: true },
      }),
    success: async () => {
      showToast('Referensi dibuat', 'Kode referensi siap diisi nilainya.');
      await loadConfig(true);
    },
  });
}

function openCfgFlagModal() {
  bfFormModal({
    title: 'Tambah feature flag',
    kicker: 'SYS-05 · Feature flag',
    subtitle: 'Kontrol aktivasi fitur untuk audiens tertentu.',
    formId: 'cfg-flag-form',
    submitLabel: 'Simpan flag',
    fields: `
      <div class="form-field full">
        <label for="cfg-flag-name">Nama flag <span>*</span></label>
        <input id="cfg-flag-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field full">
        <label for="cfg-flag-key">Kunci <span>*</span></label>
        <input id="cfg-flag-key" name="key" type="text" required placeholder="feature.new_dashboard" />
      </div>
      <div class="form-field">
        <label for="cfg-flag-status">Status</label>
        <select id="cfg-flag-status" name="status">${bfStatusOptions(['enabled', 'disabled', 'rollout'], 'disabled')}</select>
      </div>
      <div class="form-field">
        <label for="cfg-flag-rollout">Rollout (%)</label>
        <input id="cfg-flag-rollout" name="rolloutPercentage" type="number" min="0" max="100" value="0" />
      </div>
    `,
    submit: (raw) =>
      api('/config/feature-flags', {
        method: 'POST',
        body: {
          name: raw.name,
          key: raw.key,
          status: raw.status,
          rolloutPercentage: bfNumber(raw.rolloutPercentage) ?? 0,
        },
      }),
    success: async () => {
      showToast('Feature flag dibuat', 'Flag siap diaktifkan.');
      await loadConfig(true);
    },
  });
}

function openCfgParameterModal() {
  bfFormModal({
    title: 'Tambah parameter layanan',
    kicker: 'SYS-05 · Parameter',
    subtitle: 'Parameter mengatur batas dan opsi operasional layanan.',
    formId: 'cfg-parameter-form',
    submitLabel: 'Simpan parameter',
    fields: `
      <div class="form-field">
        <label for="cfg-parameter-service">Layanan <span>*</span></label>
        <input id="cfg-parameter-service" name="service" type="text" required placeholder="payment" />
      </div>
      <div class="form-field">
        <label for="cfg-parameter-key">Kunci <span>*</span></label>
        <input id="cfg-parameter-key" name="key" type="text" required placeholder="max_retry" />
      </div>
      <div class="form-field full">
        <label for="cfg-parameter-label">Label <span>*</span></label>
        <input id="cfg-parameter-label" name="label" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="cfg-parameter-type">Tipe nilai</label>
        <select id="cfg-parameter-type" name="valueType">${bfStatusOptions(['string', 'number', 'boolean', 'json', 'secret'], 'string')}</select>
      </div>
      <div class="form-field">
        <label for="cfg-parameter-value">Nilai</label>
        <input id="cfg-parameter-value" name="value" type="text" />
      </div>
    `,
    submit: (raw) =>
      api('/config/service-parameters', {
        method: 'POST',
        body: {
          service: raw.service,
          key: raw.key,
          label: raw.label,
          valueType: raw.valueType,
          value: bfOptional(raw.value),
        },
      }),
    success: async () => {
      showToast('Parameter dibuat', 'Parameter layanan tersimpan.');
      await loadConfig(true);
    },
  });
}

function openCfgLocalizationModal() {
  bfFormModal({
    title: 'Tambah lokalisasi',
    kicker: 'SYS-05 · Lokalisasi',
    subtitle: 'Atur bahasa, mata uang, dan format tanggal.',
    formId: 'cfg-localization-form',
    submitLabel: 'Simpan lokalisasi',
    fields: `
      <div class="form-field">
        <label for="cfg-localization-locale">Locale <span>*</span></label>
        <input id="cfg-localization-locale" name="locale" type="text" required placeholder="id-ID" />
      </div>
      <div class="form-field">
        <label for="cfg-localization-language">Bahasa <span>*</span></label>
        <input id="cfg-localization-language" name="language" type="text" required placeholder="Bahasa Indonesia" />
      </div>
      <div class="form-field">
        <label for="cfg-localization-currency">Mata uang</label>
        <input id="cfg-localization-currency" name="currency" type="text" value="IDR" maxlength="3" />
      </div>
      <div class="form-field">
        <label for="cfg-localization-timezone">Zona waktu</label>
        <input id="cfg-localization-timezone" name="timezone" type="text" value="Asia/Jakarta" />
      </div>
      <div class="form-field full">
        <label class="checkbox-field"><input id="cfg-localization-default" name="isDefault" type="checkbox" value="true" /> Jadikan default</label>
      </div>
    `,
    submit: (raw) =>
      api('/config/localization', {
        method: 'POST',
        body: {
          locale: raw.locale,
          language: raw.language,
          currency: raw.currency || 'IDR',
          timezone: raw.timezone || 'Asia/Jakarta',
          isDefault: raw.isDefault === 'true',
          status: 'active',
        },
      }),
    success: async () => {
      showToast('Lokalisasi dibuat', 'Pengaturan bahasa tersimpan.');
      await loadConfig(true);
    },
  });
}

async function cfgRunAction(action, id) {
  try {
    if (action === 'toggle') {
      await api(`/config/feature-flags/${id}/toggle`, { method: 'POST', body: {} });
      showToast('Feature flag diubah', 'Status flag diperbarui.');
    }
    await loadConfig(true);
  } catch (error) {
    showToast('Aksi gagal', error.message, 'error');
  }
}

/* ---------------------------------- AI -------------------------------- */

const AI_TABLES = [
  '#ai-models-table',
  '#ai-sessions-table',
  '#ai-requests-table',
  '#ai-recommendations-table',
  '#ai-forecasts-table',
  '#ai-usage-table',
];

async function loadAi(force = false) {
  const sequence = ++state.sequences.ai;
  if (!force && state.ai) {
    renderAi();
    return;
  }
  for (const selector of AI_TABLES) {
    const host = $(selector);
    if (host) host.innerHTML = tableLoading(2);
  }
  try {
    const results = await Promise.all([
      api('/ai/models?limit=100'),
      api('/ai/sessions?limit=100'),
      api('/ai/requests?limit=100'),
      api('/ai/recommendations?limit=100'),
      api('/ai/forecast-jobs?limit=100'),
      api('/ai/usage-logs?limit=50'),
      api('/merchants?limit=100'),
    ]);
    if (sequence !== state.sequences.ai) return;
    state.ai = {
      models: results[0].data ?? [],
      sessions: results[1].data ?? [],
      requests: results[2].data ?? [],
      recommendations: results[3].data ?? [],
      forecasts: results[4].data ?? [],
      usage: results[5].data ?? [],
      merchants: results[6].data ?? [],
    };
    renderAi();
  } catch (error) {
    if (sequence !== state.sequences.ai) return;
    for (const selector of AI_TABLES) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-ai-retry');
    }
    showToast('Gagal memuat AI', error.message, 'error');
  }
}

function renderAi() {
  const data = state.ai;
  if (!data) return;
  const activeModels = data.models.filter((row) => row.status === 'active').length;
  const activeSessions = data.sessions.filter((row) => row.status === 'active').length;
  scSetText('#ai-stat-models', formatNumber(activeModels));
  scSetText('#ai-stat-sessions', formatNumber(activeSessions));
  scSetText('#ai-stat-requests', formatNumber(data.requests.length));
  scSetText('#ai-stat-recommendations', formatNumber(data.recommendations.length));
  scSetBadge('#ai-model-count', data.models.length, 'model');
  scSetBadge('#ai-session-count', data.sessions.length, 'sesi');
  scSetBadge('#ai-request-count', data.requests.length, 'request');
  scSetBadge('#ai-recommendation-count', data.recommendations.length, 'rekomendasi');
  scSetBadge('#ai-forecast-count', data.forecasts.length, 'job');
  scSetBadge('#ai-usage-count', data.usage.length, 'log');

  scRenderTable(
    '#ai-models-table',
    ['Model', 'Provider', 'Tipe', 'Default', 'Status'],
    data.models,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${escapeHtml(row.provider)}</td>
        <td>${bfStatus(row.type)}</td>
        <td>${bfStatus(row.isDefault ? 'active' : 'inactive')}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada model',
    'Daftarkan model AI untuk dipakai layanan cerdas.',
  );

  scRenderTable(
    '#ai-sessions-table',
    ['Sesi', 'Pengguna', 'Merchant', 'Status', 'Dibuat'],
    data.sessions,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.title || '(tanpa judul)')}</span><span class="cell-sub cell-code">${escapeHtml(row.sessionKey)}</span></td>
        <td class="cell-muted">${escapeHtml(shortId(row.userId))}</td>
        <td>${escapeHtml(row.merchantName ?? '—')}</td>
        <td>${bfStatus(row.status)}</td>
        <td class="cell-muted">${escapeHtml(formatDateTime(row.createdAt))}</td>
      </tr>
    `,
    'Belum ada sesi',
    'Sesi akan muncul saat pengguna berinteraksi dengan asisten AI.',
  );

  scRenderTable(
    '#ai-requests-table',
    ['Request', 'Model', 'Fitur', 'Latensi', 'Status'],
    data.requests,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.requestNumber)}</span><span class="cell-sub cell-muted">${escapeHtml(formatDateTime(row.createdAt))}</span></td>
        <td>${escapeHtml(row.modelName ?? '—')}</td>
        <td>${bfStatus(row.feature)}</td>
        <td>${row.latencyMs === null ? '—' : `${formatNumber(row.latencyMs)} ms`}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada request',
    'Request AI tercatat untuk audit dan pemantauan biaya.',
  );

  scRenderTable(
    '#ai-recommendations-table',
    ['Rekomendasi', 'Tipe', 'Skor', 'Status', 'Dibuat'],
    data.recommendations,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.title)}</span><span class="cell-sub">${escapeHtml(row.summary ?? '')}</span></td>
        <td>${bfStatus(row.type)}</td>
        <td>${escapeHtml(row.score ?? '—')}</td>
        <td>${bfStatus(row.status)}</td>
        <td class="cell-muted">${escapeHtml(formatDateTime(row.createdAt))}</td>
      </tr>
    `,
    'Belum ada rekomendasi',
    'Rekomendasi personalisasi akan tampil di sini.',
  );

  scRenderTable(
    '#ai-forecasts-table',
    ['Job', 'Tipe', 'Horizon', 'Status', 'Aksi'],
    data.forecasts,
    (row) => {
      const actions = [];
      if (state.canWriteAi && row.status !== 'running') {
        actions.push(
          scButton('Jalankan', `data-ai-action="run" data-ai-id="${escapeHtml(row.id)}"`),
        );
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.jobNumber)}</span><span class="cell-sub cell-muted">${escapeHtml(row.dataSource ?? '—')}</span></td>
          <td>${bfStatus(row.type)}</td>
          <td>${formatNumber(row.horizonDays)} hari</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada job forecast',
    'Buat job forecast untuk memproyeksikan penjualan atau permintaan.',
  );

  scRenderTable(
    '#ai-usage-table',
    ['Fitur', 'Token prompt', 'Token selesai', 'Total', 'Biaya', 'Status'],
    data.usage,
    (row) => `
      <tr>
        <td>${bfStatus(row.feature)}</td>
        <td>${formatNumber(row.promptTokens)}</td>
        <td>${formatNumber(row.completionTokens)}</td>
        <td>${formatNumber(row.totalTokens)}</td>
        <td>${escapeHtml(row.cost ?? '0')}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada penggunaan',
    'Log penggunaan muncul setelah request AI selesai.',
  );
}

function openAiModelModal() {
  bfFormModal({
    title: 'Tambah model AI',
    kicker: 'SYS-07 · Model',
    subtitle: 'Model mewakili penyedia kecerdasan artifisial.',
    formId: 'ai-model-form',
    submitLabel: 'Simpan model',
    fields: `
      <div class="form-field full">
        <label for="ai-model-name">Nama model <span>*</span></label>
        <input id="ai-model-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="ai-model-code">Kode <span>*</span></label>
        <input id="ai-model-code" name="code" type="text" required placeholder="gpt-4o" />
      </div>
      <div class="form-field">
        <label for="ai-model-provider">Provider <span>*</span></label>
        <input id="ai-model-provider" name="provider" type="text" required placeholder="OpenAI" />
      </div>
      <div class="form-field">
        <label for="ai-model-type">Tipe</label>
        <select id="ai-model-type" name="type">${bfStatusOptions(['chat', 'embedding', 'image', 'speech', 'recommendation', 'forecasting'], 'chat')}</select>
      </div>
      <div class="form-field">
        <label for="ai-model-status">Status</label>
        <select id="ai-model-status" name="status">${bfStatusOptions(['active', 'inactive', 'deprecated'], 'active')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/ai/models', {
        method: 'POST',
        body: {
          name: raw.name,
          code: raw.code,
          provider: raw.provider,
          type: raw.type,
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Model dibuat', 'Model AI siap digunakan.');
      await loadAi(true);
    },
  });
}

function openAiSessionModal(data) {
  bfFormModal({
    title: 'Buat sesi AI',
    kicker: 'SYS-07 · Sesi',
    subtitle: 'Sesi menjadi wadah percakapan dengan model.',
    formId: 'ai-session-form',
    submitLabel: 'Buat sesi',
    fields: `
      <div class="form-field full">
        <label for="ai-session-title">Judul sesi</label>
        <input id="ai-session-title" name="title" type="text" placeholder="Konsultasi produk" />
      </div>
      <div class="form-field">
        <label for="ai-session-model">Model</label>
        <select id="ai-session-model" name="modelId">${bfNamedOptions(data.models, 'name', '', 'Model default')}</select>
      </div>
      <div class="form-field">
        <label for="ai-session-merchant">Merchant</label>
        <select id="ai-session-merchant" name="merchantId">${bfNamedOptions(data.merchants, 'businessName', '', 'Tanpa merchant')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/ai/sessions', {
        method: 'POST',
        body: {
          title: bfOptional(raw.title),
          modelId: bfOptional(raw.modelId),
          merchantId: bfOptional(raw.merchantId),
        },
      }),
    success: async () => {
      showToast('Sesi dibuat', 'Sesi AI aktif dan siap menerima pesan.');
      await loadAi(true);
    },
  });
}

function openAiRecommendationModal(data) {
  bfFormModal({
    title: 'Buat rekomendasi',
    kicker: 'SYS-07 · Rekomendasi',
    subtitle: 'Rekomendasi dapat dihasilkan untuk produk, pendanaan, atau konten.',
    formId: 'ai-recommendation-form',
    submitLabel: 'Simpan rekomendasi',
    fields: `
      <div class="form-field full">
        <label for="ai-recommendation-title">Judul <span>*</span></label>
        <input id="ai-recommendation-title" name="title" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="ai-recommendation-type">Tipe</label>
        <select id="ai-recommendation-type" name="type">${bfStatusOptions(['product', 'funding', 'merchant', 'market', 'content'], 'product')}</select>
      </div>
      <div class="form-field">
        <label for="ai-recommendation-score">Skor</label>
        <input id="ai-recommendation-score" name="score" type="number" step="0.01" min="0" max="1" value="0.8" />
      </div>
      <div class="form-field full">
        <label for="ai-recommendation-summary">Ringkasan</label>
        <textarea id="ai-recommendation-summary" name="summary" rows="3"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/ai/recommendations', {
        method: 'POST',
        body: {
          title: raw.title,
          type: raw.type,
          score: bfOptional(raw.score),
          summary: bfOptional(raw.summary),
        },
      }),
    success: async () => {
      showToast('Rekomendasi dibuat', 'Rekomendasi tersimpan.');
      await loadAi(true);
    },
  });
}

function openAiForecastModal(data) {
  bfFormModal({
    title: 'Buat job forecast',
    kicker: 'SYS-07 · Forecast',
    subtitle: 'Forecast memproyeksikan metrik bisnis ke depan.',
    formId: 'ai-forecast-form',
    submitLabel: 'Simpan job',
    fields: `
      <div class="form-field">
        <label for="ai-forecast-type">Tipe</label>
        <select id="ai-forecast-type" name="type">${bfStatusOptions(['sales', 'demand', 'revenue', 'cashflow', 'inventory'], 'sales')}</select>
      </div>
      <div class="form-field">
        <label for="ai-forecast-horizon">Horizon (hari)</label>
        <input id="ai-forecast-horizon" name="horizonDays" type="number" min="1" max="3650" value="30" />
      </div>
      <div class="form-field full">
        <label for="ai-forecast-merchant">Merchant</label>
        <select id="ai-forecast-merchant" name="merchantId">${bfNamedOptions(data.merchants, 'businessName', '', 'Tanpa merchant')}</select>
      </div>
      <div class="form-field full">
        <label for="ai-forecast-source">Sumber data</label>
        <input id="ai-forecast-source" name="dataSource" type="text" placeholder="orders" />
      </div>
    `,
    submit: (raw) =>
      api('/ai/forecast-jobs', {
        method: 'POST',
        body: {
          type: raw.type,
          horizonDays: bfNumber(raw.horizonDays) ?? 30,
          merchantId: bfOptional(raw.merchantId),
          dataSource: bfOptional(raw.dataSource),
        },
      }),
    success: async () => {
      showToast('Forecast dibuat', 'Jalankan job untuk menghasilkan proyeksi.');
      await loadAi(true);
    },
  });
}

async function aiRunAction(action, id) {
  try {
    if (action === 'run') {
      await api(`/ai/forecast-jobs/${id}/run`, { method: 'POST', body: {} });
      showToast('Forecast selesai', 'Proyeksi berhasil dihasilkan.');
    }
    await loadAi(true);
  } catch (error) {
    showToast('Aksi gagal', error.message, 'error');
  }
}

/* ------------------------------- Analitik ----------------------------- */

const ANA_TABLES = [
  '#ana-sources-table',
  '#ana-jobs-table',
  '#ana-marts-table',
  '#ana-reports-table',
  '#ana-runs-table',
  '#ana-snapshots-table',
];

async function loadAnalytics(force = false) {
  const sequence = ++state.sequences.analytics;
  if (!force && state.analytics) {
    renderAnalytics();
    return;
  }
  for (const selector of ANA_TABLES) {
    const host = $(selector);
    if (host) host.innerHTML = tableLoading(2);
  }
  try {
    const results = await Promise.all([
      api('/analytics/data-sources?limit=100'),
      api('/analytics/etl-jobs?limit=100'),
      api('/analytics/data-marts?limit=100'),
      api('/analytics/reports?limit=100'),
      api('/analytics/report-runs?limit=50'),
      api('/analytics/snapshots?limit=100'),
    ]);
    if (sequence !== state.sequences.analytics) return;
    state.analytics = {
      sources: results[0].data ?? [],
      jobs: results[1].data ?? [],
      marts: results[2].data ?? [],
      reports: results[3].data ?? [],
      runs: results[4].data ?? [],
      snapshots: results[5].data ?? [],
    };
    renderAnalytics();
  } catch (error) {
    if (sequence !== state.sequences.analytics) return;
    for (const selector of ANA_TABLES) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-ana-retry');
    }
    showToast('Gagal memuat analitik', error.message, 'error');
  }
}

function renderAnalytics() {
  const data = state.analytics;
  if (!data) return;
  scSetText('#ana-stat-sources', formatNumber(data.sources.length));
  scSetText('#ana-stat-jobs', formatNumber(data.jobs.length));
  scSetText('#ana-stat-marts', formatNumber(data.marts.length));
  scSetText('#ana-stat-reports', formatNumber(data.reports.length));
  scSetBadge('#ana-source-count', data.sources.length, 'sumber');
  scSetBadge('#ana-job-count', data.jobs.length, 'job');
  scSetBadge('#ana-mart-count', data.marts.length, 'mart');
  scSetBadge('#ana-report-count', data.reports.length, 'laporan');
  scSetBadge('#ana-run-count', data.runs.length, 'eksekusi');
  scSetBadge('#ana-snapshot-count', data.snapshots.length, 'snapshot');

  scRenderTable(
    '#ana-sources-table',
    ['Sumber', 'Tipe', 'Pemeriksaan terakhir', 'Status'],
    data.sources,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${bfStatus(row.type)}</td>
        <td class="cell-muted">${escapeHtml(row.lastCheckedAt ? formatDateTime(row.lastCheckedAt) : 'Belum pernah')}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada sumber data',
    'Tambahkan sumber data untuk memulai pipeline analitik.',
  );

  scRenderTable(
    '#ana-jobs-table',
    ['Job', 'Sumber', 'Tipe', 'Jadwal', 'Terakhir', 'Status', 'Aksi'],
    data.jobs,
    (row) => {
      const actions = [];
      if (state.canWriteAnalytics && row.status !== 'running') {
        actions.push(
          scButton('Jalankan', `data-ana-action="run-job" data-ana-id="${escapeHtml(row.id)}"`),
        );
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
          <td>${escapeHtml(row.dataSourceName ?? '—')}</td>
          <td>${bfStatus(row.type)}</td>
          <td class="cell-code">${escapeHtml(row.schedule ?? '—')}</td>
          <td class="cell-muted">${escapeHtml(row.lastRunAt ? formatDateTime(row.lastRunAt) : 'Belum pernah')}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada job ETL',
    'Job ETL memindahkan data dari sumber ke warehouse.',
  );

  scRenderTable(
    '#ana-marts-table',
    ['Data mart', 'Tabel', 'Refresh', 'Terakhir', 'Status', 'Aksi'],
    data.marts,
    (row) => {
      const actions = [];
      if (state.canWriteAnalytics) {
        actions.push(
          scButton('Segarkan', `data-ana-action="refresh-mart" data-ana-id="${escapeHtml(row.id)}"`),
        );
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
          <td class="cell-code">${escapeHtml(`${row.schemaName}.${row.tableName}`)}</td>
          <td>${bfStatus(row.refreshMode)}</td>
          <td class="cell-muted">${escapeHtml(row.lastRefreshedAt ? formatDateTime(row.lastRefreshedAt) : 'Belum pernah')}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada data mart',
    'Data mart menyiapkan data ringkas untuk analisis.',
  );

  scRenderTable(
    '#ana-reports-table',
    ['Laporan', 'Kategori', 'Data mart', 'Format', 'Status', 'Aksi'],
    data.reports,
    (row) => {
      const actions = [];
      if (state.canWriteAnalytics && row.status !== 'archived') {
        actions.push(
          scButton('Jalankan', `data-ana-action="run-report" data-ana-id="${escapeHtml(row.id)}"`),
        );
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
          <td>${bfStatus(row.category)}</td>
          <td>${escapeHtml(row.dataMartName ?? '—')}</td>
          <td>${bfStatus(row.format)}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada laporan',
    'Definisikan laporan dari data mart yang tersedia.',
  );

  scRenderTable(
    '#ana-runs-table',
    ['Eksekusi', 'Laporan', 'Baris', 'Waktu', 'Status'],
    data.runs,
    (row) => `
      <tr>
        <td class="cell-code">${escapeHtml(row.runNumber)}</td>
        <td>${escapeHtml(row.reportName ?? '—')}</td>
        <td>${formatNumber(row.rowCount)}</td>
        <td class="cell-muted">${escapeHtml(formatDateTime(row.createdAt))}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada eksekusi',
    'Riwayat eksekusi laporan muncul di sini.',
  );

  scRenderTable(
    '#ana-snapshots-table',
    ['Snapshot', 'Entitas', 'Tanggal', 'Baris', 'Status'],
    data.snapshots,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.snapshotKey)}</span></td>
        <td>${bfStatus(row.entityType)}</td>
        <td class="cell-muted">${escapeHtml(row.snapshotDate)}</td>
        <td>${formatNumber(row.rowCount)}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada snapshot',
    'Snapshot menyimpan kondisi historis data untuk perbandingan.',
  );
}

function openAnaSourceModal() {
  bfFormModal({
    title: 'Tambah sumber data',
    kicker: 'SYS-08 · Sumber data',
    subtitle: 'Sumber data menjadi titik awal pipeline ETL.',
    formId: 'ana-source-form',
    submitLabel: 'Simpan sumber',
    fields: `
      <div class="form-field full">
        <label for="ana-source-name">Nama sumber <span>*</span></label>
        <input id="ana-source-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="ana-source-type">Tipe</label>
        <select id="ana-source-type" name="type">${bfStatusOptions(['postgres', 'api', 'file', 'manual'], 'postgres')}</select>
      </div>
      <div class="form-field">
        <label for="ana-source-status">Status</label>
        <select id="ana-source-status" name="status">${bfStatusOptions(['active', 'inactive', 'error'], 'active')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/analytics/data-sources', {
        method: 'POST',
        body: { name: raw.name, type: raw.type, status: raw.status },
      }),
    success: async () => {
      showToast('Sumber dibuat', 'Sumber data siap dipakai pipeline.');
      await loadAnalytics(true);
    },
  });
}

function openAnaJobModal(data) {
  bfFormModal({
    title: 'Tambah job ETL',
    kicker: 'SYS-08 · ETL',
    subtitle: 'Job ETL mengekstrak, mentransformasi, dan memuat data.',
    formId: 'ana-job-form',
    submitLabel: 'Simpan job',
    fields: `
      <div class="form-field full">
        <label for="ana-job-name">Nama job <span>*</span></label>
        <input id="ana-job-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="ana-job-source">Sumber data</label>
        <select id="ana-job-source" name="dataSourceId">${bfNamedOptions(data.sources, 'name', '', 'Tanpa sumber')}</select>
      </div>
      <div class="form-field">
        <label for="ana-job-type">Tipe</label>
        <select id="ana-job-type" name="type">${bfStatusOptions(['extract', 'transform', 'load', 'full', 'incremental'], 'full')}</select>
      </div>
      <div class="form-field">
        <label for="ana-job-schedule">Jadwal (cron)</label>
        <input id="ana-job-schedule" name="schedule" type="text" placeholder="0 2 * * *" />
      </div>
      <div class="form-field">
        <label for="ana-job-target">Tabel target</label>
        <input id="ana-job-target" name="targetTable" type="text" placeholder="fact_orders" />
      </div>
    `,
    submit: (raw) =>
      api('/analytics/etl-jobs', {
        method: 'POST',
        body: {
          name: raw.name,
          dataSourceId: bfOptional(raw.dataSourceId),
          type: raw.type,
          schedule: bfOptional(raw.schedule),
          targetTable: bfOptional(raw.targetTable),
          status: 'scheduled',
        },
      }),
    success: async () => {
      showToast('Job dibuat', 'Job ETL siap dijalankan.');
      await loadAnalytics(true);
    },
  });
}

function openAnaMartModal() {
  bfFormModal({
    title: 'Tambah data mart',
    kicker: 'SYS-08 · Data mart',
    subtitle: 'Data mart menyimpan tabel ringkas untuk analisis.',
    formId: 'ana-mart-form',
    submitLabel: 'Simpan data mart',
    fields: `
      <div class="form-field full">
        <label for="ana-mart-name">Nama data mart <span>*</span></label>
        <input id="ana-mart-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field full">
        <label for="ana-mart-table">Nama tabel <span>*</span></label>
        <input id="ana-mart-table" name="tableName" type="text" required placeholder="dim_merchant" />
      </div>
      <div class="form-field">
        <label for="ana-mart-refresh">Mode refresh</label>
        <select id="ana-mart-refresh" name="refreshMode">${bfStatusOptions(['manual', 'scheduled'], 'manual')}</select>
      </div>
      <div class="form-field">
        <label for="ana-mart-status">Status</label>
        <select id="ana-mart-status" name="status">${bfStatusOptions(['draft', 'active', 'archived'], 'draft')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/analytics/data-marts', {
        method: 'POST',
        body: {
          name: raw.name,
          tableName: raw.tableName,
          refreshMode: raw.refreshMode,
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Data mart dibuat', 'Data mart siap diisi pipeline.');
      await loadAnalytics(true);
    },
  });
}

function openAnaReportModal(data) {
  bfFormModal({
    title: 'Tambah definisi laporan',
    kicker: 'SYS-08 · Laporan',
    subtitle: 'Laporan dijalankan dari data mart yang tersedia.',
    formId: 'ana-report-form',
    submitLabel: 'Simpan laporan',
    fields: `
      <div class="form-field full">
        <label for="ana-report-name">Nama laporan <span>*</span></label>
        <input id="ana-report-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="ana-report-category">Kategori</label>
        <input id="ana-report-category" name="category" type="text" value="general" />
      </div>
      <div class="form-field">
        <label for="ana-report-format">Format</label>
        <select id="ana-report-format" name="format">${bfStatusOptions(['table', 'csv', 'json', 'pdf'], 'table')}</select>
      </div>
      <div class="form-field full">
        <label for="ana-report-mart">Data mart</label>
        <select id="ana-report-mart" name="dataMartId">${bfNamedOptions(data.marts, 'name', '', 'Tanpa data mart')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/analytics/reports', {
        method: 'POST',
        body: {
          name: raw.name,
          category: raw.category || 'general',
          format: raw.format,
          dataMartId: bfOptional(raw.dataMartId),
          status: 'active',
        },
      }),
    success: async () => {
      showToast('Laporan dibuat', 'Laporan siap dijalankan.');
      await loadAnalytics(true);
    },
  });
}

function openAnaSnapshotModal() {
  bfFormModal({
    title: 'Tambah snapshot historis',
    kicker: 'SYS-08 · Snapshot',
    subtitle: 'Snapshot menyimpan kondisi data pada tanggal tertentu.',
    formId: 'ana-snapshot-form',
    submitLabel: 'Simpan snapshot',
    fields: `
      <div class="form-field full">
        <label for="ana-snapshot-name">Nama snapshot <span>*</span></label>
        <input id="ana-snapshot-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="ana-snapshot-entity">Tipe entitas <span>*</span></label>
        <input id="ana-snapshot-entity" name="entityType" type="text" required placeholder="merchant" />
      </div>
      <div class="form-field">
        <label for="ana-snapshot-date">Tanggal <span>*</span></label>
        <input id="ana-snapshot-date" name="snapshotDate" type="date" required />
      </div>
      <div class="form-field full">
        <label for="ana-snapshot-data">Data JSON <span>*</span></label>
        <textarea id="ana-snapshot-data" name="data" rows="4" required placeholder='{"total": 120}'></textarea>
      </div>
    `,
    submit: (raw) => {
      let data;
      try {
        data = JSON.parse(raw.data);
      } catch {
        throw new Error('Data snapshot harus berformat JSON yang valid');
      }
      return api('/analytics/snapshots', {
        method: 'POST',
        body: {
          name: raw.name,
          entityType: raw.entityType,
          snapshotDate: raw.snapshotDate,
          data,
          rowCount: 0,
        },
      });
    },
    success: async () => {
      showToast('Snapshot dibuat', 'Snapshot historis tersimpan.');
      await loadAnalytics(true);
    },
  });
}

async function anaRunAction(action, id) {
  try {
    if (action === 'run-job') {
      await api(`/analytics/etl-jobs/${id}/run`, { method: 'POST', body: {} });
      showToast('Job dijalankan', 'Job ETL selesai diproses.');
    } else if (action === 'refresh-mart') {
      await api(`/analytics/data-marts/${id}/refresh`, { method: 'POST', body: {} });
      showToast('Data mart disegarkan', 'Data terbaru telah dimuat.');
    } else if (action === 'run-report') {
      await api(`/analytics/reports/${id}/run`, { method: 'POST', body: {} });
      showToast('Laporan dijalankan', 'Hasil laporan telah dibuat.');
    }
    await loadAnalytics(true);
  } catch (error) {
    showToast('Aksi gagal', error.message, 'error');
  }
}

/* ------------------------------ Tata kelola --------------------------- */

const GOV_TABLES = [
  '#gov-classifications-table',
  '#gov-consents-table',
  '#gov-policies-table',
  '#gov-access-logs-table',
  '#gov-retentions-table',
  '#gov-incidents-table',
  '#gov-privacy-table',
];

async function loadGovernance(force = false) {
  const sequence = ++state.sequences.governance;
  if (!force && state.governance) {
    renderGovernance();
    return;
  }
  for (const selector of GOV_TABLES) {
    const host = $(selector);
    if (host) host.innerHTML = tableLoading(2);
  }
  try {
    const results = await Promise.all([
      api('/governance/classifications?limit=100'),
      api('/governance/consents?limit=100'),
      api('/governance/access-policies?limit=100'),
      api('/governance/access-logs?limit=50'),
      api('/governance/retention-policies?limit=100'),
      api('/governance/incidents?limit=100'),
      api('/governance/privacy-requests?limit=100'),
    ]);
    if (sequence !== state.sequences.governance) return;
    state.governance = {
      classifications: results[0].data ?? [],
      consents: results[1].data ?? [],
      policies: results[2].data ?? [],
      accessLogs: results[3].data ?? [],
      retentions: results[4].data ?? [],
      incidents: results[5].data ?? [],
      privacyRequests: results[6].data ?? [],
    };
    renderGovernance();
  } catch (error) {
    if (sequence !== state.sequences.governance) return;
    for (const selector of GOV_TABLES) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-gov-retry');
    }
    showToast('Gagal memuat tata kelola', error.message, 'error');
  }
}

function renderGovernance() {
  const data = state.governance;
  if (!data) return;
  const activeConsents = data.consents.filter((row) => row.status === 'granted').length;
  const activePolicies = data.policies.filter((row) => row.status === 'active').length;
  const openIncidents = data.incidents.filter(
    (row) => row.status !== 'resolved' && row.status !== 'closed',
  ).length;
  scSetText('#gov-stat-classifications', formatNumber(data.classifications.length));
  scSetText('#gov-stat-consents', formatNumber(activeConsents));
  scSetText('#gov-stat-policies', formatNumber(activePolicies));
  scSetText('#gov-stat-incidents', formatNumber(openIncidents));
  scSetBadge('#gov-classification-count', data.classifications.length, 'data');
  scSetBadge('#gov-consent-count', data.consents.length, 'consent');
  scSetBadge('#gov-policy-count', data.policies.length, 'kebijakan');
  scSetBadge('#gov-access-log-count', data.accessLogs.length, 'log');
  scSetBadge('#gov-retention-count', data.retentions.length, 'kebijakan');
  scSetBadge('#gov-incident-count', data.incidents.length, 'insiden');
  scSetBadge('#gov-privacy-count', data.privacyRequests.length, 'permintaan');

  scRenderTable(
    '#gov-classifications-table',
    ['Klasifikasi', 'Kategori', 'Sensitivitas', 'Retensi', 'Status'],
    data.classifications,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${escapeHtml(row.category ?? '—')}</td>
        <td>${bfStatus(row.sensitivityLevel)}</td>
        <td>${row.retentionDays ? `${formatNumber(row.retentionDays)} hari` : '—'}</td>
        <td>${bfStatus(row.isActive ? 'active' : 'inactive')}</td>
      </tr>
    `,
    'Belum ada klasifikasi data',
    'Tambahkan klasifikasi untuk menentukan tingkat perlindungan data.',
  );

  scRenderTable(
    '#gov-consents-table',
    ['Pengguna', 'Tipe', 'Status', 'Versi', 'Sumber', 'Aksi'],
    data.consents,
    (row) => {
      const actions = [];
      if (state.canWriteGovernance && (row.status === 'granted' || row.status === 'pending')) {
        actions.push(
          scButton('Cabut', `data-gov-action="withdraw-consent" data-gov-id="${escapeHtml(row.id)}"`),
        );
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.userName ?? '—')}</span><span class="cell-sub cell-muted">${escapeHtml(row.userEmail ?? '')}</span></td>
          <td>${bfStatus(row.consentType)}</td>
          <td>${bfStatus(row.status)}</td>
          <td>v${escapeHtml(row.version)}</td>
          <td class="cell-muted">${escapeHtml(row.source ?? '—')}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada consent',
    'Consent mencatat persetujuan penggunaan data pengguna.',
  );

  scRenderTable(
    '#gov-policies-table',
    ['Kebijakan', 'Klasifikasi', 'Tipe', 'Efek', 'Prioritas', 'Status'],
    data.policies,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${escapeHtml(row.classificationName ?? '—')}</td>
        <td>${bfStatus(row.policyType)}</td>
        <td>${bfStatus(row.effect)}</td>
        <td>${formatNumber(row.priority)}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada kebijakan akses',
    'Kebijakan mengatur siapa yang boleh mengakses data tertentu.',
  );

  scRenderTable(
    '#gov-access-logs-table',
    ['Waktu', 'Pengguna', 'Sumber daya', 'Aksi', 'Status', 'IP'],
    data.accessLogs,
    (row) => `
      <tr>
        <td class="cell-muted">${escapeHtml(formatDateTime(row.createdAt))}</td>
        <td><span class="cell-main">${escapeHtml(row.userName ?? '—')}</span><span class="cell-sub cell-muted">${escapeHtml(row.userEmail ?? '')}</span></td>
        <td><span class="cell-main">${escapeHtml(row.resourceType)}</span><span class="cell-sub cell-code">${escapeHtml(row.resourceId ?? '—')}</span></td>
        <td>${bfStatus(row.action)}</td>
        <td>${bfStatus(row.status)}</td>
        <td class="cell-code">${escapeHtml(row.ipAddress ?? '—')}</td>
      </tr>
    `,
    'Belum ada log akses',
    'Log akses tercatat saat data sensitif dibuka atau dibagikan.',
  );

  scRenderTable(
    '#gov-retentions-table',
    ['Kebijakan', 'Entitas', 'Retensi', 'Aksi', 'Tinjauan', 'Status', 'Aksi'],
    data.retentions,
    (row) => {
      const actions = [];
      if (state.canWriteGovernance) {
        actions.push(
          scButton('Tinjau', `data-gov-action="review-retention" data-gov-id="${escapeHtml(row.id)}"`),
        );
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
          <td class="cell-code">${escapeHtml(row.entityType)}</td>
          <td>${formatNumber(row.retentionDays)} hari</td>
          <td>${bfStatus(row.action)}</td>
          <td class="cell-muted">${escapeHtml(row.lastReviewedAt ? formatDateTime(row.lastReviewedAt) : 'Belum pernah')}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada kebijakan retensi',
    'Kebijakan retensi menentukan umur simpan dan tindakan akhir data.',
  );

  scRenderTable(
    '#gov-incidents-table',
    ['Insiden', 'Kategori', 'Keparahan', 'Status', 'Terdeteksi', 'Aksi'],
    data.incidents,
    (row) => {
      const actions = [];
      if (
        state.canWriteGovernance &&
        row.status !== 'resolved' &&
        row.status !== 'closed'
      ) {
        actions.push(
          scButton('Selesaikan', `data-gov-action="resolve-incident" data-gov-id="${escapeHtml(row.id)}"`),
        );
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.title)}</span><span class="cell-sub cell-code">${escapeHtml(row.incidentNumber)}</span></td>
          <td>${bfStatus(row.category)}</td>
          <td>${bfStatus(row.severity)}</td>
          <td>${bfStatus(row.status)}</td>
          <td class="cell-muted">${escapeHtml(formatDateTime(row.detectedAt))}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada insiden keamanan',
    'Catat insiden agar penanganan dan audit dapat ditelusuri.',
  );

  scRenderTable(
    '#gov-privacy-table',
    ['Permintaan', 'Pemohon', 'Tipe', 'Status', 'Jatuh tempo', 'Aksi'],
    data.privacyRequests,
    (row) => {
      const actions = [];
      if (state.canWriteGovernance && row.status !== 'completed' && row.status !== 'cancelled') {
        actions.push(
          scButton('Selesaikan', `data-gov-action="complete-privacy" data-gov-id="${escapeHtml(row.id)}"`),
        );
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.requestNumber)}</span><span class="cell-sub cell-muted">${escapeHtml(formatDateTime(row.receivedAt))}</span></td>
          <td><span class="cell-main">${escapeHtml(row.requesterName)}</span><span class="cell-sub cell-muted">${escapeHtml(row.requesterEmail)}</span></td>
          <td>${bfStatus(row.requestType)}</td>
          <td>${bfStatus(row.status)}</td>
          <td class="cell-muted">${escapeHtml(row.dueAt ? formatDate(row.dueAt) : '—')}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada permintaan privasi',
    'Permintaan akses, koreksi, atau penghapusan data pengguna.',
  );
}

function openGovClassificationModal() {
  bfFormModal({
    title: 'Tambah klasifikasi data',
    kicker: 'SYS-06 · Klasifikasi',
    subtitle: 'Tentukan tingkat sensitivitas dan aturan penanganan data.',
    formId: 'gov-classification-form',
    submitLabel: 'Simpan klasifikasi',
    fields: `
      <div class="form-field full">
        <label for="gov-classification-name">Nama klasifikasi <span>*</span></label>
        <input id="gov-classification-name" name="name" type="text" required minlength="2" placeholder="Contoh: Data Pelanggan" />
      </div>
      <div class="form-field">
        <label for="gov-classification-category">Kategori</label>
        <input id="gov-classification-category" name="category" type="text" placeholder="personal" />
      </div>
      <div class="form-field">
        <label for="gov-classification-level">Sensitivitas</label>
        <select id="gov-classification-level" name="sensitivityLevel">${bfStatusOptions(['public', 'internal', 'confidential', 'restricted'], 'internal')}</select>
      </div>
      <div class="form-field">
        <label for="gov-classification-retention">Retensi (hari)</label>
        <input id="gov-classification-retention" name="retentionDays" type="number" min="1" placeholder="365" />
      </div>
    `,
    submit: (raw) =>
      api('/governance/classifications', {
        method: 'POST',
        body: {
          name: raw.name,
          category: bfOptional(raw.category),
          sensitivityLevel: raw.sensitivityLevel,
          retentionDays: bfNumber(raw.retentionDays),
          isActive: true,
        },
      }),
    success: async () => {
      showToast('Klasifikasi dibuat', 'Klasifikasi data siap dipakai.');
      await loadGovernance(true);
    },
  });
}

function openGovConsentModal() {
  bfFormModal({
    title: 'Catat consent pengguna',
    kicker: 'SYS-06 · Consent',
    subtitle: 'Catat persetujuan penggunaan data. Kosongkan pengguna untuk akun Anda.',
    formId: 'gov-consent-form',
    submitLabel: 'Simpan consent',
    fields: `
      <div class="form-field full">
        <label for="gov-consent-user">ID pengguna</label>
        <input id="gov-consent-user" name="userId" type="text" placeholder="UUID pengguna (opsional)" />
      </div>
      <div class="form-field">
        <label for="gov-consent-type">Tipe consent</label>
        <select id="gov-consent-type" name="consentType">${bfStatusOptions(['marketing', 'analytics', 'data_sharing', 'profiling', 'terms', 'privacy_policy'], 'privacy_policy')}</select>
      </div>
      <div class="form-field">
        <label for="gov-consent-status">Status</label>
        <select id="gov-consent-status" name="status">${bfStatusOptions(['pending', 'granted', 'withdrawn', 'expired'], 'granted')}</select>
      </div>
      <div class="form-field full">
        <label for="gov-consent-purpose">Tujuan</label>
        <input id="gov-consent-purpose" name="purpose" type="text" placeholder="Pengiriman promosi produk" />
      </div>
      <div class="form-field">
        <label for="gov-consent-version">Versi</label>
        <input id="gov-consent-version" name="version" type="text" value="1.0" />
      </div>
      <div class="form-field">
        <label for="gov-consent-source">Sumber</label>
        <input id="gov-consent-source" name="source" type="text" value="admin" />
      </div>
    `,
    submit: (raw) =>
      api('/governance/consents', {
        method: 'POST',
        body: {
          userId: bfOptional(raw.userId),
          consentType: raw.consentType,
          status: raw.status,
          purpose: bfOptional(raw.purpose),
          version: raw.version || '1.0',
          source: bfOptional(raw.source),
        },
      }),
    success: async () => {
      showToast('Consent dicatat', 'Persetujuan pengguna tersimpan.');
      await loadGovernance(true);
    },
  });
}

function openGovPolicyModal(data) {
  bfFormModal({
    title: 'Tambah kebijakan akses',
    kicker: 'SYS-06 · Kebijakan',
    subtitle: 'Atur efek izin/tolak untuk sumber daya dan klasifikasi data.',
    formId: 'gov-policy-form',
    submitLabel: 'Simpan kebijakan',
    fields: `
      <div class="form-field full">
        <label for="gov-policy-name">Nama kebijakan <span>*</span></label>
        <input id="gov-policy-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="gov-policy-classification">Klasifikasi</label>
        <select id="gov-policy-classification" name="dataClassificationId">${bfNamedOptions(data.classifications, 'name', '', 'Tanpa klasifikasi')}</select>
      </div>
      <div class="form-field">
        <label for="gov-policy-type">Tipe</label>
        <select id="gov-policy-type" name="policyType">${bfStatusOptions(['role_based', 'attribute_based', 'purpose_based', 'data_sharing'], 'role_based')}</select>
      </div>
      <div class="form-field">
        <label for="gov-policy-effect">Efek</label>
        <select id="gov-policy-effect" name="effect">${bfStatusOptions(['allow', 'deny'], 'allow')}</select>
      </div>
      <div class="form-field">
        <label for="gov-policy-status">Status</label>
        <select id="gov-policy-status" name="status">${bfStatusOptions(['draft', 'active', 'inactive'], 'active')}</select>
      </div>
      <div class="form-field full">
        <label for="gov-policy-resource">Sumber daya</label>
        <input id="gov-policy-resource" name="resource" type="text" placeholder="customers" />
      </div>
      <div class="form-field full">
        <label for="gov-policy-actions">Aksi</label>
        <input id="gov-policy-actions" name="actions" type="text" value="read" placeholder="read, export" />
        <small class="form-hint">Pisahkan beberapa aksi dengan koma.</small>
      </div>
      <div class="form-field">
        <label for="gov-policy-priority">Prioritas</label>
        <input id="gov-policy-priority" name="priority" type="number" min="0" max="9999" value="100" />
      </div>
    `,
    submit: (raw) =>
      api('/governance/access-policies', {
        method: 'POST',
        body: {
          name: raw.name,
          dataClassificationId: bfOptional(raw.dataClassificationId),
          policyType: raw.policyType,
          effect: raw.effect,
          status: raw.status,
          resource: bfOptional(raw.resource),
          actions: (raw.actions || '')
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean),
          priority: bfNumber(raw.priority) ?? 100,
        },
      }),
    success: async () => {
      showToast('Kebijakan dibuat', 'Kebijakan akses siap diaktifkan.');
      await loadGovernance(true);
    },
  });
}

function openGovAccessLogModal(data) {
  bfFormModal({
    title: 'Catat akses data',
    kicker: 'SYS-06 · Log akses',
    subtitle: 'Catat aktivitas akses data untuk audit perlindungan data.',
    formId: 'gov-access-log-form',
    submitLabel: 'Simpan log',
    fields: `
      <div class="form-field">
        <label for="gov-access-resource-type">Tipe sumber daya <span>*</span></label>
        <input id="gov-access-resource-type" name="resourceType" type="text" required placeholder="customer" />
      </div>
      <div class="form-field">
        <label for="gov-access-resource-id">ID sumber daya</label>
        <input id="gov-access-resource-id" name="resourceId" type="text" placeholder="UUID / kode" />
      </div>
      <div class="form-field">
        <label for="gov-access-classification">Klasifikasi</label>
        <select id="gov-access-classification" name="dataClassificationId">${bfNamedOptions(data.classifications, 'name', '', 'Tanpa klasifikasi')}</select>
      </div>
      <div class="form-field">
        <label for="gov-access-action">Aksi</label>
        <select id="gov-access-action" name="action">${bfStatusOptions(['read', 'create', 'update', 'delete', 'export', 'share'], 'read')}</select>
      </div>
      <div class="form-field">
        <label for="gov-access-status">Status</label>
        <select id="gov-access-status" name="status">${bfStatusOptions(['granted', 'denied', 'error'], 'granted')}</select>
      </div>
      <div class="form-field">
        <label for="gov-access-purpose">Tujuan</label>
        <input id="gov-access-purpose" name="purpose" type="text" placeholder="Verifikasi merchant" />
      </div>
    `,
    submit: (raw) =>
      api('/governance/access-logs', {
        method: 'POST',
        body: {
          resourceType: raw.resourceType,
          resourceId: bfOptional(raw.resourceId),
          dataClassificationId: bfOptional(raw.dataClassificationId),
          action: raw.action,
          status: raw.status,
          purpose: bfOptional(raw.purpose),
        },
      }),
    success: async () => {
      showToast('Log dicatat', 'Aktivitas akses data tersimpan.');
      await loadGovernance(true);
    },
  });
}

function openGovRetentionModal(data) {
  bfFormModal({
    title: 'Tambah kebijakan retensi',
    kicker: 'SYS-06 · Retensi',
    subtitle: 'Tentukan umur simpan dan tindakan akhir untuk setiap entitas data.',
    formId: 'gov-retention-form',
    submitLabel: 'Simpan retensi',
    fields: `
      <div class="form-field full">
        <label for="gov-retention-name">Nama kebijakan <span>*</span></label>
        <input id="gov-retention-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="gov-retention-entity">Tipe entitas <span>*</span></label>
        <input id="gov-retention-entity" name="entityType" type="text" required placeholder="customer" />
      </div>
      <div class="form-field">
        <label for="gov-retention-classification">Klasifikasi</label>
        <select id="gov-retention-classification" name="dataClassificationId">${bfNamedOptions(data.classifications, 'name', '', 'Tanpa klasifikasi')}</select>
      </div>
      <div class="form-field">
        <label for="gov-retention-days">Retensi (hari) <span>*</span></label>
        <input id="gov-retention-days" name="retentionDays" type="number" min="1" required value="365" />
      </div>
      <div class="form-field">
        <label for="gov-retention-action">Tindakan</label>
        <select id="gov-retention-action" name="action">${bfStatusOptions(['archive', 'delete', 'anonymize', 'review'], 'archive')}</select>
      </div>
      <div class="form-field full">
        <label for="gov-retention-legal">Dasar hukum</label>
        <input id="gov-retention-legal" name="legalBasis" type="text" placeholder="Kewajiban pelaporan" />
      </div>
      <div class="form-field">
        <label for="gov-retention-status">Status</label>
        <select id="gov-retention-status" name="status">${bfStatusOptions(['active', 'inactive'], 'active')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/governance/retention-policies', {
        method: 'POST',
        body: {
          name: raw.name,
          entityType: raw.entityType,
          dataClassificationId: bfOptional(raw.dataClassificationId),
          retentionDays: bfNumber(raw.retentionDays) ?? 365,
          action: raw.action,
          legalBasis: bfOptional(raw.legalBasis),
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Retensi dibuat', 'Kebijakan retensi data tersimpan.');
      await loadGovernance(true);
    },
  });
}

function openGovIncidentModal(data) {
  bfFormModal({
    title: 'Catat insiden keamanan',
    kicker: 'SYS-06 · Insiden',
    subtitle: 'Dokumentasikan insiden agar penanganan dan pencegahan tercatat.',
    formId: 'gov-incident-form',
    submitLabel: 'Simpan insiden',
    fields: `
      <div class="form-field full">
        <label for="gov-incident-title">Judul insiden <span>*</span></label>
        <input id="gov-incident-title" name="title" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="gov-incident-category">Kategori</label>
        <select id="gov-incident-category" name="category">${bfStatusOptions(['data_breach', 'unauthorized_access', 'malware', 'phishing', 'denial_of_service', 'misconfiguration', 'other'], 'other')}</select>
      </div>
      <div class="form-field">
        <label for="gov-incident-severity">Keparahan</label>
        <select id="gov-incident-severity" name="severity">${bfStatusOptions(['low', 'medium', 'high', 'critical'], 'medium')}</select>
      </div>
      <div class="form-field">
        <label for="gov-incident-status">Status</label>
        <select id="gov-incident-status" name="status">${bfStatusOptions(['open', 'investigating', 'contained', 'resolved', 'closed'], 'open')}</select>
      </div>
      <div class="form-field">
        <label for="gov-incident-classification">Klasifikasi data</label>
        <select id="gov-incident-classification" name="dataClassificationId">${bfNamedOptions(data.classifications, 'name', '', 'Tanpa klasifikasi')}</select>
      </div>
      <div class="form-field">
        <label for="gov-incident-records">Data terdampak</label>
        <input id="gov-incident-records" name="affectedRecords" type="number" min="0" />
      </div>
      <div class="form-field full">
        <label for="gov-incident-systems">Sistem terdampak</label>
        <input id="gov-incident-systems" name="affectedSystems" type="text" placeholder="api, database" />
        <small class="form-hint">Pisahkan beberapa sistem dengan koma.</small>
      </div>
      <div class="form-field full">
        <label for="gov-incident-description">Deskripsi</label>
        <textarea id="gov-incident-description" name="description" rows="3"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/governance/incidents', {
        method: 'POST',
        body: {
          title: raw.title,
          category: raw.category,
          severity: raw.severity,
          status: raw.status,
          dataClassificationId: bfOptional(raw.dataClassificationId),
          affectedRecords: bfNumber(raw.affectedRecords),
          affectedSystems: (raw.affectedSystems || '')
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean),
          description: bfOptional(raw.description),
        },
      }),
    success: async () => {
      showToast('Insiden dicatat', 'Insiden keamanan masuk daftar penanganan.');
      await loadGovernance(true);
    },
  });
}

function openGovPrivacyModal() {
  bfFormModal({
    title: 'Catat permintaan privasi',
    kicker: 'SYS-06 · Privasi',
    subtitle: 'Dokumentasikan permintaan akses, koreksi, atau penghapusan data.',
    formId: 'gov-privacy-form',
    submitLabel: 'Simpan permintaan',
    fields: `
      <div class="form-field full">
        <label for="gov-privacy-name">Nama pemohon <span>*</span></label>
        <input id="gov-privacy-name" name="requesterName" type="text" required minlength="2" />
      </div>
      <div class="form-field full">
        <label for="gov-privacy-email">Email pemohon <span>*</span></label>
        <input id="gov-privacy-email" name="requesterEmail" type="email" required />
      </div>
      <div class="form-field">
        <label for="gov-privacy-type">Tipe permintaan</label>
        <select id="gov-privacy-type" name="requestType">${bfStatusOptions(['access', 'correction', 'deletion', 'portability', 'objection', 'restriction'], 'access')}</select>
      </div>
      <div class="form-field">
        <label for="gov-privacy-status">Status</label>
        <select id="gov-privacy-status" name="status">${bfStatusOptions(['submitted', 'verified', 'processing', 'completed', 'rejected', 'cancelled'], 'submitted')}</select>
      </div>
      <div class="form-field">
        <label for="gov-privacy-due">Jatuh tempo</label>
        <input id="gov-privacy-due" name="dueAt" type="date" />
      </div>
      <div class="form-field full">
        <label for="gov-privacy-description">Deskripsi</label>
        <textarea id="gov-privacy-description" name="description" rows="3"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/governance/privacy-requests', {
        method: 'POST',
        body: {
          requesterName: raw.requesterName,
          requesterEmail: raw.requesterEmail,
          requestType: raw.requestType,
          status: raw.status,
          dueAt: bfOptional(raw.dueAt),
          description: bfOptional(raw.description),
        },
      }),
    success: async () => {
      showToast('Permintaan dicatat', 'Permintaan privasi siap diproses.');
      await loadGovernance(true);
    },
  });
}

async function govRunAction(action, id) {
  try {
    if (action === 'withdraw-consent') {
      await api(`/governance/consents/${id}/withdraw`, { method: 'POST', body: {} });
      showToast('Consent dicabut', 'Persetujuan pengguna telah dicabut.');
    } else if (action === 'review-retention') {
      await api(`/governance/retention-policies/${id}/review`, { method: 'POST', body: {} });
      showToast('Retensi ditinjau', 'Tanggal tinjauan diperbarui.');
    } else if (action === 'resolve-incident') {
      await api(`/governance/incidents/${id}/resolve`, { method: 'POST', body: {} });
      showToast('Insiden diselesaikan', 'Insiden ditandai selesai.');
    } else if (action === 'complete-privacy') {
      await api(`/governance/privacy-requests/${id}/complete`, { method: 'POST', body: {} });
      showToast('Permintaan selesai', 'Permintaan privasi telah diselesaikan.');
    }
    await loadGovernance(true);
  } catch (error) {
    showToast('Aksi gagal', error.message, 'error');
  }
}

/* ------------------------------- Logistik ----------------------------- */

const LOG_TABLES = [
  '#log-shipments-table',
  '#log-drivers-table',
  '#log-vehicles-table',
  '#log-providers-table',
  '#log-zones-table',
  '#log-shifts-table',
  '#log-incidents-table',
  '#log-tracking-table',
];

const LOG_TRANSITIONS = {
  pending: ['assigned', 'cancelled'],
  assigned: ['picked_up', 'cancelled'],
  picked_up: ['in_transit', 'failed', 'cancelled'],
  in_transit: ['out_for_delivery', 'failed', 'returned', 'cancelled'],
  out_for_delivery: ['delivered', 'failed', 'returned'],
  failed: ['returned', 'cancelled'],
  delivered: [],
  returned: [],
  cancelled: [],
};

function logTerminal(status) {
  return status === 'delivered' || status === 'returned' || status === 'cancelled';
}

async function loadLogistics(force = false) {
  const sequence = ++state.sequences.logistics;
  if (!force && state.logistics) {
    renderLogistics();
    return;
  }
  for (const selector of LOG_TABLES) {
    const host = $(selector);
    if (host) host.innerHTML = tableLoading(2);
  }
  try {
    const results = await Promise.all([
      api('/logistics/shipments?limit=100'),
      api('/logistics/drivers?limit=100'),
      api('/logistics/vehicles?limit=100'),
      api('/logistics/providers?limit=100'),
      api('/logistics/zones?limit=100'),
      api('/logistics/shifts?limit=100'),
      api('/logistics/incidents?limit=100'),
      api('/logistics/tracking-events?limit=100'),
      api('/merchants?limit=100'),
    ]);
    if (sequence !== state.sequences.logistics) return;
    state.logistics = {
      shipments: results[0].data ?? [],
      drivers: results[1].data ?? [],
      vehicles: results[2].data ?? [],
      providers: results[3].data ?? [],
      zones: results[4].data ?? [],
      shifts: results[5].data ?? [],
      incidents: results[6].data ?? [],
      tracking: results[7].data ?? [],
      merchants: results[8].data ?? [],
    };
    renderLogistics();
  } catch (error) {
    if (sequence !== state.sequences.logistics) return;
    for (const selector of LOG_TABLES) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-log-retry');
    }
    showToast('Gagal memuat logistik', error.message, 'error');
  }
}

function renderLogistics() {
  const data = state.logistics;
  if (!data) return;
  const transit = data.shipments.filter((row) =>
    ['assigned', 'picked_up', 'in_transit', 'out_for_delivery'].includes(row.status),
  ).length;
  const available = data.drivers.filter(
    (row) => row.status === 'active' && row.availability === 'available',
  ).length;
  const openIncidents = data.incidents.filter(
    (row) => row.status === 'open' || row.status === 'investigating',
  ).length;

  scSetText('#log-stat-shipments', formatNumber(data.shipments.length));
  scSetText('#log-stat-transit', formatNumber(transit));
  scSetText('#log-stat-drivers', formatNumber(available));
  scSetText('#log-stat-incidents', formatNumber(openIncidents));
  scSetBadge('#log-shipment-count', data.shipments.length, 'resi');
  scSetBadge('#log-driver-count', data.drivers.length, 'pengemudi');
  scSetBadge('#log-vehicle-count', data.vehicles.length, 'kendaraan');
  scSetBadge('#log-provider-count', data.providers.length, 'penyedia');
  scSetBadge('#log-zone-count', data.zones.length, 'zona');
  scSetBadge('#log-shift-count', data.shifts.length, 'shift');
  scSetBadge('#log-incident-count', data.incidents.length, 'insiden');
  scSetBadge('#log-tracking-count', data.tracking.length, 'event');

  scRenderTable(
    '#log-shipments-table',
    ['Resi', 'Penerima', 'Merchant', 'Kurir', 'Status', 'Prioritas', 'Aksi'],
    data.shipments,
    (row) => {
      const transitions = LOG_TRANSITIONS[row.status] ?? [];
      const actions = [];
      if (state.canWriteLogistics && (row.status === 'pending' || row.status === 'assigned')) {
        actions.push(
          scButton(
            'Tugaskan',
            `data-log-action="assign" data-log-id="${escapeHtml(row.id)}"`,
          ),
        );
      }
      if (state.canWriteLogistics && transitions.some((item) => item !== 'cancelled')) {
        actions.push(
          scButton(
            'Status',
            `data-log-action="status" data-log-id="${escapeHtml(row.id)}"`,
          ),
        );
      }
      if (state.canWriteLogistics && transitions.includes('cancelled')) {
        actions.push(
          scButton(
            'Batal',
            `data-log-action="cancel" data-log-id="${escapeHtml(row.id)}"`,
          ),
        );
      }
      return `
        <tr>
          <td><span class="cell-main cell-code">${escapeHtml(row.trackingNumber)}</span><span class="cell-sub cell-muted">${escapeHtml(formatDateTime(row.createdAt))}</span></td>
          <td><span class="cell-main">${escapeHtml(row.recipientName)}</span><span class="cell-sub cell-muted">${escapeHtml(row.city ?? row.deliveryAddress ?? '')}</span></td>
          <td>${escapeHtml(row.merchantName ?? '—')}</td>
          <td><span class="cell-main">${escapeHtml(row.driverName ?? 'Belum ditugaskan')}</span><span class="cell-sub cell-muted">${escapeHtml(row.providerName ?? '—')}</span></td>
          <td>${bfStatus(row.status)}</td>
          <td>${bfStatus(row.priority)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada pengiriman',
    'Buat pengiriman untuk mulai menugaskan pengemudi.',
  );

  scRenderTable(
    '#log-drivers-table',
    ['Pengemudi', 'Merchant', 'Tipe', 'Ketersediaan', 'Status', 'Rating'],
    data.drivers,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${escapeHtml(row.merchantName ?? '—')}</td>
        <td>${bfStatus(row.type)}</td>
        <td>${bfStatus(row.availability)}</td>
        <td>${bfStatus(row.status)}</td>
        <td>${escapeHtml(String(row.rating ?? '0'))} · ${formatNumber(row.totalDeliveries)} antar</td>
      </tr>
    `,
    'Belum ada pengemudi',
    'Tambahkan pengemudi internal atau mitra.',
  );

  scRenderTable(
    '#log-vehicles-table',
    ['Nomor polisi', 'Pengemudi', 'Tipe', 'Kapasitas', 'Asuransi', 'Status'],
    data.vehicles,
    (row) => `
      <tr>
        <td><span class="cell-main cell-code">${escapeHtml(row.plateNumber)}</span><span class="cell-sub cell-muted">${escapeHtml([row.brand, row.model].filter(Boolean).join(' ') || '—')}</span></td>
        <td>${escapeHtml(row.driverName ?? '—')}</td>
        <td>${bfStatus(row.type)}</td>
        <td>${row.capacityKg ? `${formatNumber(Number(row.capacityKg))} kg` : '—'}</td>
        <td class="cell-muted">${escapeHtml(row.insuranceExpiry ? formatDate(row.insuranceExpiry) : '—')}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada kendaraan',
    'Daftarkan kendaraan agar dapat ditugaskan ke pengiriman.',
  );

  scRenderTable(
    '#log-providers-table',
    ['Penyedia', 'Merchant', 'Tipe', 'Kontak', 'Status'],
    data.providers,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${escapeHtml(row.merchantName ?? '—')}</td>
        <td>${bfStatus(row.type)}</td>
        <td><span class="cell-main">${escapeHtml(row.contactName ?? '—')}</span><span class="cell-sub cell-muted">${escapeHtml(row.contactPhone ?? row.contactEmail ?? '')}</span></td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada penyedia logistik',
    'Tambahkan kurir, kargo, atau armada internal.',
  );

  scRenderTable(
    '#log-zones-table',
    ['Zona', 'Merchant', 'Penyedia', 'Tarif', 'ETA', 'COD', 'Status'],
    data.zones,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-muted">${escapeHtml([row.city, row.province].filter(Boolean).join(', ') || '—')}</span></td>
        <td>${escapeHtml(row.merchantName ?? '—')}</td>
        <td>${escapeHtml(row.providerName ?? '—')}</td>
        <td>${bfMoney(row.baseFee)} + ${bfMoney(row.perKmFee)}/km</td>
        <td>${row.minEtaMinutes || row.maxEtaMinutes ? `${formatNumber(row.minEtaMinutes ?? 0)}–${formatNumber(row.maxEtaMinutes ?? 0)} mnt` : '—'}</td>
        <td>${row.codEnabled ? 'Ya' : 'Tidak'}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada zona pengiriman',
    'Zona menentukan tarif dan estimasi waktu antar.',
  );

  scRenderTable(
    '#log-shifts-table',
    ['Shift', 'Pengemudi', 'Kendaraan', 'Mulai', 'Selesai', 'Antar', 'Status', 'Aksi'],
    data.shifts,
    (row) => {
      const actions = [];
      if (state.canWriteLogistics && row.status === 'open') {
        actions.push(
          scButton(
            'Tutup shift',
            `data-log-action="close-shift" data-log-id="${escapeHtml(row.id)}"`,
          ),
        );
      }
      return `
        <tr>
          <td class="cell-code">${escapeHtml(row.shiftNumber)}</td>
          <td>${escapeHtml(row.driverName ?? '—')}</td>
          <td class="cell-code">${escapeHtml(row.plateNumber ?? '—')}</td>
          <td class="cell-muted">${escapeHtml(formatDateTime(row.startedAt))}</td>
          <td class="cell-muted">${escapeHtml(row.endedAt ? formatDateTime(row.endedAt) : '—')}</td>
          <td>${formatNumber(row.totalDeliveries)}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada shift',
    'Buka shift saat pengemudi mulai bertugas.',
  );

  scRenderTable(
    '#log-incidents-table',
    ['Insiden', 'Pengiriman', 'Tipe', 'Keparahan', 'Status', 'Aksi'],
    data.incidents,
    (row) => {
      const actions = [];
      if (
        state.canWriteLogistics &&
        row.status !== 'resolved' &&
        row.status !== 'closed'
      ) {
        actions.push(
          scButton(
            'Selesaikan',
            `data-log-action="resolve-incident" data-log-id="${escapeHtml(row.id)}"`,
          ),
        );
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.title)}</span><span class="cell-sub cell-code">${escapeHtml(row.incidentNumber)}</span></td>
          <td class="cell-code">${escapeHtml(row.trackingNumber ?? '—')}</td>
          <td>${bfStatus(row.type)}</td>
          <td>${bfStatus(row.severity)}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada insiden pengiriman',
    'Catat kendala pengiriman untuk penanganan dan audit.',
  );

  scRenderTable(
    '#log-tracking-table',
    ['Waktu', 'Resi', 'Event', 'Status', 'Lokasi', 'Deskripsi'],
    data.tracking,
    (row) => `
      <tr>
        <td class="cell-muted">${escapeHtml(formatDateTime(row.occurredAt))}</td>
        <td class="cell-code">${escapeHtml(row.trackingNumber ?? '—')}</td>
        <td>${bfStatus(row.eventType)}</td>
        <td>${row.status ? bfStatus(row.status) : '—'}</td>
        <td class="cell-muted">${escapeHtml(row.location ?? '—')}</td>
        <td class="cell-muted">${escapeHtml(row.description ?? '—')}</td>
      </tr>
    `,
    'Belum ada event pelacakan',
    'Event tercatat otomatis saat status pengiriman berubah.',
  );
}

function openLogShipmentModal(data) {
  bfFormModal({
    title: 'Buat pengiriman',
    kicker: 'MKT-09 · Pengiriman',
    subtitle: 'Catat pengiriman baru dan tentukan penerima serta tujuan.',
    formId: 'log-shipment-form',
    submitLabel: 'Simpan pengiriman',
    fields: `
      <div class="form-field full">
        <label for="log-shipment-merchant">Merchant <span>*</span></label>
        <select id="log-shipment-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field">
        <label for="log-shipment-recipient">Nama penerima <span>*</span></label>
        <input id="log-shipment-recipient" name="recipientName" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="log-shipment-phone">Telepon penerima</label>
        <input id="log-shipment-phone" name="recipientPhone" type="text" placeholder="0812..." />
      </div>
      <div class="form-field full">
        <label for="log-shipment-address">Alamat tujuan <span>*</span></label>
        <textarea id="log-shipment-address" name="deliveryAddress" rows="2" required minlength="4"></textarea>
      </div>
      <div class="form-field">
        <label for="log-shipment-city">Kota</label>
        <input id="log-shipment-city" name="city" type="text" />
      </div>
      <div class="form-field">
        <label for="log-shipment-province">Provinsi</label>
        <input id="log-shipment-province" name="province" type="text" />
      </div>
      <div class="form-field">
        <label for="log-shipment-provider">Penyedia</label>
        <select id="log-shipment-provider" name="providerId">${bfNamedOptions(data.providers, 'name', '', 'Tanpa penyedia')}</select>
      </div>
      <div class="form-field">
        <label for="log-shipment-zone">Zona</label>
        <select id="log-shipment-zone" name="zoneId">${bfNamedOptions(data.zones, 'name', '', 'Tanpa zona')}</select>
      </div>
      <div class="form-field">
        <label for="log-shipment-driver">Pengemudi</label>
        <select id="log-shipment-driver" name="driverId">${bfNamedOptions(data.drivers, 'name', '', 'Belum ditugaskan')}</select>
      </div>
      <div class="form-field">
        <label for="log-shipment-priority">Prioritas</label>
        <select id="log-shipment-priority" name="priority">${bfStatusOptions(['low', 'normal', 'high', 'urgent'], 'normal')}</select>
      </div>
      <div class="form-field">
        <label for="log-shipment-fee">Ongkir</label>
        <input id="log-shipment-fee" name="shippingFee" type="number" min="0" step="0.01" value="0" />
      </div>
      <div class="form-field">
        <label for="log-shipment-cod">Nominal COD</label>
        <input id="log-shipment-cod" name="codAmount" type="number" min="0" step="0.01" value="0" />
      </div>
      <div class="form-field">
        <label for="log-shipment-packages">Jumlah paket</label>
        <input id="log-shipment-packages" name="packageCount" type="number" min="1" value="1" />
      </div>
      <div class="form-field full">
        <label for="log-shipment-schedule">Jadwal antar</label>
        <input id="log-shipment-schedule" name="scheduledDeliveryAt" type="datetime-local" />
      </div>
      <div class="form-field full">
        <label for="log-shipment-notes">Catatan</label>
        <textarea id="log-shipment-notes" name="notes" rows="2"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/logistics/shipments', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          recipientName: raw.recipientName,
          recipientPhone: bfOptional(raw.recipientPhone),
          deliveryAddress: raw.deliveryAddress,
          city: bfOptional(raw.city),
          province: bfOptional(raw.province),
          providerId: bfOptional(raw.providerId),
          zoneId: bfOptional(raw.zoneId),
          driverId: bfOptional(raw.driverId),
          priority: raw.priority,
          shippingFee: bfOptional(raw.shippingFee) ?? '0',
          codAmount: bfOptional(raw.codAmount) ?? '0',
          packageCount: bfNumber(raw.packageCount) ?? 1,
          scheduledDeliveryAt: bfOptional(raw.scheduledDeliveryAt),
          notes: bfOptional(raw.notes),
        },
      }),
    success: async () => {
      showToast('Pengiriman dibuat', 'Resi baru siap ditugaskan.');
      await loadLogistics(true);
    },
  });
}

function openLogDriverModal(data) {
  bfFormModal({
    title: 'Tambah pengemudi',
    kicker: 'MKT-09 · Pengemudi',
    subtitle: 'Daftarkan pengemudi internal, mitra, atau lepas.',
    formId: 'log-driver-form',
    submitLabel: 'Simpan pengemudi',
    fields: `
      <div class="form-field full">
        <label for="log-driver-merchant">Merchant <span>*</span></label>
        <select id="log-driver-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field">
        <label for="log-driver-name">Nama <span>*</span></label>
        <input id="log-driver-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="log-driver-phone">Telepon</label>
        <input id="log-driver-phone" name="phone" type="text" />
      </div>
      <div class="form-field">
        <label for="log-driver-license">Nomor SIM</label>
        <input id="log-driver-license" name="licenseNumber" type="text" />
      </div>
      <div class="form-field">
        <label for="log-driver-license-expiry">Masa SIM</label>
        <input id="log-driver-license-expiry" name="licenseExpiry" type="date" />
      </div>
      <div class="form-field">
        <label for="log-driver-type">Tipe</label>
        <select id="log-driver-type" name="type">${bfStatusOptions(['internal', 'partner', 'freelance'], 'internal')}</select>
      </div>
      <div class="form-field">
        <label for="log-driver-status">Status</label>
        <select id="log-driver-status" name="status">${bfStatusOptions(['active', 'inactive', 'suspended'], 'active')}</select>
      </div>
      <div class="form-field">
        <label for="log-driver-availability">Ketersediaan</label>
        <select id="log-driver-availability" name="availability">${bfStatusOptions(['available', 'on_delivery', 'break', 'offline'], 'offline')}</select>
      </div>
      <div class="form-field">
        <label for="log-driver-rating">Rating</label>
        <input id="log-driver-rating" name="rating" type="number" min="0" max="5" step="0.01" value="5" />
      </div>
    `,
    submit: (raw) =>
      api('/logistics/drivers', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          name: raw.name,
          phone: bfOptional(raw.phone),
          licenseNumber: bfOptional(raw.licenseNumber),
          licenseExpiry: bfOptional(raw.licenseExpiry),
          type: raw.type,
          status: raw.status,
          availability: raw.availability,
          rating: bfOptional(raw.rating) ?? '0',
        },
      }),
    success: async () => {
      showToast('Pengemudi ditambahkan', 'Pengemudi siap ditugaskan.');
      await loadLogistics(true);
    },
  });
}

function openLogVehicleModal(data) {
  bfFormModal({
    title: 'Tambah kendaraan',
    kicker: 'MKT-09 · Kendaraan',
    subtitle: 'Daftarkan kendaraan operasional beserta kapasitasnya.',
    formId: 'log-vehicle-form',
    submitLabel: 'Simpan kendaraan',
    fields: `
      <div class="form-field full">
        <label for="log-vehicle-merchant">Merchant <span>*</span></label>
        <select id="log-vehicle-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field">
        <label for="log-vehicle-driver">Pengemudi</label>
        <select id="log-vehicle-driver" name="driverId">${bfNamedOptions(data.drivers, 'name', '', 'Tanpa pengemudi')}</select>
      </div>
      <div class="form-field">
        <label for="log-vehicle-plate">Nomor polisi <span>*</span></label>
        <input id="log-vehicle-plate" name="plateNumber" type="text" required minlength="2" placeholder="B 1234 CD" />
      </div>
      <div class="form-field">
        <label for="log-vehicle-type">Tipe</label>
        <select id="log-vehicle-type" name="type">${bfStatusOptions(['motorcycle', 'car', 'van', 'truck', 'bicycle', 'other'], 'motorcycle')}</select>
      </div>
      <div class="form-field">
        <label for="log-vehicle-brand">Merek</label>
        <input id="log-vehicle-brand" name="brand" type="text" />
      </div>
      <div class="form-field">
        <label for="log-vehicle-model">Model</label>
        <input id="log-vehicle-model" name="model" type="text" />
      </div>
      <div class="form-field">
        <label for="log-vehicle-capacity">Kapasitas (kg)</label>
        <input id="log-vehicle-capacity" name="capacityKg" type="number" min="0" step="0.01" />
      </div>
      <div class="form-field">
        <label for="log-vehicle-status">Status</label>
        <select id="log-vehicle-status" name="status">${bfStatusOptions(['active', 'maintenance', 'inactive'], 'active')}</select>
      </div>
      <div class="form-field">
        <label for="log-vehicle-insurance">Asuransi hingga</label>
        <input id="log-vehicle-insurance" name="insuranceExpiry" type="date" />
      </div>
    `,
    submit: (raw) =>
      api('/logistics/vehicles', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          driverId: bfOptional(raw.driverId),
          plateNumber: raw.plateNumber,
          type: raw.type,
          brand: bfOptional(raw.brand),
          model: bfOptional(raw.model),
          capacityKg: bfOptional(raw.capacityKg),
          status: raw.status,
          insuranceExpiry: bfOptional(raw.insuranceExpiry),
        },
      }),
    success: async () => {
      showToast('Kendaraan ditambahkan', 'Kendaraan siap dipakai.');
      await loadLogistics(true);
    },
  });
}

function openLogProviderModal(data) {
  bfFormModal({
    title: 'Tambah penyedia logistik',
    kicker: 'MKT-09 · Penyedia',
    subtitle: 'Catat kurir, kargo, layanan instan, atau armada sendiri.',
    formId: 'log-provider-form',
    submitLabel: 'Simpan penyedia',
    fields: `
      <div class="form-field full">
        <label for="log-provider-merchant">Merchant <span>*</span></label>
        <select id="log-provider-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field">
        <label for="log-provider-name">Nama <span>*</span></label>
        <input id="log-provider-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="log-provider-type">Tipe</label>
        <select id="log-provider-type" name="type">${bfStatusOptions(['courier', 'freight', 'instant', 'third_party', 'internal'], 'third_party')}</select>
      </div>
      <div class="form-field">
        <label for="log-provider-contact">Kontak</label>
        <input id="log-provider-contact" name="contactName" type="text" />
      </div>
      <div class="form-field">
        <label for="log-provider-phone">Telepon</label>
        <input id="log-provider-phone" name="contactPhone" type="text" />
      </div>
      <div class="form-field full">
        <label for="log-provider-email">Email</label>
        <input id="log-provider-email" name="contactEmail" type="email" />
      </div>
      <div class="form-field full">
        <label for="log-provider-tracking">URL pelacakan</label>
        <input id="log-provider-tracking" name="trackingUrl" type="url" placeholder="https://..." />
      </div>
      <div class="form-field">
        <label for="log-provider-status">Status</label>
        <select id="log-provider-status" name="status">${bfStatusOptions(['active', 'inactive', 'suspended'], 'active')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/logistics/providers', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          name: raw.name,
          type: raw.type,
          contactName: bfOptional(raw.contactName),
          contactPhone: bfOptional(raw.contactPhone),
          contactEmail: bfOptional(raw.contactEmail),
          trackingUrl: bfOptional(raw.trackingUrl),
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Penyedia ditambahkan', 'Penyedia logistik tersimpan.');
      await loadLogistics(true);
    },
  });
}

function openLogZoneModal(data) {
  bfFormModal({
    title: 'Tambah zona pengiriman',
    kicker: 'MKT-09 · Zona',
    subtitle: 'Atur cakupan wilayah, tarif, dan estimasi waktu antar.',
    formId: 'log-zone-form',
    submitLabel: 'Simpan zona',
    fields: `
      <div class="form-field full">
        <label for="log-zone-merchant">Merchant <span>*</span></label>
        <select id="log-zone-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field">
        <label for="log-zone-name">Nama zona <span>*</span></label>
        <input id="log-zone-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="log-zone-provider">Penyedia</label>
        <select id="log-zone-provider" name="providerId">${bfNamedOptions(data.providers, 'name', '', 'Tanpa penyedia')}</select>
      </div>
      <div class="form-field">
        <label for="log-zone-city">Kota</label>
        <input id="log-zone-city" name="city" type="text" />
      </div>
      <div class="form-field">
        <label for="log-zone-province">Provinsi</label>
        <input id="log-zone-province" name="province" type="text" />
      </div>
      <div class="form-field full">
        <label for="log-zone-postal">Kode pos</label>
        <input id="log-zone-postal" name="postalCodes" type="text" placeholder="40111, 40112" />
        <small class="form-hint">Pisahkan beberapa kode pos dengan koma.</small>
      </div>
      <div class="form-field">
        <label for="log-zone-base">Tarif dasar</label>
        <input id="log-zone-base" name="baseFee" type="number" min="0" step="0.01" value="0" />
      </div>
      <div class="form-field">
        <label for="log-zone-perkm">Tarif per km</label>
        <input id="log-zone-perkm" name="perKmFee" type="number" min="0" step="0.01" value="0" />
      </div>
      <div class="form-field">
        <label for="log-zone-min-eta">ETA min (menit)</label>
        <input id="log-zone-min-eta" name="minEtaMinutes" type="number" min="0" />
      </div>
      <div class="form-field">
        <label for="log-zone-max-eta">ETA maks (menit)</label>
        <input id="log-zone-max-eta" name="maxEtaMinutes" type="number" min="0" />
      </div>
      <div class="form-field">
        <label for="log-zone-cod">COD</label>
        <select id="log-zone-cod" name="codEnabled">${bfStatusOptions(['active', 'inactive'], 'inactive')}</select>
      </div>
      <div class="form-field">
        <label for="log-zone-status">Status</label>
        <select id="log-zone-status" name="status">${bfStatusOptions(['active', 'inactive'], 'active')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/logistics/zones', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          providerId: bfOptional(raw.providerId),
          name: raw.name,
          city: bfOptional(raw.city),
          province: bfOptional(raw.province),
          postalCodes: (raw.postalCodes || '')
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean),
          baseFee: bfOptional(raw.baseFee) ?? '0',
          perKmFee: bfOptional(raw.perKmFee) ?? '0',
          minEtaMinutes: bfNumber(raw.minEtaMinutes),
          maxEtaMinutes: bfNumber(raw.maxEtaMinutes),
          codEnabled: raw.codEnabled === 'active',
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Zona ditambahkan', 'Zona pengiriman tersimpan.');
      await loadLogistics(true);
    },
  });
}

function openLogShiftModal(data) {
  bfFormModal({
    title: 'Buka shift pengemudi',
    kicker: 'MKT-09 · Shift',
    subtitle: 'Mulai shift agar pengemudi dapat ditugaskan mengantar.',
    formId: 'log-shift-form',
    submitLabel: 'Buka shift',
    fields: `
      <div class="form-field full">
        <label for="log-shift-merchant">Merchant <span>*</span></label>
        <select id="log-shift-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field">
        <label for="log-shift-driver">Pengemudi <span>*</span></label>
        <select id="log-shift-driver" name="driverId" required>${bfNamedOptions(data.drivers, 'name', '', 'Pilih pengemudi')}</select>
      </div>
      <div class="form-field">
        <label for="log-shift-vehicle">Kendaraan</label>
        <select id="log-shift-vehicle" name="vehicleId">${bfNamedOptions(data.vehicles, 'plateNumber', '', 'Tanpa kendaraan')}</select>
      </div>
      <div class="form-field">
        <label for="log-shift-odometer">Odometer awal</label>
        <input id="log-shift-odometer" name="startOdometer" type="number" min="0" step="0.01" />
      </div>
      <div class="form-field full">
        <label for="log-shift-notes">Catatan</label>
        <textarea id="log-shift-notes" name="notes" rows="2"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/logistics/shifts', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          driverId: raw.driverId,
          vehicleId: bfOptional(raw.vehicleId),
          startOdometer: bfOptional(raw.startOdometer),
          notes: bfOptional(raw.notes),
        },
      }),
    success: async () => {
      showToast('Shift dibuka', 'Pengemudi mulai bertugas.');
      await loadLogistics(true);
    },
  });
}

function openLogIncidentModal(data) {
  bfFormModal({
    title: 'Catat insiden pengiriman',
    kicker: 'MKT-09 · Insiden',
    subtitle: 'Dokumentasikan kendala agar penanganan terlacak.',
    formId: 'log-incident-form',
    submitLabel: 'Simpan insiden',
    fields: `
      <div class="form-field full">
        <label for="log-incident-merchant">Merchant <span>*</span></label>
        <select id="log-incident-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field">
        <label for="log-incident-shipment">Pengiriman</label>
        <select id="log-incident-shipment" name="shipmentId">${bfNamedOptions(data.shipments, 'trackingNumber', '', 'Tanpa pengiriman')}</select>
      </div>
      <div class="form-field">
        <label for="log-incident-driver">Pengemudi</label>
        <select id="log-incident-driver" name="driverId">${bfNamedOptions(data.drivers, 'name', '', 'Tanpa pengemudi')}</select>
      </div>
      <div class="form-field">
        <label for="log-incident-type">Tipe</label>
        <select id="log-incident-type" name="type">${bfStatusOptions(['late_delivery', 'damaged', 'lost', 'failed_delivery', 'accident', 'other'], 'other')}</select>
      </div>
      <div class="form-field">
        <label for="log-incident-severity">Keparahan</label>
        <select id="log-incident-severity" name="severity">${bfStatusOptions(['low', 'medium', 'high', 'critical'], 'medium')}</select>
      </div>
      <div class="form-field full">
        <label for="log-incident-title">Judul <span>*</span></label>
        <input id="log-incident-title" name="title" type="text" required minlength="2" />
      </div>
      <div class="form-field full">
        <label for="log-incident-description">Deskripsi</label>
        <textarea id="log-incident-description" name="description" rows="3"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/logistics/incidents', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          shipmentId: bfOptional(raw.shipmentId),
          driverId: bfOptional(raw.driverId),
          type: raw.type,
          severity: raw.severity,
          title: raw.title,
          description: bfOptional(raw.description),
        },
      }),
    success: async () => {
      showToast('Insiden dicatat', 'Insiden masuk daftar penanganan.');
      await loadLogistics(true);
    },
  });
}

function openLogTrackingModal(data) {
  bfFormModal({
    title: 'Catat event pelacakan',
    kicker: 'MKT-09 · Pelacakan',
    subtitle: 'Tambahkan pembaruan lokasi atau status untuk sebuah resi.',
    formId: 'log-tracking-form',
    submitLabel: 'Simpan event',
    fields: `
      <div class="form-field full">
        <label for="log-tracking-shipment">Pengiriman <span>*</span></label>
        <select id="log-tracking-shipment" name="shipmentId" required>${bfNamedOptions(data.shipments, 'trackingNumber', '', 'Pilih resi')}</select>
      </div>
      <div class="form-field">
        <label for="log-tracking-type">Tipe event</label>
        <select id="log-tracking-type" name="eventType">${bfStatusOptions(['status_update', 'location_update', 'note', 'exception', 'proof_of_delivery'], 'location_update')}</select>
      </div>
      <div class="form-field">
        <label for="log-tracking-status">Status baru</label>
        <select id="log-tracking-status" name="status"><option value="">Tidak berubah</option>${bfStatusOptions(['pending', 'assigned', 'picked_up', 'in_transit', 'out_for_delivery', 'delivered', 'failed', 'returned', 'cancelled'], '')}</select>
      </div>
      <div class="form-field full">
        <label for="log-tracking-location">Lokasi</label>
        <input id="log-tracking-location" name="location" type="text" placeholder="Gudang Bandung" />
      </div>
      <div class="form-field full">
        <label for="log-tracking-description">Deskripsi</label>
        <textarea id="log-tracking-description" name="description" rows="3"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/logistics/tracking-events', {
        method: 'POST',
        body: {
          shipmentId: raw.shipmentId,
          eventType: raw.eventType,
          status: bfOptional(raw.status),
          location: bfOptional(raw.location),
          description: bfOptional(raw.description),
        },
      }),
    success: async () => {
      showToast('Event dicatat', 'Riwayat pelacakan diperbarui.');
      await loadLogistics(true);
    },
  });
}

function openLogAssignModal(data, shipment) {
  const availableDrivers = data.drivers.filter(
    (row) => row.merchantId === shipment.merchantId && row.status === 'active',
  );
  const availableVehicles = data.vehicles.filter(
    (row) => row.merchantId === shipment.merchantId && row.status === 'active',
  );
  bfFormModal({
    title: 'Tugaskan pengemudi',
    kicker: 'MKT-09 · Penugasan',
    subtitle: `Resi ${shipment.trackingNumber} untuk ${shipment.recipientName}.`,
    formId: 'log-assign-form',
    submitLabel: 'Tugaskan',
    fields: `
      <div class="form-field full">
        <label for="log-assign-driver">Pengemudi <span>*</span></label>
        <select id="log-assign-driver" name="driverId" required>${bfNamedOptions(availableDrivers, 'name', shipment.driverId ?? '', 'Pilih pengemudi')}</select>
      </div>
      <div class="form-field full">
        <label for="log-assign-vehicle">Kendaraan</label>
        <select id="log-assign-vehicle" name="vehicleId">${bfNamedOptions(availableVehicles, 'plateNumber', shipment.vehicleId ?? '', 'Tanpa kendaraan')}</select>
      </div>
      <div class="form-field full">
        <label for="log-assign-note">Catatan</label>
        <input id="log-assign-note" name="note" type="text" />
      </div>
    `,
    submit: (raw) =>
      api(`/logistics/shipments/${shipment.id}/assign`, {
        method: 'POST',
        body: {
          driverId: raw.driverId,
          vehicleId: bfOptional(raw.vehicleId),
          note: bfOptional(raw.note),
        },
      }),
    success: async () => {
      showToast('Pengemudi ditugaskan', 'Pengiriman siap diambil.');
      await loadLogistics(true);
    },
  });
}

function openLogStatusModal(shipment) {
  const options = LOG_TRANSITIONS[shipment.status] ?? [];
  bfFormModal({
    title: 'Perbarui status pengiriman',
    kicker: 'MKT-09 · Status',
    subtitle: `Resi ${shipment.trackingNumber} saat ini ${BF_STATUS_LABELS[shipment.status] ?? shipment.status}.`,
    formId: 'log-status-form',
    submitLabel: 'Simpan status',
    fields: `
      <div class="form-field full">
        <label for="log-status-new">Status baru <span>*</span></label>
        <select id="log-status-new" name="status" required>${bfStatusOptions(options, options[0] ?? '')}</select>
      </div>
      <div class="form-field full">
        <label for="log-status-location">Lokasi</label>
        <input id="log-status-location" name="location" type="text" />
      </div>
      <div class="form-field full">
        <label for="log-status-description">Catatan</label>
        <textarea id="log-status-description" name="description" rows="2"></textarea>
      </div>
    `,
    submit: (raw) =>
      api(`/logistics/shipments/${shipment.id}/status`, {
        method: 'POST',
        body: {
          status: raw.status,
          location: bfOptional(raw.location),
          description: bfOptional(raw.description),
        },
      }),
    success: async () => {
      showToast('Status diperbarui', 'Pengiriman dan pelacakan tersinkron.');
      await loadLogistics(true);
    },
  });
}

function openLogShiftCloseModal(shift) {
  bfFormModal({
    title: 'Tutup shift pengemudi',
    kicker: 'MKT-09 · Shift',
    subtitle: `Shift ${shift.shiftNumber} milik ${shift.driverName ?? 'pengemudi'}.`,
    formId: 'log-shift-close-form',
    submitLabel: 'Tutup shift',
    fields: `
      <div class="form-field">
        <label for="log-shift-end-odometer">Odometer akhir</label>
        <input id="log-shift-end-odometer" name="endOdometer" type="number" min="0" step="0.01" />
      </div>
      <div class="form-field">
        <label for="log-shift-deliveries">Total antar</label>
        <input id="log-shift-deliveries" name="totalDeliveries" type="number" min="0" value="${escapeHtml(String(shift.totalDeliveries ?? 0))}" />
      </div>
      <div class="form-field">
        <label for="log-shift-distance">Jarak (km)</label>
        <input id="log-shift-distance" name="totalDistanceKm" type="number" min="0" step="0.01" />
      </div>
      <div class="form-field">
        <label for="log-shift-cash">Kas terkumpul</label>
        <input id="log-shift-cash" name="cashCollected" type="number" min="0" step="0.01" value="0" />
      </div>
      <div class="form-field full">
        <label for="log-shift-close-notes">Catatan</label>
        <textarea id="log-shift-close-notes" name="notes" rows="2"></textarea>
      </div>
    `,
    submit: (raw) =>
      api(`/logistics/shifts/${shift.id}/close`, {
        method: 'POST',
        body: {
          endOdometer: bfOptional(raw.endOdometer),
          totalDeliveries: bfNumber(raw.totalDeliveries),
          totalDistanceKm: bfOptional(raw.totalDistanceKm),
          cashCollected: bfOptional(raw.cashCollected),
          notes: bfOptional(raw.notes),
        },
      }),
    success: async () => {
      showToast('Shift ditutup', 'Rekap shift tersimpan.');
      await loadLogistics(true);
    },
  });
}

function openLogResolveModal(incident) {
  bfFormModal({
    title: 'Selesaikan insiden',
    kicker: 'MKT-09 · Insiden',
    subtitle: `${incident.incidentNumber} · ${incident.title}`,
    formId: 'log-resolve-form',
    submitLabel: 'Selesaikan',
    fields: `
      <div class="form-field full">
        <label for="log-resolve-status">Status</label>
        <select id="log-resolve-status" name="status">${bfStatusOptions(['resolved', 'closed'], 'resolved')}</select>
      </div>
      <div class="form-field full">
        <label for="log-resolve-resolution">Resolusi</label>
        <textarea id="log-resolve-resolution" name="resolution" rows="3"></textarea>
      </div>
    `,
    submit: (raw) =>
      api(`/logistics/incidents/${incident.id}/resolve`, {
        method: 'POST',
        body: { status: raw.status, resolution: bfOptional(raw.resolution) },
      }),
    success: async () => {
      showToast('Insiden diselesaikan', 'Penanganan insiden tercatat.');
      await loadLogistics(true);
    },
  });
}

async function logRunAction(action, id) {
  const data = await bfLogisticsData();
  if (action === 'assign') {
    const shipment = data.shipments.find((row) => row.id === id);
    if (shipment) openLogAssignModal(data, shipment);
    return;
  }
  if (action === 'status') {
    const shipment = data.shipments.find((row) => row.id === id);
    if (shipment) openLogStatusModal(shipment);
    return;
  }
  if (action === 'close-shift') {
    const shift = data.shifts.find((row) => row.id === id);
    if (shift) openLogShiftCloseModal(shift);
    return;
  }
  if (action === 'resolve-incident') {
    const incident = data.incidents.find((row) => row.id === id);
    if (incident) openLogResolveModal(incident);
    return;
  }
  try {
    if (action === 'cancel') {
      await api(`/logistics/shipments/${id}/cancel`, { method: 'POST', body: {} });
      showToast('Pengiriman dibatalkan', 'Resi ditandai batal.');
    }
    await loadLogistics(true);
  } catch (error) {
    showToast('Aksi gagal', error.message, 'error');
  }
}

/* -------------------------------- Grosir ------------------------------- */

const WH_TABLES = [
  '#wh-orders-table',
  '#wh-customers-table',
  '#wh-tiers-table',
  '#wh-products-table',
  '#wh-pricelists-table',
  '#wh-priceitems-table',
  '#wh-documents-table',
  '#wh-contacts-table',
  '#wh-orderitems-table',
];

const WH_CANCELLABLE = ['draft', 'submitted', 'confirmed', 'processing'];

async function loadWholesale(force = false) {
  const sequence = ++state.sequences.wholesale;
  if (!force && state.wholesale) {
    renderWholesale();
    return;
  }
  for (const selector of WH_TABLES) {
    const host = $(selector);
    if (host) host.innerHTML = tableLoading(2);
  }
  try {
    const results = await Promise.all([
      api('/wholesale/orders?limit=100'),
      api('/wholesale/customers?limit=100'),
      api('/wholesale/tiers?limit=100'),
      api('/wholesale/supplier-products?limit=100'),
      api('/wholesale/price-lists?limit=100'),
      api('/wholesale/price-list-items?limit=100'),
      api('/wholesale/supplier-documents?limit=100'),
      api('/wholesale/supplier-contacts?limit=100'),
      api('/wholesale/order-items?limit=100'),
      api('/wholesale/supplier-options?limit=100'),
      api('/merchants?limit=100'),
    ]);
    if (sequence !== state.sequences.wholesale) return;
    state.wholesale = {
      orders: results[0].data ?? [],
      customers: results[1].data ?? [],
      tiers: results[2].data ?? [],
      products: results[3].data ?? [],
      priceLists: results[4].data ?? [],
      priceItems: results[5].data ?? [],
      documents: results[6].data ?? [],
      contacts: results[7].data ?? [],
      orderItems: results[8].data ?? [],
      suppliers: results[9].data ?? [],
      merchants: results[10].data ?? [],
    };
    renderWholesale();
  } catch (error) {
    if (sequence !== state.sequences.wholesale) return;
    for (const selector of WH_TABLES) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-wh-retry');
    }
    showToast('Gagal memuat grosir', error.message, 'error');
  }
}

function renderWholesale() {
  const data = state.wholesale;
  if (!data) return;
  const open = data.orders.filter((row) =>
    ['draft', 'submitted', 'confirmed', 'processing', 'shipped'].includes(row.status),
  ).length;
  const activeCustomers = data.customers.filter((row) => row.status === 'active').length;
  const activePriceLists = data.priceLists.filter((row) => row.status === 'active').length;

  scSetText('#wh-stat-orders', formatNumber(data.orders.length));
  scSetText('#wh-stat-open', formatNumber(open));
  scSetText('#wh-stat-customers', formatNumber(activeCustomers));
  scSetText('#wh-stat-pricelists', formatNumber(activePriceLists));
  scSetBadge('#wh-order-count', data.orders.length, 'pesanan');
  scSetBadge('#wh-customer-count', data.customers.length, 'pelanggan');
  scSetBadge('#wh-tier-count', data.tiers.length, 'tier');
  scSetBadge('#wh-product-count', data.products.length, 'produk');
  scSetBadge('#wh-pricelist-count', data.priceLists.length, 'price list');
  scSetBadge('#wh-priceitem-count', data.priceItems.length, 'item');
  scSetBadge('#wh-document-count', data.documents.length, 'dokumen');
  scSetBadge('#wh-contact-count', data.contacts.length, 'kontak');
  scSetBadge('#wh-orderitem-count', data.orderItems.length, 'item');

  scRenderTable(
    '#wh-orders-table',
    ['Pesanan', 'Pelanggan', 'Total', 'Pembayaran', 'Status', 'Aksi'],
    data.orders,
    (row) => {
      const actions = [];
      if (state.canWriteWholesale) {
        if (['draft', 'submitted'].includes(row.status)) {
          actions.push(
            scButton('Konfirmasi', `data-wh-action="confirm" data-wh-id="${escapeHtml(row.id)}"`),
          );
        }
        if (row.status === 'confirmed') {
          actions.push(
            scButton('Proses', `data-wh-action="process" data-wh-id="${escapeHtml(row.id)}"`),
          );
        }
        if (['confirmed', 'processing'].includes(row.status)) {
          actions.push(
            scButton('Kirim', `data-wh-action="ship" data-wh-id="${escapeHtml(row.id)}"`),
          );
        }
        if (row.status === 'shipped') {
          actions.push(
            scButton('Selesai', `data-wh-action="complete" data-wh-id="${escapeHtml(row.id)}"`),
          );
        }
        if (WH_CANCELLABLE.includes(row.status)) {
          actions.push(
            scButton('Batal', `data-wh-action="cancel" data-wh-id="${escapeHtml(row.id)}"`),
          );
        }
      }
      return `
        <tr>
          <td><span class="cell-main cell-code">${escapeHtml(row.orderNumber)}</span><span class="cell-sub cell-muted">${escapeHtml(formatDateTime(row.orderedAt))}</span></td>
          <td><span class="cell-main">${escapeHtml(row.customerName)}</span><span class="cell-sub cell-muted">${escapeHtml(row.customerBusiness ?? '')}</span></td>
          <td>${bfMoney(row.grandTotal, row.currency)}</td>
          <td>${bfStatus(row.paymentStatus)}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada pesanan grosir',
    'Buat pesanan untuk pelanggan grosir terdaftar.',
  );

  scRenderTable(
    '#wh-customers-table',
    ['Pelanggan', 'Tier', 'Kontak', 'Limit kredit', 'Termin', 'Status'],
    data.customers,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${escapeHtml(row.tierName ?? '—')}</td>
        <td><span class="cell-main">${escapeHtml(row.contactName ?? '—')}</span><span class="cell-sub cell-muted">${escapeHtml(row.phone ?? row.email ?? '')}</span></td>
        <td>${bfMoney(row.creditLimit)}</td>
        <td>${formatNumber(row.paymentTermDays)} hari</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada pelanggan grosir',
    'Daftarkan pedagang atau pembeli grosir.',
  );

  scRenderTable(
    '#wh-tiers-table',
    ['Tier', 'Minimal order', 'Diskon', 'Status'],
    data.tiers,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${bfMoney(row.minOrderValue)}</td>
        <td>${escapeHtml(String(row.discountPercent))}%</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada tier grosir',
    'Tier menentukan diskon berdasarkan nilai order.',
  );

  scRenderTable(
    '#wh-products-table',
    ['Produk', 'Supplier', 'Harga dasar', 'MOQ', 'Lead time', 'Status'],
    data.products,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${escapeHtml(row.supplierName ?? '—')}</td>
        <td>${bfMoney(row.basePrice, row.currency)}</td>
        <td>${escapeHtml(String(row.minOrderQuantity))} ${escapeHtml(row.unit)}</td>
        <td>${row.leadTimeDays ? `${formatNumber(row.leadTimeDays)} hari` : '—'}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada produk supplier',
    'Tambahkan katalog produk dari supplier.',
  );

  scRenderTable(
    '#wh-pricelists-table',
    ['Price list', 'Supplier', 'Periode', 'Status'],
    data.priceLists,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${escapeHtml(row.supplierName ?? '—')}</td>
        <td class="cell-muted">${escapeHtml(row.validFrom ? formatDate(row.validFrom) : '—')} – ${escapeHtml(row.validTo ? formatDate(row.validTo) : '—')}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada price list',
    'Price list mengelompokkan harga supplier.',
  );

  scRenderTable(
    '#wh-priceitems-table',
    ['Produk', 'Price list', 'Min qty', 'Harga', 'Diskon'],
    data.priceItems,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.productName ?? '—')}</span><span class="cell-sub cell-code">${escapeHtml(row.productCode ?? '')}</span></td>
        <td>${escapeHtml(row.priceListName ?? '—')}</td>
        <td>${escapeHtml(String(row.minQuantity))}</td>
        <td>${bfMoney(row.unitPrice)}</td>
        <td>${escapeHtml(String(row.discountPercent))}%</td>
      </tr>
    `,
    'Belum ada item harga',
    'Atur harga bertingkat berdasarkan kuantitas minimum.',
  );

  scRenderTable(
    '#wh-documents-table',
    ['Dokumen', 'Supplier', 'Tipe', 'Berlaku s/d', 'Status'],
    data.documents,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.title)}</span><span class="cell-sub cell-code">${escapeHtml(row.documentNumber ?? '')}</span></td>
        <td>${escapeHtml(row.supplierName ?? '—')}</td>
        <td>${bfStatus(row.documentType)}</td>
        <td class="cell-muted">${escapeHtml(row.expiresAt ? formatDate(row.expiresAt) : '—')}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada dokumen supplier',
    'Simpan legalitas, pajak, dan sertifikasi supplier.',
  );

  scRenderTable(
    '#wh-contacts-table',
    ['Kontak', 'Supplier', 'Peran', 'Email / telepon', 'Utama'],
    data.contacts,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-muted">${escapeHtml(row.position ?? '')}</span></td>
        <td>${escapeHtml(row.supplierName ?? '—')}</td>
        <td>${bfStatus(row.role)}</td>
        <td class="cell-muted">${escapeHtml(row.email ?? row.phone ?? '—')}</td>
        <td>${row.isPrimary ? 'Ya' : 'Tidak'}</td>
      </tr>
    `,
    'Belum ada kontak supplier',
    'Catat narahubung penjualan dan keuangan supplier.',
  );

  scRenderTable(
    '#wh-orderitems-table',
    ['Pesanan', 'Deskripsi', 'Qty', 'Harga', 'Diskon', 'Total'],
    data.orderItems,
    (row) => `
      <tr>
        <td class="cell-code">${escapeHtml(row.orderNumber ?? '—')}</td>
        <td><span class="cell-main">${escapeHtml(row.description)}</span><span class="cell-sub cell-muted">${escapeHtml(row.productName ?? '')}</span></td>
        <td>${escapeHtml(String(row.quantity))}</td>
        <td>${bfMoney(row.unitPrice)}</td>
        <td>${escapeHtml(String(row.discountPercent))}%</td>
        <td>${bfMoney(row.lineTotal)}</td>
      </tr>
    `,
    'Belum ada item pesanan',
    'Tambahkan item ke pesanan grosir yang masih berjalan.',
  );
}

function openWhOrderModal(data) {
  const activeCustomers = data.customers.filter((row) => row.status === 'active');
  bfFormModal({
    title: 'Buat pesanan grosir',
    kicker: 'MKT-10 · Pesanan',
    subtitle: 'Pesanan dibuat sebagai draft; item ditambahkan terpisah.',
    formId: 'wh-order-form',
    submitLabel: 'Simpan pesanan',
    fields: `
      <div class="form-field full">
        <label for="wh-order-merchant">Merchant <span>*</span></label>
        <select id="wh-order-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field full">
        <label for="wh-order-customer">Pelanggan grosir <span>*</span></label>
        <select id="wh-order-customer" name="customerId" required>${bfNamedOptions(activeCustomers, 'name', '', 'Pilih pelanggan')}</select>
      </div>
      <div class="form-field">
        <label for="wh-order-tax">Pajak</label>
        <input id="wh-order-tax" name="taxTotal" type="number" min="0" step="0.01" value="0" />
      </div>
      <div class="form-field">
        <label for="wh-order-shipping">Ongkir</label>
        <input id="wh-order-shipping" name="shippingTotal" type="number" min="0" step="0.01" value="0" />
      </div>
      <div class="form-field full">
        <label for="wh-order-expected">Perkiraan tiba</label>
        <input id="wh-order-expected" name="expectedAt" type="datetime-local" />
      </div>
      <div class="form-field full">
        <label for="wh-order-notes">Catatan</label>
        <textarea id="wh-order-notes" name="notes" rows="2"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/wholesale/orders', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          customerId: raw.customerId,
          taxTotal: bfOptional(raw.taxTotal) ?? '0',
          shippingTotal: bfOptional(raw.shippingTotal) ?? '0',
          expectedAt: bfOptional(raw.expectedAt),
          notes: bfOptional(raw.notes),
        },
      }),
    success: async () => {
      showToast('Pesanan dibuat', 'Tambahkan item pesanan untuk melengkapi.');
      await loadWholesale(true);
    },
  });
}

function openWhCustomerModal(data) {
  const tiers = data.tiers.filter((row) => row.status === 'active');
  bfFormModal({
    title: 'Tambah pelanggan grosir',
    kicker: 'MKT-10 · Pelanggan',
    subtitle: 'Daftarkan pembeli grosir beserta limit kredit dan tier.',
    formId: 'wh-customer-form',
    submitLabel: 'Simpan pelanggan',
    fields: `
      <div class="form-field full">
        <label for="wh-customer-merchant">Merchant <span>*</span></label>
        <select id="wh-customer-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field">
        <label for="wh-customer-name">Nama <span>*</span></label>
        <input id="wh-customer-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="wh-customer-tier">Tier</label>
        <select id="wh-customer-tier" name="tierId">${bfNamedOptions(tiers, 'name', '', 'Tanpa tier')}</select>
      </div>
      <div class="form-field">
        <label for="wh-customer-business">Nama usaha</label>
        <input id="wh-customer-business" name="businessName" type="text" />
      </div>
      <div class="form-field">
        <label for="wh-customer-contact">Kontak</label>
        <input id="wh-customer-contact" name="contactName" type="text" />
      </div>
      <div class="form-field">
        <label for="wh-customer-phone">Telepon</label>
        <input id="wh-customer-phone" name="phone" type="text" />
      </div>
      <div class="form-field full">
        <label for="wh-customer-email">Email</label>
        <input id="wh-customer-email" name="email" type="email" />
      </div>
      <div class="form-field full">
        <label for="wh-customer-address">Alamat</label>
        <textarea id="wh-customer-address" name="address" rows="2"></textarea>
      </div>
      <div class="form-field">
        <label for="wh-customer-city">Kota</label>
        <input id="wh-customer-city" name="city" type="text" />
      </div>
      <div class="form-field">
        <label for="wh-customer-province">Provinsi</label>
        <input id="wh-customer-province" name="province" type="text" />
      </div>
      <div class="form-field">
        <label for="wh-customer-credit">Limit kredit</label>
        <input id="wh-customer-credit" name="creditLimit" type="number" min="0" step="0.01" value="0" />
      </div>
      <div class="form-field">
        <label for="wh-customer-term">Termin (hari)</label>
        <input id="wh-customer-term" name="paymentTermDays" type="number" min="0" value="0" />
      </div>
      <div class="form-field full">
        <label for="wh-customer-status">Status</label>
        <select id="wh-customer-status" name="status">${bfStatusOptions(['active', 'inactive', 'suspended'], 'active')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/wholesale/customers', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          tierId: bfOptional(raw.tierId),
          name: raw.name,
          businessName: bfOptional(raw.businessName),
          contactName: bfOptional(raw.contactName),
          phone: bfOptional(raw.phone),
          email: bfOptional(raw.email),
          address: bfOptional(raw.address),
          city: bfOptional(raw.city),
          province: bfOptional(raw.province),
          creditLimit: bfOptional(raw.creditLimit) ?? '0',
          paymentTermDays: bfNumber(raw.paymentTermDays) ?? 0,
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Pelanggan ditambahkan', 'Pelanggan grosir siap dipakai.');
      await loadWholesale(true);
    },
  });
}

function openWhTierModal(data) {
  bfFormModal({
    title: 'Tambah tier grosir',
    kicker: 'MKT-10 · Tier',
    subtitle: 'Tentukan minimal nilai order dan diskon tier.',
    formId: 'wh-tier-form',
    submitLabel: 'Simpan tier',
    fields: `
      <div class="form-field full">
        <label for="wh-tier-merchant">Merchant <span>*</span></label>
        <select id="wh-tier-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field">
        <label for="wh-tier-name">Nama tier <span>*</span></label>
        <input id="wh-tier-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="wh-tier-min">Minimal order</label>
        <input id="wh-tier-min" name="minOrderValue" type="number" min="0" step="0.01" value="0" />
      </div>
      <div class="form-field">
        <label for="wh-tier-discount">Diskon (%)</label>
        <input id="wh-tier-discount" name="discountPercent" type="number" min="0" max="100" step="0.01" value="0" />
      </div>
      <div class="form-field">
        <label for="wh-tier-status">Status</label>
        <select id="wh-tier-status" name="status">${bfStatusOptions(['active', 'inactive'], 'active')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/wholesale/tiers', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          name: raw.name,
          minOrderValue: bfOptional(raw.minOrderValue) ?? '0',
          discountPercent: bfOptional(raw.discountPercent) ?? '0',
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Tier dibuat', 'Tier grosir tersimpan.');
      await loadWholesale(true);
    },
  });
}

function openWhProductModal(data) {
  bfFormModal({
    title: 'Tambah produk supplier',
    kicker: 'MKT-10 · Katalog',
    subtitle: 'Catat produk yang dipasok beserta harga dasar dan MOQ.',
    formId: 'wh-product-form',
    submitLabel: 'Simpan produk',
    fields: `
      <div class="form-field full">
        <label for="wh-product-merchant">Merchant <span>*</span></label>
        <select id="wh-product-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field full">
        <label for="wh-product-supplier">Supplier <span>*</span></label>
        <select id="wh-product-supplier" name="supplierId" required>${bfNamedOptions(data.suppliers, 'name', '', 'Pilih supplier')}</select>
      </div>
      <div class="form-field">
        <label for="wh-product-name">Nama produk <span>*</span></label>
        <input id="wh-product-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="wh-product-category">Kategori</label>
        <input id="wh-product-category" name="category" type="text" />
      </div>
      <div class="form-field">
        <label for="wh-product-unit">Satuan</label>
        <input id="wh-product-unit" name="unit" type="text" value="pcs" />
      </div>
      <div class="form-field">
        <label for="wh-product-price">Harga dasar</label>
        <input id="wh-product-price" name="basePrice" type="number" min="0" step="0.01" value="0" />
      </div>
      <div class="form-field">
        <label for="wh-product-moq">MOQ</label>
        <input id="wh-product-moq" name="minOrderQuantity" type="number" min="0.001" step="0.001" value="1" />
      </div>
      <div class="form-field">
        <label for="wh-product-lead">Lead time (hari)</label>
        <input id="wh-product-lead" name="leadTimeDays" type="number" min="0" />
      </div>
      <div class="form-field">
        <label for="wh-product-status">Status</label>
        <select id="wh-product-status" name="status">${bfStatusOptions(['active', 'inactive', 'discontinued'], 'active')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/wholesale/supplier-products', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          supplierId: raw.supplierId,
          name: raw.name,
          category: bfOptional(raw.category),
          unit: raw.unit || 'pcs',
          basePrice: bfOptional(raw.basePrice) ?? '0',
          minOrderQuantity: bfOptional(raw.minOrderQuantity) ?? '1',
          leadTimeDays: bfNumber(raw.leadTimeDays),
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Produk supplier dibuat', 'Produk masuk katalog supplier.');
      await loadWholesale(true);
    },
  });
}

function openWhPriceListModal(data) {
  bfFormModal({
    title: 'Tambah price list',
    kicker: 'MKT-10 · Harga',
    subtitle: 'Kelompokkan harga supplier dalam satu periode berlaku.',
    formId: 'wh-pricelist-form',
    submitLabel: 'Simpan price list',
    fields: `
      <div class="form-field full">
        <label for="wh-pricelist-merchant">Merchant <span>*</span></label>
        <select id="wh-pricelist-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field full">
        <label for="wh-pricelist-supplier">Supplier <span>*</span></label>
        <select id="wh-pricelist-supplier" name="supplierId" required>${bfNamedOptions(data.suppliers, 'name', '', 'Pilih supplier')}</select>
      </div>
      <div class="form-field full">
        <label for="wh-pricelist-name">Nama price list <span>*</span></label>
        <input id="wh-pricelist-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="wh-pricelist-from">Berlaku mulai</label>
        <input id="wh-pricelist-from" name="validFrom" type="date" />
      </div>
      <div class="form-field">
        <label for="wh-pricelist-to">Berlaku sampai</label>
        <input id="wh-pricelist-to" name="validTo" type="date" />
      </div>
      <div class="form-field">
        <label for="wh-pricelist-status">Status</label>
        <select id="wh-pricelist-status" name="status">${bfStatusOptions(['draft', 'active', 'expired', 'inactive'], 'draft')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/wholesale/price-lists', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          supplierId: raw.supplierId,
          name: raw.name,
          validFrom: bfOptional(raw.validFrom),
          validTo: bfOptional(raw.validTo),
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Price list dibuat', 'Tambahkan item harga bertingkat.');
      await loadWholesale(true);
    },
  });
}

function openWhPriceItemModal(data) {
  bfFormModal({
    title: 'Tambah item harga',
    kicker: 'MKT-10 · Harga bertingkat',
    subtitle: 'Harga berlaku untuk kuantitas minimum tertentu.',
    formId: 'wh-priceitem-form',
    submitLabel: 'Simpan item harga',
    fields: `
      <div class="form-field full">
        <label for="wh-priceitem-list">Price list <span>*</span></label>
        <select id="wh-priceitem-list" name="priceListId" required>${bfNamedOptions(data.priceLists, 'name', '', 'Pilih price list')}</select>
      </div>
      <div class="form-field full">
        <label for="wh-priceitem-product">Produk supplier <span>*</span></label>
        <select id="wh-priceitem-product" name="supplierProductId" required>${bfNamedOptions(data.products, 'name', '', 'Pilih produk')}</select>
      </div>
      <div class="form-field">
        <label for="wh-priceitem-min">Minimal qty</label>
        <input id="wh-priceitem-min" name="minQuantity" type="number" min="0.001" step="0.001" value="1" />
      </div>
      <div class="form-field">
        <label for="wh-priceitem-price">Harga satuan <span>*</span></label>
        <input id="wh-priceitem-price" name="unitPrice" type="number" min="0" step="0.01" required />
      </div>
      <div class="form-field">
        <label for="wh-priceitem-discount">Diskon (%)</label>
        <input id="wh-priceitem-discount" name="discountPercent" type="number" min="0" max="100" step="0.01" value="0" />
      </div>
    `,
    submit: (raw) =>
      api('/wholesale/price-list-items', {
        method: 'POST',
        body: {
          priceListId: raw.priceListId,
          supplierProductId: raw.supplierProductId,
          minQuantity: bfOptional(raw.minQuantity) ?? '1',
          unitPrice: raw.unitPrice,
          discountPercent: bfOptional(raw.discountPercent) ?? '0',
        },
      }),
    success: async () => {
      showToast('Item harga dibuat', 'Harga bertingkat tersimpan.');
      await loadWholesale(true);
    },
  });
}

function openWhDocumentModal(data) {
  bfFormModal({
    title: 'Tambah dokumen supplier',
    kicker: 'MKT-10 · Dokumen',
    subtitle: 'Simpan legalitas, pajak, sertifikasi, atau kontrak supplier.',
    formId: 'wh-document-form',
    submitLabel: 'Simpan dokumen',
    fields: `
      <div class="form-field full">
        <label for="wh-document-merchant">Merchant <span>*</span></label>
        <select id="wh-document-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field full">
        <label for="wh-document-supplier">Supplier <span>*</span></label>
        <select id="wh-document-supplier" name="supplierId" required>${bfNamedOptions(data.suppliers, 'name', '', 'Pilih supplier')}</select>
      </div>
      <div class="form-field">
        <label for="wh-document-type">Tipe</label>
        <select id="wh-document-type" name="documentType">${bfStatusOptions(['legality', 'tax', 'certification', 'insurance', 'contract', 'other'], 'legality')}</select>
      </div>
      <div class="form-field">
        <label for="wh-document-status">Status</label>
        <select id="wh-document-status" name="status">${bfStatusOptions(['valid', 'expiring', 'expired', 'revoked'], 'valid')}</select>
      </div>
      <div class="form-field full">
        <label for="wh-document-title">Judul <span>*</span></label>
        <input id="wh-document-title" name="title" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="wh-document-number">Nomor dokumen</label>
        <input id="wh-document-number" name="documentNumber" type="text" />
      </div>
      <div class="form-field">
        <label for="wh-document-issued">Tanggal terbit</label>
        <input id="wh-document-issued" name="issuedAt" type="date" />
      </div>
      <div class="form-field">
        <label for="wh-document-expiry">Berlaku sampai</label>
        <input id="wh-document-expiry" name="expiresAt" type="date" />
      </div>
      <div class="form-field full">
        <label for="wh-document-url">URL berkas</label>
        <input id="wh-document-url" name="fileUrl" type="url" placeholder="https://..." />
      </div>
    `,
    submit: (raw) =>
      api('/wholesale/supplier-documents', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          supplierId: raw.supplierId,
          documentType: raw.documentType,
          status: raw.status,
          title: raw.title,
          documentNumber: bfOptional(raw.documentNumber),
          issuedAt: bfOptional(raw.issuedAt),
          expiresAt: bfOptional(raw.expiresAt),
          fileUrl: bfOptional(raw.fileUrl),
        },
      }),
    success: async () => {
      showToast('Dokumen dibuat', 'Dokumen supplier tersimpan.');
      await loadWholesale(true);
    },
  });
}

function openWhContactModal(data) {
  bfFormModal({
    title: 'Tambah kontak supplier',
    kicker: 'MKT-10 · Kontak',
    subtitle: 'Catat narahubung supplier dan tandai kontak utama.',
    formId: 'wh-contact-form',
    submitLabel: 'Simpan kontak',
    fields: `
      <div class="form-field full">
        <label for="wh-contact-merchant">Merchant <span>*</span></label>
        <select id="wh-contact-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field full">
        <label for="wh-contact-supplier">Supplier <span>*</span></label>
        <select id="wh-contact-supplier" name="supplierId" required>${bfNamedOptions(data.suppliers, 'name', '', 'Pilih supplier')}</select>
      </div>
      <div class="form-field">
        <label for="wh-contact-name">Nama <span>*</span></label>
        <input id="wh-contact-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="wh-contact-role">Peran</label>
        <select id="wh-contact-role" name="role">${bfStatusOptions(['primary', 'sales', 'finance', 'operations', 'support', 'other'], 'other')}</select>
      </div>
      <div class="form-field">
        <label for="wh-contact-position">Jabatan</label>
        <input id="wh-contact-position" name="position" type="text" />
      </div>
      <div class="form-field">
        <label for="wh-contact-email">Email</label>
        <input id="wh-contact-email" name="email" type="email" />
      </div>
      <div class="form-field">
        <label for="wh-contact-phone">Telepon</label>
        <input id="wh-contact-phone" name="phone" type="text" />
      </div>
      <div class="form-field">
        <label for="wh-contact-primary">Kontak utama</label>
        <select id="wh-contact-primary" name="isPrimary">${bfStatusOptions(['active', 'inactive'], 'inactive')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/wholesale/supplier-contacts', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          supplierId: raw.supplierId,
          name: raw.name,
          role: raw.role,
          position: bfOptional(raw.position),
          email: bfOptional(raw.email),
          phone: bfOptional(raw.phone),
          isPrimary: raw.isPrimary === 'active',
        },
      }),
    success: async () => {
      showToast('Kontak dibuat', 'Kontak supplier tersimpan.');
      await loadWholesale(true);
    },
  });
}

function openWhOrderItemModal(data) {
  const editableOrders = data.orders.filter(
    (row) => !['completed', 'cancelled'].includes(row.status),
  );
  bfFormModal({
    title: 'Tambah item pesanan',
    kicker: 'MKT-10 · Item pesanan',
    subtitle: 'Item hanya dapat ditambahkan ke pesanan yang masih berjalan.',
    formId: 'wh-orderitem-form',
    submitLabel: 'Simpan item',
    fields: `
      <div class="form-field full">
        <label for="wh-orderitem-order">Pesanan <span>*</span></label>
        <select id="wh-orderitem-order" name="orderId" required>${bfNamedOptions(editableOrders, 'orderNumber', '', 'Pilih pesanan')}</select>
      </div>
      <div class="form-field full">
        <label for="wh-orderitem-product">Produk supplier</label>
        <select id="wh-orderitem-product" name="supplierProductId">${bfNamedOptions(data.products, 'name', '', 'Tanpa produk supplier')}</select>
      </div>
      <div class="form-field full">
        <label for="wh-orderitem-description">Deskripsi <span>*</span></label>
        <input id="wh-orderitem-description" name="description" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="wh-orderitem-qty">Kuantitas <span>*</span></label>
        <input id="wh-orderitem-qty" name="quantity" type="number" min="0.001" step="0.001" required value="1" />
      </div>
      <div class="form-field">
        <label for="wh-orderitem-price">Harga satuan <span>*</span></label>
        <input id="wh-orderitem-price" name="unitPrice" type="number" min="0" step="0.01" required />
      </div>
      <div class="form-field">
        <label for="wh-orderitem-discount">Diskon (%)</label>
        <input id="wh-orderitem-discount" name="discountPercent" type="number" min="0" max="100" step="0.01" value="0" />
      </div>
    `,
    submit: (raw) =>
      api('/wholesale/order-items', {
        method: 'POST',
        body: {
          orderId: raw.orderId,
          supplierProductId: bfOptional(raw.supplierProductId),
          description: raw.description,
          quantity: raw.quantity,
          unitPrice: raw.unitPrice,
          discountPercent: bfOptional(raw.discountPercent) ?? '0',
        },
      }),
    success: async () => {
      showToast('Item ditambahkan', 'Total pesanan dihitung ulang.');
      await loadWholesale(true);
    },
  });
}

async function whRunAction(action, id) {
  try {
    await api(`/wholesale/orders/${id}/${action}`, { method: 'POST', body: {} });
    const labels = {
      confirm: 'dikonfirmasi',
      process: 'diproses',
      ship: 'dikirim',
      complete: 'diselesaikan',
      cancel: 'dibatalkan',
    };
    showToast('Pesanan diperbarui', `Pesanan grosir ${labels[action] ?? 'diperbarui'}.`);
    await loadWholesale(true);
  } catch (error) {
    showToast('Aksi gagal', error.message, 'error');
  }
}

/* ------------------------------- Layanan ------------------------------- */

const SV_TABLES = [
  '#sv-listings-table',
  '#sv-providers-table',
  '#sv-categories-table',
  '#sv-packages-table',
  '#sv-requests-table',
  '#sv-quotes-table',
  '#sv-contracts-table',
  '#sv-reviews-table',
];

async function loadServices(force = false) {
  const sequence = ++state.sequences.services;
  if (!force && state.services) {
    renderServices();
    return;
  }
  for (const selector of SV_TABLES) {
    const host = $(selector);
    if (host) host.innerHTML = tableLoading(2);
  }
  try {
    const results = await Promise.all([
      api('/services/listings?limit=100'),
      api('/services/providers?limit=100'),
      api('/services/categories?limit=100'),
      api('/services/packages?limit=100'),
      api('/services/requests?limit=100'),
      api('/services/quotes?limit=100'),
      api('/services/contracts?limit=100'),
      api('/services/reviews?limit=100'),
      api('/merchants?limit=100'),
    ]);
    if (sequence !== state.sequences.services) return;
    state.services = {
      listings: results[0].data ?? [],
      providers: results[1].data ?? [],
      categories: results[2].data ?? [],
      packages: results[3].data ?? [],
      requests: results[4].data ?? [],
      quotes: results[5].data ?? [],
      contracts: results[6].data ?? [],
      reviews: results[7].data ?? [],
      merchants: results[8].data ?? [],
    };
    renderServices();
  } catch (error) {
    if (sequence !== state.sequences.services) return;
    for (const selector of SV_TABLES) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-sv-retry');
    }
    showToast('Gagal memuat layanan', error.message, 'error');
  }
}

function renderServices() {
  const data = state.services;
  if (!data) return;
  const published = data.listings.filter((row) => row.status === 'published').length;
  const openRequests = data.requests.filter(
    (row) => !['completed', 'cancelled'].includes(row.status),
  ).length;
  const activeContracts = data.contracts.filter((row) => row.status === 'active').length;

  scSetText('#sv-stat-providers', formatNumber(data.providers.length));
  scSetText('#sv-stat-listings', formatNumber(published));
  scSetText('#sv-stat-requests', formatNumber(openRequests));
  scSetText('#sv-stat-contracts', formatNumber(activeContracts));
  scSetBadge('#sv-listing-count', data.listings.length, 'listing');
  scSetBadge('#sv-provider-count', data.providers.length, 'penyedia');
  scSetBadge('#sv-category-count', data.categories.length, 'kategori');
  scSetBadge('#sv-package-count', data.packages.length, 'paket');
  scSetBadge('#sv-request-count', data.requests.length, 'permintaan');
  scSetBadge('#sv-quote-count', data.quotes.length, 'penawaran');
  scSetBadge('#sv-contract-count', data.contracts.length, 'kontrak');
  scSetBadge('#sv-review-count', data.reviews.length, 'ulasan');

  scRenderTable(
    '#sv-listings-table',
    ['Listing', 'Penyedia', 'Kategori', 'Harga', 'Durasi', 'Status'],
    data.listings,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.title)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td><span class="cell-main">${escapeHtml(row.providerName ?? '—')}</span><span class="cell-sub cell-muted">${escapeHtml(row.merchantName ?? '')}</span></td>
        <td>${escapeHtml(row.categoryName ?? '—')}</td>
        <td>${bfMoney(row.basePrice, row.currency)} <span class="cell-sub cell-muted">${escapeHtml(row.pricingType)}</span></td>
        <td>${row.durationDays ? `${formatNumber(row.durationDays)} hari` : '—'}</td>
        <td>${bfStatus(row.status)}${row.isFeatured ? ' · Unggulan' : ''}</td>
      </tr>
    `,
    'Belum ada listing jasa',
    'Buat listing agar penyedia dapat menerima permintaan.',
  );

  scRenderTable(
    '#sv-providers-table',
    ['Penyedia', 'Merchant', 'Tipe', 'Rating', 'Selesai', 'Status'],
    data.providers,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${escapeHtml(row.merchantName ?? '—')}</td>
        <td>${bfStatus(row.type)}</td>
        <td>${escapeHtml(String(row.rating ?? '0'))}</td>
        <td>${formatNumber(row.completedOrders)}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada penyedia jasa',
    'Daftarkan penyedia jasa bisnis.',
  );

  scRenderTable(
    '#sv-categories-table',
    ['Kategori', 'Ikon', 'Urutan', 'Status'],
    data.categories,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td class="cell-code">${escapeHtml(row.icon ?? '—')}</td>
        <td>${formatNumber(row.sortOrder)}</td>
        <td>${bfStatus(row.isActive ? 'active' : 'inactive')}</td>
      </tr>
    `,
    'Belum ada kategori jasa',
    'Kategori mengelompokkan listing jasa.',
  );

  scRenderTable(
    '#sv-packages-table',
    ['Paket', 'Listing', 'Harga', 'Durasi', 'Status'],
    data.packages,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-muted">${(row.deliverables ?? []).length} deliverable</span></td>
        <td>${escapeHtml(row.listingTitle ?? '—')}</td>
        <td>${bfMoney(row.price)}</td>
        <td>${row.durationDays ? `${formatNumber(row.durationDays)} hari` : '—'}</td>
        <td>${bfStatus(row.isActive ? 'active' : 'inactive')}</td>
      </tr>
    `,
    'Belum ada paket layanan',
    'Paket memudahkan penyedia menawarkan cakupan kerja.',
  );

  scRenderTable(
    '#sv-requests-table',
    ['Permintaan', 'Pelanggan', 'Penyedia', 'Anggaran', 'Status', 'Aksi'],
    data.requests,
    (row) => {
      const actions = [];
      if (state.canWriteServices) {
        if (row.status === 'draft') {
          actions.push(
            scButton('Ajukan', `data-sv-action="request-submit" data-sv-id="${escapeHtml(row.id)}"`),
          );
        }
        if (['accepted', 'in_progress'].includes(row.status)) {
          actions.push(
            scButton('Selesai', `data-sv-action="request-complete" data-sv-id="${escapeHtml(row.id)}"`),
          );
        }
        if (!['completed', 'cancelled'].includes(row.status)) {
          actions.push(
            scButton('Batal', `data-sv-action="request-cancel" data-sv-id="${escapeHtml(row.id)}"`),
          );
        }
      }
      const budget =
        row.budgetMin || row.budgetMax
          ? `${bfMoney(row.budgetMin ?? '0', row.currency)} – ${bfMoney(row.budgetMax ?? '0', row.currency)}`
          : '—';
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.title)}</span><span class="cell-sub cell-code">${escapeHtml(row.requestNumber)}</span></td>
          <td>${escapeHtml(row.merchantName ?? '—')}</td>
          <td>${escapeHtml(row.providerName ?? '—')}</td>
          <td>${budget}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada permintaan jasa',
    'Permintaan menghubungkan pelanggan dengan penyedia.',
  );

  scRenderTable(
    '#sv-quotes-table',
    ['Penawaran', 'Permintaan', 'Penyedia', 'Nilai', 'Status', 'Aksi'],
    data.quotes,
    (row) => {
      const actions = [];
      if (state.canWriteServices && ['pending', 'submitted'].includes(row.status)) {
        actions.push(
          scButton('Terima', `data-sv-action="quote-accept" data-sv-id="${escapeHtml(row.id)}"`),
          scButton('Tolak', `data-sv-action="quote-reject" data-sv-id="${escapeHtml(row.id)}"`),
        );
      }
      return `
        <tr>
          <td class="cell-code">${escapeHtml(row.quoteNumber)}</td>
          <td><span class="cell-main">${escapeHtml(row.requestTitle ?? '—')}</span><span class="cell-sub cell-code">${escapeHtml(row.requestNumber ?? '')}</span></td>
          <td>${escapeHtml(row.providerName ?? '—')}</td>
          <td>${bfMoney(row.amount, row.currency)}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada penawaran',
    'Penyedia mengirim penawaran atas permintaan jasa.',
  );

  scRenderTable(
    '#sv-contracts-table',
    ['Kontrak', 'Penyedia', 'Nilai', 'Periode', 'Status', 'Aksi'],
    data.contracts,
    (row) => {
      const actions = [];
      if (state.canWriteServices) {
        if (row.status === 'draft') {
          actions.push(
            scButton('Aktifkan', `data-sv-action="contract-activate" data-sv-id="${escapeHtml(row.id)}"`),
          );
        }
        if (row.status === 'active') {
          actions.push(
            scButton('Selesai', `data-sv-action="contract-complete" data-sv-id="${escapeHtml(row.id)}"`),
          );
        }
        if (['draft', 'active'].includes(row.status)) {
          actions.push(
            scButton('Hentikan', `data-sv-action="contract-terminate" data-sv-id="${escapeHtml(row.id)}"`),
          );
        }
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.title)}</span><span class="cell-sub cell-code">${escapeHtml(row.contractNumber)}</span></td>
          <td>${escapeHtml(row.providerName ?? '—')}</td>
          <td>${bfMoney(row.amount, row.currency)}</td>
          <td class="cell-muted">${escapeHtml(row.startDate ? formatDate(row.startDate) : '—')} – ${escapeHtml(row.endDate ? formatDate(row.endDate) : '—')}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada kontrak jasa',
    'Kontrak dibuat saat penawaran diterima atau secara manual.',
  );

  scRenderTable(
    '#sv-reviews-table',
    ['Penyedia', 'Pelanggan', 'Rating', 'Ulasan', 'Status'],
    data.reviews,
    (row) => `
      <tr>
        <td>${escapeHtml(row.providerName ?? '—')}</td>
        <td>${escapeHtml(row.merchantName ?? '—')}</td>
        <td>${escapeHtml(String(row.rating))}/5</td>
        <td><span class="cell-main">${escapeHtml(row.title ?? '—')}</span><span class="cell-sub cell-muted">${escapeHtml(row.comment ?? '')}</span></td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada ulasan',
    'Ulasan membantu kualitas penyedia jasa.',
  );
}

function openSvListingModal(data) {
  const activeProviders = data.providers.filter((row) => row.status === 'active');
  bfFormModal({
    title: 'Tambah listing jasa',
    kicker: 'MKT-11 · Listing',
    subtitle: 'Listing menentukan layanan yang dapat dipesan pelanggan.',
    formId: 'sv-listing-form',
    submitLabel: 'Simpan listing',
    fields: `
      <div class="form-field full">
        <label for="sv-listing-merchant">Merchant <span>*</span></label>
        <select id="sv-listing-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field">
        <label for="sv-listing-provider">Penyedia <span>*</span></label>
        <select id="sv-listing-provider" name="providerId" required>${bfNamedOptions(activeProviders, 'name', '', 'Pilih penyedia')}</select>
      </div>
      <div class="form-field">
        <label for="sv-listing-category">Kategori</label>
        <select id="sv-listing-category" name="categoryId">${bfNamedOptions(data.categories, 'name', '', 'Tanpa kategori')}</select>
      </div>
      <div class="form-field full">
        <label for="sv-listing-title">Judul <span>*</span></label>
        <input id="sv-listing-title" name="title" type="text" required minlength="2" />
      </div>
      <div class="form-field full">
        <label for="sv-listing-description">Deskripsi</label>
        <textarea id="sv-listing-description" name="description" rows="3"></textarea>
      </div>
      <div class="form-field">
        <label for="sv-listing-pricing">Model harga</label>
        <select id="sv-listing-pricing" name="pricingType">${bfStatusOptions(['fixed', 'hourly', 'daily', 'package', 'custom'], 'fixed')}</select>
      </div>
      <div class="form-field">
        <label for="sv-listing-price">Harga dasar</label>
        <input id="sv-listing-price" name="basePrice" type="number" min="0" step="0.01" value="0" />
      </div>
      <div class="form-field">
        <label for="sv-listing-duration">Durasi (hari)</label>
        <input id="sv-listing-duration" name="durationDays" type="number" min="0" />
      </div>
      <div class="form-field">
        <label for="sv-listing-status">Status</label>
        <select id="sv-listing-status" name="status">${bfStatusOptions(['draft', 'published', 'paused', 'archived'], 'draft')}</select>
      </div>
      <div class="form-field">
        <label for="sv-listing-featured">Unggulan</label>
        <select id="sv-listing-featured" name="isFeatured">${bfStatusOptions(['active', 'inactive'], 'inactive')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/services/listings', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          providerId: raw.providerId,
          categoryId: bfOptional(raw.categoryId),
          title: raw.title,
          description: bfOptional(raw.description),
          pricingType: raw.pricingType,
          basePrice: bfOptional(raw.basePrice) ?? '0',
          durationDays: bfNumber(raw.durationDays),
          status: raw.status,
          isFeatured: raw.isFeatured === 'active',
        },
      }),
    success: async () => {
      showToast('Listing dibuat', 'Listing jasa tersimpan.');
      await loadServices(true);
    },
  });
}

function openSvProviderModal(data) {
  bfFormModal({
    title: 'Tambah penyedia jasa',
    kicker: 'MKT-11 · Penyedia',
    subtitle: 'Daftarkan penyedia jasa sebagai bagian dari merchant.',
    formId: 'sv-provider-form',
    submitLabel: 'Simpan penyedia',
    fields: `
      <div class="form-field full">
        <label for="sv-provider-merchant">Merchant <span>*</span></label>
        <select id="sv-provider-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field">
        <label for="sv-provider-name">Nama <span>*</span></label>
        <input id="sv-provider-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="sv-provider-type">Tipe</label>
        <select id="sv-provider-type" name="type">${bfStatusOptions(['individual', 'business', 'agency', 'freelancer', 'cooperative'], 'business')}</select>
      </div>
      <div class="form-field full">
        <label for="sv-provider-description">Deskripsi</label>
        <textarea id="sv-provider-description" name="description" rows="2"></textarea>
      </div>
      <div class="form-field">
        <label for="sv-provider-contact">Kontak</label>
        <input id="sv-provider-contact" name="contactName" type="text" />
      </div>
      <div class="form-field">
        <label for="sv-provider-email">Email</label>
        <input id="sv-provider-email" name="contactEmail" type="email" />
      </div>
      <div class="form-field">
        <label for="sv-provider-phone">Telepon</label>
        <input id="sv-provider-phone" name="contactPhone" type="text" />
      </div>
      <div class="form-field">
        <label for="sv-provider-city">Kota</label>
        <input id="sv-provider-city" name="city" type="text" />
      </div>
      <div class="form-field full">
        <label for="sv-provider-website">Website</label>
        <input id="sv-provider-website" name="website" type="url" placeholder="https://..." />
      </div>
      <div class="form-field">
        <label for="sv-provider-status">Status</label>
        <select id="sv-provider-status" name="status">${bfStatusOptions(['pending_verification', 'active', 'inactive', 'suspended'], 'pending_verification')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/services/providers', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          name: raw.name,
          type: raw.type,
          description: bfOptional(raw.description),
          contactName: bfOptional(raw.contactName),
          contactEmail: bfOptional(raw.contactEmail),
          contactPhone: bfOptional(raw.contactPhone),
          city: bfOptional(raw.city),
          website: bfOptional(raw.website),
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Penyedia dibuat', 'Penyedia jasa tersimpan.');
      await loadServices(true);
    },
  });
}

function openSvCategoryModal() {
  bfFormModal({
    title: 'Tambah kategori jasa',
    kicker: 'MKT-11 · Kategori',
    subtitle: 'Kategori berlaku global untuk seluruh marketplace jasa.',
    formId: 'sv-category-form',
    submitLabel: 'Simpan kategori',
    fields: `
      <div class="form-field full">
        <label for="sv-category-name">Nama <span>*</span></label>
        <input id="sv-category-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field full">
        <label for="sv-category-description">Deskripsi</label>
        <textarea id="sv-category-description" name="description" rows="2"></textarea>
      </div>
      <div class="form-field">
        <label for="sv-category-icon">Ikon</label>
        <input id="sv-category-icon" name="icon" type="text" placeholder="briefcase" />
      </div>
      <div class="form-field">
        <label for="sv-category-sort">Urutan</label>
        <input id="sv-category-sort" name="sortOrder" type="number" min="0" value="0" />
      </div>
      <div class="form-field">
        <label for="sv-category-active">Status</label>
        <select id="sv-category-active" name="isActive">${bfStatusOptions(['active', 'inactive'], 'active')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/services/categories', {
        method: 'POST',
        body: {
          name: raw.name,
          description: bfOptional(raw.description),
          icon: bfOptional(raw.icon),
          sortOrder: bfNumber(raw.sortOrder) ?? 0,
          isActive: raw.isActive === 'active',
        },
      }),
    success: async () => {
      showToast('Kategori dibuat', 'Kategori jasa tersimpan.');
      await loadServices(true);
    },
  });
}

function openSvPackageModal(data) {
  bfFormModal({
    title: 'Tambah paket layanan',
    kicker: 'MKT-11 · Paket',
    subtitle: 'Paket menetapkan harga dan deliverable untuk satu listing.',
    formId: 'sv-package-form',
    submitLabel: 'Simpan paket',
    fields: `
      <div class="form-field full">
        <label for="sv-package-listing">Listing <span>*</span></label>
        <select id="sv-package-listing" name="listingId" required>${bfNamedOptions(data.listings, 'title', '', 'Pilih listing')}</select>
      </div>
      <div class="form-field full">
        <label for="sv-package-name">Nama paket <span>*</span></label>
        <input id="sv-package-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="sv-package-price">Harga</label>
        <input id="sv-package-price" name="price" type="number" min="0" step="0.01" value="0" />
      </div>
      <div class="form-field">
        <label for="sv-package-duration">Durasi (hari)</label>
        <input id="sv-package-duration" name="durationDays" type="number" min="0" />
      </div>
      <div class="form-field full">
        <label for="sv-package-deliverables">Deliverable</label>
        <input id="sv-package-deliverables" name="deliverables" type="text" placeholder="Desain logo, Panduan merek" />
        <small class="form-hint">Pisahkan dengan koma.</small>
      </div>
      <div class="form-field">
        <label for="sv-package-active">Status</label>
        <select id="sv-package-active" name="isActive">${bfStatusOptions(['active', 'inactive'], 'active')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/services/packages', {
        method: 'POST',
        body: {
          listingId: raw.listingId,
          name: raw.name,
          price: bfOptional(raw.price) ?? '0',
          durationDays: bfNumber(raw.durationDays),
          deliverables: (raw.deliverables || '')
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean),
          isActive: raw.isActive === 'active',
        },
      }),
    success: async () => {
      showToast('Paket dibuat', 'Paket layanan tersimpan.');
      await loadServices(true);
    },
  });
}

function openSvRequestModal(data) {
  const activeProviders = data.providers.filter((row) => row.status === 'active');
  const publishedListings = data.listings.filter((row) => row.status === 'published');
  bfFormModal({
    title: 'Buat permintaan jasa',
    kicker: 'MKT-11 · Permintaan',
    subtitle: 'Permintaan dapat langsung diajukan atau disimpan sebagai draft.',
    formId: 'sv-request-form',
    submitLabel: 'Simpan permintaan',
    fields: `
      <div class="form-field full">
        <label for="sv-request-merchant">Merchant pemohon <span>*</span></label>
        <select id="sv-request-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field">
        <label for="sv-request-provider">Penyedia <span>*</span></label>
        <select id="sv-request-provider" name="providerId" required>${bfNamedOptions(activeProviders, 'name', '', 'Pilih penyedia')}</select>
      </div>
      <div class="form-field">
        <label for="sv-request-listing">Listing</label>
        <select id="sv-request-listing" name="listingId">${bfNamedOptions(publishedListings, 'title', '', 'Tanpa listing')}</select>
      </div>
      <div class="form-field full">
        <label for="sv-request-title">Judul <span>*</span></label>
        <input id="sv-request-title" name="title" type="text" required minlength="2" />
      </div>
      <div class="form-field full">
        <label for="sv-request-description">Deskripsi kebutuhan</label>
        <textarea id="sv-request-description" name="description" rows="3"></textarea>
      </div>
      <div class="form-field">
        <label for="sv-request-budget-min">Anggaran min</label>
        <input id="sv-request-budget-min" name="budgetMin" type="number" min="0" step="0.01" />
      </div>
      <div class="form-field">
        <label for="sv-request-budget-max">Anggaran maks</label>
        <input id="sv-request-budget-max" name="budgetMax" type="number" min="0" step="0.01" />
      </div>
      <div class="form-field">
        <label for="sv-request-start">Mulai diharapkan</label>
        <input id="sv-request-start" name="expectedStartDate" type="date" />
      </div>
      <div class="form-field">
        <label for="sv-request-status">Status</label>
        <select id="sv-request-status" name="status">${bfStatusOptions(['draft', 'submitted'], 'draft')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/services/requests', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          providerId: raw.providerId,
          listingId: bfOptional(raw.listingId),
          title: raw.title,
          description: bfOptional(raw.description),
          budgetMin: bfOptional(raw.budgetMin),
          budgetMax: bfOptional(raw.budgetMax),
          expectedStartDate: bfOptional(raw.expectedStartDate),
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Permintaan dibuat', 'Permintaan jasa tersimpan.');
      await loadServices(true);
    },
  });
}

function openSvQuoteModal(data) {
  const requestOptions = data.requests.filter(
    (row) => !['completed', 'cancelled'].includes(row.status),
  );
  bfFormModal({
    title: 'Tambah penawaran',
    kicker: 'MKT-11 · Penawaran',
    subtitle: 'Penawaran dikirim penyedia atas permintaan pelanggan.',
    formId: 'sv-quote-form',
    submitLabel: 'Simpan penawaran',
    fields: `
      <div class="form-field full">
        <label for="sv-quote-request">Permintaan <span>*</span></label>
        <select id="sv-quote-request" name="requestId" required>${bfNamedOptions(requestOptions, 'title', '', 'Pilih permintaan')}</select>
      </div>
      <div class="form-field">
        <label for="sv-quote-amount">Nilai penawaran <span>*</span></label>
        <input id="sv-quote-amount" name="amount" type="number" min="0" step="0.01" required />
      </div>
      <div class="form-field">
        <label for="sv-quote-duration">Durasi (hari)</label>
        <input id="sv-quote-duration" name="durationDays" type="number" min="0" />
      </div>
      <div class="form-field">
        <label for="sv-quote-valid">Berlaku sampai</label>
        <input id="sv-quote-valid" name="validUntil" type="date" />
      </div>
      <div class="form-field">
        <label for="sv-quote-status">Status</label>
        <select id="sv-quote-status" name="status">${bfStatusOptions(['pending', 'submitted'], 'submitted')}</select>
      </div>
      <div class="form-field full">
        <label for="sv-quote-proposal">Proposal</label>
        <textarea id="sv-quote-proposal" name="proposal" rows="3"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/services/quotes', {
        method: 'POST',
        body: {
          requestId: raw.requestId,
          amount: raw.amount,
          durationDays: bfNumber(raw.durationDays),
          validUntil: bfOptional(raw.validUntil),
          status: raw.status,
          proposal: bfOptional(raw.proposal),
        },
      }),
    success: async () => {
      showToast('Penawaran dibuat', 'Penawaran menunggu keputusan pelanggan.');
      await loadServices(true);
    },
  });
}

function openSvContractModal(data) {
  bfFormModal({
    title: 'Buat kontrak jasa',
    kicker: 'MKT-11 · Kontrak',
    subtitle: 'Kontrak dapat dibuat manual atau otomatis saat penawaran diterima.',
    formId: 'sv-contract-form',
    submitLabel: 'Simpan kontrak',
    fields: `
      <div class="form-field full">
        <label for="sv-contract-merchant">Merchant <span>*</span></label>
        <select id="sv-contract-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field">
        <label for="sv-contract-provider">Penyedia <span>*</span></label>
        <select id="sv-contract-provider" name="providerId" required>${bfNamedOptions(data.providers, 'name', '', 'Pilih penyedia')}</select>
      </div>
      <div class="form-field">
        <label for="sv-contract-request">Permintaan</label>
        <select id="sv-contract-request" name="requestId">${bfNamedOptions(data.requests, 'title', '', 'Tanpa permintaan')}</select>
      </div>
      <div class="form-field full">
        <label for="sv-contract-title">Judul <span>*</span></label>
        <input id="sv-contract-title" name="title" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="sv-contract-amount">Nilai kontrak</label>
        <input id="sv-contract-amount" name="amount" type="number" min="0" step="0.01" value="0" />
      </div>
      <div class="form-field">
        <label for="sv-contract-status">Status</label>
        <select id="sv-contract-status" name="status">${bfStatusOptions(['draft', 'active'], 'draft')}</select>
      </div>
      <div class="form-field">
        <label for="sv-contract-start">Mulai</label>
        <input id="sv-contract-start" name="startDate" type="date" />
      </div>
      <div class="form-field">
        <label for="sv-contract-end">Berakhir</label>
        <input id="sv-contract-end" name="endDate" type="date" />
      </div>
      <div class="form-field full">
        <label for="sv-contract-terms">Ketentuan</label>
        <textarea id="sv-contract-terms" name="terms" rows="3"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/services/contracts', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          providerId: raw.providerId,
          requestId: bfOptional(raw.requestId),
          title: raw.title,
          amount: bfOptional(raw.amount) ?? '0',
          status: raw.status,
          startDate: bfOptional(raw.startDate),
          endDate: bfOptional(raw.endDate),
          terms: bfOptional(raw.terms),
        },
      }),
    success: async () => {
      showToast('Kontrak dibuat', 'Kontrak kerja tersimpan.');
      await loadServices(true);
    },
  });
}

function openSvReviewModal(data) {
  bfFormModal({
    title: 'Tambah ulasan',
    kicker: 'MKT-11 · Ulasan',
    subtitle: 'Ulasan diberikan pelanggan setelah layanan diterima.',
    formId: 'sv-review-form',
    submitLabel: 'Simpan ulasan',
    fields: `
      <div class="form-field full">
        <label for="sv-review-merchant">Merchant <span>*</span></label>
        <select id="sv-review-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants)}</select>
      </div>
      <div class="form-field">
        <label for="sv-review-provider">Penyedia <span>*</span></label>
        <select id="sv-review-provider" name="providerId" required>${bfNamedOptions(data.providers, 'name', '', 'Pilih penyedia')}</select>
      </div>
      <div class="form-field">
        <label for="sv-review-listing">Listing</label>
        <select id="sv-review-listing" name="listingId">${bfNamedOptions(data.listings, 'title', '', 'Tanpa listing')}</select>
      </div>
      <div class="form-field">
        <label for="sv-review-request">Permintaan</label>
        <select id="sv-review-request" name="requestId">${bfNamedOptions(data.requests, 'title', '', 'Tanpa permintaan')}</select>
      </div>
      <div class="form-field">
        <label for="sv-review-rating">Rating <span>*</span></label>
        <select id="sv-review-rating" name="rating" required>${[1, 2, 3, 4, 5]
          .map((value) => `<option value="${value}" ${value === 5 ? 'selected' : ''}>${value}</option>`)
          .join('')}</select>
      </div>
      <div class="form-field">
        <label for="sv-review-status">Status</label>
        <select id="sv-review-status" name="status">${bfStatusOptions(['pending', 'published', 'hidden'], 'pending')}</select>
      </div>
      <div class="form-field full">
        <label for="sv-review-title">Judul</label>
        <input id="sv-review-title" name="title" type="text" />
      </div>
      <div class="form-field full">
        <label for="sv-review-comment">Komentar</label>
        <textarea id="sv-review-comment" name="comment" rows="3"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/services/reviews', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          providerId: raw.providerId,
          listingId: bfOptional(raw.listingId),
          requestId: bfOptional(raw.requestId),
          rating: bfNumber(raw.rating) ?? 5,
          title: bfOptional(raw.title),
          comment: bfOptional(raw.comment),
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Ulasan dibuat', 'Ulasan penyedia tersimpan.');
      await loadServices(true);
    },
  });
}

async function svRunAction(action, id) {
  try {
    if (action.startsWith('request-')) {
      const map = { 'request-submit': 'submit', 'request-complete': 'complete', 'request-cancel': 'cancel' };
      await api(`/services/requests/${id}/${map[action]}`, { method: 'POST', body: {} });
      showToast('Permintaan diperbarui', 'Status permintaan jasa berubah.');
    } else if (action === 'quote-accept') {
      const result = await api(`/services/quotes/${id}/accept`, { method: 'POST', body: {} });
      showToast('Penawaran diterima', `Kontrak ${result.data?.contractId ? 'dibuat otomatis' : 'terhubung'}.`);
    } else if (action === 'quote-reject') {
      await api(`/services/quotes/${id}/reject`, { method: 'POST', body: {} });
      showToast('Penawaran ditolak', 'Penawaran ditandai ditolak.');
    } else if (action.startsWith('contract-')) {
      const map = {
        'contract-activate': 'activate',
        'contract-complete': 'complete',
        'contract-terminate': 'terminate',
      };
      await api(`/services/contracts/${id}/${map[action]}`, { method: 'POST', body: {} });
      showToast('Kontrak diperbarui', 'Status kontrak jasa berubah.');
    }
    await loadServices(true);
  } catch (error) {
    showToast('Aksi gagal', error.message, 'error');
  }
}

/* ------------------------------ Intelijen ------------------------------ */

const IN_TABLES = [
  '#in-dashboards-table',
  '#in-widgets-table',
  '#in-metrics-table',
  '#in-snapshots-table',
  '#in-insights-table',
  '#in-reports-table',
  '#in-benchmarks-table',
  '#in-predictions-table',
];

function inOwner(row) {
  return row.marketName ?? row.merchantName ?? 'Global';
}

async function loadIntelligence(force = false) {
  const sequence = ++state.sequences.intelligence;
  if (!force && state.intelligence) {
    renderIntelligence();
    return;
  }
  for (const selector of IN_TABLES) {
    const host = $(selector);
    if (host) host.innerHTML = tableLoading(2);
  }
  try {
    const results = await Promise.all([
      api('/intelligence/dashboards?limit=100'),
      api('/intelligence/widgets?limit=100'),
      api('/intelligence/metrics?limit=100'),
      api('/intelligence/snapshots?limit=100'),
      api('/intelligence/insights?limit=100'),
      api('/intelligence/reports?limit=100'),
      api('/intelligence/benchmarks?limit=100'),
      api('/intelligence/predictions?limit=100'),
      api('/merchants?limit=100'),
      api('/markets?limit=100'),
    ]);
    if (sequence !== state.sequences.intelligence) return;
    state.intelligence = {
      dashboards: results[0].data ?? [],
      widgets: results[1].data ?? [],
      metrics: results[2].data ?? [],
      snapshots: results[3].data ?? [],
      insights: results[4].data ?? [],
      reports: results[5].data ?? [],
      benchmarks: results[6].data ?? [],
      predictions: results[7].data ?? [],
      merchants: results[8].data ?? [],
      markets: results[9].data ?? [],
    };
    renderIntelligence();
  } catch (error) {
    if (sequence !== state.sequences.intelligence) return;
    for (const selector of IN_TABLES) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-in-retry');
    }
    showToast('Gagal memuat intelijen', error.message, 'error');
  }
}

function renderIntelligence() {
  const data = state.intelligence;
  if (!data) return;
  const activeDashboards = data.dashboards.filter((row) => row.status === 'active').length;
  const activeMetrics = data.metrics.filter((row) => row.isActive).length;
  const newInsights = data.insights.filter((row) => row.status === 'new').length;
  const readyReports = data.reports.filter((row) => row.status === 'ready').length;

  scSetText('#in-stat-dashboards', formatNumber(activeDashboards));
  scSetText('#in-stat-metrics', formatNumber(activeMetrics));
  scSetText('#in-stat-insights', formatNumber(newInsights));
  scSetText('#in-stat-reports', formatNumber(readyReports));
  scSetBadge('#in-dashboard-count', data.dashboards.length, 'dashboard');
  scSetBadge('#in-widget-count', data.widgets.length, 'widget');
  scSetBadge('#in-metric-count', data.metrics.length, 'metrik');
  scSetBadge('#in-snapshot-count', data.snapshots.length, 'snapshot');
  scSetBadge('#in-insight-count', data.insights.length, 'insight');
  scSetBadge('#in-report-count', data.reports.length, 'laporan');
  scSetBadge('#in-benchmark-count', data.benchmarks.length, 'benchmark');
  scSetBadge('#in-prediction-count', data.predictions.length, 'prediksi');

  scRenderTable(
    '#in-dashboards-table',
    ['Dashboard', 'Kepemilikan', 'Status', 'Dibuat'],
    data.dashboards,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${escapeHtml(inOwner(row))}</td>
        <td>${bfStatus(row.status)}</td>
        <td class="cell-muted">${escapeHtml(formatDateTime(row.createdAt))}</td>
      </tr>
    `,
    'Belum ada dashboard',
    'Dashboard mengelompokkan widget pemantauan pasar.',
  );

  scRenderTable(
    '#in-widgets-table',
    ['Widget', 'Dashboard', 'Tipe', 'Metrik', 'Lebar', 'Status'],
    data.widgets,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.title)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${escapeHtml(row.dashboardName ?? '—')}</td>
        <td>${bfStatus(row.type)}</td>
        <td>${escapeHtml(row.metricName ?? '—')}</td>
        <td>${formatNumber(row.width)}</td>
        <td>${bfStatus(row.isActive ? 'active' : 'inactive')}</td>
      </tr>
    `,
    'Belum ada widget',
    'Widget menampilkan metrik pada dashboard.',
  );

  scRenderTable(
    '#in-metrics-table',
    ['Metrik', 'Kategori', 'Satuan', 'Agregasi', 'Status'],
    data.metrics,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.key)}</span></td>
        <td>${bfStatus(row.category)}</td>
        <td>${escapeHtml(row.unit ?? '—')}</td>
        <td>${bfStatus(row.aggregation)}</td>
        <td>${bfStatus(row.isActive ? 'active' : 'inactive')}</td>
      </tr>
    `,
    'Belum ada metrik',
    'Definisikan metrik sebelum mencatat snapshot.',
  );

  scRenderTable(
    '#in-snapshots-table',
    ['Metrik', 'Kepemilikan', 'Periode', 'Nilai', 'Sumber'],
    data.snapshots,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.metricName ?? '—')}</span><span class="cell-sub cell-code">${escapeHtml(row.metricKey ?? '')}</span></td>
        <td>${escapeHtml(inOwner(row))}</td>
        <td class="cell-muted">${escapeHtml(row.periodDate ? formatDate(row.periodDate) : '—')}</td>
        <td>${escapeHtml(String(row.value))}${row.unit ? ` ${escapeHtml(row.unit)}` : ''}</td>
        <td class="cell-muted">${escapeHtml(row.source ?? '—')}</td>
      </tr>
    `,
    'Belum ada snapshot',
    'Snapshot menyimpan nilai metrik per periode.',
  );

  scRenderTable(
    '#in-insights-table',
    ['Insight', 'Kepemilikan', 'Keparahan', 'Status', 'Aksi'],
    data.insights,
    (row) => {
      const actions = [];
      if (state.canWriteIntelligence) {
        if (row.status === 'new') {
          actions.push(
            scButton('Tinjau', `data-in-action="insight-review" data-in-id="${escapeHtml(row.id)}"`),
          );
        }
        if (row.status !== 'actioned' && row.status !== 'dismissed') {
          actions.push(
            scButton('Tindak', `data-in-action="insight-action" data-in-id="${escapeHtml(row.id)}"`),
            scButton('Abaikan', `data-in-action="insight-dismiss" data-in-id="${escapeHtml(row.id)}"`),
          );
        }
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.title)}</span><span class="cell-sub cell-muted">${escapeHtml(row.type)}</span></td>
          <td>${escapeHtml(inOwner(row))}</td>
          <td>${bfStatus(row.severity)}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada insight',
    'Insight dihasilkan dari analisis metrik pasar.',
  );

  scRenderTable(
    '#in-reports-table',
    ['Laporan', 'Kepemilikan', 'Tipe', 'Periode', 'Status', 'Aksi'],
    data.reports,
    (row) => {
      const actions = [];
      if (state.canWriteIntelligence) {
        if (row.status !== 'archived') {
          actions.push(
            scButton('Buat', `data-in-action="report-generate" data-in-id="${escapeHtml(row.id)}"`),
            scButton('Arsip', `data-in-action="report-archive" data-in-id="${escapeHtml(row.id)}"`),
          );
        }
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.title)}</span><span class="cell-sub cell-code">${escapeHtml(row.reportNumber)}</span></td>
          <td>${escapeHtml(inOwner(row))}</td>
          <td>${bfStatus(row.reportType)}</td>
          <td class="cell-muted">${escapeHtml(row.periodStart ? formatDate(row.periodStart) : '—')} – ${escapeHtml(row.periodEnd ? formatDate(row.periodEnd) : '—')}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada laporan',
    'Laporan pasar merangkum periode tertentu.',
  );

  scRenderTable(
    '#in-benchmarks-table',
    ['Metrik', 'Kepemilikan', 'Periode', 'Nilai', 'Persentil', 'Kohort'],
    data.benchmarks,
    (row) => `
      <tr>
        <td>${escapeHtml(row.metricName ?? '—')}</td>
        <td>${escapeHtml(inOwner(row))}</td>
        <td class="cell-muted">${escapeHtml(row.periodDate ? formatDate(row.periodDate) : '—')}</td>
        <td>${escapeHtml(String(row.value))}</td>
        <td>${row.percentile ? `${escapeHtml(String(row.percentile))}%` : '—'}</td>
        <td>${escapeHtml(row.cohort ?? '—')}</td>
      </tr>
    `,
    'Belum ada benchmark',
    'Benchmark membandingkan pasar dengan kohort sejenis.',
  );

  scRenderTable(
    '#in-predictions-table',
    ['Metrik', 'Kepemilikan', 'Horizon', 'Prediksi', 'Rentang', 'Status', 'Aksi'],
    data.predictions,
    (row) => {
      const actions = [];
      if (state.canWriteIntelligence) {
        if (row.status === 'draft') {
          actions.push(
            scButton('Terbitkan', `data-in-action="prediction-publish" data-in-id="${escapeHtml(row.id)}"`),
          );
        }
        if (row.status !== 'archived') {
          actions.push(
            scButton('Arsip', `data-in-action="prediction-archive" data-in-id="${escapeHtml(row.id)}"`),
          );
        }
      }
      return `
        <tr>
          <td>${escapeHtml(row.metricName ?? '—')}</td>
          <td>${escapeHtml(inOwner(row))}</td>
          <td class="cell-muted">${escapeHtml(row.horizonDate ? formatDate(row.horizonDate) : '—')}</td>
          <td>${escapeHtml(String(row.predictedValue))}</td>
          <td class="cell-muted">${escapeHtml(String(row.lowerBound ?? '—'))} – ${escapeHtml(String(row.upperBound ?? '—'))}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada prediksi',
    'Prediksi memperkirakan nilai metrik pada periode mendatang.',
  );
}

function openInDashboardModal(data) {
  bfFormModal({
    title: 'Tambah dashboard',
    kicker: 'MKT-14 · Dashboard',
    subtitle: 'Dashboard dapat dimiliki merchant, pasar, atau bersifat global.',
    formId: 'in-dashboard-form',
    submitLabel: 'Simpan dashboard',
    fields: `
      <div class="form-field">
        <label for="in-dashboard-merchant">Merchant</label>
        <select id="in-dashboard-merchant" name="merchantId">${bfMerchantOptions(data.merchants, '')}</select>
      </div>
      <div class="form-field">
        <label for="in-dashboard-market">Pasar</label>
        <select id="in-dashboard-market" name="marketId">${bfNamedOptions(data.markets, 'name', '', 'Tanpa pasar')}</select>
      </div>
      <div class="form-field full">
        <label for="in-dashboard-name">Nama <span>*</span></label>
        <input id="in-dashboard-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field full">
        <label for="in-dashboard-description">Deskripsi</label>
        <textarea id="in-dashboard-description" name="description" rows="2"></textarea>
      </div>
      <div class="form-field">
        <label for="in-dashboard-status">Status</label>
        <select id="in-dashboard-status" name="status">${bfStatusOptions(['active', 'inactive'], 'active')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/intelligence/dashboards', {
        method: 'POST',
        body: {
          merchantId: bfOptional(raw.merchantId),
          marketId: bfOptional(raw.marketId),
          name: raw.name,
          description: bfOptional(raw.description),
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Dashboard dibuat', 'Dashboard siap diisi widget.');
      await loadIntelligence(true);
    },
  });
}

function openInWidgetModal(data) {
  bfFormModal({
    title: 'Tambah widget',
    kicker: 'MKT-14 · Widget',
    subtitle: 'Widget menampilkan metrik atau visualisasi pada dashboard.',
    formId: 'in-widget-form',
    submitLabel: 'Simpan widget',
    fields: `
      <div class="form-field full">
        <label for="in-widget-dashboard">Dashboard <span>*</span></label>
        <select id="in-widget-dashboard" name="dashboardId" required>${bfNamedOptions(data.dashboards, 'name', '', 'Pilih dashboard')}</select>
      </div>
      <div class="form-field full">
        <label for="in-widget-title">Judul <span>*</span></label>
        <input id="in-widget-title" name="title" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="in-widget-type">Tipe</label>
        <select id="in-widget-type" name="type">${bfStatusOptions(['metric', 'line_chart', 'bar_chart', 'pie_chart', 'table', 'map', 'list'], 'metric')}</select>
      </div>
      <div class="form-field">
        <label for="in-widget-metric">Metrik</label>
        <select id="in-widget-metric" name="metricId">${bfNamedOptions(data.metrics, 'name', '', 'Tanpa metrik')}</select>
      </div>
      <div class="form-field">
        <label for="in-widget-width">Lebar (1–12)</label>
        <input id="in-widget-width" name="width" type="number" min="1" max="12" value="4" />
      </div>
      <div class="form-field">
        <label for="in-widget-sort">Urutan</label>
        <input id="in-widget-sort" name="sortOrder" type="number" min="0" value="0" />
      </div>
    `,
    submit: (raw) =>
      api('/intelligence/widgets', {
        method: 'POST',
        body: {
          dashboardId: raw.dashboardId,
          title: raw.title,
          type: raw.type,
          metricId: bfOptional(raw.metricId),
          width: bfNumber(raw.width) ?? 4,
          sortOrder: bfNumber(raw.sortOrder) ?? 0,
        },
      }),
    success: async () => {
      showToast('Widget dibuat', 'Widget ditambahkan ke dashboard.');
      await loadIntelligence(true);
    },
  });
}

function openInMetricModal() {
  bfFormModal({
    title: 'Tambah metrik',
    kicker: 'MKT-15 · Metrik',
    subtitle: 'Metrik berlaku global untuk seluruh dashboard dan snapshot.',
    formId: 'in-metric-form',
    submitLabel: 'Simpan metrik',
    fields: `
      <div class="form-field">
        <label for="in-metric-key">Key <span>*</span></label>
        <input id="in-metric-key" name="key" type="text" required pattern="[a-z0-9_.]+" placeholder="occupancy_rate" />
      </div>
      <div class="form-field">
        <label for="in-metric-name">Nama <span>*</span></label>
        <input id="in-metric-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="in-metric-category">Kategori</label>
        <select id="in-metric-category" name="category">${bfStatusOptions(['occupancy', 'revenue', 'traffic', 'tenant', 'operations', 'finance', 'customer', 'other'], 'other')}</select>
      </div>
      <div class="form-field">
        <label for="in-metric-aggregation">Agregasi</label>
        <select id="in-metric-aggregation" name="aggregation">${bfStatusOptions(['sum', 'avg', 'min', 'max', 'count', 'ratio'], 'sum')}</select>
      </div>
      <div class="form-field">
        <label for="in-metric-unit">Satuan</label>
        <input id="in-metric-unit" name="unit" type="text" placeholder="%" />
      </div>
      <div class="form-field">
        <label for="in-metric-active">Status</label>
        <select id="in-metric-active" name="isActive">${bfStatusOptions(['active', 'inactive'], 'active')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/intelligence/metrics', {
        method: 'POST',
        body: {
          key: raw.key,
          name: raw.name,
          category: raw.category,
          aggregation: raw.aggregation,
          unit: bfOptional(raw.unit),
          isActive: raw.isActive === 'active',
        },
      }),
    success: async () => {
      showToast('Metrik dibuat', 'Metrik siap menampung snapshot.');
      await loadIntelligence(true);
    },
  });
}

function openInSnapshotModal(data) {
  bfFormModal({
    title: 'Tambah snapshot metrik',
    kicker: 'MKT-15 · Snapshot',
    subtitle: 'Snapshot menyimpan nilai metrik untuk satu periode.',
    formId: 'in-snapshot-form',
    submitLabel: 'Simpan snapshot',
    fields: `
      <div class="form-field full">
        <label for="in-snapshot-metric">Metrik <span>*</span></label>
        <select id="in-snapshot-metric" name="metricId" required>${bfNamedOptions(data.metrics, 'name', '', 'Pilih metrik')}</select>
      </div>
      <div class="form-field">
        <label for="in-snapshot-merchant">Merchant</label>
        <select id="in-snapshot-merchant" name="merchantId">${bfMerchantOptions(data.merchants, '')}</select>
      </div>
      <div class="form-field">
        <label for="in-snapshot-market">Pasar</label>
        <select id="in-snapshot-market" name="marketId">${bfNamedOptions(data.markets, 'name', '', 'Tanpa pasar')}</select>
      </div>
      <div class="form-field">
        <label for="in-snapshot-period">Periode <span>*</span></label>
        <input id="in-snapshot-period" name="periodDate" type="date" required />
      </div>
      <div class="form-field">
        <label for="in-snapshot-value">Nilai <span>*</span></label>
        <input id="in-snapshot-value" name="value" type="number" step="0.0001" required />
      </div>
      <div class="form-field">
        <label for="in-snapshot-source">Sumber</label>
        <input id="in-snapshot-source" name="source" type="text" value="manual" />
      </div>
    `,
    submit: (raw) =>
      api('/intelligence/snapshots', {
        method: 'POST',
        body: {
          metricId: raw.metricId,
          merchantId: bfOptional(raw.merchantId),
          marketId: bfOptional(raw.marketId),
          periodDate: raw.periodDate,
          value: raw.value,
          source: raw.source || 'manual',
        },
      }),
    success: async () => {
      showToast('Snapshot dibuat', 'Nilai metrik tersimpan.');
      await loadIntelligence(true);
    },
  });
}

function openInInsightModal(data) {
  bfFormModal({
    title: 'Tambah insight',
    kicker: 'MKT-15 · Insight',
    subtitle: 'Insight merangkum temuan dan rekomendasi tindakan.',
    formId: 'in-insight-form',
    submitLabel: 'Simpan insight',
    fields: `
      <div class="form-field">
        <label for="in-insight-merchant">Merchant</label>
        <select id="in-insight-merchant" name="merchantId">${bfMerchantOptions(data.merchants, '')}</select>
      </div>
      <div class="form-field">
        <label for="in-insight-market">Pasar</label>
        <select id="in-insight-market" name="marketId">${bfNamedOptions(data.markets, 'name', '', 'Tanpa pasar')}</select>
      </div>
      <div class="form-field">
        <label for="in-insight-type">Tipe</label>
        <select id="in-insight-type" name="type">${bfStatusOptions(['occupancy', 'revenue', 'traffic', 'tenant', 'trend', 'anomaly', 'benchmark'], 'trend')}</select>
      </div>
      <div class="form-field">
        <label for="in-insight-severity">Keparahan</label>
        <select id="in-insight-severity" name="severity">${bfStatusOptions(['info', 'low', 'medium', 'high', 'critical'], 'info')}</select>
      </div>
      <div class="form-field full">
        <label for="in-insight-title">Judul <span>*</span></label>
        <input id="in-insight-title" name="title" type="text" required minlength="2" />
      </div>
      <div class="form-field full">
        <label for="in-insight-summary">Ringkasan</label>
        <textarea id="in-insight-summary" name="summary" rows="2"></textarea>
      </div>
      <div class="form-field full">
        <label for="in-insight-recommendation">Rekomendasi</label>
        <textarea id="in-insight-recommendation" name="recommendation" rows="2"></textarea>
      </div>
      <div class="form-field">
        <label for="in-insight-start">Periode mulai</label>
        <input id="in-insight-start" name="periodStart" type="date" />
      </div>
      <div class="form-field">
        <label for="in-insight-end">Periode akhir</label>
        <input id="in-insight-end" name="periodEnd" type="date" />
      </div>
      <div class="form-field">
        <label for="in-insight-confidence">Keyakinan (%)</label>
        <input id="in-insight-confidence" name="confidence" type="number" min="0" max="100" step="0.01" />
      </div>
    `,
    submit: (raw) =>
      api('/intelligence/insights', {
        method: 'POST',
        body: {
          merchantId: bfOptional(raw.merchantId),
          marketId: bfOptional(raw.marketId),
          type: raw.type,
          severity: raw.severity,
          title: raw.title,
          summary: bfOptional(raw.summary),
          recommendation: bfOptional(raw.recommendation),
          periodStart: bfOptional(raw.periodStart),
          periodEnd: bfOptional(raw.periodEnd),
          confidence: bfOptional(raw.confidence),
        },
      }),
    success: async () => {
      showToast('Insight dibuat', 'Insight masuk daftar tinjauan.');
      await loadIntelligence(true);
    },
  });
}

function openInReportModal(data) {
  bfFormModal({
    title: 'Tambah laporan pasar',
    kicker: 'MKT-15 · Laporan',
    subtitle: 'Laporan dapat dibuat untuk merchant, pasar, atau global.',
    formId: 'in-report-form',
    submitLabel: 'Simpan laporan',
    fields: `
      <div class="form-field">
        <label for="in-report-merchant">Merchant</label>
        <select id="in-report-merchant" name="merchantId">${bfMerchantOptions(data.merchants, '')}</select>
      </div>
      <div class="form-field">
        <label for="in-report-market">Pasar</label>
        <select id="in-report-market" name="marketId">${bfNamedOptions(data.markets, 'name', '', 'Tanpa pasar')}</select>
      </div>
      <div class="form-field full">
        <label for="in-report-title">Judul <span>*</span></label>
        <input id="in-report-title" name="title" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="in-report-type">Tipe</label>
        <select id="in-report-type" name="reportType">${bfStatusOptions(['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'custom'], 'monthly')}</select>
      </div>
      <div class="form-field">
        <label for="in-report-status">Status</label>
        <select id="in-report-status" name="status">${bfStatusOptions(['draft', 'generating', 'ready'], 'draft')}</select>
      </div>
      <div class="form-field">
        <label for="in-report-start">Periode mulai</label>
        <input id="in-report-start" name="periodStart" type="date" />
      </div>
      <div class="form-field">
        <label for="in-report-end">Periode akhir</label>
        <input id="in-report-end" name="periodEnd" type="date" />
      </div>
    `,
    submit: (raw) =>
      api('/intelligence/reports', {
        method: 'POST',
        body: {
          merchantId: bfOptional(raw.merchantId),
          marketId: bfOptional(raw.marketId),
          title: raw.title,
          reportType: raw.reportType,
          status: raw.status,
          periodStart: bfOptional(raw.periodStart),
          periodEnd: bfOptional(raw.periodEnd),
        },
      }),
    success: async () => {
      showToast('Laporan dibuat', 'Laporan siap dibuatkan ringkasan.');
      await loadIntelligence(true);
    },
  });
}

function openInBenchmarkModal(data) {
  bfFormModal({
    title: 'Tambah benchmark',
    kicker: 'MKT-15 · Benchmark',
    subtitle: 'Bandingkan nilai metrik pasar terhadap kohort sejenis.',
    formId: 'in-benchmark-form',
    submitLabel: 'Simpan benchmark',
    fields: `
      <div class="form-field full">
        <label for="in-benchmark-metric">Metrik <span>*</span></label>
        <select id="in-benchmark-metric" name="metricId" required>${bfNamedOptions(data.metrics, 'name', '', 'Pilih metrik')}</select>
      </div>
      <div class="form-field">
        <label for="in-benchmark-merchant">Merchant</label>
        <select id="in-benchmark-merchant" name="merchantId">${bfMerchantOptions(data.merchants, '')}</select>
      </div>
      <div class="form-field">
        <label for="in-benchmark-market">Pasar</label>
        <select id="in-benchmark-market" name="marketId">${bfNamedOptions(data.markets, 'name', '', 'Tanpa pasar')}</select>
      </div>
      <div class="form-field">
        <label for="in-benchmark-period">Periode <span>*</span></label>
        <input id="in-benchmark-period" name="periodDate" type="date" required />
      </div>
      <div class="form-field">
        <label for="in-benchmark-value">Nilai <span>*</span></label>
        <input id="in-benchmark-value" name="value" type="number" step="0.0001" required />
      </div>
      <div class="form-field">
        <label for="in-benchmark-percentile">Persentil</label>
        <input id="in-benchmark-percentile" name="percentile" type="number" min="0" max="100" step="0.01" />
      </div>
      <div class="form-field">
        <label for="in-benchmark-cohort">Kohort</label>
        <input id="in-benchmark-cohort" name="cohort" type="text" placeholder="pasar_tradisional" />
      </div>
    `,
    submit: (raw) =>
      api('/intelligence/benchmarks', {
        method: 'POST',
        body: {
          metricId: raw.metricId,
          merchantId: bfOptional(raw.merchantId),
          marketId: bfOptional(raw.marketId),
          periodDate: raw.periodDate,
          value: raw.value,
          percentile: bfOptional(raw.percentile),
          cohort: bfOptional(raw.cohort),
        },
      }),
    success: async () => {
      showToast('Benchmark dibuat', 'Data benchmark tersimpan.');
      await loadIntelligence(true);
    },
  });
}

function openInPredictionModal(data) {
  bfFormModal({
    title: 'Tambah prediksi metrik',
    kicker: 'MKT-15 · Prediksi',
    subtitle: 'Prediksi menyimpan nilai perkiraan beserta rentang keyakinan.',
    formId: 'in-prediction-form',
    submitLabel: 'Simpan prediksi',
    fields: `
      <div class="form-field full">
        <label for="in-prediction-metric">Metrik <span>*</span></label>
        <select id="in-prediction-metric" name="metricId" required>${bfNamedOptions(data.metrics, 'name', '', 'Pilih metrik')}</select>
      </div>
      <div class="form-field">
        <label for="in-prediction-merchant">Merchant</label>
        <select id="in-prediction-merchant" name="merchantId">${bfMerchantOptions(data.merchants, '')}</select>
      </div>
      <div class="form-field">
        <label for="in-prediction-market">Pasar</label>
        <select id="in-prediction-market" name="marketId">${bfNamedOptions(data.markets, 'name', '', 'Tanpa pasar')}</select>
      </div>
      <div class="form-field">
        <label for="in-prediction-horizon">Horizon <span>*</span></label>
        <input id="in-prediction-horizon" name="horizonDate" type="date" required />
      </div>
      <div class="form-field">
        <label for="in-prediction-value">Nilai prediksi <span>*</span></label>
        <input id="in-prediction-value" name="predictedValue" type="number" step="0.0001" required />
      </div>
      <div class="form-field">
        <label for="in-prediction-lower">Batas bawah</label>
        <input id="in-prediction-lower" name="lowerBound" type="number" step="0.0001" />
      </div>
      <div class="form-field">
        <label for="in-prediction-upper">Batas atas</label>
        <input id="in-prediction-upper" name="upperBound" type="number" step="0.0001" />
      </div>
      <div class="form-field">
        <label for="in-prediction-model">Model</label>
        <input id="in-prediction-model" name="model" type="text" value="manual" />
      </div>
      <div class="form-field">
        <label for="in-prediction-confidence">Keyakinan (%)</label>
        <input id="in-prediction-confidence" name="confidence" type="number" min="0" max="100" step="0.01" />
      </div>
    `,
    submit: (raw) =>
      api('/intelligence/predictions', {
        method: 'POST',
        body: {
          metricId: raw.metricId,
          merchantId: bfOptional(raw.merchantId),
          marketId: bfOptional(raw.marketId),
          horizonDate: raw.horizonDate,
          predictedValue: raw.predictedValue,
          lowerBound: bfOptional(raw.lowerBound),
          upperBound: bfOptional(raw.upperBound),
          model: raw.model || 'manual',
          confidence: bfOptional(raw.confidence),
        },
      }),
    success: async () => {
      showToast('Prediksi dibuat', 'Prediksi metrik tersimpan.');
      await loadIntelligence(true);
    },
  });
}

async function inRunAction(action, id) {
  try {
    if (action.startsWith('insight-')) {
      const map = {
        'insight-review': 'review',
        'insight-action': 'action',
        'insight-dismiss': 'dismiss',
      };
      await api(`/intelligence/insights/${id}/${map[action]}`, { method: 'POST', body: {} });
      showToast('Insight diperbarui', 'Status insight berubah.');
    } else if (action === 'report-generate') {
      await api(`/intelligence/reports/${id}/generate`, { method: 'POST', body: {} });
      showToast('Laporan dibuat', 'Ringkasan laporan siap.');
    } else if (action === 'report-archive') {
      await api(`/intelligence/reports/${id}/archive`, { method: 'POST', body: {} });
      showToast('Laporan diarsipkan', 'Laporan tidak aktif lagi.');
    } else if (action === 'prediction-publish') {
      await api(`/intelligence/predictions/${id}/publish`, { method: 'POST', body: {} });
      showToast('Prediksi diterbitkan', 'Prediksi tersedia untuk pengguna.');
    } else if (action === 'prediction-archive') {
      await api(`/intelligence/predictions/${id}/archive`, { method: 'POST', body: {} });
      showToast('Prediksi diarsipkan', 'Prediksi tidak aktif lagi.');
    }
    await loadIntelligence(true);
  } catch (error) {
    showToast('Aksi gagal', error.message, 'error');
  }
}

/* ---------------------------- Lintas merchant -------------------------- */

const CC_TABLES = [
  '#cc-bundles-table',
  '#cc-bundle-items-table',
  '#cc-bundle-orders-table',
  '#cc-programs-table',
  '#cc-affiliates-table',
  '#cc-enrollments-table',
  '#cc-links-table',
  '#cc-conversions-table',
  '#cc-payouts-table',
];

async function loadCrossCommerce(force = false) {
  const sequence = ++state.sequences.crossCommerce;
  if (!force && state.crossCommerce) {
    renderCrossCommerce();
    return;
  }
  for (const selector of CC_TABLES) {
    const host = $(selector);
    if (host) host.innerHTML = tableLoading(2);
  }
  try {
    const results = await Promise.all([
      api('/cross-commerce/bundles?limit=100'),
      api('/cross-commerce/bundle-items?limit=100'),
      api('/cross-commerce/bundle-orders?limit=100'),
      api('/cross-commerce/programs?limit=100'),
      api('/cross-commerce/affiliates?limit=100'),
      api('/cross-commerce/enrollments?limit=100'),
      api('/cross-commerce/links?limit=100'),
      api('/cross-commerce/conversions?limit=100'),
      api('/cross-commerce/payouts?limit=100'),
      api('/merchants?limit=100'),
    ]);
    if (sequence !== state.sequences.crossCommerce) return;
    state.crossCommerce = {
      bundles: results[0].data ?? [],
      bundleItems: results[1].data ?? [],
      bundleOrders: results[2].data ?? [],
      programs: results[3].data ?? [],
      affiliates: results[4].data ?? [],
      enrollments: results[5].data ?? [],
      links: results[6].data ?? [],
      conversions: results[7].data ?? [],
      payouts: results[8].data ?? [],
      merchants: results[9].data ?? [],
    };
    renderCrossCommerce();
  } catch (error) {
    if (sequence !== state.sequences.crossCommerce) return;
    for (const selector of CC_TABLES) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-cc-retry');
    }
    showToast('Gagal memuat afiliasi', error.message, 'error');
  }
}

function renderCrossCommerce() {
  const data = state.crossCommerce;
  if (!data) return;
  const activeBundles = data.bundles.filter((row) => row.status === 'active').length;
  const activePrograms = data.programs.filter((row) => row.status === 'active').length;
  const pendingConversions = data.conversions.filter((row) => row.status === 'pending').length;
  const requestedPayouts = data.payouts.filter((row) => row.status === 'requested').length;

  scSetText('#cc-stat-bundles', formatNumber(activeBundles));
  scSetText('#cc-stat-programs', formatNumber(activePrograms));
  scSetText('#cc-stat-conversions', formatNumber(pendingConversions));
  scSetText('#cc-stat-payouts', formatNumber(requestedPayouts));
  scSetBadge('#cc-bundle-count', data.bundles.length, 'bundel');
  scSetBadge('#cc-bundle-item-count', data.bundleItems.length, 'item');
  scSetBadge('#cc-bundle-order-count', data.bundleOrders.length, 'pesanan');
  scSetBadge('#cc-program-count', data.programs.length, 'program');
  scSetBadge('#cc-affiliate-count', data.affiliates.length, 'afiliasi');
  scSetBadge('#cc-enrollment-count', data.enrollments.length, 'pendaftaran');
  scSetBadge('#cc-link-count', data.links.length, 'tautan');
  scSetBadge('#cc-conversion-count', data.conversions.length, 'konversi');
  scSetBadge('#cc-payout-count', data.payouts.length, 'pembayaran');

  scRenderTable(
    '#cc-bundles-table',
    ['Bundel', 'Kurator', 'Harga', 'Periode', 'Status'],
    data.bundles,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${escapeHtml(row.curatorName ?? 'Global')}</td>
        <td>${bfMoney(row.price, row.currency)}</td>
        <td class="cell-muted">${escapeHtml(row.startsAt ? formatDate(row.startsAt) : '—')} – ${escapeHtml(row.endsAt ? formatDate(row.endsAt) : '—')}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada bundel lintas merchant',
    'Bundel menggabungkan produk dari beberapa merchant.',
  );

  scRenderTable(
    '#cc-bundle-items-table',
    ['Item', 'Bundel', 'Merchant', 'Qty', 'Harga'],
    data.bundleItems,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span></td>
        <td>${escapeHtml(row.bundleName ?? '—')}</td>
        <td>${escapeHtml(row.merchantName ?? '—')}</td>
        <td>${escapeHtml(String(row.quantity))}</td>
        <td>${bfMoney(row.unitPrice)}</td>
      </tr>
    `,
    'Belum ada item bundel',
    'Tambahkan produk merchant ke dalam bundel.',
  );

  scRenderTable(
    '#cc-bundle-orders-table',
    ['Pesanan', 'Bundel', 'Pelanggan', 'Total', 'Status', 'Aksi'],
    data.bundleOrders,
    (row) => {
      const actions = [];
      if (state.canWriteCrossCommerce) {
        if (row.status === 'pending') {
          actions.push(
            scButton('Konfirmasi', `data-cc-action="order-confirm" data-cc-id="${escapeHtml(row.id)}"`),
          );
        }
        if (row.status === 'confirmed') {
          actions.push(
            scButton('Proses', `data-cc-action="order-process" data-cc-id="${escapeHtml(row.id)}"`),
          );
        }
        if (['confirmed', 'processing'].includes(row.status)) {
          actions.push(
            scButton('Selesai', `data-cc-action="order-complete" data-cc-id="${escapeHtml(row.id)}"`),
          );
        }
        if (['pending', 'confirmed', 'processing'].includes(row.status)) {
          actions.push(
            scButton('Batal', `data-cc-action="order-cancel" data-cc-id="${escapeHtml(row.id)}"`),
          );
        }
      }
      return `
        <tr>
          <td><span class="cell-main cell-code">${escapeHtml(row.orderNumber)}</span><span class="cell-sub cell-muted">${escapeHtml(formatDateTime(row.createdAt))}</span></td>
          <td>${escapeHtml(row.bundleName ?? '—')}</td>
          <td><span class="cell-main">${escapeHtml(row.customerName)}</span><span class="cell-sub cell-muted">${escapeHtml(row.customerEmail ?? row.customerPhone ?? '')}</span></td>
          <td>${bfMoney(row.total, row.currency)}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada pesanan bundel',
    'Pesanan bundel mencatat pembelian lintas merchant.',
  );

  scRenderTable(
    '#cc-programs-table',
    ['Program', 'Merchant', 'Komisi', 'Cookie', 'Status'],
    data.programs,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${escapeHtml(row.merchantName ?? '—')}</td>
        <td>${bfStatus(row.commissionType)} · ${escapeHtml(String(row.commissionRate))}% / ${bfMoney(row.fixedCommission)}</td>
        <td>${formatNumber(row.cookieDays)} hari</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada program afiliasi',
    'Program menentukan komisi dan masa cookie afiliasi.',
  );

  scRenderTable(
    '#cc-affiliates-table',
    ['Afiliasi', 'Tipe', 'Kontak', 'Status'],
    data.affiliates,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${bfStatus(row.type)}</td>
        <td><span class="cell-main">${escapeHtml(row.email ?? '—')}</span><span class="cell-sub cell-muted">${escapeHtml(row.phone ?? '')}</span></td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada afiliasi',
    'Daftarkan kreator atau mitra pemasaran.',
  );

  scRenderTable(
    '#cc-enrollments-table',
    ['Afiliasi', 'Program', 'Merchant', 'Status', 'Aksi'],
    data.enrollments,
    (row) => {
      const actions = [];
      if (state.canWriteCrossCommerce) {
        if (row.status === 'pending') {
          actions.push(
            scButton('Setujui', `data-cc-action="enrollment-approve" data-cc-id="${escapeHtml(row.id)}"`),
            scButton('Tolak', `data-cc-action="enrollment-reject" data-cc-id="${escapeHtml(row.id)}"`),
          );
        }
        if (row.status === 'approved') {
          actions.push(
            scButton('Nonaktifkan', `data-cc-action="enrollment-deactivate" data-cc-id="${escapeHtml(row.id)}"`),
          );
        }
      }
      return `
        <tr>
          <td><span class="cell-main">${escapeHtml(row.affiliateName ?? '—')}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
          <td>${escapeHtml(row.programName ?? '—')}</td>
          <td>${escapeHtml(row.merchantName ?? '—')}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada pendaftaran afiliasi',
    'Afiliasi mendaftar ke program sebelum membuat tautan.',
  );

  scRenderTable(
    '#cc-links-table',
    ['Tautan', 'Afiliasi', 'Program', 'Target', 'Klik', 'Konversi', 'Status'],
    data.links,
    (row) => `
      <tr>
        <td><span class="cell-main cell-code">${escapeHtml(row.code)}</span><span class="cell-sub cell-muted">${escapeHtml(row.url ?? '')}</span></td>
        <td>${escapeHtml(row.affiliateName ?? '—')}</td>
        <td>${escapeHtml(row.programName ?? '—')}</td>
        <td>${bfStatus(row.targetType)}</td>
        <td>${formatNumber(row.clickCount)}</td>
        <td>${formatNumber(row.conversionCount)}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada tautan afiliasi',
    'Tautan melacak klik dan konversi afiliasi.',
  );

  scRenderTable(
    '#cc-conversions-table',
    ['Afiliasi', 'Program', 'Nilai order', 'Komisi', 'Status', 'Aksi'],
    data.conversions,
    (row) => {
      const actions = [];
      if (state.canWriteCrossCommerce) {
        if (row.status === 'pending') {
          actions.push(
            scButton('Setujui', `data-cc-action="conversion-approve" data-cc-id="${escapeHtml(row.id)}"`),
            scButton('Tolak', `data-cc-action="conversion-reject" data-cc-id="${escapeHtml(row.id)}"`),
          );
        }
        if (row.status === 'approved') {
          actions.push(
            scButton('Bayar', `data-cc-action="conversion-pay" data-cc-id="${escapeHtml(row.id)}"`),
          );
        }
      }
      return `
        <tr>
          <td>${escapeHtml(row.affiliateName ?? '—')}</td>
          <td>${escapeHtml(row.programName ?? '—')}</td>
          <td>${bfMoney(row.orderAmount, row.currency)}</td>
          <td>${bfMoney(row.commissionAmount, row.currency)}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada konversi',
    'Konversi mencatat penjualan yang berasal dari tautan afiliasi.',
  );

  scRenderTable(
    '#cc-payouts-table',
    ['Pembayaran', 'Afiliasi', 'Merchant', 'Nominal', 'Status', 'Aksi'],
    data.payouts,
    (row) => {
      const actions = [];
      if (state.canWriteCrossCommerce) {
        if (row.status === 'requested') {
          actions.push(
            scButton('Proses', `data-cc-action="payout-process" data-cc-id="${escapeHtml(row.id)}"`),
          );
        }
        if (['requested', 'processing'].includes(row.status)) {
          actions.push(
            scButton('Bayar', `data-cc-action="payout-pay" data-cc-id="${escapeHtml(row.id)}"`),
            scButton('Tolak', `data-cc-action="payout-reject" data-cc-id="${escapeHtml(row.id)}"`),
          );
        }
      }
      return `
        <tr>
          <td><span class="cell-main cell-code">${escapeHtml(row.payoutNumber)}</span></td>
          <td>${escapeHtml(row.affiliateName ?? '—')}</td>
          <td>${escapeHtml(row.merchantName ?? '—')}</td>
          <td>${bfMoney(row.amount, row.currency)}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada pembayaran komisi',
    'Pembayaran komisi menyelesaikan konversi yang disetujui.',
  );
}

function openCcBundleModal(data) {
  bfFormModal({
    title: 'Tambah bundel',
    kicker: 'MKT-16 · Bundel',
    subtitle: 'Bundel dapat dikurasi merchant atau platform.',
    formId: 'cc-bundle-form',
    submitLabel: 'Simpan bundel',
    fields: `
      <div class="form-field full">
        <label for="cc-bundle-curator">Kurator</label>
        <select id="cc-bundle-curator" name="curatorMerchantId">${bfMerchantOptions(data.merchants, '')}</select>
        <small class="form-hint">Kosongkan untuk bundel global (admin).</small>
      </div>
      <div class="form-field">
        <label for="cc-bundle-name">Nama <span>*</span></label>
        <input id="cc-bundle-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="cc-bundle-price">Harga</label>
        <input id="cc-bundle-price" name="price" type="number" min="0" step="0.01" value="0" />
      </div>
      <div class="form-field full">
        <label for="cc-bundle-description">Deskripsi</label>
        <textarea id="cc-bundle-description" name="description" rows="2"></textarea>
      </div>
      <div class="form-field">
        <label for="cc-bundle-status">Status</label>
        <select id="cc-bundle-status" name="status">${bfStatusOptions(['draft', 'active', 'paused', 'archived'], 'draft')}</select>
      </div>
      <div class="form-field">
        <label for="cc-bundle-start">Mulai</label>
        <input id="cc-bundle-start" name="startsAt" type="datetime-local" />
      </div>
      <div class="form-field">
        <label for="cc-bundle-end">Berakhir</label>
        <input id="cc-bundle-end" name="endsAt" type="datetime-local" />
      </div>
    `,
    submit: (raw) =>
      api('/cross-commerce/bundles', {
        method: 'POST',
        body: {
          curatorMerchantId: bfOptional(raw.curatorMerchantId),
          name: raw.name,
          price: bfOptional(raw.price) ?? '0',
          description: bfOptional(raw.description),
          status: raw.status,
          startsAt: bfOptional(raw.startsAt),
          endsAt: bfOptional(raw.endsAt),
        },
      }),
    success: async () => {
      showToast('Bundel dibuat', 'Bundel siap diisi item.');
      await loadCrossCommerce(true);
    },
  });
}

function openCcBundleItemModal(data) {
  bfFormModal({
    title: 'Tambah item bundel',
    kicker: 'MKT-16 · Item bundel',
    subtitle: 'Item dapat berasal dari merchant mana pun dalam bundel.',
    formId: 'cc-bundle-item-form',
    submitLabel: 'Simpan item',
    fields: `
      <div class="form-field full">
        <label for="cc-bundle-item-bundle">Bundel <span>*</span></label>
        <select id="cc-bundle-item-bundle" name="bundleId" required>${bfNamedOptions(data.bundles, 'name', '', 'Pilih bundel')}</select>
      </div>
      <div class="form-field">
        <label for="cc-bundle-item-merchant">Merchant <span>*</span></label>
        <select id="cc-bundle-item-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants, '')}</select>
      </div>
      <div class="form-field">
        <label for="cc-bundle-item-name">Nama item <span>*</span></label>
        <input id="cc-bundle-item-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="cc-bundle-item-qty">Kuantitas</label>
        <input id="cc-bundle-item-qty" name="quantity" type="number" min="0.001" step="0.001" value="1" />
      </div>
      <div class="form-field">
        <label for="cc-bundle-item-price">Harga satuan</label>
        <input id="cc-bundle-item-price" name="unitPrice" type="number" min="0" step="0.01" value="0" />
      </div>
    `,
    submit: (raw) =>
      api('/cross-commerce/bundle-items', {
        method: 'POST',
        body: {
          bundleId: raw.bundleId,
          merchantId: raw.merchantId,
          name: raw.name,
          quantity: bfOptional(raw.quantity) ?? '1',
          unitPrice: bfOptional(raw.unitPrice) ?? '0',
        },
      }),
    success: async () => {
      showToast('Item bundel dibuat', 'Item ditambahkan ke bundel.');
      await loadCrossCommerce(true);
    },
  });
}

function openCcBundleOrderModal(data) {
  const activeBundles = data.bundles.filter((row) => row.status === 'active');
  bfFormModal({
    title: 'Buat pesanan bundel',
    kicker: 'MKT-16 · Pesanan bundel',
    subtitle: 'Pesanan hanya untuk bundel aktif.',
    formId: 'cc-bundle-order-form',
    submitLabel: 'Simpan pesanan',
    fields: `
      <div class="form-field full">
        <label for="cc-order-bundle">Bundel <span>*</span></label>
        <select id="cc-order-bundle" name="bundleId" required>${bfNamedOptions(activeBundles, 'name', '', 'Pilih bundel')}</select>
      </div>
      <div class="form-field">
        <label for="cc-order-name">Nama pelanggan <span>*</span></label>
        <input id="cc-order-name" name="customerName" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="cc-order-email">Email</label>
        <input id="cc-order-email" name="customerEmail" type="email" />
      </div>
      <div class="form-field">
        <label for="cc-order-phone">Telepon</label>
        <input id="cc-order-phone" name="customerPhone" type="text" />
      </div>
      <div class="form-field">
        <label for="cc-order-qty">Kuantitas</label>
        <input id="cc-order-qty" name="quantity" type="number" min="1" value="1" />
      </div>
      <div class="form-field">
        <label for="cc-order-price">Harga satuan</label>
        <input id="cc-order-price" name="unitPrice" type="number" min="0" step="0.01" />
        <small class="form-hint">Kosongkan untuk harga bundel.</small>
      </div>
      <div class="form-field full">
        <label for="cc-order-address">Alamat kirim</label>
        <textarea id="cc-order-address" name="shippingAddress" rows="2"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/cross-commerce/bundle-orders', {
        method: 'POST',
        body: {
          bundleId: raw.bundleId,
          customerName: raw.customerName,
          customerEmail: bfOptional(raw.customerEmail),
          customerPhone: bfOptional(raw.customerPhone),
          quantity: bfNumber(raw.quantity) ?? 1,
          unitPrice: bfOptional(raw.unitPrice),
          shippingAddress: bfOptional(raw.shippingAddress),
        },
      }),
    success: async () => {
      showToast('Pesanan dibuat', 'Pesanan bundel tersimpan.');
      await loadCrossCommerce(true);
    },
  });
}

function openCcProgramModal(data) {
  bfFormModal({
    title: 'Tambah program afiliasi',
    kicker: 'MKT-16 · Program',
    subtitle: 'Tentukan komisi persentase, tetap, atau bertingkat.',
    formId: 'cc-program-form',
    submitLabel: 'Simpan program',
    fields: `
      <div class="form-field full">
        <label for="cc-program-merchant">Merchant <span>*</span></label>
        <select id="cc-program-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants, '')}</select>
      </div>
      <div class="form-field full">
        <label for="cc-program-name">Nama <span>*</span></label>
        <input id="cc-program-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="cc-program-type">Tipe komisi</label>
        <select id="cc-program-type" name="commissionType">${bfStatusOptions(['percentage', 'fixed', 'tiered'], 'percentage')}</select>
      </div>
      <div class="form-field">
        <label for="cc-program-rate">Rate (%)</label>
        <input id="cc-program-rate" name="commissionRate" type="number" min="0" max="100" step="0.01" value="5" />
      </div>
      <div class="form-field">
        <label for="cc-program-fixed">Komisi tetap</label>
        <input id="cc-program-fixed" name="fixedCommission" type="number" min="0" step="0.01" value="0" />
      </div>
      <div class="form-field">
        <label for="cc-program-cookie">Cookie (hari)</label>
        <input id="cc-program-cookie" name="cookieDays" type="number" min="1" value="30" />
      </div>
      <div class="form-field">
        <label for="cc-program-min">Minimal payout</label>
        <input id="cc-program-min" name="minPayout" type="number" min="0" step="0.01" value="0" />
      </div>
      <div class="form-field">
        <label for="cc-program-status">Status</label>
        <select id="cc-program-status" name="status">${bfStatusOptions(['draft', 'active', 'paused', 'ended'], 'draft')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/cross-commerce/programs', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          name: raw.name,
          commissionType: raw.commissionType,
          commissionRate: bfOptional(raw.commissionRate) ?? '0',
          fixedCommission: bfOptional(raw.fixedCommission) ?? '0',
          cookieDays: bfNumber(raw.cookieDays) ?? 30,
          minPayout: bfOptional(raw.minPayout) ?? '0',
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Program dibuat', 'Program afiliasi tersimpan.');
      await loadCrossCommerce(true);
    },
  });
}

function openCcAffiliateModal() {
  bfFormModal({
    title: 'Tambah afiliasi',
    kicker: 'MKT-16 · Afiliasi',
    subtitle: 'Afiliasi dapat berupa individu, usaha, kreator, atau mitra.',
    formId: 'cc-affiliate-form',
    submitLabel: 'Simpan afiliasi',
    fields: `
      <div class="form-field">
        <label for="cc-affiliate-name">Nama <span>*</span></label>
        <input id="cc-affiliate-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="cc-affiliate-type">Tipe</label>
        <select id="cc-affiliate-type" name="type">${bfStatusOptions(['individual', 'business', 'creator', 'partner'], 'individual')}</select>
      </div>
      <div class="form-field">
        <label for="cc-affiliate-email">Email</label>
        <input id="cc-affiliate-email" name="email" type="email" />
      </div>
      <div class="form-field">
        <label for="cc-affiliate-phone">Telepon</label>
        <input id="cc-affiliate-phone" name="phone" type="text" />
      </div>
      <div class="form-field">
        <label for="cc-affiliate-method">Metode payout</label>
        <input id="cc-affiliate-method" name="payoutMethod" type="text" placeholder="bank_transfer" />
      </div>
      <div class="form-field">
        <label for="cc-affiliate-status">Status</label>
        <select id="cc-affiliate-status" name="status">${bfStatusOptions(['pending', 'active', 'suspended', 'rejected'], 'pending')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/cross-commerce/affiliates', {
        method: 'POST',
        body: {
          name: raw.name,
          type: raw.type,
          email: bfOptional(raw.email),
          phone: bfOptional(raw.phone),
          payoutMethod: bfOptional(raw.payoutMethod),
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Afiliasi dibuat', 'Afiliasi siap mendaftar program.');
      await loadCrossCommerce(true);
    },
  });
}

function openCcEnrollmentModal(data) {
  bfFormModal({
    title: 'Daftarkan afiliasi',
    kicker: 'MKT-16 · Pendaftaran',
    subtitle: 'Afiliasi harus disetujui sebelum membuat tautan.',
    formId: 'cc-enrollment-form',
    submitLabel: 'Simpan pendaftaran',
    fields: `
      <div class="form-field full">
        <label for="cc-enrollment-merchant">Merchant <span>*</span></label>
        <select id="cc-enrollment-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants, '')}</select>
      </div>
      <div class="form-field">
        <label for="cc-enrollment-program">Program <span>*</span></label>
        <select id="cc-enrollment-program" name="programId" required>${bfNamedOptions(data.programs, 'name', '', 'Pilih program')}</select>
      </div>
      <div class="form-field">
        <label for="cc-enrollment-affiliate">Afiliasi <span>*</span></label>
        <select id="cc-enrollment-affiliate" name="affiliateId" required>${bfNamedOptions(data.affiliates, 'name', '', 'Pilih afiliasi')}</select>
      </div>
      <div class="form-field">
        <label for="cc-enrollment-status">Status</label>
        <select id="cc-enrollment-status" name="status">${bfStatusOptions(['pending', 'approved'], 'pending')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/cross-commerce/enrollments', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          programId: raw.programId,
          affiliateId: raw.affiliateId,
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Pendaftaran dibuat', 'Afiliasi terdaftar pada program.');
      await loadCrossCommerce(true);
    },
  });
}

function openCcLinkModal(data) {
  const approved = data.enrollments.filter((row) => row.status === 'approved');
  bfFormModal({
    title: 'Tambah tautan afiliasi',
    kicker: 'MKT-16 · Tautan',
    subtitle: 'Tautan hanya untuk pendaftaran yang sudah disetujui.',
    formId: 'cc-link-form',
    submitLabel: 'Simpan tautan',
    fields: `
      <div class="form-field full">
        <label for="cc-link-enrollment">Pendaftaran <span>*</span></label>
        <select id="cc-link-enrollment" name="enrollmentId" required>${bfNamedOptions(approved, 'code', '', 'Pilih pendaftaran')}</select>
      </div>
      <div class="form-field">
        <label for="cc-link-target-type">Target</label>
        <select id="cc-link-target-type" name="targetType">${bfStatusOptions(['product', 'storefront', 'bundle', 'merchant'], 'product')}</select>
      </div>
      <div class="form-field">
        <label for="cc-link-target-id">ID target</label>
        <input id="cc-link-target-id" name="targetId" type="text" placeholder="UUID target (opsional)" />
      </div>
      <div class="form-field full">
        <label for="cc-link-url">URL</label>
        <input id="cc-link-url" name="url" type="url" placeholder="https://..." />
      </div>
      <div class="form-field">
        <label for="cc-link-status">Status</label>
        <select id="cc-link-status" name="status">${bfStatusOptions(['active', 'inactive'], 'active')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/cross-commerce/links', {
        method: 'POST',
        body: {
          enrollmentId: raw.enrollmentId,
          targetType: raw.targetType,
          targetId: bfOptional(raw.targetId),
          url: bfOptional(raw.url),
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Tautan dibuat', 'Tautan afiliasi siap dibagikan.');
      await loadCrossCommerce(true);
    },
  });
}

function openCcConversionModal(data) {
  bfFormModal({
    title: 'Tambah konversi',
    kicker: 'MKT-16 · Konversi',
    subtitle: 'Komisi dihitung dari program dan nilai order.',
    formId: 'cc-conversion-form',
    submitLabel: 'Simpan konversi',
    fields: `
      <div class="form-field full">
        <label for="cc-conversion-link">Tautan <span>*</span></label>
        <select id="cc-conversion-link" name="linkId" required>${bfNamedOptions(data.links, 'code', '', 'Pilih tautan')}</select>
      </div>
      <div class="form-field">
        <label for="cc-conversion-order">ID order</label>
        <input id="cc-conversion-order" name="orderId" type="text" placeholder="UUID order (opsional)" />
      </div>
      <div class="form-field">
        <label for="cc-conversion-amount">Nilai order <span>*</span></label>
        <input id="cc-conversion-amount" name="orderAmount" type="number" min="0" step="0.01" required />
      </div>
      <div class="form-field">
        <label for="cc-conversion-status">Status</label>
        <select id="cc-conversion-status" name="status">${bfStatusOptions(['pending', 'approved'], 'pending')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/cross-commerce/conversions', {
        method: 'POST',
        body: {
          linkId: raw.linkId,
          orderId: bfOptional(raw.orderId),
          orderAmount: raw.orderAmount,
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Konversi dibuat', 'Komisi afiliasi dihitung otomatis.');
      await loadCrossCommerce(true);
    },
  });
}

function openCcPayoutModal(data) {
  bfFormModal({
    title: 'Buat pembayaran komisi',
    kicker: 'MKT-16 · Pembayaran',
    subtitle: 'Kosongkan nominal untuk menghitung dari konversi disetujui.',
    formId: 'cc-payout-form',
    submitLabel: 'Simpan pembayaran',
    fields: `
      <div class="form-field full">
        <label for="cc-payout-merchant">Merchant <span>*</span></label>
        <select id="cc-payout-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants, '')}</select>
      </div>
      <div class="form-field">
        <label for="cc-payout-affiliate">Afiliasi <span>*</span></label>
        <select id="cc-payout-affiliate" name="affiliateId" required>${bfNamedOptions(data.affiliates, 'name', '', 'Pilih afiliasi')}</select>
      </div>
      <div class="form-field">
        <label for="cc-payout-amount">Nominal</label>
        <input id="cc-payout-amount" name="amount" type="number" min="0" step="0.01" />
      </div>
      <div class="form-field">
        <label for="cc-payout-method">Metode</label>
        <input id="cc-payout-method" name="method" type="text" placeholder="bank_transfer" />
      </div>
      <div class="form-field full">
        <label for="cc-payout-notes">Catatan</label>
        <textarea id="cc-payout-notes" name="notes" rows="2"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/cross-commerce/payouts', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          affiliateId: raw.affiliateId,
          amount: bfOptional(raw.amount),
          method: bfOptional(raw.method),
          notes: bfOptional(raw.notes),
        },
      }),
    success: async () => {
      showToast('Pembayaran dibuat', 'Pembayaran komisi menunggu proses.');
      await loadCrossCommerce(true);
    },
  });
}

async function ccRunAction(action, id) {
  try {
    if (action.startsWith('order-')) {
      const map = {
        'order-confirm': 'confirm',
        'order-process': 'process',
        'order-complete': 'complete',
        'order-cancel': 'cancel',
      };
      await api(`/cross-commerce/bundle-orders/${id}/${map[action]}`, {
        method: 'POST',
        body: {},
      });
      showToast('Pesanan diperbarui', 'Status pesanan bundel berubah.');
    } else if (action.startsWith('enrollment-')) {
      const map = {
        'enrollment-approve': 'approve',
        'enrollment-reject': 'reject',
        'enrollment-deactivate': 'deactivate',
      };
      await api(`/cross-commerce/enrollments/${id}/${map[action]}`, {
        method: 'POST',
        body: {},
      });
      showToast('Pendaftaran diperbarui', 'Status pendaftaran afiliasi berubah.');
    } else if (action.startsWith('conversion-')) {
      const map = {
        'conversion-approve': 'approve',
        'conversion-reject': 'reject',
        'conversion-pay': 'pay',
      };
      await api(`/cross-commerce/conversions/${id}/${map[action]}`, {
        method: 'POST',
        body: {},
      });
      showToast('Konversi diperbarui', 'Status konversi berubah.');
    } else if (action.startsWith('payout-')) {
      const map = {
        'payout-process': 'process',
        'payout-pay': 'pay',
        'payout-reject': 'reject',
      };
      await api(`/cross-commerce/payouts/${id}/${map[action]}`, {
        method: 'POST',
        body: {},
      });
      showToast('Pembayaran diperbarui', 'Status pembayaran komisi berubah.');
    }
    await loadCrossCommerce(true);
  } catch (error) {
    showToast('Aksi gagal', error.message, 'error');
  }
}

/* ------------------------------- Publik -------------------------------- */

const EG_TABLES = [
  '#eg-groups-table',
  '#eg-members-table',
  '#eg-posts-table',
  '#eg-comments-table',
  '#eg-events-table',
  '#eg-registrations-table',
  '#eg-agencies-table',
  '#eg-programs-table',
  '#eg-applications-table',
  '#eg-reports-table',
  '#eg-licenses-table',
];

async function loadEngagement(force = false) {
  const sequence = ++state.sequences.engagement;
  if (!force && state.engagement) {
    renderEngagement();
    return;
  }
  for (const selector of EG_TABLES) {
    const host = $(selector);
    if (host) host.innerHTML = tableLoading(2);
  }
  try {
    const results = await Promise.all([
      api('/engagement/groups?limit=100'),
      api('/engagement/members?limit=100'),
      api('/engagement/posts?limit=100'),
      api('/engagement/comments?limit=100'),
      api('/engagement/events?limit=100'),
      api('/engagement/registrations?limit=100'),
      api('/engagement/agencies?limit=100'),
      api('/engagement/programs?limit=100'),
      api('/engagement/applications?limit=100'),
      api('/engagement/reports?limit=100'),
      api('/engagement/licenses?limit=100'),
      api('/merchants?limit=100'),
      api('/markets?limit=100'),
    ]);
    if (sequence !== state.sequences.engagement) return;
    state.engagement = {
      groups: results[0].data ?? [],
      members: results[1].data ?? [],
      posts: results[2].data ?? [],
      comments: results[3].data ?? [],
      events: results[4].data ?? [],
      registrations: results[5].data ?? [],
      agencies: results[6].data ?? [],
      programs: results[7].data ?? [],
      applications: results[8].data ?? [],
      reports: results[9].data ?? [],
      licenses: results[10].data ?? [],
      merchants: results[11].data ?? [],
      markets: results[12].data ?? [],
    };
    renderEngagement();
  } catch (error) {
    if (sequence !== state.sequences.engagement) return;
    for (const selector of EG_TABLES) {
      const host = $(selector);
      if (host) host.innerHTML = errorState(error.message, 'data-eg-retry');
    }
    showToast('Gagal memuat publik', error.message, 'error');
  }
}

function egOwner(row) {
  return row.marketName ?? row.merchantName ?? '—';
}

function renderEngagement() {
  const data = state.engagement;
  if (!data) return;
  const activeGroups = data.groups.filter((row) => row.status === 'active').length;
  const liveEvents = data.events.filter((row) =>
    ['published', 'ongoing'].includes(row.status),
  ).length;
  const activeApplications = data.applications.filter((row) =>
    ['submitted', 'under_review'].includes(row.status),
  ).length;
  const activeLicenses = data.licenses.filter((row) => row.status === 'active').length;

  scSetText('#eg-stat-groups', formatNumber(activeGroups));
  scSetText('#eg-stat-events', formatNumber(liveEvents));
  scSetText('#eg-stat-applications', formatNumber(activeApplications));
  scSetText('#eg-stat-licenses', formatNumber(activeLicenses));
  scSetBadge('#eg-group-count', data.groups.length, 'grup');
  scSetBadge('#eg-member-count', data.members.length, 'anggota');
  scSetBadge('#eg-post-count', data.posts.length, 'postingan');
  scSetBadge('#eg-comment-count', data.comments.length, 'komentar');
  scSetBadge('#eg-event-count', data.events.length, 'acara');
  scSetBadge('#eg-registration-count', data.registrations.length, 'pendaftaran');
  scSetBadge('#eg-agency-count', data.agencies.length, 'instansi');
  scSetBadge('#eg-program-count', data.programs.length, 'program');
  scSetBadge('#eg-application-count', data.applications.length, 'pengajuan');
  scSetBadge('#eg-report-count', data.reports.length, 'laporan');
  scSetBadge('#eg-license-count', data.licenses.length, 'izin');

  scRenderTable(
    '#eg-groups-table',
    ['Grup', 'Tipe', 'Pemilik', 'Anggota', 'Status'],
    data.groups,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${bfStatus(row.type)}</td>
        <td>${escapeHtml(egOwner(row))}</td>
        <td>${formatNumber(row.memberCount)}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada grup komunitas',
    'Grup komunitas menghimpun pedagang dan mitra.',
  );

  scRenderTable(
    '#eg-members-table',
    ['Anggota', 'Grup', 'Peran', 'Status', 'Bergabung'],
    data.members,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.userName ?? row.merchantName ?? '—')}</span></td>
        <td>${escapeHtml(row.groupName ?? '—')}</td>
        <td>${bfStatus(row.role)}</td>
        <td>${bfStatus(row.status)}</td>
        <td class="cell-muted">${escapeHtml(formatDateTime(row.joinedAt))}</td>
      </tr>
    `,
    'Belum ada anggota',
    'Anggota dapat berupa pengguna atau merchant.',
  );

  scRenderTable(
    '#eg-posts-table',
    ['Postingan', 'Grup', 'Tipe', 'Status', 'Ditulis'],
    data.posts,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.title)}</span><span class="cell-sub cell-muted">${escapeHtml(row.authorName ?? '')}</span></td>
        <td>${escapeHtml(row.groupName ?? '—')}</td>
        <td>${bfStatus(row.type)}</td>
        <td>${bfStatus(row.status)}${row.isPinned ? ' · Disematkan' : ''}</td>
        <td class="cell-muted">${escapeHtml(formatDateTime(row.createdAt))}</td>
      </tr>
    `,
    'Belum ada postingan',
    'Bagikan pengumuman dan diskusi komunitas.',
  );

  scRenderTable(
    '#eg-comments-table',
    ['Komentar', 'Postingan', 'Penulis', 'Status'],
    data.comments,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.content.slice(0, 80))}</span></td>
        <td>${escapeHtml(row.postTitle ?? '—')}</td>
        <td>${escapeHtml(row.authorName ?? '—')}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada komentar',
    'Komentar membangun diskusi antaranggota.',
  );

  scRenderTable(
    '#eg-events-table',
    ['Acara', 'Grup', 'Tipe', 'Mulai', 'Status'],
    data.events,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.title)}</span><span class="cell-sub cell-muted">${escapeHtml(row.location ?? '')}</span></td>
        <td>${escapeHtml(row.groupName ?? row.merchantName ?? '—')}</td>
        <td>${bfStatus(row.eventType)}</td>
        <td class="cell-muted">${escapeHtml(formatDateTime(row.startsAt))}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada acara',
    'Acara komunitas mendorong kolaborasi bisnis.',
  );

  scRenderTable(
    '#eg-registrations-table',
    ['Pendaftar', 'Acara', 'Status', 'Terdaftar'],
    data.registrations,
    (row) => `
      <tr>
        <td>${escapeHtml(row.userName ?? row.merchantName ?? '—')}</td>
        <td>${escapeHtml(row.eventTitle ?? '—')}</td>
        <td>${bfStatus(row.status)}</td>
        <td class="cell-muted">${escapeHtml(formatDateTime(row.registeredAt))}</td>
      </tr>
    `,
    'Belum ada pendaftaran acara',
    'Pendaftaran mencatat peserta acara komunitas.',
  );

  scRenderTable(
    '#eg-agencies-table',
    ['Instansi', 'Level', 'Sektor', 'Kontak', 'Status'],
    data.agencies,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${bfStatus(row.level)}</td>
        <td>${escapeHtml(row.sector ?? '—')}</td>
        <td class="cell-muted">${escapeHtml(row.contactEmail ?? row.contactPhone ?? '—')}</td>
        <td>${bfStatus(row.isActive ? 'active' : 'inactive')}</td>
      </tr>
    `,
    'Belum ada instansi',
    'Daftarkan instansi pemerintah mitra.',
  );

  scRenderTable(
    '#eg-programs-table',
    ['Program', 'Instansi', 'Tipe', 'Anggaran', 'Periode', 'Status'],
    data.programs,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.name)}</span><span class="cell-sub cell-code">${escapeHtml(row.code)}</span></td>
        <td>${escapeHtml(row.agencyName ?? '—')}</td>
        <td>${bfStatus(row.programType)}</td>
        <td>${bfMoney(row.budget, row.currency)}</td>
        <td class="cell-muted">${escapeHtml(row.openAt ? formatDate(row.openAt) : '—')} – ${escapeHtml(row.closeAt ? formatDate(row.closeAt) : '—')}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada program pemerintah',
    'Program bantuan dan pelatihan pemerintah.',
  );

  scRenderTable(
    '#eg-applications-table',
    ['Pengajuan', 'Program', 'Merchant', 'Status', 'Disetujui', 'Aksi'],
    data.applications,
    (row) => {
      const actions = [];
      if (state.canWriteEngagement) {
        if (row.status === 'draft') {
          actions.push(
            scButton('Ajukan', `data-eg-action="application-submit" data-eg-id="${escapeHtml(row.id)}"`),
          );
        }
        if (row.status === 'submitted') {
          actions.push(
            scButton('Tinjau', `data-eg-action="application-review" data-eg-id="${escapeHtml(row.id)}"`),
          );
        }
        if (['submitted', 'under_review'].includes(row.status)) {
          actions.push(
            scButton('Setujui', `data-eg-action="application-approve" data-eg-id="${escapeHtml(row.id)}"`),
            scButton('Tolak', `data-eg-action="application-reject" data-eg-id="${escapeHtml(row.id)}"`),
          );
        }
        if (row.status === 'approved') {
          actions.push(
            scButton('Cairkan', `data-eg-action="application-disburse" data-eg-id="${escapeHtml(row.id)}"`),
          );
        }
      }
      return `
        <tr>
          <td class="cell-code">${escapeHtml(row.applicationNumber)}</td>
          <td>${escapeHtml(row.programName ?? '—')}</td>
          <td>${escapeHtml(row.merchantName ?? '—')}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${row.approvedAmount ? bfMoney(row.approvedAmount) : '—'}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada pengajuan program',
    'Pengajuan merchant untuk program pemerintah.',
  );

  scRenderTable(
    '#eg-reports-table',
    ['Laporan', 'Instansi', 'Merchant/Pasar', 'Tipe', 'Periode', 'Status', 'Aksi'],
    data.reports,
    (row) => {
      const actions = [];
      if (state.canWriteEngagement) {
        if (['draft'].includes(row.status)) {
          actions.push(
            scButton('Kirim', `data-eg-action="report-submit" data-eg-id="${escapeHtml(row.id)}"`),
          );
        }
        if (row.status === 'submitted') {
          actions.push(
            scButton('Terima', `data-eg-action="report-accept" data-eg-id="${escapeHtml(row.id)}"`),
            scButton('Tolak', `data-eg-action="report-reject" data-eg-id="${escapeHtml(row.id)}"`),
          );
        }
      }
      return `
        <tr>
          <td class="cell-code">${escapeHtml(row.reportNumber)}</td>
          <td>${escapeHtml(row.agencyName ?? '—')}</td>
          <td>${escapeHtml(row.merchantName ?? row.marketName ?? '—')}</td>
          <td>${bfStatus(row.reportType)}</td>
          <td class="cell-muted">${escapeHtml(row.periodStart ? formatDate(row.periodStart) : '—')} – ${escapeHtml(row.periodEnd ? formatDate(row.periodEnd) : '—')}</td>
          <td>${bfStatus(row.status)}</td>
          <td>${scActions(actions)}</td>
        </tr>
      `;
    },
    'Belum ada laporan regulasi',
    'Laporan kepatuhan kepada instansi terkait.',
  );

  scRenderTable(
    '#eg-licenses-table',
    ['Izin', 'Merchant', 'Instansi', 'Berlaku s/d', 'Status'],
    data.licenses,
    (row) => `
      <tr>
        <td><span class="cell-main">${escapeHtml(row.licenseType)}</span><span class="cell-sub cell-code">${escapeHtml(row.licenseNumber)}</span></td>
        <td>${escapeHtml(row.merchantName ?? '—')}</td>
        <td>${escapeHtml(row.agencyName ?? '—')}</td>
        <td class="cell-muted">${escapeHtml(row.expiresAt ? formatDate(row.expiresAt) : '—')}</td>
        <td>${bfStatus(row.status)}</td>
      </tr>
    `,
    'Belum ada perizinan',
    'Catat izin usaha dan masa berlakunya.',
  );
}

function openEgGroupModal(data) {
  bfFormModal({
    title: 'Tambah grup komunitas',
    kicker: 'SYS-09 · Komunitas',
    subtitle: 'Grup dapat terkait pasar, merchant, atau berdiri sendiri.',
    formId: 'eg-group-form',
    submitLabel: 'Simpan grup',
    fields: `
      <div class="form-field full">
        <label for="eg-group-name">Nama <span>*</span></label>
        <input id="eg-group-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="eg-group-type">Tipe</label>
        <select id="eg-group-type" name="type">${bfStatusOptions(['community', 'association', 'cooperative', 'forum', 'program'], 'community')}</select>
      </div>
      <div class="form-field">
        <label for="eg-group-status">Status</label>
        <select id="eg-group-status" name="status">${bfStatusOptions(['active', 'inactive', 'archived'], 'active')}</select>
      </div>
      <div class="form-field">
        <label for="eg-group-market">Pasar</label>
        <select id="eg-group-market" name="marketId">${bfNamedOptions(data.markets, 'name', '', 'Tanpa pasar')}</select>
      </div>
      <div class="form-field">
        <label for="eg-group-merchant">Merchant</label>
        <select id="eg-group-merchant" name="merchantId">${bfMerchantOptions(data.merchants, '')}</select>
      </div>
      <div class="form-field full">
        <label for="eg-group-description">Deskripsi</label>
        <textarea id="eg-group-description" name="description" rows="2"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/engagement/groups', {
        method: 'POST',
        body: {
          name: raw.name,
          type: raw.type,
          status: raw.status,
          marketId: bfOptional(raw.marketId),
          merchantId: bfOptional(raw.merchantId),
          description: bfOptional(raw.description),
        },
      }),
    success: async () => {
      showToast('Grup dibuat', 'Grup komunitas tersimpan.');
      await loadEngagement(true);
    },
  });
}

function openEgMemberModal(data) {
  bfFormModal({
    title: 'Tambah anggota komunitas',
    kicker: 'SYS-09 · Anggota',
    subtitle: 'Isi salah satu: pengguna atau merchant.',
    formId: 'eg-member-form',
    submitLabel: 'Simpan anggota',
    fields: `
      <div class="form-field full">
        <label for="eg-member-group">Grup <span>*</span></label>
        <select id="eg-member-group" name="groupId" required>${bfNamedOptions(data.groups, 'name', '', 'Pilih grup')}</select>
      </div>
      <div class="form-field">
        <label for="eg-member-merchant">Merchant</label>
        <select id="eg-member-merchant" name="merchantId">${bfMerchantOptions(data.merchants, '')}</select>
      </div>
      <div class="form-field">
        <label for="eg-member-role">Peran</label>
        <select id="eg-member-role" name="role">${bfStatusOptions(['member', 'moderator', 'admin'], 'member')}</select>
      </div>
      <div class="form-field">
        <label for="eg-member-status">Status</label>
        <select id="eg-member-status" name="status">${bfStatusOptions(['active', 'inactive', 'pending'], 'active')}</select>
      </div>
      <div class="form-field full">
        <label for="eg-member-user">ID pengguna</label>
        <input id="eg-member-user" name="userId" type="text" placeholder="UUID pengguna (opsional)" />
      </div>
    `,
    submit: (raw) =>
      api('/engagement/members', {
        method: 'POST',
        body: {
          groupId: raw.groupId,
          merchantId: bfOptional(raw.merchantId),
          userId: bfOptional(raw.userId),
          role: raw.role,
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Anggota ditambahkan', 'Anggota komunitas tersimpan.');
      await loadEngagement(true);
    },
  });
}

function openEgPostModal(data) {
  bfFormModal({
    title: 'Tambah postingan',
    kicker: 'SYS-09 · Postingan',
    subtitle: 'Bagikan pengumuman atau diskusi ke grup komunitas.',
    formId: 'eg-post-form',
    submitLabel: 'Simpan postingan',
    fields: `
      <div class="form-field full">
        <label for="eg-post-group">Grup <span>*</span></label>
        <select id="eg-post-group" name="groupId" required>${bfNamedOptions(data.groups, 'name', '', 'Pilih grup')}</select>
      </div>
      <div class="form-field full">
        <label for="eg-post-title">Judul <span>*</span></label>
        <input id="eg-post-title" name="title" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="eg-post-type">Tipe</label>
        <select id="eg-post-type" name="type">${bfStatusOptions(['announcement', 'discussion', 'question', 'event'], 'discussion')}</select>
      </div>
      <div class="form-field">
        <label for="eg-post-status">Status</label>
        <select id="eg-post-status" name="status">${bfStatusOptions(['draft', 'published', 'hidden'], 'published')}</select>
      </div>
      <div class="form-field full">
        <label for="eg-post-content">Isi</label>
        <textarea id="eg-post-content" name="content" rows="3"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/engagement/posts', {
        method: 'POST',
        body: {
          groupId: raw.groupId,
          title: raw.title,
          type: raw.type,
          status: raw.status,
          content: bfOptional(raw.content),
        },
      }),
    success: async () => {
      showToast('Postingan dibuat', 'Postingan komunitas tersimpan.');
      await loadEngagement(true);
    },
  });
}

function openEgCommentModal(data) {
  bfFormModal({
    title: 'Tambah komentar',
    kicker: 'SYS-09 · Komentar',
    subtitle: 'Komentar tampil pada postingan komunitas.',
    formId: 'eg-comment-form',
    submitLabel: 'Simpan komentar',
    fields: `
      <div class="form-field full">
        <label for="eg-comment-post">Postingan <span>*</span></label>
        <select id="eg-comment-post" name="postId" required>${bfNamedOptions(data.posts, 'title', '', 'Pilih postingan')}</select>
      </div>
      <div class="form-field full">
        <label for="eg-comment-content">Komentar <span>*</span></label>
        <textarea id="eg-comment-content" name="content" rows="3" required></textarea>
      </div>
      <div class="form-field">
        <label for="eg-comment-status">Status</label>
        <select id="eg-comment-status" name="status">${bfStatusOptions(['visible', 'hidden'], 'visible')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/engagement/comments', {
        method: 'POST',
        body: {
          postId: raw.postId,
          content: raw.content,
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Komentar dibuat', 'Komentar tersimpan.');
      await loadEngagement(true);
    },
  });
}

function openEgEventModal(data) {
  bfFormModal({
    title: 'Tambah acara komunitas',
    kicker: 'SYS-09 · Acara',
    subtitle: 'Acara dapat berupa lokakarya, pelatihan, bazar, atau webinar.',
    formId: 'eg-event-form',
    submitLabel: 'Simpan acara',
    fields: `
      <div class="form-field full">
        <label for="eg-event-title">Judul <span>*</span></label>
        <input id="eg-event-title" name="title" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="eg-event-group">Grup</label>
        <select id="eg-event-group" name="groupId">${bfNamedOptions(data.groups, 'name', '', 'Tanpa grup')}</select>
      </div>
      <div class="form-field">
        <label for="eg-event-type">Tipe</label>
        <select id="eg-event-type" name="eventType">${bfStatusOptions(['workshop', 'training', 'bazaar', 'meeting', 'webinar', 'other'], 'workshop')}</select>
      </div>
      <div class="form-field">
        <label for="eg-event-status">Status</label>
        <select id="eg-event-status" name="status">${bfStatusOptions(['draft', 'published', 'ongoing', 'completed', 'cancelled'], 'draft')}</select>
      </div>
      <div class="form-field">
        <label for="eg-event-start">Mulai <span>*</span></label>
        <input id="eg-event-start" name="startsAt" type="datetime-local" required />
      </div>
      <div class="form-field">
        <label for="eg-event-end">Selesai</label>
        <input id="eg-event-end" name="endsAt" type="datetime-local" />
      </div>
      <div class="form-field">
        <label for="eg-event-location">Lokasi</label>
        <input id="eg-event-location" name="location" type="text" />
      </div>
      <div class="form-field">
        <label for="eg-event-capacity">Kapasitas</label>
        <input id="eg-event-capacity" name="capacity" type="number" min="1" />
      </div>
      <div class="form-field full">
        <label for="eg-event-description">Deskripsi</label>
        <textarea id="eg-event-description" name="description" rows="2"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/engagement/events', {
        method: 'POST',
        body: {
          title: raw.title,
          groupId: bfOptional(raw.groupId),
          eventType: raw.eventType,
          status: raw.status,
          startsAt: raw.startsAt,
          endsAt: bfOptional(raw.endsAt),
          location: bfOptional(raw.location),
          capacity: bfNumber(raw.capacity),
          description: bfOptional(raw.description),
        },
      }),
    success: async () => {
      showToast('Acara dibuat', 'Acara komunitas tersimpan.');
      await loadEngagement(true);
    },
  });
}

function openEgRegistrationModal(data) {
  bfFormModal({
    title: 'Daftarkan peserta acara',
    kicker: 'SYS-09 · Pendaftaran',
    subtitle: 'Peserta dapat berupa merchant atau pengguna.',
    formId: 'eg-registration-form',
    submitLabel: 'Simpan pendaftaran',
    fields: `
      <div class="form-field full">
        <label for="eg-registration-event">Acara <span>*</span></label>
        <select id="eg-registration-event" name="eventId" required>${bfNamedOptions(data.events, 'title', '', 'Pilih acara')}</select>
      </div>
      <div class="form-field">
        <label for="eg-registration-merchant">Merchant</label>
        <select id="eg-registration-merchant" name="merchantId">${bfMerchantOptions(data.merchants, '')}</select>
      </div>
      <div class="form-field">
        <label for="eg-registration-status">Status</label>
        <select id="eg-registration-status" name="status">${bfStatusOptions(['registered', 'confirmed', 'attended', 'cancelled', 'no_show'], 'registered')}</select>
      </div>
      <div class="form-field full">
        <label for="eg-registration-user">ID pengguna</label>
        <input id="eg-registration-user" name="userId" type="text" placeholder="UUID pengguna (opsional)" />
      </div>
    `,
    submit: (raw) =>
      api('/engagement/registrations', {
        method: 'POST',
        body: {
          eventId: raw.eventId,
          merchantId: bfOptional(raw.merchantId),
          userId: bfOptional(raw.userId),
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Pendaftaran dibuat', 'Peserta terdaftar pada acara.');
      await loadEngagement(true);
    },
  });
}

function openEgAgencyModal() {
  bfFormModal({
    title: 'Tambah instansi pemerintah',
    kicker: 'SYS-10 · Instansi',
    subtitle: 'Instansi menjadi mitra program dan perizinan.',
    formId: 'eg-agency-form',
    submitLabel: 'Simpan instansi',
    fields: `
      <div class="form-field full">
        <label for="eg-agency-name">Nama <span>*</span></label>
        <input id="eg-agency-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="eg-agency-level">Level</label>
        <select id="eg-agency-level" name="level">${bfStatusOptions(['national', 'provincial', 'city', 'district'], 'city')}</select>
      </div>
      <div class="form-field">
        <label for="eg-agency-sector">Sektor</label>
        <input id="eg-agency-sector" name="sector" type="text" placeholder="perdagangan" />
      </div>
      <div class="form-field">
        <label for="eg-agency-email">Email</label>
        <input id="eg-agency-email" name="contactEmail" type="email" />
      </div>
      <div class="form-field">
        <label for="eg-agency-phone">Telepon</label>
        <input id="eg-agency-phone" name="contactPhone" type="text" />
      </div>
      <div class="form-field full">
        <label for="eg-agency-website">Website</label>
        <input id="eg-agency-website" name="website" type="url" placeholder="https://..." />
      </div>
      <div class="form-field full">
        <label for="eg-agency-address">Alamat</label>
        <textarea id="eg-agency-address" name="address" rows="2"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/engagement/agencies', {
        method: 'POST',
        body: {
          name: raw.name,
          level: raw.level,
          sector: bfOptional(raw.sector),
          contactEmail: bfOptional(raw.contactEmail),
          contactPhone: bfOptional(raw.contactPhone),
          website: bfOptional(raw.website),
          address: bfOptional(raw.address),
        },
      }),
    success: async () => {
      showToast('Instansi dibuat', 'Instansi pemerintah tersimpan.');
      await loadEngagement(true);
    },
  });
}

function openEgProgramModal(data) {
  bfFormModal({
    title: 'Tambah program pemerintah',
    kicker: 'SYS-10 · Program',
    subtitle: 'Program dapat berupa subsidi, pelatihan, hibah, atau sertifikasi.',
    formId: 'eg-program-form',
    submitLabel: 'Simpan program',
    fields: `
      <div class="form-field full">
        <label for="eg-program-agency">Instansi <span>*</span></label>
        <select id="eg-program-agency" name="agencyId" required>${bfNamedOptions(data.agencies, 'name', '', 'Pilih instansi')}</select>
      </div>
      <div class="form-field full">
        <label for="eg-program-name">Nama <span>*</span></label>
        <input id="eg-program-name" name="name" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="eg-program-type">Tipe</label>
        <select id="eg-program-type" name="programType">${bfStatusOptions(['subsidy', 'training', 'grant', 'licensing', 'certification', 'other'], 'subsidy')}</select>
      </div>
      <div class="form-field">
        <label for="eg-program-status">Status</label>
        <select id="eg-program-status" name="status">${bfStatusOptions(['draft', 'open', 'closed', 'archived'], 'draft')}</select>
      </div>
      <div class="form-field">
        <label for="eg-program-budget">Anggaran</label>
        <input id="eg-program-budget" name="budget" type="number" min="0" step="0.01" value="0" />
      </div>
      <div class="form-field">
        <label for="eg-program-quota">Kuota</label>
        <input id="eg-program-quota" name="quota" type="number" min="1" />
      </div>
      <div class="form-field">
        <label for="eg-program-open">Dibuka</label>
        <input id="eg-program-open" name="openAt" type="date" />
      </div>
      <div class="form-field">
        <label for="eg-program-close">Ditutup</label>
        <input id="eg-program-close" name="closeAt" type="date" />
      </div>
      <div class="form-field full">
        <label for="eg-program-requirements">Persyaratan</label>
        <input id="eg-program-requirements" name="requirements" type="text" placeholder="NIB, laporan keuangan" />
        <small class="form-hint">Pisahkan dengan koma.</small>
      </div>
    `,
    submit: (raw) =>
      api('/engagement/programs', {
        method: 'POST',
        body: {
          agencyId: raw.agencyId,
          name: raw.name,
          programType: raw.programType,
          status: raw.status,
          budget: bfOptional(raw.budget) ?? '0',
          quota: bfNumber(raw.quota),
          openAt: bfOptional(raw.openAt),
          closeAt: bfOptional(raw.closeAt),
          requirements: (raw.requirements || '')
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean),
        },
      }),
    success: async () => {
      showToast('Program dibuat', 'Program pemerintah tersimpan.');
      await loadEngagement(true);
    },
  });
}

function openEgApplicationModal(data) {
  bfFormModal({
    title: 'Tambah pengajuan program',
    kicker: 'SYS-10 · Pengajuan',
    subtitle: 'Pengajuan diajukan merchant untuk program pemerintah.',
    formId: 'eg-application-form',
    submitLabel: 'Simpan pengajuan',
    fields: `
      <div class="form-field full">
        <label for="eg-application-program">Program <span>*</span></label>
        <select id="eg-application-program" name="programId" required>${bfNamedOptions(data.programs, 'name', '', 'Pilih program')}</select>
      </div>
      <div class="form-field full">
        <label for="eg-application-merchant">Merchant <span>*</span></label>
        <select id="eg-application-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants, '')}</select>
      </div>
      <div class="form-field">
        <label for="eg-application-status">Status</label>
        <select id="eg-application-status" name="status">${bfStatusOptions(['draft', 'submitted'], 'draft')}</select>
      </div>
      <div class="form-field">
        <label for="eg-application-amount">Nominal disetujui</label>
        <input id="eg-application-amount" name="approvedAmount" type="number" min="0" step="0.01" />
      </div>
      <div class="form-field full">
        <label for="eg-application-notes">Catatan peninjau</label>
        <textarea id="eg-application-notes" name="reviewerNotes" rows="2"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/engagement/applications', {
        method: 'POST',
        body: {
          programId: raw.programId,
          merchantId: raw.merchantId,
          status: raw.status,
          approvedAmount: bfOptional(raw.approvedAmount),
          reviewerNotes: bfOptional(raw.reviewerNotes),
        },
      }),
    success: async () => {
      showToast('Pengajuan dibuat', 'Pengajuan program tersimpan.');
      await loadEngagement(true);
    },
  });
}

function openEgReportModal(data) {
  bfFormModal({
    title: 'Tambah laporan regulasi',
    kicker: 'SYS-10 · Laporan',
    subtitle: 'Laporan kepatuhan untuk instansi pemerintah.',
    formId: 'eg-report-form',
    submitLabel: 'Simpan laporan',
    fields: `
      <div class="form-field full">
        <label for="eg-report-agency">Instansi</label>
        <select id="eg-report-agency" name="agencyId">${bfNamedOptions(data.agencies, 'name', '', 'Tanpa instansi')}</select>
      </div>
      <div class="form-field">
        <label for="eg-report-merchant">Merchant</label>
        <select id="eg-report-merchant" name="merchantId">${bfMerchantOptions(data.merchants, '')}</select>
      </div>
      <div class="form-field">
        <label for="eg-report-type">Tipe</label>
        <select id="eg-report-type" name="reportType">${bfStatusOptions(['tax', 'permit', 'occupancy', 'food_safety', 'environment', 'other'], 'tax')}</select>
      </div>
      <div class="form-field">
        <label for="eg-report-status">Status</label>
        <select id="eg-report-status" name="status">${bfStatusOptions(['draft', 'submitted'], 'draft')}</select>
      </div>
      <div class="form-field">
        <label for="eg-report-start">Periode mulai</label>
        <input id="eg-report-start" name="periodStart" type="date" />
      </div>
      <div class="form-field">
        <label for="eg-report-end">Periode akhir</label>
        <input id="eg-report-end" name="periodEnd" type="date" />
      </div>
      <div class="form-field full">
        <label for="eg-report-notes">Catatan</label>
        <textarea id="eg-report-notes" name="notes" rows="2"></textarea>
      </div>
    `,
    submit: (raw) =>
      api('/engagement/reports', {
        method: 'POST',
        body: {
          agencyId: bfOptional(raw.agencyId),
          merchantId: bfOptional(raw.merchantId),
          reportType: raw.reportType,
          status: raw.status,
          periodStart: bfOptional(raw.periodStart),
          periodEnd: bfOptional(raw.periodEnd),
          notes: bfOptional(raw.notes),
        },
      }),
    success: async () => {
      showToast('Laporan dibuat', 'Laporan regulasi tersimpan.');
      await loadEngagement(true);
    },
  });
}

function openEgLicenseModal(data) {
  bfFormModal({
    title: 'Tambah perizinan usaha',
    kicker: 'SYS-10 · Perizinan',
    subtitle: 'Catat izin usaha dan masa berlakunya.',
    formId: 'eg-license-form',
    submitLabel: 'Simpan izin',
    fields: `
      <div class="form-field full">
        <label for="eg-license-merchant">Merchant <span>*</span></label>
        <select id="eg-license-merchant" name="merchantId" required>${bfMerchantOptions(data.merchants, '')}</select>
      </div>
      <div class="form-field">
        <label for="eg-license-agency">Instansi</label>
        <select id="eg-license-agency" name="agencyId">${bfNamedOptions(data.agencies, 'name', '', 'Tanpa instansi')}</select>
      </div>
      <div class="form-field">
        <label for="eg-license-number">Nomor izin <span>*</span></label>
        <input id="eg-license-number" name="licenseNumber" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="eg-license-type">Jenis izin <span>*</span></label>
        <input id="eg-license-type" name="licenseType" type="text" required minlength="2" />
      </div>
      <div class="form-field">
        <label for="eg-license-issued">Terbit</label>
        <input id="eg-license-issued" name="issuedAt" type="date" />
      </div>
      <div class="form-field">
        <label for="eg-license-expiry">Berlaku sampai</label>
        <input id="eg-license-expiry" name="expiresAt" type="date" />
      </div>
      <div class="form-field">
        <label for="eg-license-status">Status</label>
        <select id="eg-license-status" name="status">${bfStatusOptions(['active', 'expiring', 'expired', 'revoked'], 'active')}</select>
      </div>
    `,
    submit: (raw) =>
      api('/engagement/licenses', {
        method: 'POST',
        body: {
          merchantId: raw.merchantId,
          agencyId: bfOptional(raw.agencyId),
          licenseNumber: raw.licenseNumber,
          licenseType: raw.licenseType,
          issuedAt: bfOptional(raw.issuedAt),
          expiresAt: bfOptional(raw.expiresAt),
          status: raw.status,
        },
      }),
    success: async () => {
      showToast('Izin dibuat', 'Perizinan usaha tersimpan.');
      await loadEngagement(true);
    },
  });
}

async function egRunAction(action, id) {
  try {
    if (action.startsWith('application-')) {
      const map = {
        'application-submit': 'submit',
        'application-review': 'review',
        'application-approve': 'approve',
        'application-reject': 'reject',
        'application-disburse': 'disburse',
      };
      await api(`/engagement/applications/${id}/${map[action]}`, {
        method: 'POST',
        body: {},
      });
      showToast('Pengajuan diperbarui', 'Status pengajuan berubah.');
    } else if (action.startsWith('report-')) {
      const map = {
        'report-submit': 'submit',
        'report-accept': 'accept',
        'report-reject': 'reject',
      };
      await api(`/engagement/reports/${id}/${map[action]}`, {
        method: 'POST',
        body: {},
      });
      showToast('Laporan diperbarui', 'Status laporan berubah.');
    }
    await loadEngagement(true);
  } catch (error) {
    showToast('Aksi gagal', error.message, 'error');
  }
}

/* -------------------------------- Events ------------------------------ */

function bindEvents() {
  $$('.nav-item').forEach((item) => {
    item.addEventListener('click', () => setView(item.dataset.view));
  });

  $('#menu-toggle').addEventListener('click', openSidebar);
  $('#sidebar-close').addEventListener('click', closeSidebar);
  $('#sidebar-backdrop').addEventListener('click', closeSidebar);
  $('#logout-button').addEventListener('click', logout);
  $('#refresh-button').addEventListener('click', refreshActiveView);
  $('#hero-refresh').addEventListener('click', () => loadOverview(true));

  $('#create-market-button').addEventListener('click', openCreateMarketModal);
  $('#hero-create-market').addEventListener('click', openCreateMarketModal);

  $('#market-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.markets.search = event.target.value.trim();
      loadMarkets(true);
    }),
  );
  $('#market-status-filter').addEventListener('change', (event) => {
    state.filters.markets.status = event.target.value;
    loadMarkets(true);
  });
  $('#refresh-markets').addEventListener('click', () => loadMarkets(true));

  $('#merchant-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.merchants.search = event.target.value.trim();
      loadMerchants(true);
    }),
  );
  $('#merchant-status-filter').addEventListener('change', (event) => {
    state.filters.merchants.status = event.target.value;
    loadMerchants(true);
  });
  $('#refresh-merchants').addEventListener('click', () => loadMerchants(true));

  $('#product-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.products.search = event.target.value.trim();
      loadProducts(true);
    }),
  );
  $('#product-status-filter').addEventListener('change', (event) => {
    state.filters.products.status = event.target.value;
    loadProducts(true);
  });
  $('#refresh-products').addEventListener('click', () => loadProducts(true));

  $('#create-channel-button').addEventListener('click', openCreateChannelModal);
  $('#storefront-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.commerce.search = event.target.value.trim();
      loadCommerce(true);
    }),
  );
  $('#storefront-status-filter').addEventListener('change', (event) => {
    state.filters.commerce.status = event.target.value;
    loadCommerce(true);
  });
  $('#refresh-commerce').addEventListener('click', () => loadCommerce(true));

  $('#order-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.orders.search = event.target.value.trim();
      loadOrders(true);
    }),
  );
  $('#order-status-filter').addEventListener('change', (event) => {
    state.filters.orders.status = event.target.value;
    loadOrders(true);
  });
  $('#refresh-orders').addEventListener('click', () => loadOrders(true));

  $('#payment-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.payments.search = event.target.value.trim();
      loadPayments(true);
    }),
  );
  $('#payment-status-filter').addEventListener('change', (event) => {
    state.filters.payments.status = event.target.value;
    loadPayments(true);
  });
  $('#refresh-payments').addEventListener('click', () => loadPayments(true));
  $('#create-settlement-button').addEventListener('click', openSettlementCreateModal);
  $('#create-reconciliation-button').addEventListener('click', openReconciliationCreateModal);
  $('#create-payment-method-button').addEventListener('click', openCreatePaymentMethodModal);
  $('#create-payment-provider-button').addEventListener('click', openCreatePaymentProviderModal);

  $('#pos-terminal-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.pos.terminalSearch = event.target.value.trim();
      loadPos(true);
    }),
  );
  $('#pos-terminal-status-filter').addEventListener('change', (event) => {
    state.filters.pos.terminalStatus = event.target.value;
    loadPos(true);
  });
  $('#pos-register-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.pos.registerSearch = event.target.value.trim();
      loadPos(true);
    }),
  );
  $('#pos-shift-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.pos.shiftSearch = event.target.value.trim();
      loadPos(true);
    }),
  );
  $('#pos-shift-status-filter').addEventListener('change', (event) => {
    state.filters.pos.shiftStatus = event.target.value;
    loadPos(true);
  });
  $('#pos-transaction-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.pos.transactionSearch = event.target.value.trim();
      loadPos(true);
    }),
  );
  $('#pos-transaction-status-filter').addEventListener('change', (event) => {
    state.filters.pos.transactionStatus = event.target.value;
    loadPos(true);
  });
  $('#pos-transaction-sync-filter').addEventListener('change', (event) => {
    state.filters.pos.transactionSync = event.target.value;
    loadPos(true);
  });
  $('#pos-sync-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.pos.syncSearch = event.target.value.trim();
      loadPos(true);
    }),
  );
  $('#pos-sync-status-filter').addEventListener('change', (event) => {
    state.filters.pos.syncStatus = event.target.value;
    loadPos(true);
  });
  $('#refresh-pos-terminals').addEventListener('click', () => loadPos(true));
  $('#refresh-pos-registers').addEventListener('click', () => loadPos(true));
  $('#refresh-pos-shifts').addEventListener('click', () => loadPos(true));
  $('#refresh-pos-transactions').addEventListener('click', () => loadPos(true));
  $('#refresh-pos-sync').addEventListener('click', () => loadPos(true));
  $('#create-pos-terminal-button').addEventListener('click', () => openPosTerminalModal());
  $('#create-pos-register-button').addEventListener('click', () => openPosRegisterModal());
  $('#open-pos-shift-button').addEventListener('click', openPosShiftModal);
  $('#create-pos-transaction-button').addEventListener('click', openPosTransactionModal);
  $('#sync-pos-offline-button').addEventListener('click', openPosSyncModal);

  $('#inventory-item-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.inventory.itemSearch = event.target.value.trim();
      loadInventory(true);
    }),
  );
  $('#inventory-item-status-filter').addEventListener('change', (event) => {
    state.filters.inventory.itemStatus = event.target.value;
    loadInventory(true);
  });
  $('#inventory-balance-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.inventory.balanceSearch = event.target.value.trim();
      loadInventory(true);
    }),
  );
  $('#inventory-balance-low-filter').addEventListener('change', (event) => {
    state.filters.inventory.balanceLow = event.target.value;
    loadInventory(true);
  });
  $('#inventory-movement-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.inventory.movementSearch = event.target.value.trim();
      loadInventory(true);
    }),
  );
  $('#inventory-movement-type-filter').addEventListener('change', (event) => {
    state.filters.inventory.movementType = event.target.value;
    loadInventory(true);
  });
  $('#inventory-adjustment-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.inventory.adjustmentSearch = event.target.value.trim();
      loadInventory(true);
    }),
  );
  $('#inventory-adjustment-type-filter').addEventListener('change', (event) => {
    state.filters.inventory.adjustmentType = event.target.value;
    loadInventory(true);
  });
  $('#inventory-count-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.inventory.countSearch = event.target.value.trim();
      loadInventory(true);
    }),
  );
  $('#inventory-count-status-filter').addEventListener('change', (event) => {
    state.filters.inventory.countStatus = event.target.value;
    loadInventory(true);
  });
  $('#inventory-batch-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.inventory.batchSearch = event.target.value.trim();
      loadInventory(true);
    }),
  );
  $('#inventory-batch-expiry-filter').addEventListener('change', (event) => {
    state.filters.inventory.batchExpiry = event.target.value;
    loadInventory(true);
  });
  for (const selector of [
    '#refresh-inventory-warehouses',
    '#refresh-inventory-locations',
    '#refresh-inventory-items',
    '#refresh-inventory-balances',
    '#refresh-inventory-movements',
    '#refresh-inventory-adjustments',
    '#refresh-inventory-counts',
    '#refresh-inventory-batches',
  ]) {
    $(selector)?.addEventListener('click', () => loadInventory(true));
  }
  $('#create-inventory-warehouse-button').addEventListener('click', () => openInventoryWarehouseModal());
  $('#create-inventory-location-button').addEventListener('click', () => openInventoryLocationModal());
  $('#create-inventory-item-button').addEventListener('click', () => openInventoryItemModal());
  $('#create-inventory-movement-button').addEventListener('click', openInventoryMovementModal);
  $('#create-inventory-adjustment-button').addEventListener('click', () => openInventoryAdjustmentModal());
  $('#create-inventory-count-button').addEventListener('click', openInventoryCountModal);

  for (const selector of [
    '#refresh-sc-suppliers',
    '#refresh-sc-requisitions',
    '#refresh-sc-quotations',
    '#refresh-sc-orders',
    '#refresh-sc-receipts',
    '#refresh-sc-putaway',
    '#refresh-sc-allocations',
    '#refresh-sc-picking',
    '#refresh-sc-packing',
    '#refresh-sc-dispatch',
    '#refresh-sc-returns',
    '#refresh-sc-groups',
  ]) {
    $(selector)?.addEventListener('click', () => loadSupplyChain(true));
  }
  $('#create-sc-supplier-button').addEventListener('click', () => openScSupplierModal());
  $('#create-sc-requisition-button').addEventListener('click', () => openScRequisitionModal());
  $('#create-sc-allocation-button').addEventListener('click', () => openScAllocationModal());
  $('#create-sc-picking-button').addEventListener('click', () => openScPickingModal());
  $('#create-sc-packing-button').addEventListener('click', () => openScPackingModal());
  $('#create-sc-dispatch-button').addEventListener('click', () => openScDispatchModal());
  $('#create-sc-return-button').addEventListener('click', () => openScReturnModal());
  $('#create-sc-group-button').addEventListener('click', () => openScGroupModal());

  $('#refresh-mkt-all')?.addEventListener('click', () => loadMarketing(true));
  for (const [selector, open] of [
    ['#create-mkt-campaign-button', openMarketingCampaignModal],
    ['#create-mkt-promotion-button', openMarketingPromotionModal],
    ['#create-mkt-coupon-button', openMarketingCouponModal],
    ['#create-mkt-ad-button', openMarketingAdModal],
  ]) {
    $(selector)?.addEventListener('click', async () => {
      try {
        open(await mktMarketingData());
      } catch (error) {
        showToast('Gagal memuat data pendukung', error.message, 'error');
      }
    });
  }
  $('#refresh-crm-customers')?.addEventListener('click', () => loadCrm(true));
  for (const [selector, open] of [
    ['#create-crm-customer-button', openCustomerModal],
    ['#create-crm-group-button', openGroupModal],
    ['#create-crm-segment-button', openSegmentModal],
    ['#create-crm-loyalty-button', openLoyaltyModal],
    ['#create-crm-interaction-button', openInteractionModal],
    ['#create-crm-complaint-button', openComplaintModal],
  ]) {
    $(selector)?.addEventListener('click', async () => {
      try {
        open(await mktCrmData());
      } catch (error) {
        showToast('Gagal memuat data pendukung', error.message, 'error');
      }
    });
  }
  $('#crm-customer-search')?.addEventListener(
    'input',
    debounce((event) => {
      state.filters.crm.search = event.target.value.trim();
      loadCrm(true);
    }),
  );

  $('#refresh-biz-all')?.addEventListener('click', () => loadBusiness(true));
  for (const [selector, open] of [
    ['#create-biz-period-button', openBizPeriodModal],
    ['#create-biz-kpi-button', openBizKpiModal],
    ['#create-biz-kpi-value-button', openBizKpiValueModal],
    ['#create-biz-target-button', openBizTargetModal],
    ['#create-biz-report-button', openBizReportModal],
    ['#create-biz-profile-button', openBizProfileModal],
  ]) {
    $(selector)?.addEventListener('click', async () => {
      try {
        open(await bfBusinessData());
      } catch (error) {
        showToast('Gagal memuat data pendukung', error.message, 'error');
      }
    });
  }
  $('#refresh-fund-all')?.addEventListener('click', () => loadFunding(true));
  for (const [selector, open] of [
    ['#create-fund-proposal-button', openFundProposalModal],
    ['#create-fund-opportunity-button', openFundOpportunityModal],
    ['#create-fund-application-button', openFundApplicationModal],
    ['#create-fund-financing-button', openFundFinancingModal],
    ['#create-fund-risk-button', openFundRiskModal],
  ]) {
    $(selector)?.addEventListener('click', async () => {
      try {
        open(await bfFundingData());
      } catch (error) {
        showToast('Gagal memuat data pendukung', error.message, 'error');
      }
    });
  }

  $('#refresh-int-all')?.addEventListener('click', () => loadIntegrations(true));
  for (const [selector, open] of [
    ['#create-int-provider-button', openIntProviderModal],
    ['#create-int-connection-button', openIntConnectionModal],
    ['#create-int-client-button', openIntClientModal],
    ['#create-int-endpoint-button', openIntEndpointModal],
    ['#create-int-webhook-button', openIntWebhookModal],
  ]) {
    $(selector)?.addEventListener('click', async () => {
      try {
        open(await bfIntegrationsData());
      } catch (error) {
        showToast('Gagal memuat data pendukung', error.message, 'error');
      }
    });
  }
  $('#refresh-notif-all')?.addEventListener('click', () => loadNotifications(true));
  for (const [selector, open] of [
    ['#create-notif-channel-button', openNtfChannelModal],
    ['#create-notif-template-button', openNtfTemplateModal],
    ['#create-notif-message-button', openNtfMessageModal],
  ]) {
    $(selector)?.addEventListener('click', async () => {
      try {
        open(await bfNotificationsData());
      } catch (error) {
        showToast('Gagal memuat data pendukung', error.message, 'error');
      }
    });
  }
  $('#refresh-cfg-all')?.addEventListener('click', () => loadConfig(true));
  for (const [selector, open] of [
    ['#create-cfg-group-button', openCfgGroupModal],
    ['#create-cfg-setting-button', openCfgSettingModal],
    ['#create-cfg-reference-button', openCfgReferenceModal],
    ['#create-cfg-flag-button', openCfgFlagModal],
    ['#create-cfg-parameter-button', openCfgParameterModal],
    ['#create-cfg-localization-button', openCfgLocalizationModal],
  ]) {
    $(selector)?.addEventListener('click', async () => {
      try {
        open(await bfConfigData());
      } catch (error) {
        showToast('Gagal memuat data pendukung', error.message, 'error');
      }
    });
  }
  $('#refresh-ai-all')?.addEventListener('click', () => loadAi(true));
  for (const [selector, open] of [
    ['#create-ai-model-button', openAiModelModal],
    ['#create-ai-session-button', openAiSessionModal],
    ['#create-ai-recommendation-button', openAiRecommendationModal],
    ['#create-ai-forecast-button', openAiForecastModal],
  ]) {
    $(selector)?.addEventListener('click', async () => {
      try {
        open(await bfAiData());
      } catch (error) {
        showToast('Gagal memuat data pendukung', error.message, 'error');
      }
    });
  }
  $('#refresh-ana-all')?.addEventListener('click', () => loadAnalytics(true));
  for (const [selector, open] of [
    ['#create-ana-source-button', openAnaSourceModal],
    ['#create-ana-job-button', openAnaJobModal],
    ['#create-ana-mart-button', openAnaMartModal],
    ['#create-ana-report-button', openAnaReportModal],
    ['#create-ana-snapshot-button', openAnaSnapshotModal],
  ]) {
    $(selector)?.addEventListener('click', async () => {
      try {
        open(await bfAnalyticsData());
      } catch (error) {
        showToast('Gagal memuat data pendukung', error.message, 'error');
      }
    });
  }

  $('#refresh-gov-all')?.addEventListener('click', () => loadGovernance(true));
  for (const [selector, open] of [
    ['#create-gov-classification-button', openGovClassificationModal],
    ['#create-gov-consent-button', openGovConsentModal],
    ['#create-gov-policy-button', openGovPolicyModal],
    ['#create-gov-access-log-button', openGovAccessLogModal],
    ['#create-gov-retention-button', openGovRetentionModal],
    ['#create-gov-incident-button', openGovIncidentModal],
    ['#create-gov-privacy-button', openGovPrivacyModal],
  ]) {
    $(selector)?.addEventListener('click', async () => {
      try {
        open(await bfGovernanceData());
      } catch (error) {
        showToast('Gagal memuat data pendukung', error.message, 'error');
      }
    });
  }

  $('#refresh-log-all')?.addEventListener('click', () => loadLogistics(true));
  for (const [selector, open] of [
    ['#create-log-shipment-button', openLogShipmentModal],
    ['#create-log-driver-button', openLogDriverModal],
    ['#create-log-vehicle-button', openLogVehicleModal],
    ['#create-log-provider-button', openLogProviderModal],
    ['#create-log-zone-button', openLogZoneModal],
    ['#create-log-shift-button', openLogShiftModal],
    ['#create-log-incident-button', openLogIncidentModal],
    ['#create-log-tracking-button', openLogTrackingModal],
  ]) {
    $(selector)?.addEventListener('click', async () => {
      try {
        open(await bfLogisticsData());
      } catch (error) {
        showToast('Gagal memuat data pendukung', error.message, 'error');
      }
    });
  }

  $('#refresh-wh-all')?.addEventListener('click', () => loadWholesale(true));
  for (const [selector, open] of [
    ['#create-wh-order-button', openWhOrderModal],
    ['#create-wh-customer-button', openWhCustomerModal],
    ['#create-wh-tier-button', openWhTierModal],
    ['#create-wh-product-button', openWhProductModal],
    ['#create-wh-pricelist-button', openWhPriceListModal],
    ['#create-wh-priceitem-button', openWhPriceItemModal],
    ['#create-wh-document-button', openWhDocumentModal],
    ['#create-wh-contact-button', openWhContactModal],
    ['#create-wh-orderitem-button', openWhOrderItemModal],
  ]) {
    $(selector)?.addEventListener('click', async () => {
      try {
        open(await bfWholesaleData());
      } catch (error) {
        showToast('Gagal memuat data pendukung', error.message, 'error');
      }
    });
  }

  $('#refresh-sv-all')?.addEventListener('click', () => loadServices(true));
  for (const [selector, open] of [
    ['#create-sv-listing-button', openSvListingModal],
    ['#create-sv-provider-button', openSvProviderModal],
    ['#create-sv-category-button', openSvCategoryModal],
    ['#create-sv-package-button', openSvPackageModal],
    ['#create-sv-request-button', openSvRequestModal],
    ['#create-sv-quote-button', openSvQuoteModal],
    ['#create-sv-contract-button', openSvContractModal],
    ['#create-sv-review-button', openSvReviewModal],
  ]) {
    $(selector)?.addEventListener('click', async () => {
      try {
        open(await bfServicesData());
      } catch (error) {
        showToast('Gagal memuat data pendukung', error.message, 'error');
      }
    });
  }

  $('#refresh-in-all')?.addEventListener('click', () => loadIntelligence(true));
  for (const [selector, open] of [
    ['#create-in-dashboard-button', openInDashboardModal],
    ['#create-in-widget-button', openInWidgetModal],
    ['#create-in-metric-button', openInMetricModal],
    ['#create-in-snapshot-button', openInSnapshotModal],
    ['#create-in-insight-button', openInInsightModal],
    ['#create-in-report-button', openInReportModal],
    ['#create-in-benchmark-button', openInBenchmarkModal],
    ['#create-in-prediction-button', openInPredictionModal],
  ]) {
    $(selector)?.addEventListener('click', async () => {
      try {
        open(await bfIntelligenceData());
      } catch (error) {
        showToast('Gagal memuat data pendukung', error.message, 'error');
      }
    });
  }

  $('#refresh-cc-all')?.addEventListener('click', () => loadCrossCommerce(true));
  for (const [selector, open] of [
    ['#create-cc-bundle-button', openCcBundleModal],
    ['#create-cc-bundle-item-button', openCcBundleItemModal],
    ['#create-cc-bundle-order-button', openCcBundleOrderModal],
    ['#create-cc-program-button', openCcProgramModal],
    ['#create-cc-affiliate-button', openCcAffiliateModal],
    ['#create-cc-enrollment-button', openCcEnrollmentModal],
    ['#create-cc-link-button', openCcLinkModal],
    ['#create-cc-conversion-button', openCcConversionModal],
    ['#create-cc-payout-button', openCcPayoutModal],
  ]) {
    $(selector)?.addEventListener('click', async () => {
      try {
        open(await bfCrossCommerceData());
      } catch (error) {
        showToast('Gagal memuat data pendukung', error.message, 'error');
      }
    });
  }

  $('#refresh-eg-all')?.addEventListener('click', () => loadEngagement(true));
  for (const [selector, open] of [
    ['#create-eg-group-button', openEgGroupModal],
    ['#create-eg-member-button', openEgMemberModal],
    ['#create-eg-post-button', openEgPostModal],
    ['#create-eg-comment-button', openEgCommentModal],
    ['#create-eg-event-button', openEgEventModal],
    ['#create-eg-registration-button', openEgRegistrationModal],
    ['#create-eg-agency-button', openEgAgencyModal],
    ['#create-eg-program-button', openEgProgramModal],
    ['#create-eg-application-button', openEgApplicationModal],
    ['#create-eg-report-button', openEgReportModal],
    ['#create-eg-license-button', openEgLicenseModal],
  ]) {
    $(selector)?.addEventListener('click', async () => {
      try {
        open(await bfEngagementData());
      } catch (error) {
        showToast('Gagal memuat data pendukung', error.message, 'error');
      }
    });
  }

  $('#audit-search').addEventListener(
    'input',
    debounce((event) => {
      state.filters.audit.search = event.target.value.trim();
      loadAudit(true);
    }),
  );
  $('#audit-entity-filter').addEventListener('change', (event) => {
    state.filters.audit.entityType = event.target.value;
    loadAudit(true);
  });
  $('#refresh-audit').addEventListener('click', () => loadAudit(true));

  document.addEventListener('click', (event) => {
    const goto = event.target.closest('[data-goto]');
    if (goto) {
      setView(goto.dataset.goto);
      return;
    }

    const bizAction = event.target.closest('[data-biz-action]');
    if (bizAction) {
      void bfRunBusinessAction(bizAction.dataset.bizAction, bizAction.dataset.bizId);
      return;
    }

    const fundAction = event.target.closest('[data-fund-action]');
    if (fundAction) {
      void bfRunFundingAction(fundAction.dataset.fundAction, fundAction.dataset.fundId);
      return;
    }

    const mktAction = event.target.closest('[data-mkt-action]');
    if (mktAction) {
      const action = mktAction.dataset.mktAction;
      const id = mktAction.dataset.mktId;
      if (action === 'campaign-detail') {
        void openMarketingCampaignDetail(id);
      } else if (action === 'customer-detail') {
        void openCustomerDetail(id);
      } else if (action === 'group-detail') {
        void openGroupDetail(id);
      } else if (action === 'segment-detail') {
        void openSegmentDetail(id);
      } else if (action === 'loyalty-points') {
        openLoyaltyPointsModal(id, mktAction.dataset.mktName);
      } else if (action === 'complaint-detail') {
        void openComplaintDetail(id);
      } else if (action === 'complaint-resolve') {
        openComplaintResolveModal(id);
      } else if (action === 'group-member-remove') {
        void (async () => {
          try {
            await api(`/marketing/customer-groups/${id}/members/${mktAction.dataset.mktCustomer}`, {
              method: 'DELETE',
            });
            showToast('Anggota dikeluarkan', 'Pelanggan telah dikeluarkan dari grup.');
            await openGroupDetail(id);
            loadCrm(true);
          } catch (error) {
            showToast('Gagal mengeluarkan anggota', error.message, 'error');
          }
        })();
      } else if (action === 'segment-member-remove') {
        void (async () => {
          try {
            await api(`/marketing/customer-segments/${id}/members/${mktAction.dataset.mktCustomer}`, {
              method: 'DELETE',
            });
            showToast('Anggota dikeluarkan', 'Pelanggan telah dikeluarkan dari segmen.');
            await openSegmentDetail(id);
            loadCrm(true);
          } catch (error) {
            showToast('Gagal mengeluarkan anggota', error.message, 'error');
          }
        })();
      } else if (['campaign', 'promotion', 'coupon-deactivate', 'ad-cancel'].includes(action)) {
        void mktRunMarketingAction(action, id, mktAction.dataset.mktOp);
      } else {
        void mktRunCrmAction(action, id);
      }
      return;
    }

    const retryBusiness = event.target.closest('[data-biz-retry]');
    if (retryBusiness) {
      loadBusiness(true);
      return;
    }

    const retryFunding = event.target.closest('[data-fund-retry]');
    if (retryFunding) {
      loadFunding(true);
      return;
    }

    const retryInt = event.target.closest('[data-int-retry]');
    if (retryInt) {
      loadIntegrations(true);
      return;
    }
    const retryNotif = event.target.closest('[data-notif-retry]');
    if (retryNotif) {
      loadNotifications(true);
      return;
    }
    const retryCfg = event.target.closest('[data-cfg-retry]');
    if (retryCfg) {
      loadConfig(true);
      return;
    }
    const retryAi = event.target.closest('[data-ai-retry]');
    if (retryAi) {
      loadAi(true);
      return;
    }
    const retryAna = event.target.closest('[data-ana-retry]');
    if (retryAna) {
      loadAnalytics(true);
      return;
    }
    const retryGov = event.target.closest('[data-gov-retry]');
    if (retryGov) {
      loadGovernance(true);
      return;
    }
    const retryLog = event.target.closest('[data-log-retry]');
    if (retryLog) {
      loadLogistics(true);
      return;
    }
    const retryWh = event.target.closest('[data-wh-retry]');
    if (retryWh) {
      loadWholesale(true);
      return;
    }
    const retrySv = event.target.closest('[data-sv-retry]');
    if (retrySv) {
      loadServices(true);
      return;
    }
    const retryIn = event.target.closest('[data-in-retry]');
    if (retryIn) {
      loadIntelligence(true);
      return;
    }
    const retryCc = event.target.closest('[data-cc-retry]');
    if (retryCc) {
      loadCrossCommerce(true);
      return;
    }
    const retryEg = event.target.closest('[data-eg-retry]');
    if (retryEg) {
      loadEngagement(true);
      return;
    }

    const intAction = event.target.closest('[data-int-action]');
    if (intAction) {
      void intRunAction(intAction.dataset.intAction, intAction.dataset.intId);
      return;
    }
    const notifAction = event.target.closest('[data-notif-action]');
    if (notifAction) {
      void ntfRunAction(notifAction.dataset.notifAction, notifAction.dataset.notifId);
      return;
    }
    const cfgAction = event.target.closest('[data-cfg-action]');
    if (cfgAction) {
      void cfgRunAction(cfgAction.dataset.cfgAction, cfgAction.dataset.cfgId);
      return;
    }
    const aiAction = event.target.closest('[data-ai-action]');
    if (aiAction) {
      void aiRunAction(aiAction.dataset.aiAction, aiAction.dataset.aiId);
      return;
    }
    const anaAction = event.target.closest('[data-ana-action]');
    if (anaAction) {
      void anaRunAction(anaAction.dataset.anaAction, anaAction.dataset.anaId);
      return;
    }
    const govAction = event.target.closest('[data-gov-action]');
    if (govAction) {
      void govRunAction(govAction.dataset.govAction, govAction.dataset.govId);
      return;
    }
    const logAction = event.target.closest('[data-log-action]');
    if (logAction) {
      void logRunAction(logAction.dataset.logAction, logAction.dataset.logId);
      return;
    }
    const whAction = event.target.closest('[data-wh-action]');
    if (whAction) {
      void whRunAction(whAction.dataset.whAction, whAction.dataset.whId);
      return;
    }
    const svAction = event.target.closest('[data-sv-action]');
    if (svAction) {
      void svRunAction(svAction.dataset.svAction, svAction.dataset.svId);
      return;
    }
    const inAction = event.target.closest('[data-in-action]');
    if (inAction) {
      void inRunAction(inAction.dataset.inAction, inAction.dataset.inId);
      return;
    }
    const ccAction = event.target.closest('[data-cc-action]');
    if (ccAction) {
      void ccRunAction(ccAction.dataset.ccAction, ccAction.dataset.ccId);
      return;
    }
    const egAction = event.target.closest('[data-eg-action]');
    if (egAction) {
      void egRunAction(egAction.dataset.egAction, egAction.dataset.egId);
      return;
    }

    const retryOverview = event.target.closest('[data-retry-overview]');
    if (retryOverview) {
      loadOverview(true);
      return;
    }

    const retryMarkets = event.target.closest('[data-retry-markets]');
    if (retryMarkets) {
      loadMarkets(true);
      return;
    }

    const retryMerchants = event.target.closest('[data-retry-merchants]');
    if (retryMerchants) {
      loadMerchants(true);
      return;
    }

    const retryProducts = event.target.closest('[data-retry-products]');
    if (retryProducts) {
      loadProducts(true);
      return;
    }

    const retryCommerce = event.target.closest('[data-retry-commerce]');
    if (retryCommerce) {
      loadCommerce(true);
      return;
    }

    const retryOrders = event.target.closest('[data-retry-orders]');
    if (retryOrders) {
      loadOrders(true);
      return;
    }

    const orderDetail = event.target.closest('[data-order-detail]');
    if (orderDetail) {
      openOrderDetail(orderDetail.dataset.orderDetail);
      return;
    }

    const orderStatus = event.target.closest('[data-order-status]');
    if (orderStatus) {
      updateOrderStatus(
        orderStatus.dataset.orderStatus,
        orderStatus.dataset.nextStatus,
        orderStatus.dataset.orderNumber,
      );
      return;
    }

    const orderCancel = event.target.closest('[data-order-cancel]');
    if (orderCancel) {
      openCancelOrderModal(orderCancel.dataset.orderCancel, orderCancel.dataset.orderNumber);
      return;
    }

    const returnDetail = event.target.closest('[data-return-detail]');
    if (returnDetail) {
      openReturnDetail(returnDetail.dataset.returnDetail);
      return;
    }

    const returnStatus = event.target.closest('[data-return-status]');
    if (returnStatus) {
      updateReturnStatus(
        returnStatus.dataset.returnStatus,
        returnStatus.dataset.nextStatus,
        returnStatus.dataset.returnNumber,
      );
      return;
    }

    const retryPayments = event.target.closest('[data-retry-payments]');
    if (retryPayments) {
      loadPayments(true);
      return;
    }

    const paymentDetail = event.target.closest('[data-payment-detail]');
    if (paymentDetail) {
      openPaymentDetail(paymentDetail.dataset.paymentDetail);
      return;
    }

    const paymentConfirm = event.target.closest('[data-payment-confirm]');
    if (paymentConfirm) {
      confirmPayment(paymentConfirm.dataset.paymentConfirm, paymentConfirm.dataset.paymentNumber);
      return;
    }

    const paymentCancel = event.target.closest('[data-payment-cancel]');
    if (paymentCancel) {
      cancelPayment(paymentCancel.dataset.paymentCancel, paymentCancel.dataset.paymentNumber);
      return;
    }

    const paymentRetry = event.target.closest('[data-payment-retry]');
    if (paymentRetry) {
      retryPayment(paymentRetry.dataset.paymentRetry, paymentRetry.dataset.paymentNumber);
      return;
    }

    const paymentRefund = event.target.closest('[data-payment-refund]');
    if (paymentRefund) {
      openRefundModal(
        paymentRefund.dataset.paymentRefund,
        paymentRefund.dataset.paymentAmount,
        paymentRefund.dataset.paymentRefunded,
        paymentRefund.dataset.paymentCurrency,
      );
      return;
    }

    const refundDetail = event.target.closest('[data-refund-detail]');
    if (refundDetail) {
      openRefundDetail(refundDetail.dataset.refundDetail);
      return;
    }

    const refundStatus = event.target.closest('[data-refund-status]');
    if (refundStatus) {
      updateRefundStatus(
        refundStatus.dataset.refundStatus,
        refundStatus.dataset.nextStatus,
        refundStatus.dataset.refundNumber,
      );
      return;
    }

    const settlementDetail = event.target.closest('[data-settlement-detail]');
    if (settlementDetail) {
      openSettlementDetail(settlementDetail.dataset.settlementDetail);
      return;
    }

    const settlementStatus = event.target.closest('[data-settlement-status]');
    if (settlementStatus) {
      updateSettlementStatus(
        settlementStatus.dataset.settlementStatus,
        settlementStatus.dataset.nextStatus,
        settlementStatus.dataset.settlementNumber,
      );
      return;
    }

    const reconciliationDetail = event.target.closest('[data-reconciliation-detail]');
    if (reconciliationDetail) {
      openReconciliationDetail(reconciliationDetail.dataset.reconciliationDetail);
      return;
    }

    const paymentMethodToggle = event.target.closest('[data-payment-method-toggle]');
    if (paymentMethodToggle) {
      togglePaymentMethod(
        paymentMethodToggle.dataset.paymentMethodToggle,
        paymentMethodToggle.dataset.nextStatus,
        paymentMethodToggle.dataset.methodName,
      );
      return;
    }

    const retryInventory = event.target.closest('[data-retry-inventory]');
    if (retryInventory) {
      loadInventory(true);
      return;
    }

    const inventoryWarehouseEdit = event.target.closest('[data-inventory-warehouse-edit]');
    if (inventoryWarehouseEdit) {
      openInventoryWarehouseModal(inventoryWarehouseEdit.dataset.inventoryWarehouseEdit);
      return;
    }

    const inventoryLocationEdit = event.target.closest('[data-inventory-location-edit]');
    if (inventoryLocationEdit) {
      openInventoryLocationModal(inventoryLocationEdit.dataset.inventoryLocationEdit);
      return;
    }

    const inventoryItemEdit = event.target.closest('[data-inventory-item-edit]');
    if (inventoryItemEdit) {
      openInventoryItemModal(inventoryItemEdit.dataset.inventoryItemEdit);
      return;
    }

    const inventoryAdjust = event.target.closest('[data-inventory-adjust-item]');
    if (inventoryAdjust) {
      openInventoryAdjustmentModal({
        itemId: inventoryAdjust.dataset.inventoryAdjustItem,
        warehouseId: inventoryAdjust.dataset.inventoryAdjustWarehouse,
        locationId: inventoryAdjust.dataset.inventoryAdjustLocation,
      });
      return;
    }

    const inventoryMovementDetail = event.target.closest('[data-inventory-movement-detail]');
    if (inventoryMovementDetail) {
      openInventoryMovementDetail(inventoryMovementDetail.dataset.inventoryMovementDetail);
      return;
    }

    const inventoryCountDetail = event.target.closest('[data-inventory-count-detail]');
    if (inventoryCountDetail) {
      openInventoryCountDetail(inventoryCountDetail.dataset.inventoryCountDetail);
      return;
    }

    const inventoryBatchEdit = event.target.closest('[data-inventory-batch-edit]');
    if (inventoryBatchEdit) {
      openInventoryBatchModal(inventoryBatchEdit.dataset.inventoryBatchEdit);
      return;
    }

    if (event.target.closest('[data-sc-retry]')) {
      loadSupplyChain(true);
      return;
    }

    const prSubmit = event.target.closest('[data-sc-pr-submit]');
    if (prSubmit) {
      void scRunAction(
        `/supply-chain/purchase-requisitions/${prSubmit.dataset.scPrSubmit}/submit`,
        'Permintaan diajukan',
      );
      return;
    }

    const prApprove = event.target.closest('[data-sc-pr-approve]');
    if (prApprove) {
      void scRunAction(
        `/supply-chain/purchase-requisitions/${prApprove.dataset.scPrApprove}/approve`,
        'Permintaan disetujui',
      );
      return;
    }

    const prQuote = event.target.closest('[data-sc-pr-quote]');
    if (prQuote) {
      void openScQuotationModal(prQuote.dataset.scPrQuote);
      return;
    }

    const prConvert = event.target.closest('[data-sc-pr-convert]');
    if (prConvert) {
      void openScConvertRequisitionModal(prConvert.dataset.scPrConvert);
      return;
    }

    const quoteSubmit = event.target.closest('[data-sc-quote-submit]');
    if (quoteSubmit) {
      void scRunAction(
        `/supply-chain/supplier-quotations/${quoteSubmit.dataset.scQuoteSubmit}/submit`,
        'Penawaran diajukan',
      );
      return;
    }

    const quoteAccept = event.target.closest('[data-sc-quote-accept]');
    if (quoteAccept) {
      void scRunAction(
        `/supply-chain/supplier-quotations/${quoteAccept.dataset.scQuoteAccept}/accept`,
        'Penawaran diterima',
      );
      return;
    }

    const quoteConvert = event.target.closest('[data-sc-quote-convert]');
    if (quoteConvert) {
      void openScConvertQuotationModal(quoteConvert.dataset.scQuoteConvert);
      return;
    }

    const poSubmit = event.target.closest('[data-sc-po-submit]');
    if (poSubmit) {
      void scRunAction(
        `/supply-chain/purchase-orders/${poSubmit.dataset.scPoSubmit}/submit`,
        'PO diajukan untuk persetujuan',
      );
      return;
    }

    const poApprove = event.target.closest('[data-sc-po-approve]');
    if (poApprove) {
      void scRunAction(
        `/supply-chain/purchase-orders/${poApprove.dataset.scPoApprove}/approve`,
        'PO disetujui',
      );
      return;
    }

    const poSend = event.target.closest('[data-sc-po-send]');
    if (poSend) {
      void scRunAction(
        `/supply-chain/purchase-orders/${poSend.dataset.scPoSend}/send`,
        'PO dikirim ke supplier',
      );
      return;
    }

    const poReceive = event.target.closest('[data-sc-po-receive]');
    if (poReceive) {
      void openScGoodsReceiptModal(poReceive.dataset.scPoReceive);
      return;
    }

    const poClose = event.target.closest('[data-sc-po-close]');
    if (poClose) {
      void scRunAction(
        `/supply-chain/purchase-orders/${poClose.dataset.scPoClose}/close`,
        'PO ditutup',
      );
      return;
    }

    const poCancel = event.target.closest('[data-sc-po-cancel]');
    if (poCancel) {
      void scRunAction(
        `/supply-chain/purchase-orders/${poCancel.dataset.scPoCancel}/cancel`,
        'PO dibatalkan',
      );
      return;
    }

    const grComplete = event.target.closest('[data-sc-gr-complete]');
    if (grComplete) {
      void scRunAction(
        `/supply-chain/goods-receipts/${grComplete.dataset.scGrComplete}/complete`,
        'Penerimaan barang selesai',
      );
      return;
    }

    const putawayProcess = event.target.closest('[data-sc-putaway-process]');
    if (putawayProcess) {
      void openScPutawayModal(putawayProcess.dataset.scPutawayProcess);
      return;
    }

    const allocationRelease = event.target.closest('[data-sc-alloc-release]');
    if (allocationRelease) {
      void scRunAction(
        `/supply-chain/warehouse-allocations/${allocationRelease.dataset.scAllocRelease}/release`,
        'Alokasi dilepas',
      );
      return;
    }

    const pickStart = event.target.closest('[data-sc-pick-start]');
    if (pickStart) {
      void scRunAction(
        `/supply-chain/picking-tasks/${pickStart.dataset.scPickStart}/start`,
        'Picking dimulai',
      );
      return;
    }

    const pickComplete = event.target.closest('[data-sc-pick-complete]');
    if (pickComplete) {
      void scRunAction(
        `/supply-chain/picking-tasks/${pickComplete.dataset.scPickComplete}/complete`,
        'Picking selesai',
        { body: { items: [] } },
      );
      return;
    }

    const pickPack = event.target.closest('[data-sc-pick-pack]');
    if (pickPack) {
      void openScPackingModal(pickPack.dataset.scPickPack);
      return;
    }

    const packStart = event.target.closest('[data-sc-pack-start]');
    if (packStart) {
      void scRunAction(
        `/supply-chain/packing-tasks/${packStart.dataset.scPackStart}/start`,
        'Packing dimulai',
      );
      return;
    }

    const packComplete = event.target.closest('[data-sc-pack-complete]');
    if (packComplete) {
      void scRunAction(
        `/supply-chain/packing-tasks/${packComplete.dataset.scPackComplete}/complete`,
        'Packing selesai',
      );
      return;
    }

    const packDispatch = event.target.closest('[data-sc-pack-dispatch]');
    if (packDispatch) {
      void openScDispatchModal(packDispatch.dataset.scPackDispatch);
      return;
    }

    const dispatchSend = event.target.closest('[data-sc-dispatch-send]');
    if (dispatchSend) {
      void scRunAction(
        `/supply-chain/dispatch-records/${dispatchSend.dataset.scDispatchSend}/dispatch`,
        'Paket diberangkatkan',
      );
      return;
    }

    const dispatchDeliver = event.target.closest('[data-sc-dispatch-deliver]');
    if (dispatchDeliver) {
      void scRunAction(
        `/supply-chain/dispatch-records/${dispatchDeliver.dataset.scDispatchDeliver}/deliver`,
        'Paket ditandai terkirim',
      );
      return;
    }

    const returnApprove = event.target.closest('[data-sc-return-approve]');
    if (returnApprove) {
      void scRunAction(
        `/supply-chain/warehouse-returns/${returnApprove.dataset.scReturnApprove}/approve`,
        'Retur disetujui',
      );
      return;
    }

    const returnReceive = event.target.closest('[data-sc-return-receive]');
    if (returnReceive) {
      void scRunAction(
        `/supply-chain/warehouse-returns/${returnReceive.dataset.scReturnReceive}/receive`,
        'Retur diterima gudang',
      );
      return;
    }

    const returnRestock = event.target.closest('[data-sc-return-restock]');
    if (returnRestock) {
      void scRunAction(
        `/supply-chain/warehouse-returns/${returnRestock.dataset.scReturnRestock}/restock`,
        'Retur kembali ke stok',
        { body: {} },
      );
      return;
    }

    const returnReject = event.target.closest('[data-sc-return-reject]');
    if (returnReject) {
      void scRunAction(
        `/supply-chain/warehouse-returns/${returnReject.dataset.scReturnReject}/reject`,
        'Retur ditolak',
      );
      return;
    }

    const groupClose = event.target.closest('[data-sc-group-close]');
    if (groupClose) {
      void scRunAction(
        `/supply-chain/collective-purchase-groups/${groupClose.dataset.scGroupClose}/close`,
        'Grup pembelian ditutup',
      );
      return;
    }

    const retryPos = event.target.closest('[data-retry-pos]');
    if (retryPos) {
      loadPos(true);
      return;
    }

    const posTerminalEdit = event.target.closest('[data-pos-terminal-edit]');
    if (posTerminalEdit) {
      openPosTerminalModal(posTerminalEdit.dataset.posTerminalEdit);
      return;
    }

    const posRegisterEdit = event.target.closest('[data-pos-register-edit]');
    if (posRegisterEdit) {
      openPosRegisterModal(posRegisterEdit.dataset.posRegisterEdit);
      return;
    }

    const posShiftDetail = event.target.closest('[data-pos-shift-detail]');
    if (posShiftDetail) {
      openPosShiftDetail(posShiftDetail.dataset.posShiftDetail);
      return;
    }

    const posShiftClose = event.target.closest('[data-pos-shift-close]');
    if (posShiftClose) {
      openPosCloseShiftModal(
        posShiftClose.dataset.posShiftClose,
        posShiftClose.dataset.posShiftNumber,
      );
      return;
    }

    const posCashMovement = event.target.closest('[data-pos-cash-movement]');
    if (posCashMovement) {
      openPosCashMovementModal(
        posCashMovement.dataset.posCashMovement,
        posCashMovement.dataset.posShiftNumber,
        posCashMovement.dataset.posCashType,
      );
      return;
    }

    const posTransactionDetail = event.target.closest('[data-pos-transaction-detail]');
    if (posTransactionDetail) {
      openPosTransactionDetail(posTransactionDetail.dataset.posTransactionDetail);
      return;
    }

    const posTransactionVoid = event.target.closest('[data-pos-transaction-void]');
    if (posTransactionVoid) {
      openPosVoidModal(
        posTransactionVoid.dataset.posTransactionVoid,
        posTransactionVoid.dataset.posTransactionNumber,
      );
      return;
    }

    const posTransactionSync = event.target.closest('[data-pos-transaction-sync]');
    if (posTransactionSync) {
      syncPosTransaction(
        posTransactionSync.dataset.posTransactionSync,
        posTransactionSync.dataset.posTransactionNumber,
      );
      return;
    }

    const retryAudit = event.target.closest('[data-retry-audit]');
    if (retryAudit) {
      loadAudit(true);
      return;
    }

    const createChannel = event.target.closest('[data-create-channel]');
    if (createChannel) {
      openCreateChannelModal();
      return;
    }

    const storefrontDetail = event.target.closest('[data-storefront-detail]');
    if (storefrontDetail) {
      openStorefrontDetail(storefrontDetail.dataset.storefrontDetail);
      return;
    }

    const storefrontStatus = event.target.closest('[data-storefront-status]');
    if (storefrontStatus) {
      updateStorefrontStatus(
        storefrontStatus.dataset.storefrontStatus,
        storefrontStatus.dataset.nextStatus,
        storefrontStatus.dataset.storefrontName,
      );
      return;
    }

    const channelToggle = event.target.closest('[data-channel-toggle]');
    if (channelToggle) {
      updateChannelStatus(
        channelToggle.dataset.channelToggle,
        channelToggle.dataset.nextStatus,
        channelToggle.dataset.channelName,
      );
      return;
    }

    const createMarket = event.target.closest('[data-create-market]');
    if (createMarket) {
      openCreateMarketModal();
      return;
    }

    const verify = event.target.closest('[data-verify-merchant]');
    if (verify) {
      openVerifyModal(verify.dataset.verifyMerchant, verify.dataset.merchantName);
      return;
    }

    const marketDetail = event.target.closest('[data-market-detail]');
    if (marketDetail) {
      openMarketDetail(marketDetail.dataset.marketDetail);
      return;
    }

    const productDetail = event.target.closest('[data-product-detail]');
    if (productDetail) {
      openProductDetail(productDetail.dataset.productDetail);
      return;
    }

    const auditDetail = event.target.closest('[data-audit-detail]');
    if (auditDetail) {
      openAuditDetail(auditDetail.dataset.auditDetail);
      return;
    }

    if (event.target.closest('[data-modal-close]')) {
      closeModal();
    }
  });

  $('#modal-root').addEventListener('click', (event) => {
    if (event.target === event.currentTarget) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (!$('#modal-root').hidden) {
        closeModal();
      } else if ($('#sidebar').classList.contains('is-open')) {
        closeSidebar();
      }
    }
  });

  window.addEventListener('hashchange', () => setView(getViewFromHash(), false));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 980) closeSidebar();
  });
}

/* -------------------------------- Boot -------------------------------- */

async function bootstrap() {
  const token = getToken();
  if (!token) {
    window.location.replace('/login');
    return;
  }

  bindEvents();

  let profile = null;
  try {
    const result = await api('/auth/me');
    profile = result.data;
    if (!isAdminProfile(profile)) {
      clearSession();
      window.location.replace('/login?forbidden=1');
      return;
    }
    const storage = localStorage.getItem(TOKEN_KEY) ? localStorage : sessionStorage;
    storage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    if (!getToken()) return;
    profile = getCachedProfile();
    if (!profile || !isAdminProfile(profile)) {
      window.location.replace('/login');
      return;
    }
    showToast('Mode terbatas', 'Profil tidak dapat disegarkan. Menampilkan data tersimpan.', 'error');
  }

  if (!profile) {
    clearSession();
    window.location.replace('/login');
    return;
  }

  applyProfile(profile);
  void refreshPendingCount();
  setView(getViewFromHash(), false);
}

void bootstrap();
