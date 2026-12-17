# Laporan Testing Otomatis — ApotekHijau

**Tanggal:** 17 Desember 2026  
**Metode:** Pengujian otomatis DOM (jsdom) terhadap seluruh halaman dan alur interaktif  
**Hasil:** **103 pemeriksaan, 103 lulus, 0 gagal, 0 error runtime**

## Ringkasan per modul

| Modul / alur | Pemeriksaan | Status |
|---|---:|---|
| Login & hak akses | 5 | Lulus |
| Render 14 halaman | 14 | Lulus |
| Dashboard | 2 | Lulus |
| Penjualan / Kasir | 8 | Lulus |
| Resep | 4 | Lulus |
| **Transaksi resep & batas diskon (baru)** | 8 | Lulus |
| Data Obat & info pemasok | 7 | Lulus |
| Persediaan & kartu stok | 4 | Lulus |
| Pembelian & Pemasok | 4 | Lulus |
| Retur | 9 | Lulus |
| Pembatalan transaksi | 5 | Lulus |
| Pasien | 2 | Lulus |
| Laporan (6 tab) | 9 | Lulus |
| Riwayat & Audit | 5 | Lulus |
| Integrasi Klinik | 3 | Lulus |
| Pengguna & hak akses | 4 | Lulus |
| Pengaturan & reset data | 3 | Lulus |
| **Notifikasi PO belum diterima (baru)** | 3 | Lulus |
| Pencarian & akun | 4 | Lulus |

## Fitur yang ditambahkan pada putaran ini

1. **Transaksi resep di kasir** — pilihan jenis OTC/Resep; saat Resep dipilih, pasien dan nomor resep tersedia, item resep otomatis masuk keranjang (dengan batas stok), dan resep ditutup otomatis setelah dibayar.
2. **Batas diskon per peran** — di Pengaturan ada batas diskon (%) untuk Kasir, Apoteker, Admin, Pemilik, dan Teknisi; input diskon dikunci otomatis agar tidak melewati batas.
3. **Unduh PDF asli** — struk dan laporan bisa diunduh sebagai file `.pdf`; tombol cetak tetap tersedia.
4. **Tab laporan tambahan** — **Stok Menipis** dan **Riwayat Transaksi** kini masuk modul Laporan, lengkap dengan filter tanggal dan ekspor CSV/Excel/PDF. Riwayat transaksi menampilkan status batal dan alasannya.
5. **Notifikasi PO belum diterima** — pesanan yang sudah melewati batas hari (diatur di Pengaturan) muncul di Pusat Notifikasi dan badge menu Pembelian, dengan tombol **Terima** langsung.

## Fitur putaran sebelumnya (tetap terjaga)

- Info pemasok per obat di Data Obat & Kartu Stok
- Retur penjualan/pembelian dengan penyesuaian stok & audit
- Pembatalan transaksi ber-audit
- Halaman Riwayat & Audit lengkap dengan filter dan ekspor
- Metode pembayaran tersimpan, tombol simpan pengaturan benar, reset data aman

Catatan: pengujian mencakup antarmuka dan logika sisi klien. Untuk produksi tetap diperlukan backend, database, autentikasi server, serta penyesuaian regulasi kefarmasian dan SOP.
