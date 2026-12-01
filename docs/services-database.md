# Database Marketplace Jasa Bisnis (MKT-11)

Dokumen ini menjelaskan desain schema PostgreSQL untuk modul **MKT-11 Business
Services Marketplace**.

- Schema: `services`
- Migration: `drizzle/0014_*.sql`
- Definisi Drizzle: `src/db/schema/services.ts`
- Route: `src/routes/services/`
- Total tabel: **8**
- Total enum: **8**

---

## 1. Prinsip Desain

1. **Kategori global** - kategori jasa dipakai lintas merchant dan dikelola
   dengan permission `service:manage`.
2. **Penyedia milik merchant** - setiap penyedia jasa terikat pada satu
   merchant, dengan listing dan paket turunannya.
3. **Dua sisi transaksi** - permintaan dimiliki merchant pembeli, sedangkan
   penawaran berasal dari penyedia; akses diberikan ke kedua belah pihak.
4. **Lifecycle jelas** - permintaan, penawaran, dan kontrak memiliki status
   serta aturan transisi yang divalidasi API.
5. **Kontrak otomatis** - menerima penawaran membuat kontrak aktif secara
   otomatis bila belum ada.
6. **Ulasan terhubung** - ulasan dapat merujuk penyedia, listing, dan
   permintaan sekaligus.
7. **Soft delete master** - penyedia dan listing memakai `deleted_at`.
8. **Audit menyeluruh** - seluruh aksi tulis mencatat audit `service.*`.

---

## 2. Integrasi Modul

| Modul | Integrasi |
| --- | --- |
| `core.merchants` | Pemilik penyedia dan pemohon jasa |
| `core.users` | Pembuat permintaan, penawaran, dan ulasan |
| `governance.audit_logs` | Jejak audit aksi `service.*` |
| `logistics` / `wholesale` | Penyedia jasa dapat menawarkan layanan pendukung operasional |
| `funding` | Kontrak jasa dapat menjadi bagian rencana penggunaan dana |

---

## 3. Enum

| Enum | Nilai |
| --- | --- |
| `provider_type` | `individual`, `business`, `agency`, `freelancer`, `cooperative` |
| `provider_status` | `pending_verification`, `active`, `inactive`, `suspended` |
| `listing_status` | `draft`, `published`, `paused`, `archived` |
| `pricing_type` | `fixed`, `hourly`, `daily`, `package`, `custom` |
| `request_status` | `draft`, `submitted`, `quoted`, `accepted`, `in_progress`, `completed`, `cancelled`, `disputed` |
| `quote_status` | `pending`, `submitted`, `accepted`, `rejected`, `expired`, `withdrawn` |
| `contract_status` | `draft`, `active`, `completed`, `terminated` |
| `review_status` | `pending`, `published`, `hidden` |

---

## 4. Tabel

### 4.1 `services.service_categories`

Kategori jasa global.

Kolom penting: `id`, `code`, `name`, `description`, `icon`, `sort_order`,
`is_active`, timestamps. Kode unik.

### 4.2 `services.service_providers`

Penyedia jasa bisnis.

Kolom penting: `id`, `merchant_id`, `code`, `name`, `type`, `description`,
`contact_name`, `contact_email`, `contact_phone`, `website`, `city`,
`province`, `rating`, `completed_orders`, `status`, `verified_at`, `notes`,
`created_by`, timestamps, `deleted_at`. Unik `(merchant_id, code)`.

### 4.3 `services.service_listings`

Listing layanan yang ditawarkan.

Kolom penting: `id`, `merchant_id`, `provider_id`, `category_id`, `code`,
`title`, `description`, `pricing_type`, `base_price`, `currency`,
`duration_days`, `status`, `is_featured`, timestamps, `deleted_at`.
Unik `(merchant_id, code)`.

### 4.4 `services.service_packages`

Paket layanan per listing.

Kolom penting: `id`, `listing_id`, `name`, `description`, `price`,
`duration_days`, `deliverables` (JSONB array), `is_active`, `sort_order`,
timestamps.

### 4.5 `services.service_requests`

Permintaan jasa dari merchant pembeli.

Kolom penting: `id`, `merchant_id`, `provider_id`, `listing_id`, `package_id`,
`request_number`, `title`, `description`, `budget_min`, `budget_max`,
`currency`, `expected_start_date`, `status`, `requested_by`, timestamps.
Unik `request_number`.

### 4.6 `services.service_quotes`

Penawaran dari penyedia.

Kolom penting: `id`, `request_id`, `provider_id`, `quote_number`, `amount`,
`currency`, `duration_days`, `valid_until`, `status`, `proposal`,
`created_by`, timestamps. Unik `quote_number`.

### 4.7 `services.service_contracts`

Kontrak kerja jasa.

Kolom penting: `id`, `merchant_id`, `provider_id`, `request_id`, `quote_id`,
`contract_number`, `title`, `amount`, `currency`, `start_date`, `end_date`,
`status`, `terms`, `signed_at`, timestamps. Unik `contract_number`.

### 4.8 `services.service_reviews`

Ulasan penyedia jasa.

Kolom penting: `id`, `merchant_id`, `provider_id`, `listing_id`, `request_id`,
`rating` (1–5), `title`, `comment`, `status`, `reviewed_by`, timestamps.

---

## 5. Alur Transaksi

```
Permintaan: draft ──► submitted ──► quoted ──► accepted ──► in_progress ──► completed
                │           │          │           │
                └───────────┴──────────┴───────────┴──────► cancelled

Penawaran:  submitted ──► accepted / rejected
Kontrak:    draft ──► active ──► completed
                 └──────────────┴────► terminated
```

- Mengajukan permintaan mengubah `draft → submitted`.
- Penawaran baru mengubah permintaan `submitted → quoted`.
- Menerima penawaran menolak penawaran lain, mengubah permintaan menjadi
  `accepted`, dan membuat kontrak `active` otomatis.
- Menyelesaikan kontrak menambah `completed_orders` penyedia.

---

## 6. Endpoint API

Base: `/api/v1/services`

| Method | Path | Permission |
| --- | --- | --- |
| GET | `/categories` | `service:read` |
| POST/PATCH/DELETE | `/categories`, `/categories/:id` | `service:manage` |
| GET/POST | `/providers` | `service:read` / `service:write` |
| GET/PATCH/DELETE | `/providers/:id` | `service:read` / `service:write` / `service:manage` |
| GET | `/provider-options` | `service:read` |
| GET/POST | `/listings` | `service:read` / `service:write` |
| GET/PATCH/DELETE | `/listings/:id` | `service:read` / `service:write` / `service:manage` |
| GET | `/listing-options` | `service:read` |
| GET/POST | `/packages` | `service:read` / `service:write` |
| PATCH/DELETE | `/packages/:id` | `service:write` / `service:manage` |
| GET/POST | `/requests` | `service:read` / `service:write` |
| GET/PATCH | `/requests/:id` | `service:read` / `service:write` |
| POST | `/requests/:id/submit`, `/cancel`, `/complete` | `service:write` |
| GET/POST | `/quotes` | `service:read` / `service:write` |
| POST | `/quotes/:id/accept`, `/reject` | `service:write` |
| GET/POST | `/contracts` | `service:read` / `service:write` |
| GET/PATCH | `/contracts/:id` | `service:read` / `service:write` |
| POST | `/contracts/:id/activate`, `/complete`, `/terminate` | `service:write` |
| GET/POST | `/reviews` | `service:read` / `service:write` |
| GET/PATCH | `/reviews/:id` | `service:read` / `service:write` |

---

## 7. Catatan Implementasi

- Akses permintaan, kontrak, dan ulasan diberikan kepada merchant pembeli dan
  merchant penyedia; admin platform melihat semuanya.
- Kategori jasa bersifat global dan tidak terkena scoping merchant.
- Nomor permintaan, penawaran, dan kontrak dibuat otomatis (`generateCode`).
- Status transisi divalidasi; permintaan/kontrak yang selesai atau dibatalkan
  tidak dapat diubah.
- Ulasan dapat ditautkan ke permintaan untuk memastikan pelanggan dan penyedia
  sesuai.
