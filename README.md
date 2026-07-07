# Buku Saku — Catatan Kas Harian

Aplikasi pencatatan keuangan (income & expense tracker) berbasis web, dibangun untuk
memenuhi Ujian Akhir Semester Praktikum Pemrograman Web. Seluruh data disimpan di
`localStorage` browser (client-side), tanpa backend maupun database, sehingga data
tetap ada meski halaman di-refresh.

## Konsep & Desain

**Buku Saku** mengangkat visual buku tabungan / passbook bank dan struk kasir sebagai
identitas desain:

- **Palet warna**: kertas sage pucat (`#EEF1E7`), tinta hijau tua (`#24322B`),
  hijau forest sebagai warna utama, kuningan/brass untuk aksen pemasukan, dan
  merah bata pudar untuk pengeluaran.
- **Tipografi**: `Zilla Slab` (judul, gaya cap stempel), `IBM Plex Sans` (teks),
  `IBM Plex Mono` (nominal & saldo, meniru mesin cetak passbook).
- **Elemen khas**: kartu ringkasan berbentuk stempel bulat bergaris putus-putus,
  garis pemisah bergaya perforasi kertas struk, dan tabel transaksi dengan kolom
  saldo berjalan (running balance) ala buku tabungan.

## Fitur Utama

- **Create** — tambah transaksi baru (jenis, nominal, kategori, tanggal, catatan).
- **Read** — daftar transaksi ditampilkan sebagai ledger dengan saldo berjalan.
- **Update** — tombol "Ubah" memuat data ke form untuk diedit.
- **Delete** — tombol "Hapus" dengan konfirmasi sebelum data dihapus.
- **Search** — mencari transaksi berdasarkan catatan atau kategori.
- **Filter** — filter berdasarkan jenis transaksi (pemasukan/pengeluaran) dan kategori.
- **Ringkasan otomatis** — saldo total, total pemasukan, dan total pengeluaran
  dihitung otomatis dari seluruh data.
- **Persistensi** — semua data tersimpan di `localStorage`, tetap ada setelah refresh.

## Tech Stack

- React 18 + Hooks (`useState`, `useEffect`, `useMemo`)
- TypeScript
- Tailwind CSS (design token kustom di `tailwind.config.js`)
- Vite sebagai build tool
- Semantic HTML (`<header>`, `<main>`, `<section>`, `<fieldset>`, `<ul>`, dll)

## Struktur Folder

```
src/
├── components/
│   ├── SummaryStamps.tsx     # Kartu ringkasan bergaya stempel
│   ├── PerforatedDivider.tsx # Garis perforasi (signature element)
│   ├── TransactionForm.tsx   # Form create & update
│   ├── FilterBar.tsx         # Search & filter
│   └── TransactionLedger.tsx # Daftar transaksi + saldo berjalan
├── hooks/
│   └── useLocalStorage.ts    # Custom hook persistensi localStorage
├── utils/
│   └── format.ts             # Format Rupiah, tanggal, generate id
├── types.ts                  # Tipe data Transaction, dll
├── App.tsx                   # Komponen utama (state & logic CRUD)
├── main.tsx
└── index.css
```

## Cara Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

Untuk build produksi:

```bash
npm run build
npm run preview
```

## Catatan Pengerjaan

Dikembangkan dengan bantuan AI Assistant (Claude) sebagai alat bantu sesuai
ketentuan tugas, dengan arahan desain dan konsep orisinal dari kelompok kami.
