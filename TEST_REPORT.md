# Laporan Testing Otomatis — ApotekHijau

**Tanggal:** 8 Desember 2026  
**Metode:** Pengujian otomatis DOM (jsdom) terhadap seluruh halaman dan alur interaktif  
**Hasil:** **101 pemeriksaan, 101 lulus, 0 gagal, 0 error runtime**

## Ringkasan per modul

| Modul | Pemeriksaan | Status |
|---|---:|---|
| Login & Hak Akses | 8 | Lulus |
| Dashboard | 5 | Lulus |
| Penjualan / Kasir | 15 | Lulus |
| Resep | 9 | Lulus |
| Data Obat | 9 | Lulus |
| Persediaan & Kartu Stok | 7 | Lulus |
| Pembelian & Pemasok | 6 | Lulus |
| Pemasok & Daftar Obat per Distributor | 6 | Lulus |
| Pasien / Pelanggan | 7 | Lulus |
| Laporan | 7 | Lulus |
| Integrasi Klinik | 6 | Lulus |
| Pengguna & Hak Akses | 4 | Lulus |
| Pengaturan | 6 | Lulus |
| Pencarian & Notifikasi | 7 | Lulus |

## Alur yang diuji

- Perpindahan peran dan pembatasan menu (Admin, Apoteker, Kasir)
- Pencarian & filter produk/kategori; tambah/ubah/hapus item keranjang; diskon; metode bayar; pembayaran; stok terpotong; struk & cetak
- Filter status resep; detail; alur status Menunggu → Diproses → Siap Diambil → Selesai; input resep baru dengan item dinamis
- CRUD data obat; filter; ekspor CSV; aktif/nonaktif
- Mutasi stok masuk, keluar, penyesuaian; batch & kedaluwarsa; peringatan stok
- Buat PO, terima barang, faktur, stok bertambah, detail & hapus PO
- Daftar obat per distributor dari riwayat PO; tambah & ubah pemasok
- CRUD pasien; pencarian; detail riwayat resep/transaksi
- Empat tab laporan; filter tanggal; ekspor Excel/CSV; cetak PDF
- Mode standalone/terintegrasi; uji koneksi; regenerasi token; SSO; log sinkronisasi
- Tambah/ubah status/hapus pengguna; matriks hak akses
- Simpan pengaturan; toggle notifikasi; ambang kedaluwarsa; pratinjau struk; cadangan & reset data
- Pencarian global, notifikasi, akun, logout/login

## Perbaikan yang dilakukan selama testing

- Metode pembayaran kini tetap tersimpan saat keranjang diperbarui
- Tombol simpan pengaturan pada header diperbaiki agar membuka formulir yang benar
- Reset data demo kini menyimpan UI state dan data awal dengan benar
- Cetak struk/laporan tidak lagi memanggil `focus()` yang bermasalah pada sebagian lingkungan

Catatan: pengujian ini mencakup lapisan antarmuka dan logika aplikasi sisi klien. Untuk produksi tetap diperlukan pengujian backend, keamanan, dan kepatuhan regulasi kefarmasian.
