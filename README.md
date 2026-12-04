# ApotekHijau — Aplikasi Manajemen Apotek

Website manajemen apotek berbasis rancangan `Rancangan_Website_Manajemen_Apotek.docx`, dibuat dengan HTML, CSS, dan JavaScript murni (tanpa build/install).

## Cara menjalankan
Buka file `index.html` di browser (Chrome/Edge). Tidak perlu server atau koneksi internet untuk fitur utama; font Google akan dimuat jika tersedia.

## Fitur
- **Login & hak akses** — pilih peran Admin, Apoteker, Kasir, Pemilik, atau Teknisi; menu dan aksi menyesuaikan peran.
- **Dashboard** — ringkasan penjualan, transaksi, stok menipis, obat mendekati kedaluwarsa, grafik, dan aktivitas.
- **Penjualan / Kasir** — katalog + pencarian, keranjang, diskon, metode bayar, struk, cetak struk, stok otomatis terpotong.
- **Resep** — daftar dengan status, detail, alur status, input resep baru dengan item obat.
- **Data Obat** — SKU, kategori, bentuk, kekuatan, satuan, harga, barcode, status, ekspor CSV.
- **Persediaan & Kartu Stok** — stok masuk/keluar/penyesuaian, batch, kedaluwarsa, peringatan stok minimum, jejak audit.
- **Pembelian & Pemasok** — pesanan pembelian, penerimaan barang, faktur, data pemasok.
- **Pasien / Pelanggan** — profil, alergi, riwayat resep dan transaksi.
- **Laporan** — penjualan, pembelian, stok, kedaluwarsa; filter tanggal; ekspor CSV/Excel dan cetak PDF.
- **Integrasi Klinik** — mode standalone/terintegrasi, endpoint API, token, SSO, log sinkronisasi.
- **Pengguna & Hak Akses** — daftar akun dan matriks peran.
- **Pengaturan** — profil apotek, pajak, format struk, ambang peringatan, cadangan, reset data.

Data contoh disimpan di `localStorage` browser (kunci `apotekhijau-v1`). Gunakan **Pengaturan → Reset Data Demo** untuk kembali ke data awal.

## Catatan
Ini adalah implementasi frontend demo sesuai rancangan. Untuk penggunaan produksi, tambahkan backend, autentikasi server, database, validasi regulasi kefarmasian, dan pengamanan data pasien sesuai SOP yang berlaku.
