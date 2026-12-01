# Database Dashboard Pasar & Intelijen Data (MKT-14/15)

Dokumen ini menjelaskan desain schema PostgreSQL untuk modul **MKT-14 Market
Management Dashboard & MKT-15 Data Intelligence**.

- Schema: `intelligence`
- Migration: `drizzle/0015_*.sql`
- Definisi Drizzle: `src/db/schema/intelligence.ts`
- Route: `src/routes/intelligence/`
- Total tabel: **8**
- Total enum: **10**

---

## 1. Prinsip Desain

1. **Kepemilikan fleksibel** - data intelijen dapat dimiliki merchant, pasar,
   atau bersifat global (khusus admin platform).
2. **Metrik terdefinisi** - semua nilai merujuk `metric_definitions` agar
   satuan dan agregasi konsisten.
3. **Snapshot historis** - nilai metrik disimpan per periode, bukan hanya
   angka terkini.
4. **Dashboard tersusun widget** - dashboard menyimpan layout, widget menyimpan
   tipe visualisasi dan metrik.
5. **Insight dapat ditindaklanjuti** - insight memiliki tingkat keparahan,
   rekomendasi, dan status (`new → reviewed → actioned/dismissed`).
6. **Laporan dan prediksi terpisah** - laporan merangkum periode, prediksi
   menyimpan horizon beserta rentang keyakinan.
7. **Benchmark terukur** - nilai metrik dibandingkan dengan persentil dan
   kohort pasar sejenis.
8. **Audit menyeluruh** - seluruh aksi tulis mencatat audit `intelligence.*`.

---

## 2. Integrasi Modul

| Modul | Integrasi |
| --- | --- |
| `core.markets` | Pasar yang dimonitor |
| `core.organizations` | Akses pasar melalui keanggotaan organisasi |
| `core.merchants` | Data intelijen tingkat merchant |
| `analytics` | Sumber data ETL dan laporan mentah |
| `governance.audit_logs` | Jejak audit aksi `intelligence.*` |
| `governance` | Klasifikasi data untuk metrik sensitif |

---

## 3. Enum

| Enum | Nilai |
| --- | --- |
| `metric_category` | `occupancy`, `revenue`, `traffic`, `tenant`, `operations`, `finance`, `customer`, `other` |
| `metric_aggregation` | `sum`, `avg`, `min`, `max`, `count`, `ratio` |
| `dashboard_status` | `active`, `inactive` |
| `widget_type` | `metric`, `line_chart`, `bar_chart`, `pie_chart`, `table`, `map`, `list` |
| `insight_type` | `occupancy`, `revenue`, `traffic`, `tenant`, `trend`, `anomaly`, `benchmark` |
| `insight_severity` | `info`, `low`, `medium`, `high`, `critical` |
| `insight_status` | `new`, `reviewed`, `actioned`, `dismissed` |
| `report_type` | `daily`, `weekly`, `monthly`, `quarterly`, `yearly`, `custom` |
| `report_status` | `draft`, `generating`, `ready`, `failed`, `archived` |
| `prediction_status` | `draft`, `published`, `archived` |

---

## 4. Tabel

### 4.1 `intelligence.metric_definitions`

Katalog metrik global.

Kolom penting: `id`, `key`, `name`, `description`, `category`, `unit`,
`aggregation`, `is_active`, timestamps. Key unik.

### 4.2 `intelligence.metric_snapshots`

Nilai metrik per periode.

Kolom penting: `id`, `merchant_id`, `market_id`, `metric_id`, `period_date`,
`value`, `dimension` (JSONB), `source`, timestamps.

### 4.3 `intelligence.dashboards`

Dashboard pemantauan.

Kolom penting: `id`, `merchant_id`, `market_id`, `code`, `name`, `description`,
`layout` (JSONB), `status`, `created_by`, timestamps, `deleted_at`.
Kode unik.

### 4.4 `intelligence.dashboard_widgets`

Widget pada dashboard.

Kolom penting: `id`, `dashboard_id`, `code`, `type`, `title`, `metric_id`,
`config` (JSONB), `sort_order`, `width`, `is_active`, timestamps.
Unik `(dashboard_id, code)`.

### 4.5 `intelligence.market_insights`

Insight dan rekomendasi pasar.

Kolom penting: `id`, `merchant_id`, `market_id`, `type`, `severity`, `status`,
`title`, `summary`, `recommendation`, `period_start`, `period_end`,
`confidence`, `metadata`, timestamps.

### 4.6 `intelligence.market_reports`

Laporan pasar.

Kolom penting: `id`, `merchant_id`, `market_id`, `report_number`, `title`,
`report_type`, `period_start`, `period_end`, `status`, `summary` (JSONB),
`file_url`, `generated_at`, `created_by`, timestamps. Nomor unik.

### 4.7 `intelligence.market_benchmarks`

Benchmark metrik terhadap kohort.

Kolom penting: `id`, `merchant_id`, `market_id`, `metric_id`, `period_date`,
`value`, `percentile`, `cohort`, timestamps.

### 4.8 `intelligence.metric_predictions`

Prediksi nilai metrik.

Kolom penting: `id`, `merchant_id`, `market_id`, `metric_id`, `horizon_date`,
`predicted_value`, `lower_bound`, `upper_bound`, `model`, `confidence`,
`status`, timestamps.

---

## 5. Alur Status

```
Insight:   new ──► reviewed ──► actioned
              └──────────────► dismissed

Laporan:   draft ──► generating ──► ready ──► archived
Prediksi:  draft ──► published ──► archived
```

- Membuat laporan menyimpan status awal; aksi `generate` mengisi
  `generated_at` dan ringkasan.
- Prediksi harus diterbitkan sebelum dianggap aktif.
- Insight baru dapat ditinjau, ditindaklanjuti, atau diabaikan.

---

## 6. Endpoint API

Base: `/api/v1/intelligence`

| Method | Path | Permission |
| --- | --- | --- |
| GET | `/metrics` | `intelligence:read` |
| POST/PATCH/DELETE | `/metrics`, `/metrics/:id` | `intelligence:manage` |
| GET | `/metric-options` | `intelligence:read` |
| GET/POST | `/snapshots` | `intelligence:read` / `intelligence:write` |
| PATCH/DELETE | `/snapshots/:id` | `intelligence:write` / `intelligence:manage` |
| GET/POST | `/dashboards` | `intelligence:read` / `intelligence:write` |
| GET/PATCH/DELETE | `/dashboards/:id` | `intelligence:read` / `intelligence:write` / `intelligence:manage` |
| GET/POST | `/widgets` | `intelligence:read` / `intelligence:write` |
| PATCH/DELETE | `/widgets/:id` | `intelligence:write` / `intelligence:manage` |
| GET/POST | `/insights` | `intelligence:read` / `intelligence:write` |
| GET/PATCH | `/insights/:id` | `intelligence:read` / `intelligence:write` |
| POST | `/insights/:id/review`, `/action`, `/dismiss` | `intelligence:write` |
| GET/POST | `/reports` | `intelligence:read` / `intelligence:write` |
| GET/PATCH | `/reports/:id` | `intelligence:read` / `intelligence:write` |
| POST | `/reports/:id/generate`, `/archive` | `intelligence:write` |
| GET/POST | `/benchmarks` | `intelligence:read` / `intelligence:write` |
| PATCH/DELETE | `/benchmarks/:id` | `intelligence:write` / `intelligence:manage` |
| GET/POST | `/predictions` | `intelligence:read` / `intelligence:write` |
| PATCH | `/predictions/:id` | `intelligence:write` |
| POST | `/predictions/:id/publish`, `/archive` | `intelligence:write` |

---

## 7. Catatan Implementasi

- Data dengan `merchant_id` dan `market_id` kosong hanya dapat dikelola admin
  platform.
- Akses pasar diperiksa melalui organisasi pemilik pasar
  (`organization_members`).
- Semua aksi tulis mencatat audit `intelligence.*`.
- Widget hanya dapat merujuk metrik yang terdefinisi.
- `generate` laporan hanya membuat ringkasan metadata; integrasi pembuatan
  berkas PDF/Excel dapat ditambahkan kemudian melalui `file_url`.
