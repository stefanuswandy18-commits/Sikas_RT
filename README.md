# SiKas RT - Sistem Informasi Kas & Iuran Rukun Tetangga 🏢💰

Aplikasi modern, ringan, dan mandiri (*standalone web application*) untuk mempermudah Ketua RT, Bendahara, dan Pengurus Lingkungan dalam mencatat kas, memantau iuran bulanan warga, mengirim bukti/pengingat WhatsApp, serta mencetak laporan pertanggungjawaban resmi.

---

## 🌟 Fitur Utama

1. **Dashboard Eksekutif & Statistik Interaktif**:
   - Total Saldo Kas secara *real-time*.
   - Rekap Pemasukan & Pengeluaran bulan berjalan.
   - Persentase realisasi pembayaran iuran warga bulan ini.
   - Grafik interaktif tren arus kas 6 bulan terakhir (menggunakan Chart.js).
   - Diagram alokasi belanja kas RT per kategori.
   - Daftar warga yang belum membayar iuran bulan ini lengkap dengan tombol pintas pengingat WhatsApp.

2. **Matriks Iuran 12 Bulan (Januari - Desember)**:
   - Tampilan grid matriks tahunan per Kepala Keluarga (KK).
   - Klik satu kali pada bulan untuk langsung menandai lunas / membatalkan status.
   - Transaksi otomatis tercatat langsung ke Buku Kas sebagai pemasukan.
   - Fitur bayar cepat multi-bulan (sekaligus bayar 3, 6, atau 12 bulan).
   - Integrasi WhatsApp Web untuk mengirim kuitansi digital atau pengingat tagihan.

3. **Buku Kas Terperinci (Pemasukan & Pengeluaran)**:
   - Pencatatan seluruh transaksi kas dengan tanggal, kategori, nominal, dan pihak rekanan/penerima.
   - Fitur unggah & pratinjau foto struk/nota belanja kas.
   - Perhitungan *running balance* (saldo berjalan otomatis per baris).
   - Filter berdasarkan jenis (Pemasukan / Pengeluaran), kategori, rentang waktu, dan pencarian kata kunci.

4. **Database Warga & Rumah**:
   - Pendataan nomor blok/rumah, nama kepala keluarga, nomor WhatsApp, status hunian (Tetap/Kontrak/Kosong), dan jumlah jiwa.
   - Tambah, edit, dan hapus data warga dengan mudah.

5. **Laporan Resmi, Kuitansi & Ekspor Excel**:
   - **Laporan Pertanggungjawaban Bulanan & Tahunan** siap cetak (lengkap dengan kop surat RT dan kolom tanda tangan Ketua RT & Bendahara).
   - **Kwitansi Resmi RT** dengan teks terbilang otomatis dan nomor kwitansi unik.
   - **Ekspor Buku Kas ke Excel (.xlsx)** dengan satu klik via SheetJS.
   - **Ekspor Rekap Matriks Iuran 12 Bulan ke Excel (.xlsx)**.

6. **Pengaturan & Backup Mandiri**:
   - Kustomisasi profil RT (nama RT/RW, kelurahan, kecamatan, kontak, nama ketua & bendahara, tarif iuran bulanan).
   - **Backup Database**: Unduh seluruh data ke file `.json`.
   - **Restore Database**: Pulihkan kembali data dari file cadangan kapan saja.
   - **Muat Data Contoh**: Tersedia data simulasi 12 KK dan transaksi kas untuk langsung dicoba.

---

## 🚀 Cara Menjalankan Aplikasi

Aplikasi ini dirancang **100% tanpa memerlukan instalasi Node.js, Python, ataupun database server rumit**.

### Cara Cepat (Windows):
1. Buka folder: `C:\Users\stefanus.wandi\.gemini\antigravity\scratch\kas-rt-app`
2. Klik ganda (double-click) file **`Buka-Aplikasi.bat`** atau file **`index.html`**.
3. Aplikasi akan langsung terbuka di browser favorit Anda (Google Chrome, Microsoft Edge, Mozilla Firefox, dll).

### Keamanan & Penyimpanan Data:
- Seluruh data tersimpan secara aman di peramban komputer lokal Anda (*Browser LocalStorage*).
- Disarankan untuk mengunduh cadangan berkala melalui menu **Pengaturan > Unduh Backup (.json)**.
