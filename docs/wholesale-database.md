# Database Supplier & Grosir (MKT-10)

Dokumen ini menjelaskan desain schema PostgreSQL untuk modul **MKT-10 Supplier
& Wholesale Management**. Modul ini memperluas master `supply_chain.suppliers`
dari SCM-01 tanpa menduplikasi data supplier.

- Schema: `wholesale`
- Migration: `drizzle/0013_*.sql`
- Definisi Drizzle: `src/db/schema/wholesale.ts`
- Route: `src/routes/wholesale/`
- Total tabel: **9**
- Total enum: **9**

---

## 1. Prinsip Desain

1. **Satu master supplier** - profil supplier tetap di `supply_chain.suppliers`;
   modul ini menambah kontak, dokumen, katalog, dan price list yang merujuk
   supplier tersebut.
2. **Berbasis merchant** - seluruh data dimiliki satu merchant dan mengikuti
   `assertMerchantAccess`.
3. **Katalog terhubung** - produk supplier dapat ditautkan ke
   `catalog.products` dan `catalog.product_skus` sehingga harga grosir selaras
   dengan katalog merchant.
4. **Harga bertingkat** - price list menyimpan beberapa harga untuk produk
   yang sama berdasarkan kuantitas minimum.
5. **Tier pelanggan** - tier menentukan minimal nilai order dan diskon, lalu
   pelanggan grosir merujuk tier tersebut.
6. **Pesanan dengan total terhitung** - subtotal, diskon, dan grand total
   dihitung ulang dari item setiap kali item berubah.
7. **Lifecycle pesanan jelas** - `draft → submitted → confirmed → processing →
   shipped → completed`, dengan jalur `cancelled`.
8. **Soft delete master** - produk supplier dan pelanggan grosir memakai
   `deleted_at`; dokumen, kontak, tier, price list, dan pesanan bersifat
   historis.

---

## 2. Integrasi Modul

| Modul | Integrasi |
| --- | --- |
| `supply_chain.suppliers` | Master supplier yang diperluas |
| `catalog.products` / `catalog.product_skus` | Tautan produk supplier ke katalog merchant |
| `core.merchants` | Pemilik data grosir |
| `core.users` | Pembuat price list, pengunggah dokumen, pembuat pesanan |
| `governance.audit_logs` | Jejak audit aksi `wholesale.*` |
| `logistics` | Pesanan grosir dapat ditindaklanjuti dengan pengiriman |

---

## 3. Enum

| Enum | Nilai |
| --- | --- |
| `supplier_contact_role` | `primary`, `sales`, `finance`, `operations`, `support`, `other` |
| `supplier_document_type` | `legality`, `tax`, `certification`, `insurance`, `contract`, `other` |
| `supplier_document_status` | `valid`, `expiring`, `expired`, `revoked` |
| `supplier_product_status` | `active`, `inactive`, `discontinued` |
| `price_list_status` | `draft`, `active`, `expired`, `inactive` |
| `wholesale_tier_status` | `active`, `inactive` |
| `wholesale_customer_status` | `active`, `inactive`, `suspended` |
| `wholesale_order_status` | `draft`, `submitted`, `confirmed`, `processing`, `shipped`, `completed`, `cancelled` |
| `wholesale_payment_status` | `unpaid`, `partial`, `paid`, `refunded` |

---

## 4. Tabel

### 4.1 `wholesale.supplier_contacts`

Kontak narahubung supplier.

Kolom penting: `id`, `merchant_id`, `supplier_id`, `name`, `role`, `position`,
`email`, `phone`, `is_primary`, `notes`, timestamps. Hanya satu kontak utama
per supplier (ditegakkan di API).

### 4.2 `wholesale.supplier_documents`

Dokumen legalitas, pajak, sertifikasi, asuransi, dan kontrak.

Kolom penting: `id`, `merchant_id`, `supplier_id`, `document_type`,
`document_number`, `title`, `issued_at`, `expires_at`, `file_url`, `status`,
`notes`, `uploaded_by`, timestamps.

### 4.3 `wholesale.supplier_products`

Katalog produk yang dipasok supplier.

Kolom penting: `id`, `merchant_id`, `supplier_id`, `product_id`, `sku_id`,
`code`, `name`, `category`, `unit`, `base_price`, `currency`,
`min_order_quantity`, `lead_time_days`, `status`, `notes`, timestamps,
`deleted_at`. Unik `(supplier_id, code)`.

### 4.4 `wholesale.supplier_price_lists`

Header price list supplier.

Kolom penting: `id`, `merchant_id`, `supplier_id`, `code`, `name`, `currency`,
`valid_from`, `valid_to`, `status`, `notes`, `created_by`, timestamps.
Unik `(supplier_id, code)`.

### 4.5 `wholesale.supplier_price_list_items`

Harga bertingkat per produk supplier.

Kolom penting: `id`, `price_list_id`, `supplier_product_id`, `min_quantity`,
`unit_price`, `discount_percent`, `notes`, timestamps.
Unik `(price_list_id, supplier_product_id, min_quantity)`.

### 4.6 `wholesale.wholesale_tiers`

Tingkatan pelanggan grosir.

Kolom penting: `id`, `merchant_id`, `code`, `name`, `min_order_value`,
`discount_percent`, `status`, `notes`, timestamps.
Unik `(merchant_id, code)`.

### 4.7 `wholesale.wholesale_customers`

Pelanggan grosir.

Kolom penting: `id`, `merchant_id`, `tier_id`, `code`, `name`, `business_name`,
`contact_name`, `phone`, `email`, `address`, `city`, `province`, `postal_code`,
`credit_limit`, `payment_term_days`, `status`, `notes`, timestamps,
`deleted_at`. Unik `(merchant_id, code)`.

### 4.8 `wholesale.wholesale_orders`

Header pesanan grosir.

Kolom penting: `id`, `merchant_id`, `customer_id`, `order_number`, `status`,
`payment_status`, `currency`, `subtotal`, `discount_total`, `tax_total`,
`shipping_total`, `grand_total`, `ordered_at`, `expected_at`, `confirmed_at`,
`shipped_at`, `completed_at`, `cancelled_at`, `notes`, `created_by`,
timestamps. Unik `order_number`.

### 4.9 `wholesale.wholesale_order_items`

Item pesanan grosir.

Kolom penting: `id`, `order_id`, `supplier_product_id`, `product_id`, `sku_id`,
`description`, `quantity`, `unit_price`, `discount_percent`, `line_total`,
`notes`, timestamps.

---

## 5. Alur Pesanan

```
draft ──► submitted ──► confirmed ──► processing ──► shipped ──► completed
  │            │             │              │
  └────────────┴─────────────┴──────────────┴──────► cancelled
```

- `confirm` menerima status `draft` atau `submitted`.
- `process` hanya dari `confirmed`.
- `ship` dari `confirmed` atau `processing`.
- `complete` hanya dari `shipped`.
- `cancel` dari `draft`, `submitted`, `confirmed`, atau `processing`.
- Item pesanan tidak dapat ditambah/diubah setelah `completed` atau
  `cancelled`.

---

## 6. Endpoint API

Base: `/api/v1/wholesale`

| Method | Path | Permission |
| --- | --- | --- |
| GET | `/supplier-options` | `wholesale:read` |
| GET/POST | `/supplier-contacts` | `wholesale:read` / `wholesale:write` |
| PATCH/DELETE | `/supplier-contacts/:id` | `wholesale:write` / `wholesale:manage` |
| GET/POST | `/supplier-documents` | `wholesale:read` / `wholesale:write` |
| PATCH/DELETE | `/supplier-documents/:id` | `wholesale:write` / `wholesale:manage` |
| GET/POST | `/supplier-products` | `wholesale:read` / `wholesale:write` |
| GET/PATCH/DELETE | `/supplier-products/:id` | `wholesale:read` / `wholesale:write` / `wholesale:manage` |
| GET | `/supplier-product-options` | `wholesale:read` |
| GET/POST | `/price-lists` | `wholesale:read` / `wholesale:write` |
| GET/PATCH/DELETE | `/price-lists/:id` | `wholesale:read` / `wholesale:write` / `wholesale:manage` |
| GET | `/price-list-options` | `wholesale:read` |
| GET/POST | `/price-list-items` | `wholesale:read` / `wholesale:write` |
| PATCH/DELETE | `/price-list-items/:id` | `wholesale:write` / `wholesale:manage` |
| GET/POST | `/tiers` | `wholesale:read` / `wholesale:write` |
| PATCH/DELETE | `/tiers/:id` | `wholesale:write` / `wholesale:manage` |
| GET/POST | `/customers` | `wholesale:read` / `wholesale:write` |
| GET/PATCH/DELETE | `/customers/:id` | `wholesale:read` / `wholesale:write` / `wholesale:manage` |
| GET | `/customer-options` | `wholesale:read` |
| GET/POST | `/orders` | `wholesale:read` / `wholesale:write` |
| GET/PATCH | `/orders/:id` | `wholesale:read` / `wholesale:write` |
| POST | `/orders/:id/confirm` | `wholesale:write` |
| POST | `/orders/:id/process` | `wholesale:write` |
| POST | `/orders/:id/ship` | `wholesale:write` |
| POST | `/orders/:id/complete` | `wholesale:write` |
| POST | `/orders/:id/cancel` | `wholesale:write` |
| GET/POST | `/order-items` | `wholesale:read` / `wholesale:write` |
| PATCH/DELETE | `/order-items/:id` | `wholesale:write` / `wholesale:manage` |

---

## 7. Catatan Implementasi

- Seluruh aksi tulis mencatat audit log berawalan `wholesale.*`.
- Supplier, produk supplier, dan tier divalidasi harus berasal dari merchant
  yang sama dengan entitas induk.
- Kode produk supplier, price list, tier, pelanggan, dan nomor pesanan dibuat
  otomatis (`generateCode`) bila tidak diisi.
- `line_total` dihitung dari `quantity × unit_price` dikurangi diskon
  persentase; `recalcOrderTotals()` memperbarui header pesanan setelah item
  berubah.
- Kontak utama bersifat eksklusif per supplier.
