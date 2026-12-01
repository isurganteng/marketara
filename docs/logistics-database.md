# Database Logistik, Pengiriman & Pengemudi (MKT-09)

Dokumen ini menjelaskan desain schema PostgreSQL untuk modul **MKT-09
Logistics, Delivery & Driver Management**.

- Schema: `logistics`
- Migration: `drizzle/0012_*.sql`
- Definisi Drizzle: `src/db/schema/logistics.ts`
- Route: `src/routes/logistics/`
- Total tabel: **8**
- Total enum: **15**

---

## 1. Prinsip Desain

1. **Berbasis merchant** - seluruh data operasional dimiliki satu merchant;
   akses mengikuti `assertMerchantAccess` dan `merchantScopeCondition`.
2. **Penyedia fleksibel** - satu merchant dapat memakai kurir, kargo, layanan
   instan, pihak ketiga, atau armada internal.
3. **Zona bertarif** - tarif dasar, tarif per km, ETA, dan dukungan COD
   disimpan per zona agar ongkir dapat dihitung konsisten.
4. **Pengemudi dan kendaraan terpisah** - pengemudi dapat berganti kendaraan,
   kendaraan dapat dipakai lintas shift, dan keduanya memiliki status sendiri.
5. **Status pengiriman terkontrol** - perpindahan status divalidasi di API
   (`pending → assigned → picked_up → in_transit → out_for_delivery →
   delivered`), termasuk jalur gagal, retur, dan pembatalan.
6. **Pelacakan otomatis** - setiap perubahan status dan penugasan menulis
   `delivery_tracking_events` sehingga riwayat resi lengkap.
7. **Shift dan insiden terukur** - shift menyimpan odometer, jarak, jumlah
   antar, dan kas terkumpul; insiden menyimpan tipe, keparahan, status, dan
   resolusi.
8. **Soft delete** - master data (penyedia, zona, pengemudi, kendaraan)
   memakai `deleted_at`; pengiriman, event, dan shift bersifat historis.

---

## 2. Integrasi Modul

| Modul | Integrasi |
| --- | --- |
| `core.merchants` | Pemilik seluruh data logistik |
| `core.users` | Akun pengemudi opsional, pencatat event, pelapor insiden |
| `commerce.orders` | Pengiriman dapat merujuk order commerce |
| `governance.audit_logs` | Jejak audit aksi `logistics.*` |
| `supply_chain.dispatch_records` | Pengiriman gudang dapat ditindaklanjuti sebagai resi logistik |
| `platform` | Notifikasi dan integrasi pelacakan pihak ketiga |

---

## 3. Enum

| Enum | Nilai |
| --- | --- |
| `provider_type` | `courier`, `freight`, `instant`, `third_party`, `internal` |
| `provider_status` | `active`, `inactive`, `suspended` |
| `zone_status` | `active`, `inactive` |
| `driver_type` | `internal`, `partner`, `freelance` |
| `driver_status` | `active`, `inactive`, `suspended` |
| `driver_availability` | `available`, `on_delivery`, `break`, `offline` |
| `vehicle_type` | `motorcycle`, `car`, `van`, `truck`, `bicycle`, `other` |
| `vehicle_status` | `active`, `maintenance`, `inactive` |
| `shipment_status` | `pending`, `assigned`, `picked_up`, `in_transit`, `out_for_delivery`, `delivered`, `failed`, `returned`, `cancelled` |
| `shipment_priority` | `low`, `normal`, `high`, `urgent` |
| `tracking_event_type` | `status_update`, `location_update`, `note`, `exception`, `proof_of_delivery` |
| `driver_shift_status` | `open`, `closed` |
| `delivery_incident_type` | `late_delivery`, `damaged`, `lost`, `failed_delivery`, `accident`, `other` |
| `delivery_incident_severity` | `low`, `medium`, `high`, `critical` |
| `delivery_incident_status` | `open`, `investigating`, `resolved`, `closed` |

---

## 4. Tabel

### 4.1 `logistics.logistics_providers`

Master penyedia jasa logistik per merchant.

Kolom penting: `id`, `merchant_id`, `code`, `name`, `type`, `contact_name`,
`contact_email`, `contact_phone`, `tracking_url`, `coverage_area`, `status`,
`notes`, `created_by`, timestamps, `deleted_at`. Unik `(merchant_id, code)`.

### 4.2 `logistics.delivery_zones`

Zona layanan dan tarif pengiriman.

Kolom penting: `id`, `merchant_id`, `provider_id`, `code`, `name`, `city`,
`province`, `postal_codes` (JSONB array), `base_fee`, `per_km_fee`,
`min_eta_minutes`, `max_eta_minutes`, `cod_enabled`, `status`, `notes`,
timestamps, `deleted_at`. Unik `(merchant_id, code)`.

### 4.3 `logistics.drivers`

Profil pengemudi.

Kolom penting: `id`, `merchant_id`, `user_id`, `code`, `name`, `phone`,
`email`, `license_number`, `license_expiry`, `type`, `status`,
`availability`, `rating`, `total_deliveries`, `notes`, timestamps,
`deleted_at`. Unik `(merchant_id, code)`.

### 4.4 `logistics.driver_vehicles`

Kendaraan operasional pengemudi.

Kolom penting: `id`, `merchant_id`, `driver_id`, `plate_number`, `type`,
`brand`, `model`, `capacity_kg`, `capacity_volume`, `status`,
`insurance_expiry`, `notes`, timestamps, `deleted_at`.
Unik `(merchant_id, plate_number)`.

### 4.5 `logistics.delivery_shipments`

Pengiriman (resi) beserta penerima, tujuan, dan biaya.

Kolom penting: `id`, `merchant_id`, `order_id`, `provider_id`, `zone_id`,
`driver_id`, `vehicle_id`, `tracking_number`, `status`, `priority`,
`recipient_name`, `recipient_phone`, `recipient_email`, `delivery_address`,
`city`, `province`, `postal_code`, `package_count`, `weight_kg`, `volume_m3`,
`shipping_fee`, `cod_amount`, `scheduled_pickup_at`, `scheduled_delivery_at`,
`picked_up_at`, `delivered_at`, `notes`, `proof_of_delivery`, `metadata`,
`created_by`, timestamps. Unik `tracking_number`.

### 4.6 `logistics.delivery_tracking_events`

Riwayat pelacakan per pengiriman.

Kolom penting: `id`, `shipment_id`, `event_type`, `status`, `location`,
`latitude`, `longitude`, `description`, `occurred_at`, `recorded_by`,
`created_at`.

### 4.7 `logistics.driver_shifts`

Shift kerja pengemudi dan rekap operasional.

Kolom penting: `id`, `merchant_id`, `driver_id`, `vehicle_id`,
`shift_number`, `status`, `started_at`, `ended_at`, `start_odometer`,
`end_odometer`, `total_deliveries`, `total_distance_km`, `cash_collected`,
`notes`, timestamps. Unik `shift_number`.

### 4.8 `logistics.delivery_incidents`

Insiden pengiriman dan penanganannya.

Kolom penting: `id`, `merchant_id`, `shipment_id`, `driver_id`,
`incident_number`, `type`, `severity`, `status`, `title`, `description`,
`reported_at`, `resolved_at`, `resolution`, `reported_by`, `assigned_to`,
`metadata`, timestamps. Unik `incident_number`.

---

## 5. Alur Status Pengiriman

```
pending ──► assigned ──► picked_up ──► in_transit ──► out_for_delivery ──► delivered
   │            │             │              │                 │
   └─ cancelled └─ cancelled  └─ failed ─────┘                 ├─ failed ─► returned
                              └─ cancelled                    └─ returned
```

Perubahan status otomatis:

- `picked_up` mengisi `picked_up_at`.
- `delivered` mengisi `delivered_at`, menambah `drivers.total_deliveries`, dan
  mengembalikan ketersediaan pengemudi menjadi `available`.
- `failed`, `returned`, dan `cancelled` mengembalikan ketersediaan pengemudi.
- Setiap perubahan menulis event `status_update` (pembatalan memakai
  `exception`).

---

## 6. Endpoint API

Base: `/api/v1/logistics`

| Method | Path | Permission |
| --- | --- | --- |
| GET/POST | `/providers` | `logistics:read` / `logistics:write` |
| GET/PATCH/DELETE | `/providers/:id` | `logistics:read` / `logistics:write` / `logistics:manage` |
| GET | `/provider-options` | `logistics:read` |
| GET/POST | `/zones` | `logistics:read` / `logistics:write` |
| GET/PATCH/DELETE | `/zones/:id` | `logistics:read` / `logistics:write` / `logistics:manage` |
| GET/POST | `/drivers` | `logistics:read` / `logistics:write` |
| GET/PATCH/DELETE | `/drivers/:id` | `logistics:read` / `logistics:write` / `logistics:manage` |
| GET | `/driver-options` | `logistics:read` |
| GET/POST | `/vehicles` | `logistics:read` / `logistics:write` |
| GET/PATCH/DELETE | `/vehicles/:id` | `logistics:read` / `logistics:write` / `logistics:manage` |
| GET | `/vehicle-options` | `logistics:read` |
| GET/POST | `/shipments` | `logistics:read` / `logistics:write` |
| GET/PATCH | `/shipments/:id` | `logistics:read` / `logistics:write` |
| POST | `/shipments/:id/assign` | `logistics:write` |
| POST | `/shipments/:id/status` | `logistics:write` |
| POST | `/shipments/:id/cancel` | `logistics:write` |
| GET/POST | `/tracking-events` | `logistics:read` / `logistics:write` |
| GET/POST | `/shifts` | `logistics:read` / `logistics:write` |
| GET | `/shifts/:id` | `logistics:read` |
| POST | `/shifts/:id/close` | `logistics:write` |
| GET/POST | `/incidents` | `logistics:read` / `logistics:write` |
| GET/PATCH/DELETE | `/incidents/:id` | `logistics:read` / `logistics:write` / `logistics:manage` |
| POST | `/incidents/:id/resolve` | `logistics:write` |

---

## 7. Catatan Implementasi

- Semua aksi tulis mencatat audit log dengan aksi berawalan `logistics.*`.
- Relasi penyedia, zona, pengemudi, dan kendaraan divalidasi harus berasal dari
  merchant yang sama dengan pengiriman.
- Satu pengemudi hanya boleh memiliki satu shift `open`.
- Nomor resi, nomor shift, dan nomor insiden dibuat otomatis dengan
  `generateCode()` bila tidak diisi, dan divalidasi unik.
- `proof_of_delivery` dan `metadata` disiapkan untuk integrasi bukti foto,
  tanda tangan, dan data pihak ketiga tanpa mengubah skema.
