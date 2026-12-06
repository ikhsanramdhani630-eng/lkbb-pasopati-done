# Portal LKBB Pasopati — Laravel + Next.js

Konversi `portal.html` menjadi dua aplikasi:

- `frontend/` — Next.js 16 (App Router, TypeScript). Menampilkan CSS, markup, dan script asli apa adanya agar desain, layout, ornamen, warna, dan tombol tidak berubah.
- `backend/` — Laravel 12. Menyimpan state portal secara terpusat di SQLite: daftar sekolah, matriks nilai, rekap, temp, PIN, dan status live score.

File `portal.html` di root sekarang adalah versi terbaru yang disalin dari project voting:

```text
E:\laragon\www\lkbb-voting pasopati\lkbb-voting pasopati\portal.html
```

File di `frontend/app/globals.css`, `frontend/lib/portal-markup.ts`, `frontend/public/portal-legacy.js`, dan `frontend/public/assets/` dihasilkan oleh `scripts/build-from-html.mjs`. Script portal yang sama juga dibuat di `lkbb-voting pasopati/public/portal-legacy.js` agar portal dan voting berjalan lewat satu website.

## Prasyarat

- Node.js 20+
- PHP 8.2+ dengan ekstensi `pdo_sqlite`
- Composer

## Setup pertama kali

### 1. Laravel

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Pastikan `.env` menggunakan SQLite:

```dotenv
DB_CONNECTION=sqlite
```

File `database/database.sqlite` sudah tersedia di proyek ini. Jika belum ada:

```bash
type nul > database/database.sqlite
```

Lalu jalankan migrasi:

```bash
php artisan migrate
```

### 2. Next.js

```bash
cd frontend
npm install
```

Jika ingin membangkitkan ulang file turunan dari `portal.html` (misalnya setelah mengedit HTML asli):

```bash
cd ..
node scripts/build-from-html.mjs
```

Jika folder host berbeda lokasi, arahkan output script portal untuk aplikasi voting dengan `PORTAL_HOST_PUBLIC_DIR`.

Secara default generator membaca `portal.html` di root proyek ini. Jika ingin membaca langsung dari lokasi lain tanpa menyalin file:

```bash
PORTAL_SOURCE_HTML="E:\\laragon\\www\\lkbb-voting pasopati\\lkbb-voting pasopati\\portal.html" node scripts/build-from-html.mjs
```

Aset visual disalin dari lokasi default:

```text
E:\laragon\www\lkbb-voting pasopati\lkbb-voting pasopati\public\assets
```

Lokasi lain dapat dipakai lewat environment variable:

```bash
PORTAL_ASSETS_SOURCE="path\\ke\\assets" node scripts/build-from-html.mjs
```

## Menjalankan website gabungan

Portal dan voting diakses dari satu alamat melalui aplikasi Next.js di folder `lkbb-voting pasopati`. Laravel tetap dijalankan sebagai API internal untuk penyimpanan data portal. Jalankan dua terminal:

**Terminal 1 — Laravel API:**

```bash
cd backend
php artisan serve --host=127.0.0.1 --port=8000
```

**Terminal 2 — website Next.js (portal + voting):**

```bash
cd "../lkbb-voting pasopati"
npm run dev
```

Buka `http://localhost:3000`. Halaman awal adalah portal, tombol Voting Pasukan menuju `/voting`, dan sistem rekap tetap berada di portal.

Next.js meneruskan endpoint API portal ke Laravel di `http://127.0.0.1:8000`. Jika Laravel berjalan di alamat lain, atur `LARAVEL_API_URL` di `.env.local` folder website:

```bash
LARAVEL_API_URL=http://127.0.0.1:9000
```

Untuk produksi:

```bash
cd "../lkbb-voting pasopati"
npm run build
npm run start
```

## Penyimpanan state

Saat pertama kali halaman dibuka, data bawaan dari `portal.html` dikirim ke Laravel melalui `POST /api/state`. Selanjutnya, setiap perubahan pada sekolah, matriks nilai, rekap, temp, PIN, atau status live score disinkronkan ke Laravel. `localStorage` tetap dipakai sebagai fallback offline dengan perilaku yang sama seperti file HTML asli.

Seluruh state disimpan dalam satu baris `portal_states` dengan `key = default` dan kolom `payload` berisi JSON:

```json
{
  "schools": [],
  "matrix": {},
  "rekap": [],
  "temp": {},
  "admin_pin": null,
  "juri1_pin": null,
  "juri2_pin": null,
  "live_visible": false
}
```

## Endpoint API

| Method | Endpoint | Fungsi |
| --- | --- | --- |
| `GET` | `/api/health` | Pemeriksaan API |
| `GET` | `/api/state` | Ambil seluruh state |
| `POST` | `/api/state` | Simpan/seluruh state (dipakai portal) |
| `GET` / `PUT` | `/api/schools` | Daftar sekolah |
| `GET` / `PUT` | `/api/matrix` | Matriks nilai |
| `GET` / `PUT` | `/api/rekap` | Rekap nilai |
| `GET` / `PUT` | `/api/temp` | State sementara juri |
| `GET` / `PUT` | `/api/pins` | PIN admin dan juri |
| `GET` / `PUT` | `/api/live-score` | Visibilitas live score |

Contoh:

```bash
curl http://127.0.0.1:8000/api/state
curl -X PUT http://127.0.0.1:8000/api/live-score \
  -H "Content-Type: application/json" \
  -d "{\"live_visible\":true}"
```

## Catatan penting

- Jangan mengedit file hasil generate secara manual. Ubah `portal.html`, lalu jalankan ulang `node scripts/build-from-html.mjs`; generator juga memperbarui `public/portal-legacy.js` milik website gabungan.
- Script portal dimuat dari `/portal-legacy.js`; endpoint API portal diproksikan oleh Next.js agar tetap menggunakan satu alamat website.
- Markup disisipkan melalui `dangerouslySetInnerHTML` supaya atribut `onclick="window....()"` pada HTML asli tetap berfungsi.
- Tidak ada konversi CSS/markup ke komponen React, sehingga tampilan tetap identik dengan `portal.html`.
