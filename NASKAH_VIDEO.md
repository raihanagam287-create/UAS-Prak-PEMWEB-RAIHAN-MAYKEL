# Naskah Singkat Video Demo (untuk dibacakan sendiri)

Gunakan ini sebagai panduan, silakan sesuaikan gaya bicara Anda sendiri agar tidak
terdengar sama persis dengan kelompok lain.

## 1. Pembukaan (nama & deskripsi)
"Halo, perkenalkan aplikasi kami bernama **Buku Saku**. Buku Saku adalah aplikasi
pencatatan pemasukan dan pengeluaran harian yang terinspirasi dari tampilan buku
tabungan bank dan struk kasir. Semua data disimpan langsung di browser menggunakan
localStorage, jadi tidak butuh server atau database, dan data tetap tersimpan
walau halaman di-refresh."

## 2. Tur Desain (opsional, boleh disebutkan singkat)
"Dari sisi desain, kami memakai warna hijau tua dan kertas sage sebagai identitas,
dengan aksen kuningan untuk pemasukan dan merah bata untuk pengeluaran. Kartu
ringkasan kami buat menyerupai stempel, dan ada garis perforasi seperti sobekan
kertas struk sebagai ciri khas tampilan kami."

## 3. Demo Fitur Utama (praktikkan langsung di layar)
1. **Ringkasan otomatis** — tunjukkan tiga kartu stempel: Saldo Akhir, Pemasukan, Pengeluaran.
2. **Create** — isi form: pilih jenis (pemasukan/pengeluaran), nominal, tanggal,
   kategori, catatan → klik "Tambah Catatan". Tunjukkan data langsung muncul di
   daftar dan saldo berubah otomatis.
3. **Read** — scroll daftar transaksi, jelaskan kolom Masuk/Keluar/Saldo (saldo berjalan).
4. **Update** — klik "Ubah" pada salah satu transaksi, ubah nominal atau catatan,
   klik "Simpan Perubahan".
5. **Delete** — klik "Hapus" pada salah satu transaksi, tunjukkan konfirmasi muncul,
   klik OK, data hilang dari daftar dan saldo ter-update.
6. **Search** — ketik kata kunci di kolom pencarian, tunjukkan daftar otomatis tersaring.
7. **Filter** — pilih filter "Pemasukan"/"Pengeluaran" dan filter kategori, tunjukkan
   hasilnya berubah sesuai pilihan.
8. **Persistensi localStorage** — refresh halaman (F5), tunjukkan data tidak hilang.

## 4. Penutup
"Itulah Buku Saku, aplikasi pencatatan keuangan sederhana namun lengkap dengan fitur
create, read, update, delete, pencarian, dan filter. Terima kasih."
