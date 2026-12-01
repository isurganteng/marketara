# Database Komunitas & Integrasi Pemerintah (SYS-09/10)

Dokumen ini menjelaskan desain schema PostgreSQL untuk **SYS-09 Community &
Business Engagement** dan **SYS-10 Government Integration**.

- Schema: `engagement`
- Migration: `drizzle/0017_*.sql`
- Definisi Drizzle: `src/db/schema/engagement.ts`
- Route: `src/routes/engagement/`
- Total tabel: **11**
- Total enum: **17**

---

## 1. Prinsip Desain

1. **Komunitas terbuka** - grup, postingan, komentar, dan acara dapat dibaca
   seluruh pengguna login; penulisan memakai permission komunitas.
2. **Keanggotaan fleksibel** - anggota dapat berupa pengguna atau merchant.
3. **Konten termoderasi** - postingan dan komentar memiliki status
   (`draft`/`published`/`hidden`, `visible`/`hidden`).
4. **Acara dan pendaftaran** - acara menyimpan jadwal, lokasi, kapasitas, dan
   status; pendaftaran mencatat kehadiran peserta.
5. **Instansi sebagai mitra** - instansi pemerintah menjadi induk program,
   laporan regulasi, dan perizinan.
6. **Program terukur** - program memiliki anggaran, kuota, periode, status, dan
   daftar persyaratan.
7. **Pengajuan terlacak** - pengajuan merchant memiliki nomor unik, status
   lifecycle, nominal disetujui, dan catatan peninjau.
8. **Laporan dan izin** - laporan regulasi mendukung periode dan lampiran;
   perizinan menyimpan masa berlaku serta status.
9. **Audit menyeluruh** - seluruh aksi tulis mencatat audit `community.*` dan
   `government.*`.

---

## 2. Integrasi Modul

| Modul | Integrasi |
| --- | --- |
| `core.users` | Anggota komunitas, penulis postingan/komentar, pendaftar acara |
| `core.merchants` | Anggota merchant, pengaju program, pemilik izin |
| `core.markets` | Grup komunitas pasar dan laporan regulasi pasar |
| `governance.audit_logs` | Jejak audit aksi komunitas dan pemerintah |
| `funding` / `business` | Program pemerintah dapat melengkapi pendanaan usaha |

---

## 3. Enum

| Enum | Nilai |
| --- | --- |
| `community_group_type` | `community`, `association`, `cooperative`, `forum`, `program` |
| `community_group_status` | `active`, `inactive`, `archived` |
| `community_member_role` | `member`, `moderator`, `admin` |
| `community_member_status` | `active`, `inactive`, `pending` |
| `community_post_type` | `announcement`, `discussion`, `question`, `event` |
| `community_post_status` | `draft`, `published`, `hidden` |
| `community_comment_status` | `visible`, `hidden` |
| `community_event_type` | `workshop`, `training`, `bazaar`, `meeting`, `webinar`, `other` |
| `community_event_status` | `draft`, `published`, `ongoing`, `completed`, `cancelled` |
| `event_registration_status` | `registered`, `confirmed`, `attended`, `cancelled`, `no_show` |
| `government_agency_level` | `national`, `provincial`, `city`, `district` |
| `government_program_type` | `subsidy`, `training`, `grant`, `licensing`, `certification`, `other` |
| `government_program_status` | `draft`, `open`, `closed`, `archived` |
| `program_application_status` | `draft`, `submitted`, `under_review`, `approved`, `rejected`, `disbursed` |
| `regulatory_report_type` | `tax`, `permit`, `occupancy`, `food_safety`, `environment`, `other` |
| `regulatory_report_status` | `draft`, `submitted`, `accepted`, `rejected` |
| `business_license_status` | `active`, `expiring`, `expired`, `revoked` |

---

## 4. Tabel

### 4.1 `engagement.community_groups`

Grup komunitas bisnis.

Kolom penting: `id`, `code`, `name`, `description`, `type`, `status`,
`market_id`, `merchant_id`, `member_count`, `created_by`, timestamps,
`deleted_at`. Kode unik.

### 4.2 `engagement.community_members`

Keanggotaan grup.

Kolom penting: `id`, `group_id`, `user_id`, `merchant_id`, `role`, `status`,
`joined_at`, timestamps.

### 4.3 `engagement.community_posts`

Postingan komunitas.

Kolom penting: `id`, `group_id`, `author_user_id`, `type`, `status`, `title`,
`content`, `is_pinned`, `published_at`, timestamps.

### 4.4 `engagement.community_comments`

Komentar postingan (mendukung balasan via `parent_id`).

Kolom penting: `id`, `post_id`, `author_user_id`, `parent_id`, `content`,
`status`, timestamps.

### 4.5 `engagement.community_events`

Acara komunitas.

Kolom penting: `id`, `group_id`, `merchant_id`, `title`, `description`,
`event_type`, `status`, `starts_at`, `ends_at`, `location`, `is_online`,
`capacity`, `created_by`, timestamps.

### 4.6 `engagement.event_registrations`

Pendaftaran peserta acara.

Kolom penting: `id`, `event_id`, `user_id`, `merchant_id`, `status`,
`registered_at`, timestamps. Unik `(event_id, user_id)`.

### 4.7 `engagement.government_agencies`

Direktori instansi pemerintah.

Kolom penting: `id`, `code`, `name`, `level`, `sector`, `description`,
`contact_email`, `contact_phone`, `website`, `address`, `is_active`,
timestamps, `deleted_at`. Kode unik.

### 4.8 `engagement.government_programs`

Program pemerintah.

Kolom penting: `id`, `agency_id`, `code`, `name`, `description`,
`program_type`, `budget`, `currency`, `quota`, `open_at`, `close_at`,
`status`, `requirements` (JSONB array), `created_by`, timestamps. Kode unik.

### 4.9 `engagement.program_applications`

Pengajuan merchant untuk program.

Kolom penting: `id`, `program_id`, `merchant_id`, `application_number`,
`status`, `submitted_at`, `reviewed_at`, `approved_amount`, `reviewer_notes`,
`documents` (JSONB), `created_by`, timestamps. Nomor unik.

### 4.10 `engagement.regulatory_reports`

Laporan regulasi.

Kolom penting: `id`, `agency_id`, `merchant_id`, `market_id`, `report_number`,
`report_type`, `period_start`, `period_end`, `status`, `submitted_at`, `notes`,
`attachments` (JSONB), `created_by`, timestamps. Nomor unik.

### 4.11 `engagement.business_licenses`

Perizinan usaha.

Kolom penting: `id`, `agency_id`, `merchant_id`, `license_number`,
`license_type`, `issued_at`, `expires_at`, `status`, `document_url`, `notes`,
timestamps. Nomor izin unik.

---

## 5. Alur Status

```
Acara:      draft ──► published ──► ongoing ──► completed
                         └────────► cancelled
Pendaftaran: registered ──► confirmed ──► attended
                   └────────► cancelled / no_show
Pengajuan:  draft ──► submitted ──► under_review ──► approved ──► disbursed
                                             └────► rejected
Laporan:    draft ──► submitted ──► accepted / rejected
Izin:       active ──► expiring ──► expired
                  └─► revoked
```

---

## 6. Endpoint API

Base: `/api/v1/engagement`

| Method | Path | Permission |
| --- | --- | --- |
| GET/POST | `/groups` | `community:read` / `community:write` |
| GET/PATCH/DELETE | `/groups/:id` | `community:read` / `community:write` / `community:manage` |
| GET/POST | `/members` | `community:read` / `community:write` |
| PATCH/DELETE | `/members/:id` | `community:write` / `community:manage` |
| GET/POST | `/posts` | `community:read` / `community:write` |
| PATCH/DELETE | `/posts/:id` | `community:write` / `community:manage` |
| GET/POST | `/comments` | `community:read` / `community:write` |
| PATCH/DELETE | `/comments/:id` | `community:write` / `community:manage` |
| GET/POST | `/events` | `community:read` / `community:write` |
| GET/PATCH/DELETE | `/events/:id` | `community:read` / `community:write` / `community:manage` |
| GET/POST | `/registrations` | `community:read` / `community:write` |
| PATCH/DELETE | `/registrations/:id` | `community:write` / `community:manage` |
| GET/POST | `/agencies` | `government:read` / `government:write` |
| PATCH/DELETE | `/agencies/:id` | `government:write` / `government:manage` |
| GET/POST | `/programs` | `government:read` / `government:write` |
| GET/PATCH/DELETE | `/programs/:id` | `government:read` / `government:write` / `government:manage` |
| GET/POST | `/applications` | `government:read` / `government:write` |
| GET/PATCH | `/applications/:id` | `government:read` / `government:write` |
| POST | `/applications/:id/submit`, `/review`, `/approve`, `/reject`, `/disburse` | `government:write` |
| GET/POST | `/reports` | `government:read` / `government:write` |
| GET/PATCH | `/reports/:id` | `government:read` / `government:write` |
| POST | `/reports/:id/submit`, `/accept`, `/reject` | `government:write` |
| GET/POST | `/licenses` | `government:read` / `government:write` |
| PATCH/DELETE | `/licenses/:id` | `government:write` / `government:manage` |

---

## 7. Catatan Implementasi

- Grup, postingan, komentar, acara, instansi, dan program bersifat global dan
  dapat dibaca seluruh pengguna login.
- Pendaftaran acara, pengajuan program, laporan regulasi, dan perizinan dibatasi
  pada merchant yang dapat diakses pengguna; admin platform melihat semuanya.
- `member_count` pada grup dihitung ulang setiap anggota ditambah, diubah, atau
  dihapus.
- Laporan tanpa merchant hanya dapat dibuat/diubah admin platform.
- Nomor pengajuan, laporan, kode grup/instansi/program dibuat otomatis bila
  tidak diisi.
- Seluruh aksi tulis mencatat audit `community.*` dan `government.*`.
