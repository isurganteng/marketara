# Database Commerce Lintas Merchant & Afiliasi (MKT-16)

Dokumen ini menjelaskan desain schema PostgreSQL untuk modul **MKT-16
Cross-Merchant Commerce & Affiliate Ecosystem**.

- Schema: `cross_commerce`
- Migration: `drizzle/0016_*.sql`
- Definisi Drizzle: `src/db/schema/cross-commerce.ts`
- Route: `src/routes/cross-commerce/`
- Total tabel: **9**
- Total enum: **11**

---

## 1. Prinsip Desain

1. **Bundel lintas merchant** - satu bundel dapat berisi produk dari beberapa
   merchant, dikurasi oleh merchant atau platform.
2. **Bundel global** - bundel tanpa kurator dapat dilihat semua pengguna login
   dan hanya dikelola admin platform.
3. **Pesanan bundel** - pesanan mencatat pembeli, kuantitas, harga satuan, dan
   total; status mengikuti alur `pending → confirmed → processing → completed`.
4. **Program afiliasi per merchant** - komisi dapat berupa persentase, nominal
   tetap, atau bertingkat.
5. **Pendaftaran eksplisit** - afiliasi harus disetujui pada program sebelum
   dapat membuat tautan.
6. **Pelacakan tautan** - tautan menyimpan jumlah klik dan konversi.
7. **Komisi otomatis** - konversi menghitung komisi dari program dan nilai
   order saat dibuat.
8. **Pembayaran komisi** - payout dapat dihitung otomatis dari konversi
   disetujui, dan pembayaran menandai konversi terkait sebagai `paid`.
9. **Audit menyeluruh** - seluruh aksi tulis mencatat audit
   `cross_commerce.*`.

---

## 2. Integrasi Modul

| Modul | Integrasi |
| --- | --- |
| `core.merchants` | Kurator bundel, pemilik program, item bundel, penerima pembayaran |
| `core.users` | Afiliasi opsional terhubung akun pengguna |
| `catalog.products` / `catalog.product_skus` | Item bundel dapat merujuk produk katalog |
| `commerce.orders` | Konversi dapat merujuk order commerce |
| `governance.audit_logs` | Jejak audit aksi `cross_commerce.*` |

---

## 3. Enum

| Enum | Nilai |
| --- | --- |
| `bundle_status` | `draft`, `active`, `paused`, `archived` |
| `bundle_order_status` | `pending`, `confirmed`, `processing`, `completed`, `cancelled` |
| `affiliate_program_status` | `draft`, `active`, `paused`, `ended` |
| `affiliate_type` | `individual`, `business`, `creator`, `partner` |
| `affiliate_status` | `pending`, `active`, `suspended`, `rejected` |
| `enrollment_status` | `pending`, `approved`, `rejected`, `inactive` |
| `affiliate_link_status` | `active`, `inactive` |
| `affiliate_target_type` | `product`, `storefront`, `bundle`, `merchant` |
| `commission_type` | `percentage`, `fixed`, `tiered` |
| `conversion_status` | `pending`, `approved`, `rejected`, `paid` |
| `payout_status` | `requested`, `processing`, `paid`, `rejected` |

---

## 4. Tabel

### 4.1 `cross_commerce.cross_merchant_bundles`

Header bundel lintas merchant.

Kolom penting: `id`, `curator_merchant_id`, `code`, `name`, `description`,
`price`, `currency`, `image_url`, `status`, `starts_at`, `ends_at`,
`created_by`, timestamps, `deleted_at`. Kode unik.

### 4.2 `cross_commerce.cross_merchant_bundle_items`

Item produk dari merchant anggota bundel.

Kolom penting: `id`, `bundle_id`, `merchant_id`, `product_id`, `sku_id`,
`name`, `quantity`, `unit_price`, `sort_order`, timestamps.

### 4.3 `cross_commerce.cross_merchant_bundle_orders`

Pesanan bundel.

Kolom penting: `id`, `bundle_id`, `curator_merchant_id`, `order_number`,
`customer_name`, `customer_email`, `customer_phone`, `quantity`, `unit_price`,
`total`, `currency`, `status`, `shipping_address`, `notes`, `created_by`,
timestamps. Nomor unik.

### 4.4 `cross_commerce.affiliate_programs`

Program afiliasi milik merchant.

Kolom penting: `id`, `merchant_id`, `code`, `name`, `description`,
`commission_type`, `commission_rate`, `fixed_commission`, `cookie_days`,
`min_payout`, `status`, `starts_at`, `ends_at`, `terms`, `created_by`,
timestamps. Unik `(merchant_id, code)`.

### 4.5 `cross_commerce.affiliates`

Direktori afiliasi.

Kolom penting: `id`, `user_id`, `code`, `name`, `email`, `phone`, `type`,
`status`, `payout_method`, `payout_details` (JSONB), `notes`, timestamps,
`deleted_at`. Kode unik.

### 4.6 `cross_commerce.affiliate_enrollments`

Pendaftaran afiliasi ke program.

Kolom penting: `id`, `merchant_id`, `program_id`, `affiliate_id`, `code`,
`status`, `approved_at`, timestamps. Unik `(program_id, affiliate_id)` dan
`code`.

### 4.7 `cross_commerce.affiliate_links`

Tautan pelacakan afiliasi.

Kolom penting: `id`, `merchant_id`, `enrollment_id`, `program_id`,
`affiliate_id`, `code`, `target_type`, `target_id`, `url`, `click_count`,
`conversion_count`, `status`, timestamps. Kode unik.

### 4.8 `cross_commerce.affiliate_conversions`

Konversi penjualan dan komisi.

Kolom penting: `id`, `merchant_id`, `link_id`, `program_id`, `affiliate_id`,
`order_id`, `order_amount`, `commission_amount`, `currency`, `status`,
`approved_at`, `paid_at`, timestamps.

### 4.9 `cross_commerce.affiliate_payouts`

Pembayaran komisi kepada afiliasi.

Kolom penting: `id`, `merchant_id`, `affiliate_id`, `payout_number`, `amount`,
`currency`, `method`, `status`, `requested_at`, `processed_at`, `notes`,
timestamps. Nomor unik.

---

## 5. Alur Status

```
Bundel:     draft ──► active ──► paused ──► archived
Pesanan:    pending ──► confirmed ──► processing ──► completed
                 └───────────┴────────────┴──────► cancelled
Pendaftaran: pending ──► approved ──► inactive
                    └─► rejected
Konversi:   pending ──► approved ──► paid
                   └─► rejected
Payout:     requested ──► processing ──► paid
                       └────────────► rejected
```

- Tautan hanya dapat dibuat dari pendaftaran `approved`.
- Konversi hanya dapat dibuat dari tautan yang dapat diakses merchant.
- Payout `paid` menandai seluruh konversi `approved` untuk merchant dan
  afiliasi tersebut sebagai `paid`.

---

## 6. Endpoint API

Base: `/api/v1/cross-commerce`

| Method | Path | Permission |
| --- | --- | --- |
| GET/POST | `/bundles` | `cross_commerce:read` / `cross_commerce:write` |
| GET/PATCH/DELETE | `/bundles/:id` | `cross_commerce:read` / `cross_commerce:write` / `cross_commerce:manage` |
| GET/POST | `/bundle-items` | `cross_commerce:read` / `cross_commerce:write` |
| PATCH/DELETE | `/bundle-items/:id` | `cross_commerce:write` / `cross_commerce:manage` |
| GET/POST | `/bundle-orders` | `cross_commerce:read` / `cross_commerce:write` |
| GET/PATCH | `/bundle-orders/:id` | `cross_commerce:read` / `cross_commerce:write` |
| POST | `/bundle-orders/:id/confirm` | `cross_commerce:write` |
| POST | `/bundle-orders/:id/process` | `cross_commerce:write` |
| POST | `/bundle-orders/:id/complete` | `cross_commerce:write` |
| POST | `/bundle-orders/:id/cancel` | `cross_commerce:write` |
| GET/POST | `/programs` | `cross_commerce:read` / `cross_commerce:write` |
| GET/PATCH/DELETE | `/programs/:id` | `cross_commerce:read` / `cross_commerce:write` / `cross_commerce:manage` |
| GET/POST | `/affiliates` | `cross_commerce:read` / `cross_commerce:write` |
| GET/PATCH/DELETE | `/affiliates/:id` | `cross_commerce:read` / `cross_commerce:write` / `cross_commerce:manage` |
| GET/POST | `/enrollments` | `cross_commerce:read` / `cross_commerce:write` |
| POST | `/enrollments/:id/approve`, `/reject`, `/deactivate` | `cross_commerce:write` |
| GET/POST | `/links` | `cross_commerce:read` / `cross_commerce:write` |
| PATCH | `/links/:id` | `cross_commerce:write` |
| POST | `/links/:id/click` | `cross_commerce:write` |
| GET/POST | `/conversions` | `cross_commerce:read` / `cross_commerce:write` |
| PATCH | `/conversions/:id` | `cross_commerce:write` |
| POST | `/conversions/:id/approve`, `/reject`, `/pay` | `cross_commerce:write` |
| GET/POST | `/payouts` | `cross_commerce:read` / `cross_commerce:write` |
| PATCH | `/payouts/:id` | `cross_commerce:write` |
| POST | `/payouts/:id/process`, `/pay`, `/reject` | `cross_commerce:write` |

---

## 7. Catatan Implementasi

- Bundel tanpa kurator dapat dibaca semua pengguna login, namun hanya admin
  yang dapat mengubahnya.
- Afiliasi bersifat direktori global; pendaftaran, tautan, konversi, dan payout
  dibatasi per merchant.
- Komisi dihitung dengan `calculateCommission()`: persentase, nominal tetap,
  atau tiered (+2% untuk order ≥ 10 juta).
- Nomor bundel/pesanan/program/afiliasi/pendaftaran/tautan/payout dibuat
  otomatis bila tidak diisi.
- Seluruh aksi tulis mencatat audit `cross_commerce.*`.
