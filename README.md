# Warehouse Management System — Frontend

Aplikasi frontend untuk sistem manajemen gudang (WMS) berbasis **Vue 3 + Vite + TypeScript**. Mendukung alur operasional gudang mulai dari penerimaan barang, manajemen lokasi, produksi, hingga pengiriman.

---

## Prasyarat

Pastikan sudah terinstall di komputer:

| Tools | Versi minimum | Cara cek |
|---|---|---|
| [Node.js](https://nodejs.org/) | 18.x atau lebih | `node -v` |
| npm | 9.x atau lebih | `npm -v` |

> **Catatan:** Project ini juga bisa menggunakan `yarn`. Jika ingin pakai yarn, install dulu dengan `npm install -g yarn`.

---

## Instalasi

### 1. Clone repository

```sh
git clone <url-repository>
cd wms-frontend-develop
```

### 2. Install dependencies

```sh
npm install
```

### 3. Konfigurasi environment

Buat file `.env` di root project berdasarkan contoh berikut:

```sh
cp .env.example .env
```

> Jika file `.env.example` belum ada, buat file `.env` secara manual dengan isi:

```env
VITE_APP_NAME="Warehouse Management System"
VITE_APP_VERSION="8.2.4"
VITE_APP_DEMO="wms"
VITE_APP_FULL_NAME="Warehouse Management System"
VITE_APP_API_URL="https://api-dev-wms.kanvps.web.id/api/v1"
```

Ganti nilai `VITE_APP_API_URL` sesuai environment yang digunakan:
- **Development**: `https://api-dev-wms.kanvps.web.id/api/v1`
- **Production**: sesuaikan dengan URL API production

### 4. Jalankan aplikasi

```sh
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173` (atau port lain jika sudah terpakai).

---

## Scripts yang Tersedia

| Script | Perintah | Keterangan |
|---|---|---|
| Development | `npm run dev` | Jalankan dev server dengan hot-reload |
| Build production | `npm run build` | Type-check + compile + minify |
| Build only | `npm run build-only` | Compile tanpa type-check |
| Type check | `npm run type-check` | Validasi tipe TypeScript |
| Lint & fix | `npm run lint` | Jalankan ESLint + auto-fix |
| Preview build | `npm run preview` | Preview hasil build production |

---

## Struktur Project

```
src/
├── main.ts                  # Entry point — bootstrap plugin & directive
├── App.vue                  # Root component
├── router/
│   ├── index.ts             # Router utama + navigation guard (auth & role)
│   └── pages/               # File route per modul (~58 modul)
├── views/                   # Halaman Vue per fitur
├── components/
│   ├── pages/               # Komponen bisnis per domain
│   ├── kt-datatable/        # Komponen tabel reusable
│   ├── widgets/             # Widget dashboard (statistik, chart, list)
│   └── loading/             # Skeleton/loading state
├── services/                # Pinia stores per domain (berisi API calls)
├── stores/                  # Global stores: auth, config, theme, body
├── core/
│   ├── services/            # ApiService (wrapper Axios) + JwtService
│   └── plugins/             # Konfigurasi plugin (i18n, charts, dll)
├── layouts/                 # Variant layout (default, receiving, print, dll)
└── utils/
    ├── FormatHelper.ts      # Helper format tanggal, angka, lokasi
    └── TimeHelper.ts        # Helper pengecekan tanggal jatuh tempo
```

---

## Fitur & Modul Utama

| Kategori | Modul |
|---|---|
| **Master Data** | UOM, Material, Supplier, Pallet, Forklift, Warehouse, Temperature, Zone, dll |
| **Penerimaan Barang** | Purchase Order, Receiving Transaction, Incoming Transaction |
| **Operasional Gudang** | Warehouse Location (RM & FG), Warehouse Summary, Fresh Milk |
| **Produksi** | Production Order, Production Staging Area, Forklift Operation, Palletizer |
| **Pengiriman** | Dispatch Order, Customer Delivery Order, Dispatch Input |
| **Quality Control** | Sampling Product, Isolation Pallet, Quality Check Pallet |
| **Laporan** | Warehouse Report, Warehouse Summary |
| **Admin** | User, Role, Permission, Konfigurasi, Web Setting |

---

## Autentikasi & Role

Aplikasi menggunakan **JWT** yang disimpan di `localStorage`. Token divalidasi otomatis di setiap navigasi.

Role yang tersedia:
`root`, `admin`, `factory_operator`, `factory_security`, `factory_weighbridge`, `factory_quality_check`, `factory_receiving`, `factory_psa`, `factory_spv`, `factory_forklift`, `factory_palletizer`, `factory_finished_goods_quality_check`, `factory_loading`, `sales`, `ppic`, `factory_ppic`

Akses halaman dikontrol berdasarkan role — jika role tidak sesuai, pengguna diarahkan ke halaman 404.

---

## IDE yang Direkomendasikan

**[VSCode](https://code.visualstudio.com/)** dengan ekstensi berikut:

- [Vue - Official (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) — language support untuk Vue 3
- [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin) — type support untuk `.vue` di TypeScript
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) — linting otomatis
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) — auto-format kode

> Jika menggunakan Volar, **nonaktifkan ekstensi Vetur** jika sebelumnya terinstall untuk menghindari konflik.

---

## Troubleshooting

**`npm install` gagal atau ada error dependency**
```sh
# Hapus node_modules dan package-lock.json, lalu install ulang
rm -rf node_modules package-lock.json
npm install
```

**Port 5173 sudah terpakai**

Vite akan otomatis menggunakan port berikutnya. Atau tentukan port secara manual:
```sh
npm run dev -- --port 3000
```

**Error `Cannot find module` setelah pull perubahan baru**
```sh
npm install
```

**Halaman selalu redirect ke login**

Pastikan `VITE_APP_API_URL` di file `.env` sudah benar dan API backend bisa diakses.
