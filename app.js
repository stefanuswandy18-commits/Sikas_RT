/**
 * SiKas RT - Sistem Informasi Kas & Iuran Rukun Tetangga
 * Logic & State Controller (Production-Ready Refactored)
 */

// Storage Key
const STORAGE_KEY = 'sikas_rt_database_v1';

// Month Names in Indonesian
const NAMA_BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const NAMA_BULAN_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
];

// Transaction Categories
const KATEGORI_PEMASUKAN = [
  'Iuran Warga',
  'Donasi / Sumbangan',
  'Bantuan Pemerintah / Kelurahan',
  'Sewa Aset / Tenda RT',
  'Saldo Awal',
  'Lain-lain Pemasukan'
];

const KATEGORI_PENGELUARAN = [
  'Gaji Satpam & Keamanan',
  'Pengangkutan Sampah & Kebersihan',
  'Perbaikan Fasilitas & Lampu Jalan',
  'Kegiatan / Hari Besar Warga',
  'Santunan Duka & Sosial',
  'Konsumsi Rapat Warga',
  'Alat Tulis & Operasional RT',
  'Lain-lain Pengeluaran'
];

// Initial Demo Data
const DEFAULT_DATA = {
  profil: {
    namaRT: 'RT 05 / RW 08',
    kelurahan: 'Kel. Sukamaju',
    kecamatan: 'Kec. Cilodong, Kota Depok',
    kontak: '0812-9876-5432',
    ketua: 'Bpk. Hendra Wijaya',
    bendahara: 'Bpk. Bambang Sutrisno',
    nominalIuran: 50000
  },
  warga: [
    { id: 'w-1', blok: 'Blok A No. 01', nama: 'Budi Santoso', telp: '0812-1111-2201', status: 'Tetap', jiwa: 4 },
    { id: 'w-2', blok: 'Blok A No. 02', nama: 'Ahmad Dahlan', telp: '0812-1111-2202', status: 'Tetap', jiwa: 3 },
    { id: 'w-3', blok: 'Blok A No. 03', nama: 'Siti Rahmawati', telp: '0812-1111-2203', status: 'Tetap', jiwa: 2 },
    { id: 'w-4', blok: 'Blok B No. 01', nama: 'Dedi Kusnandar', telp: '0812-1111-2204', status: 'Kontrak', jiwa: 3 },
    { id: 'w-5', blok: 'Blok B No. 02', nama: 'Eko Prasetyo', telp: '0812-1111-2205', status: 'Tetap', jiwa: 5 },
    { id: 'w-6', blok: 'Blok B No. 03', nama: 'Fajar Nugraha', telp: '0812-1111-2206', status: 'Tetap', jiwa: 4 },
    { id: 'w-7', blok: 'Blok C No. 01', nama: 'Gunawan Wibisono', telp: '0812-1111-2207', status: 'Tetap', jiwa: 3 },
    { id: 'w-8', blok: 'Blok C No. 02', nama: 'Hendra Saputra', telp: '0812-1111-2208', status: 'Kontrak', jiwa: 2 },
    { id: 'w-9', blok: 'Blok C No. 03', nama: 'Iskandar Zulkarnaen', telp: '0812-1111-2209', status: 'Tetap', jiwa: 4 },
    { id: 'w-10', blok: 'Blok D No. 01', nama: 'Joko Widodo', telp: '0812-1111-2210', status: 'Tetap', jiwa: 3 },
    { id: 'w-11', blok: 'Blok D No. 02', nama: 'Kurnia Meiga', telp: '0812-1111-2211', status: 'Tetap', jiwa: 2 },
    { id: 'w-12', blok: 'Blok D No. 03', nama: 'Lukman Hakim', telp: '0812-1111-2212', status: 'Tetap', jiwa: 4 }
  ],
  iuran: [
    // w-1 full 1-11
    { id: 'i-1', wargaId: 'w-1', tahun: 2026, bulan: 1, tanggalBayar: '2026-01-05', jumlah: 50000 },
    { id: 'i-2', wargaId: 'w-1', tahun: 2026, bulan: 2, tanggalBayar: '2026-02-04', jumlah: 50000 },
    { id: 'i-3', wargaId: 'w-1', tahun: 2026, bulan: 3, tanggalBayar: '2026-03-05', jumlah: 50000 },
    { id: 'i-4', wargaId: 'w-1', tahun: 2026, bulan: 4, tanggalBayar: '2026-04-06', jumlah: 50000 },
    { id: 'i-5', wargaId: 'w-1', tahun: 2026, bulan: 5, tanggalBayar: '2026-05-05', jumlah: 50000 },
    { id: 'i-6', wargaId: 'w-1', tahun: 2026, bulan: 6, tanggalBayar: '2026-06-03', jumlah: 50000 },
    { id: 'i-7', wargaId: 'w-1', tahun: 2026, bulan: 7, tanggalBayar: '2026-07-04', jumlah: 50000 },
    { id: 'i-8', wargaId: 'w-1', tahun: 2026, bulan: 8, tanggalBayar: '2026-08-05', jumlah: 50000 },
    { id: 'i-9', wargaId: 'w-1', tahun: 2026, bulan: 9, tanggalBayar: '2026-09-04', jumlah: 50000 },
    { id: 'i-10', wargaId: 'w-1', tahun: 2026, bulan: 10, tanggalBayar: '2026-10-05', jumlah: 50000 },
    { id: 'i-11', wargaId: 'w-1', tahun: 2026, bulan: 11, tanggalBayar: '2026-11-04', jumlah: 50000 },

    // w-2 lunas sampai nov
    { id: 'i-12', wargaId: 'w-2', tahun: 2026, bulan: 10, tanggalBayar: '2026-10-06', jumlah: 50000 },
    { id: 'i-13', wargaId: 'w-2', tahun: 2026, bulan: 11, tanggalBayar: '2026-11-05', jumlah: 50000 },

    // w-3 lunas nov
    { id: 'i-14', wargaId: 'w-3', tahun: 2026, bulan: 11, tanggalBayar: '2026-11-08', jumlah: 50000 },

    // w-4 lunas nov
    { id: 'i-15', wargaId: 'w-4', tahun: 2026, bulan: 11, tanggalBayar: '2026-11-10', jumlah: 50000 },

    // w-5 lunas nov
    { id: 'i-16', wargaId: 'w-5', tahun: 2026, bulan: 11, tanggalBayar: '2026-11-02', jumlah: 50000 },

    // w-6 lunas nov
    { id: 'i-17', wargaId: 'w-6', tahun: 2026, bulan: 11, tanggalBayar: '2026-11-07', jumlah: 50000 },

    // w-7 lunas nov
    { id: 'i-18', wargaId: 'w-7', tahun: 2026, bulan: 11, tanggalBayar: '2026-11-09', jumlah: 50000 }
  ],
  transaksi: [
    {
      id: 't-1',
      tanggal: '2026-07-01',
      tipe: 'masuk',
      kategori: 'Saldo Awal',
      uraian: 'Saldo kas pembukuan awal semester II 2026',
      jumlah: 4500000,
      pihak: 'Bendahara Lama',
      foto: null
    },
    {
      id: 't-2',
      tanggal: '2026-08-10',
      tipe: 'keluar',
      kategori: 'Kegiatan / Hari Besar Warga',
      uraian: 'Pembelian hadiah perlombaan 17 Agustus',
      jumlah: 1200000,
      pihak: 'Panitia HUT RI',
      foto: null
    },
    {
      id: 't-3',
      tanggal: '2026-08-18',
      tipe: 'masuk',
      kategori: 'Donasi / Sumbangan',
      uraian: 'Donasi donatur warga untuk pentas seni RT',
      jumlah: 750000,
      pihak: 'Ibu Hj. Aminah',
      foto: null
    },
    {
      id: 't-4',
      tanggal: '2026-09-02',
      tipe: 'keluar',
      kategori: 'Perbaikan Fasilitas & Lampu Jalan',
      uraian: 'Ganti 4 bohlam LED lampu sorot gerbang pos satpam',
      jumlah: 320000,
      pihak: 'Toko Terang Elektrik',
      foto: null
    },
    {
      id: 't-5',
      tanggal: '2026-10-01',
      tipe: 'keluar',
      kategori: 'Gaji Satpam & Keamanan',
      uraian: 'Honor petugas keamanan pos ronda bulan September',
      jumlah: 800000,
      pihak: 'Pak Joko (Satpam)',
      foto: null
    },
    {
      id: 't-6',
      tanggal: '2026-10-05',
      tipe: 'masuk',
      kategori: 'Iuran Warga',
      uraian: 'Iuran bulanan kolektif 10 KK bulan Oktober',
      jumlah: 500000,
      pihak: 'Warga RT 05',
      foto: null
    },
    {
      id: 't-7',
      tanggal: '2026-10-15',
      tipe: 'keluar',
      kategori: 'Santunan Duka & Sosial',
      uraian: 'Uang duka dan karangan bunga keluarga alm. Bpk. Suroso',
      jumlah: 350000,
      pihak: 'Keluarga Bpk. Suroso',
      foto: null
    },
    {
      id: 't-8',
      tanggal: '2026-11-01',
      tipe: 'keluar',
      kategori: 'Gaji Satpam & Keamanan',
      uraian: 'Honor bulanan petugas keamanan pos ronda November',
      jumlah: 800000,
      pihak: 'Pak Joko (Satpam)',
      foto: null
    },
    {
      id: 't-9',
      tanggal: '2026-11-03',
      tipe: 'keluar',
      kategori: 'Pengangkutan Sampah & Kebersihan',
      uraian: 'Iuran retribusi truk sampah kelurahan November',
      jumlah: 350000,
      pihak: 'Dinas LH / Petugas Truk',
      foto: null
    },
    {
      id: 't-10',
      tanggal: '2026-11-08',
      tipe: 'masuk',
      kategori: 'Iuran Warga',
      uraian: 'Iuran warga terkumpul awal November (7 KK)',
      jumlah: 350000,
      pihak: 'Warga RT 05',
      foto: null
    },
    {
      id: 't-11',
      tanggal: '2026-11-12',
      tipe: 'masuk',
      kategori: 'Bantuan Pemerintah / Kelurahan',
      uraian: 'Bantuan dana stimulasi gotong royong kelurahan',
      jumlah: 1000000,
      pihak: 'Kantor Kelurahan Sukamaju',
      foto: null
    },
    {
      id: 't-12',
      tanggal: '2026-11-15',
      tipe: 'keluar',
      kategori: 'Konsumsi Rapat Warga',
      uraian: 'Snack dan kopi rapat persiapan kerja bakti akhir tahun',
      jumlah: 150000,
      pihak: 'Warung Bu Siti',
      foto: null
    }
  ]
};

// Global App State
let appData = null;
let chartArusKasInstance = null;
let chartPengeluaranInstance = null;

// ==================== INITIALIZATION ====================

function initApp() {
  loadData();
  setupCategoryDropdowns();
  toggleKategoriOptions(); // Initial category options population
  updateHeaderInfo();
  updateDashboard();
  renderIuranMatrix();
  renderBukuKas();
  renderDataWarga();
  renderLaporanCetak();
  fillSettingForm();
  resetFormTransaksi();
}

function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      appData = JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse localStorage data, loading default', e);
      appData = JSON.parse(JSON.stringify(DEFAULT_DATA));
      saveData();
    }
  } else {
    appData = JSON.parse(JSON.stringify(DEFAULT_DATA));
    saveData();
  }
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  } catch (err) {
    if (err.name === 'QuotaExceededError') {
      alert('Penyimpanan lokal penuh! Silakan kurangi ukuran foto bukti transaksi atau hapus riwayat lama.');
    }
  }
  updateHeaderInfo();
}

function formatRupiah(number) {
  if (isNaN(number)) number = 0;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(number);
}

function formatTanggalIndo(dateStr) {
  if (!dateStr) return '-';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const thn = parts[0];
  const bln = parseInt(parts[1], 10) - 1;
  const tgl = parseInt(parts[2], 10);
  return `${tgl} ${NAMA_BULAN[bln]} ${thn}`;
}

// Format Phone Number to WhatsApp compatible format (clean non-digits)
function cleanWhatsAppPhone(telp) {
  if (!telp) return '';
  let clean = telp.replace(/\D/g, '');
  if (clean.startsWith('0')) {
    clean = '62' + clean.slice(1);
  } else if (clean.startsWith('8')) {
    clean = '62' + clean;
  }
  return clean;
}

// Convert numbers to Indonesian word representation (Terbilang)
function terbilang(angka) {
  angka = Math.floor(Math.abs(angka));
  if (angka === 0) return ' Nol';
  const bilangan = ['', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas'];
  
  if (angka < 12) return ' ' + bilangan[angka];
  if (angka < 20) return terbilang(angka - 10) + ' Belas';
  if (angka < 100) return terbilang(Math.floor(angka / 10)) + ' Puluh' + terbilang(angka % 10);
  if (angka < 200) return ' Seratus' + terbilang(angka - 100);
  if (angka < 1000) return terbilang(Math.floor(angka / 100)) + ' Ratus' + terbilang(angka % 100);
  if (angka < 2000) return ' Seribu' + terbilang(angka - 1000);
  if (angka < 1000000) return terbilang(Math.floor(angka / 1000)) + ' Ribu' + terbilang(angka % 1000);
  if (angka < 1000000000) return terbilang(Math.floor(angka / 1000000)) + ' Juta' + terbilang(angka % 1000000);
  if (angka < 1000000000000) return terbilang(Math.floor(angka / 1000000000)) + ' Miliar' + terbilang(angka % 1000000000);
  return angka.toString();
}

// ==================== UI NAVIGATION ====================

function switchTab(tabName) {
  // Hide all tab contents
  document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

  // Show selected tab
  const target = document.getElementById(`tab-${tabName}`);
  const navBtn = document.getElementById(`nav-${tabName}`);
  if (target) target.classList.remove('hidden');
  if (navBtn) navBtn.classList.add('active');

  // Trigger re-renders
  if (tabName === 'dashboard') {
    updateDashboard();
  } else if (tabName === 'iuran') {
    renderIuranMatrix();
  } else if (tabName === 'kas') {
    renderBukuKas();
  } else if (tabName === 'warga') {
    renderDataWarga();
  } else if (tabName === 'laporan') {
    renderLaporanCetak();
  }
}

function updateHeaderInfo() {
  document.getElementById('header-rt-badge').textContent = appData.profil.namaRT;
  document.getElementById('header-rt-desc').textContent = `${appData.profil.kelurahan}, ${appData.profil.kecamatan}`;

  // Hitung total saldo
  let totalMasuk = 0;
  let totalKeluar = 0;
  appData.transaksi.forEach(t => {
    if (t.tipe === 'masuk') totalMasuk += t.jumlah;
    else if (t.tipe === 'keluar') totalKeluar += t.jumlah;
  });
  const saldo = totalMasuk - totalKeluar;
  document.getElementById('header-total-saldo').textContent = formatRupiah(saldo);
}

// ==================== 1. DASHBOARD LOGIC ====================

function updateDashboard() {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;

  // Saldo Total
  let totalMasuk = 0;
  let totalKeluar = 0;
  let masukBulanIni = 0;
  let countMasukBulanIni = 0;
  let keluarBulanIni = 0;
  let countKeluarBulanIni = 0;

  appData.transaksi.forEach(t => {
    const tgl = new Date(t.tanggal);
    if (t.tipe === 'masuk') {
      totalMasuk += t.jumlah;
      if (tgl.getFullYear() === currentYear && (tgl.getMonth() + 1) === currentMonth) {
        masukBulanIni += t.jumlah;
        countMasukBulanIni++;
      }
    } else {
      totalKeluar += t.jumlah;
      if (tgl.getFullYear() === currentYear && (tgl.getMonth() + 1) === currentMonth) {
        keluarBulanIni += t.jumlah;
        countKeluarBulanIni++;
      }
    }
  });

  const saldo = totalMasuk - totalKeluar;
  document.getElementById('stat-saldo').textContent = formatRupiah(saldo);
  document.getElementById('stat-pemasukan-bulan').textContent = formatRupiah(masukBulanIni);
  document.getElementById('stat-pemasukan-trans').textContent = `${countMasukBulanIni} transaksi masuk`;
  document.getElementById('stat-pengeluaran-bulan').textContent = formatRupiah(keluarBulanIni);
  document.getElementById('stat-pengeluaran-trans').textContent = `${countKeluarBulanIni} transaksi keluar`;

  // Status Iuran Bulan Ini
  const totalWarga = appData.warga.length;
  const paidCount = appData.warga.filter(w => {
    return appData.iuran.some(i => i.wargaId === w.id && i.tahun === currentYear && i.bulan === currentMonth);
  }).length;
  const pct = totalWarga > 0 ? Math.round((paidCount / totalWarga) * 100) : 0;

  document.getElementById('stat-iuran-pct').textContent = `${pct}%`;
  document.getElementById('stat-iuran-ratio').textContent = `(${paidCount}/${totalWarga} KK)`;
  document.getElementById('stat-iuran-bar').style.width = `${pct}%`;

  // Update Year Labels
  document.querySelectorAll('.current-year').forEach(el => el.textContent = currentYear);

  // Render Recent Transactions
  renderDashboardRecentTransactions();

  // Render Unpaid Warga List
  renderDashboardUnpaidWarga(currentYear, currentMonth);

  // Render Charts
  renderDashboardCharts(currentYear);
}

function renderDashboardRecentTransactions() {
  const container = document.getElementById('dashboard-recent-trans');
  const sorted = [...appData.transaksi].sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal)).slice(0, 5);

  if (sorted.length === 0) {
    container.innerHTML = `<div class="p-4 text-center text-xs text-slate-400">Belum ada catatan transaksi.</div>`;
    return;
  }

  container.innerHTML = sorted.map(t => {
    const isMasuk = t.tipe === 'masuk';
    return `
      <div class="py-3 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg ${isMasuk ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'} flex items-center justify-center text-sm font-bold">
            <i class="fa-solid ${isMasuk ? 'fa-arrow-down' : 'fa-arrow-up'}"></i>
          </div>
          <div>
            <p class="text-xs font-bold text-slate-800 line-clamp-1">${t.uraian}</p>
            <p class="text-[11px] text-slate-500">${formatTanggalIndo(t.tanggal)} &bull; ${t.kategori}</p>
          </div>
        </div>
        <div class="text-right">
          <span class="text-xs font-extrabold ${isMasuk ? 'text-emerald-600' : 'text-rose-600'}">
            ${isMasuk ? '+' : '-'} ${formatRupiah(t.jumlah)}
          </span>
        </div>
      </div>
    `;
  }).join('');
}

function renderDashboardUnpaidWarga(tahun, bulan) {
  const container = document.getElementById('dashboard-unpaid-warga');
  const unpaid = appData.warga.filter(w => {
    return !appData.iuran.some(i => i.wargaId === w.id && i.tahun === tahun && i.bulan === bulan);
  });

  if (unpaid.length === 0) {
    container.innerHTML = `
      <div class="p-6 text-center text-emerald-600 font-medium text-xs bg-emerald-50 rounded-xl">
        <i class="fa-solid fa-circle-check text-2xl mb-1 block"></i>
        Luar biasa! Seluruh warga telah melunasi iuran bulan ${NAMA_BULAN[bulan - 1]} ${tahun}.
      </div>
    `;
    return;
  }

  container.innerHTML = unpaid.map(w => {
    const waText = encodeURIComponent(
      `Halo Bpk/Ibu ${w.nama} (${w.blok}), salam silaturahmi dari Pengurus ${appData.profil.namaRT}. Mengingatkan untuk iuran kas warga bulan ${NAMA_BULAN[bulan - 1]} ${tahun} sebesar ${formatRupiah(appData.profil.nominalIuran)}. Pembayaran dapat diserahkan langsung atau transfer ke pengurus. Terima kasih.`
    );
    const cleanPhone = cleanWhatsAppPhone(w.telp);
    const waLink = cleanPhone ? `https://wa.me/${cleanPhone}?text=${waText}` : '#';

    return `
      <div class="p-2.5 rounded-xl border border-slate-100 bg-slate-50 flex items-center justify-between hover:bg-slate-100 transition">
        <div>
          <h5 class="text-xs font-bold text-slate-800">${w.nama}</h5>
          <p class="text-[11px] text-slate-500">${w.blok} &bull; ${w.status}</p>
        </div>
        <div class="flex items-center gap-1.5">
          <button onclick="bukaModalBayarIuran('${w.id}', ${tahun}, ${bulan})" class="text-[11px] bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-2.5 py-1.5 rounded-lg shadow-sm transition">
            Bayar
          </button>
          ${cleanPhone ? `
            <a href="${waLink}" target="_blank" class="text-[11px] bg-green-500 hover:bg-green-600 text-white font-semibold px-2 py-1.5 rounded-lg shadow-sm transition flex items-center gap-1" title="Kirim Pengingat WhatsApp">
              <i class="fa-brands fa-whatsapp text-xs"></i>
            </a>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function renderDashboardCharts(currentYear) {
  // 1. Chart Arus Kas Bulanan (6 Bulan Terakhir)
  const ctxArus = document.getElementById('chartArusKas');
  if (!ctxArus) return;

  const labels = ['Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov'];
  const monthIndexes = [6, 7, 8, 9, 10, 11];

  const dataMasuk = monthIndexes.map(m => {
    return appData.transaksi
      .filter(t => {
        const d = new Date(t.tanggal);
        return d.getFullYear() === currentYear && (d.getMonth() + 1) === m && t.tipe === 'masuk';
      })
      .reduce((sum, t) => sum + t.jumlah, 0);
  });

  const dataKeluar = monthIndexes.map(m => {
    return appData.transaksi
      .filter(t => {
        const d = new Date(t.tanggal);
        return d.getFullYear() === currentYear && (d.getMonth() + 1) === m && t.tipe === 'keluar';
      })
      .reduce((sum, t) => sum + t.jumlah, 0);
  });

  if (chartArusKasInstance) chartArusKasInstance.destroy();

  chartArusKasInstance = new Chart(ctxArus, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Pemasukan (Rp)',
          data: dataMasuk,
          backgroundColor: '#10b981',
          borderRadius: 6
        },
        {
          label: 'Pengeluaran (Rp)',
          data: dataKeluar,
          backgroundColor: '#f43f5e',
          borderRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: { font: { family: 'Plus Jakarta Sans', size: 11 } }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return `${context.dataset.label}: ${formatRupiah(context.raw)}`;
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            font: { family: 'Plus Jakarta Sans', size: 10 },
            callback: value => 'Rp ' + (value / 1000) + 'k'
          }
        },
        x: {
          ticks: { font: { family: 'Plus Jakarta Sans', size: 11 } }
        }
      }
    }
  });

  // 2. Chart Donut Pengeluaran per Kategori
  const ctxDonut = document.getElementById('chartPengeluaran');
  if (!ctxDonut) return;

  const kategoriMap = {};
  appData.transaksi.filter(t => t.tipe === 'keluar').forEach(t => {
    kategoriMap[t.kategori] = (kategoriMap[t.kategori] || 0) + t.jumlah;
  });

  const donutLabels = Object.keys(kategoriMap);
  const donutData = Object.values(kategoriMap);

  if (chartPengeluaranInstance) chartPengeluaranInstance.destroy();

  chartPengeluaranInstance = new Chart(ctxDonut, {
    type: 'doughnut',
    data: {
      labels: donutLabels.length ? donutLabels : ['Belum ada'],
      datasets: [
        {
          data: donutData.length ? donutData : [1],
          backgroundColor: [
            '#f43f5e', '#3b82f6', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899', '#64748b'
          ]
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            boxWidth: 12,
            font: { family: 'Plus Jakarta Sans', size: 10 }
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return `${context.label}: ${formatRupiah(context.raw)}`;
            }
          }
        }
      },
      cutout: '65%'
    }
  });
}

// ==================== 2. IURAN BULANAN (MATRIKS) ====================

function renderIuranMatrix() {
  const tbody = document.getElementById('table-iuran-body');
  const filterTahun = parseInt(document.getElementById('iuran-filter-tahun').value, 10);
  const filterStatus = document.getElementById('iuran-filter-status').value;
  const keyword = document.getElementById('iuran-search').value.toLowerCase();
  const currentMonth = (new Date()).getMonth() + 1;

  document.getElementById('iuran-info-tarif').textContent = `${formatRupiah(appData.profil.nominalIuran)} / KK / bulan`;

  let filtered = appData.warga.filter(w => {
    const matchSearch = w.nama.toLowerCase().includes(keyword) || w.blok.toLowerCase().includes(keyword);
    if (!matchSearch) return false;

    if (filterStatus === 'paid_this_month') {
      return appData.iuran.some(i => i.wargaId === w.id && i.tahun === filterTahun && i.bulan === currentMonth);
    } else if (filterStatus === 'unpaid_this_month') {
      return !appData.iuran.some(i => i.wargaId === w.id && i.tahun === filterTahun && i.bulan === currentMonth);
    }
    return true;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="15" class="px-4 py-8 text-center text-slate-400 text-xs">Tidak ada data warga yang sesuai filter.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map((w, index) => {
    // Generate 12 months buttons
    const monthCols = [];
    for (let m = 1; m <= 12; m++) {
      const record = appData.iuran.find(i => i.wargaId === w.id && i.tahun === filterTahun && i.bulan === m);
      const isLunas = !!record;
      monthCols.push(`
        <td class="px-1.5 py-2.5 text-center">
          <button 
            onclick="toggleIuranBulan('${w.id}', ${filterTahun}, ${m})" 
            title="${isLunas ? 'Lunas: ' + formatTanggalIndo(record.tanggalBayar) + ' (Klik untuk batalkan)' : 'Klik untuk tandai lunas'}"
            class="w-7 h-7 rounded-lg text-xs font-bold transition flex items-center justify-center mx-auto ${
              isLunas 
                ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm' 
                : 'bg-slate-100 hover:bg-slate-200 text-slate-400 border border-slate-200'
            }">
            ${isLunas ? '<i class="fa-solid fa-check text-[10px]"></i>' : m}
          </button>
        </td>
      `);
    }

    // Generate Kuitansi & WA Links
    const waTextKuitansi = encodeURIComponent(
      `*BUKTI PEMBAYARAN IURAN RT*\n\nTerima kasih Bpk/Ibu *${w.nama}* (${w.blok}).\nPembayaran iuran kas lingkungan ${appData.profil.namaRT} telah kami terima dan dicatat dalam pembukuan.\n\nSalam hormat,\nBendahara ${appData.profil.namaRT}\n${appData.profil.bendahara}`
    );
    const cleanPhone = cleanWhatsAppPhone(w.telp);
    const waLinkKuitansi = cleanPhone ? `https://wa.me/${cleanPhone}?text=${waTextKuitansi}` : '#';

    return `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="px-4 py-3 sticky left-0 bg-white z-10 text-center font-medium text-xs text-slate-500">${index + 1}</td>
        <td class="px-4 py-3 sticky left-12 bg-white z-10">
          <div class="font-bold text-slate-900">${w.nama}</div>
          <div class="text-[11px] text-slate-500">${w.blok} &bull; <span class="text-emerald-700 font-medium">${w.status}</span></div>
        </td>
        ${monthCols.join('')}
        <td class="px-4 py-3 text-center">
          <div class="flex items-center justify-center gap-1.5">
            <!-- Bayar Banyak Bulan -->
            <button onclick="bukaModalBayarIuran('${w.id}', ${filterTahun})" class="text-xs bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-semibold px-2.5 py-1.5 rounded-lg border border-emerald-200 transition" title="Bayar Beberapa Bulan">
              <i class="fa-solid fa-receipt mr-1"></i> Bayar
            </button>
            <!-- Preview Kuitansi Resmi -->
            <button onclick="tampilkanKwitansi('${w.id}', ${filterTahun}, ${currentMonth})" class="text-xs bg-slate-100 text-slate-700 hover:bg-slate-200 p-1.5 rounded-lg transition" title="Cetak Kuitansi Resmi">
              <i class="fa-solid fa-print"></i>
            </button>
            <!-- Kirim WA -->
            ${cleanPhone ? `
              <a href="${waLinkKuitansi}" target="_blank" class="text-xs bg-green-500 hover:bg-green-600 text-white p-1.5 rounded-lg transition" title="Kirim WA Kuitansi">
                <i class="fa-brands fa-whatsapp"></i>
              </a>
            ` : ''}
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

// Quick toggle single month payment status directly from the table
function toggleIuranBulan(wargaId, tahun, bulan) {
  const existingIndex = appData.iuran.findIndex(i => i.wargaId === wargaId && i.tahun === tahun && i.bulan === bulan);
  const warga = appData.warga.find(w => w.id === wargaId);

  if (existingIndex >= 0) {
    // Unmark payment
    if (confirm(`Batalkan status lunas iuran bulan ${NAMA_BULAN[bulan - 1]} untuk ${warga.nama}?`)) {
      appData.iuran.splice(existingIndex, 1);

      // Sinkronisasi hapus transaksi buku kas terkait
      const targetUraian = `Iuran ${NAMA_BULAN[bulan - 1]} ${tahun} - ${warga.nama} (${warga.blok})`;
      const transIdx = appData.transaksi.findIndex(t => t.kategori === 'Iuran Warga' && t.uraian === targetUraian);
      if (transIdx >= 0) {
        appData.transaksi.splice(transIdx, 1);
      }

      saveData();
      renderIuranMatrix();
      renderBukuKas();
      updateDashboard();
      showToast('Status iuran dan pencatatan buku kas berhasil dibatalkan', 'info');
    }
  } else {
    // Mark as paid
    const tglToday = new Date().toISOString().split('T')[0];
    const newRecord = {
      id: 'i-' + Date.now(),
      wargaId: wargaId,
      tahun: tahun,
      bulan: bulan,
      tanggalBayar: tglToday,
      jumlah: appData.profil.nominalIuran
    };
    appData.iuran.push(newRecord);

    // Also auto-add to Buku Kas as Pemasukan
    appData.transaksi.push({
      id: 't-' + Date.now(),
      tanggal: tglToday,
      tipe: 'masuk',
      kategori: 'Iuran Warga',
      uraian: `Iuran ${NAMA_BULAN[bulan - 1]} ${tahun} - ${warga.nama} (${warga.blok})`,
      jumlah: appData.profil.nominalIuran,
      pihak: warga.nama,
      foto: null
    });

    saveData();
    renderIuranMatrix();
    updateDashboard();
    renderBukuKas();
    showToast(`Iuran ${NAMA_BULAN[bulan - 1]} untuk ${warga.nama} berhasil dicatat & masuk buku kas!`, 'success');
  }
}

// Modal Multi-Month Payment
function bukaModalBayarIuran(wargaId, tahun, targetMonth = null) {
  const warga = appData.warga.find(w => w.id === wargaId);
  if (!warga) return;

  document.getElementById('iuran-warga-id').value = wargaId;
  document.getElementById('iuran-input-tahun').value = tahun;
  document.getElementById('modal-iuran-warga-info').textContent = `${warga.nama} - ${warga.blok}`;
  document.getElementById('iuran-tgl-bayar').value = new Date().toISOString().split('T')[0];

  // Render month checkboxes
  const container = document.getElementById('iuran-bulan-checkboxes');
  container.innerHTML = '';

  for (let m = 1; m <= 12; m++) {
    const isPaid = appData.iuran.some(i => i.wargaId === wargaId && i.tahun === tahun && i.bulan === m);
    const isTarget = (m === targetMonth && !isPaid);

    const div = document.createElement('label');
    div.className = `flex flex-col items-center justify-center p-2 rounded-xl border text-center cursor-pointer transition ${
      isPaid 
        ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed opacity-60' 
        : 'border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 has-[:checked]:bg-emerald-50 has-[:checked]:border-emerald-500 has-[:checked]:text-emerald-700'
    }`;

    div.innerHTML = `
      <input type="checkbox" name="pilih-bulan" value="${m}" ${isPaid ? 'disabled' : ''} ${isTarget ? 'checked' : ''} onchange="hitungTotalBayarIuran()" class="sr-only">
      <span class="font-bold text-xs">${NAMA_BULAN_SHORT[m - 1]}</span>
      <span class="text-[10px] mt-0.5">${isPaid ? 'Lunas' : 'Belum'}</span>
    `;
    container.appendChild(div);
  }

  hitungTotalBayarIuran();
  openModal('modal-bayar-iuran');
}

function hitungTotalBayarIuran() {
  const checkedBoxes = document.querySelectorAll('input[name="pilih-bulan"]:checked');
  const count = checkedBoxes.length;
  const total = count * appData.profil.nominalIuran;
  document.getElementById('iuran-total-hitung').textContent = formatRupiah(total);
}

function simpanPembayaranIuran(event) {
  event.preventDefault();
  const wargaId = document.getElementById('iuran-warga-id').value;
  const tahun = parseInt(document.getElementById('iuran-input-tahun').value, 10);
  const tglBayar = document.getElementById('iuran-tgl-bayar').value;
  const warga = appData.warga.find(w => w.id === wargaId);

  const selectedMonths = [];
  document.querySelectorAll('input[name="pilih-bulan"]:checked').forEach(cb => {
    selectedMonths.push(parseInt(cb.value, 10));
  });

  if (selectedMonths.length === 0) {
    alert('Silakan pilih minimal 1 bulan yang akan dibayar.');
    return;
  }

  const bulanNames = [];
  selectedMonths.forEach(m => {
    appData.iuran.push({
      id: 'i-' + Date.now() + '-' + m,
      wargaId: wargaId,
      tahun: tahun,
      bulan: m,
      tanggalBayar: tglBayar,
      jumlah: appData.profil.nominalIuran
    });
    bulanNames.push(NAMA_BULAN_SHORT[m - 1]);
  });

  // Tambahkan transaksi gabungan ke buku kas
  const totalBayar = selectedMonths.length * appData.profil.nominalIuran;
  appData.transaksi.push({
    id: 't-' + Date.now(),
    tanggal: tglBayar,
    tipe: 'masuk',
    kategori: 'Iuran Warga',
    uraian: `Iuran (${bulanNames.join(', ')}) ${tahun} - ${warga.nama} (${warga.blok})`,
    jumlah: totalBayar,
    pihak: warga.nama,
    foto: null
  });

  saveData();
  closeModal('modal-bayar-iuran');
  renderIuranMatrix();
  renderBukuKas();
  updateDashboard();
  showToast(`Berhasil menerima iuran ${warga.nama} sebesar ${formatRupiah(totalBayar)}!`, 'success');
}

// ==================== 3. BUKU KAS (CATATAN KAS) ====================

function setupCategoryDropdowns() {
  const filterKategori = document.getElementById('kas-filter-kategori');
  filterKategori.innerHTML = '<option value="all">Semua Kategori</option>';

  const allCategories = [...new Set([...KATEGORI_PEMASUKAN, ...KATEGORI_PENGELUARAN])];
  allCategories.forEach(kat => {
    const opt = document.createElement('option');
    opt.value = kat;
    opt.textContent = kat;
    filterKategori.appendChild(opt);
  });
}

function toggleKategoriOptions() {
  const tipeRadio = document.querySelector('input[name="trans-tipe"]:checked');
  const tipe = tipeRadio ? tipeRadio.value : 'masuk';
  const kategoriSelect = document.getElementById('trans-kategori');
  if (!kategoriSelect) return;
  
  kategoriSelect.innerHTML = '';
  const list = tipe === 'masuk' ? KATEGORI_PEMASUKAN : KATEGORI_PENGELUARAN;
  list.forEach(k => {
    const opt = document.createElement('option');
    opt.value = k;
    opt.textContent = k;
    kategoriSelect.appendChild(opt);
  });
}

function renderBukuKas() {
  const tbody = document.getElementById('table-kas-body');
  const filterTipe = document.getElementById('kas-filter-tipe').value;
  const filterKategori = document.getElementById('kas-filter-kategori').value;
  const keyword = document.getElementById('kas-search').value.toLowerCase();

  // Urutkan transaksi berdasarkan tanggal terlama ke terbaru untuk hitung saldo berjalan
  const sortedAsc = [...appData.transaksi].sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));

  let runningSaldo = 0;
  const calculated = sortedAsc.map(t => {
    if (t.tipe === 'masuk') runningSaldo += t.jumlah;
    else runningSaldo -= t.jumlah;
    return { ...t, currentSaldo: runningSaldo };
  });

  // Urutkan kembali terbaru di atas untuk tampilan tabel
  const displayList = calculated.reverse().filter(t => {
    if (filterTipe !== 'all' && t.tipe !== filterTipe) return false;
    if (filterKategori !== 'all' && t.kategori !== filterKategori) return false;
    if (keyword && !t.uraian.toLowerCase().includes(keyword) && !t.kategori.toLowerCase().includes(keyword) && !(t.pihak && t.pihak.toLowerCase().includes(keyword))) {
      return false;
    }
    return true;
  });

  // Hitung summary pills sesuai data terfilter
  let totalMasukFilter = 0;
  let totalKeluarFilter = 0;
  displayList.forEach(t => {
    if (t.tipe === 'masuk') totalMasukFilter += t.jumlah;
    else totalKeluarFilter += t.jumlah;
  });

  document.getElementById('buku-kas-total-masuk').textContent = formatRupiah(totalMasukFilter);
  document.getElementById('buku-kas-total-keluar').textContent = formatRupiah(totalKeluarFilter);
  const selisih = totalMasukFilter - totalKeluarFilter;
  document.getElementById('buku-kas-selisih').textContent = formatRupiah(selisih);
  document.getElementById('buku-kas-selisih').className = `text-lg font-bold mt-0.5 ${selisih >= 0 ? 'text-emerald-700' : 'text-rose-700'}`;

  if (displayList.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="px-4 py-8 text-center text-slate-400 text-xs">Belum ada catatan transaksi yang sesuai.</td></tr>`;
    return;
  }

  tbody.innerHTML = displayList.map((t, idx) => {
    const isMasuk = t.tipe === 'masuk';
    return `
      <tr class="hover:bg-slate-50 transition">
        <td class="px-4 py-3 text-center text-xs text-slate-500 font-medium">${idx + 1}</td>
        <td class="px-4 py-3 text-xs text-slate-700 whitespace-nowrap font-medium">${formatTanggalIndo(t.tanggal)}</td>
        <td class="px-4 py-3">
          <div class="font-bold text-slate-800 text-xs">${t.uraian}</div>
          ${t.pihak ? `<div class="text-[11px] text-slate-400">Pihak: ${t.pihak}</div>` : ''}
        </td>
        <td class="px-4 py-3 text-xs">
          <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${isMasuk ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}">
            ${t.kategori}
          </span>
        </td>
        <td class="px-4 py-3 text-right font-bold text-xs text-emerald-600">
          ${isMasuk ? formatRupiah(t.jumlah) : '-'}
        </td>
        <td class="px-4 py-3 text-right font-bold text-xs text-rose-600">
          ${!isMasuk ? formatRupiah(t.jumlah) : '-'}
        </td>
        <td class="px-4 py-3 text-right font-extrabold text-xs text-slate-900">
          ${formatRupiah(t.currentSaldo)}
        </td>
        <td class="px-4 py-3 text-center">
          <div class="flex items-center justify-center gap-1.5">
            ${t.foto ? `
              <button onclick="previewFotoBukti('${t.foto}', '${t.uraian.replace(/'/g, "\\'")}')" class="text-slate-500 hover:text-emerald-600 p-1" title="Lihat Foto Bukti">
                <i class="fa-solid fa-image"></i>
              </button>
            ` : ''}
            <button onclick="editTransaksi('${t.id}')" class="text-slate-500 hover:text-blue-600 p-1" title="Edit">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button onclick="hapusTransaksi('${t.id}')" class="text-slate-500 hover:text-rose-600 p-1" title="Hapus">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function simpanTransaksi(event) {
  event.preventDefault();

  const id = document.getElementById('trans-id').value;
  const tipe = document.querySelector('input[name="trans-tipe"]:checked').value;
  const tanggal = document.getElementById('trans-tanggal').value;
  const kategori = document.getElementById('trans-kategori').value;
  const jumlah = parseFloat(document.getElementById('trans-jumlah').value);
  const uraian = document.getElementById('trans-uraian').value;
  const pihak = document.getElementById('trans-pihak').value;
  const foto = document.getElementById('trans-preview-img').src || null;

  if (id) {
    // Edit existing
    const index = appData.transaksi.findIndex(t => t.id === id);
    if (index >= 0) {
      appData.transaksi[index] = {
        ...appData.transaksi[index],
        tipe, tanggal, kategori, jumlah, uraian, pihak,
        foto: (foto && foto.startsWith('data:image')) ? foto : appData.transaksi[index].foto
      };
      showToast('Transaksi berhasil diperbarui', 'success');
    }
  } else {
    // Add new
    appData.transaksi.push({
      id: 't-' + Date.now(),
      tipe, tanggal, kategori, jumlah, uraian, pihak,
      foto: (foto && foto.startsWith('data:image')) ? foto : null
    });
    showToast('Transaksi baru berhasil dicatat!', 'success');
  }

  saveData();
  closeModal('modal-transaksi');
  renderBukuKas();
  updateDashboard();
  resetFormTransaksi();
}

function editTransaksi(id) {
  const t = appData.transaksi.find(item => item.id === id);
  if (!t) return;

  document.getElementById('trans-id').value = t.id;
  document.getElementById('modal-transaksi-title').textContent = 'Edit Transaksi Kas';
  
  // Radio button tipe
  const radios = document.getElementsByName('trans-tipe');
  for (let r of radios) {
    if (r.value === t.tipe) r.checked = true;
  }
  toggleKategoriOptions();

  document.getElementById('trans-tanggal').value = t.tanggal;
  document.getElementById('trans-kategori').value = t.kategori;
  document.getElementById('trans-jumlah').value = t.jumlah;
  document.getElementById('trans-uraian').value = t.uraian;
  document.getElementById('trans-pihak').value = t.pihak || '';

  if (t.foto) {
    document.getElementById('trans-preview-container').classList.remove('hidden');
    document.getElementById('trans-preview-img').src = t.foto;
  } else {
    document.getElementById('trans-preview-container').classList.add('hidden');
    document.getElementById('trans-preview-img').src = '';
  }

  openModal('modal-transaksi');
}

function hapusTransaksi(id) {
  const t = appData.transaksi.find(item => item.id === id);
  if (!t) return;

  if (confirm(`Yakin ingin menghapus transaksi: "${t.uraian}" senilai ${formatRupiah(t.jumlah)}?`)) {
    appData.transaksi = appData.transaksi.filter(item => item.id !== id);
    saveData();
    renderBukuKas();
    updateDashboard();
    showToast('Transaksi berhasil dihapus', 'info');
  }
}

function resetFormTransaksi() {
  document.getElementById('form-transaksi').reset();
  document.getElementById('trans-id').value = '';
  document.getElementById('modal-transaksi-title').textContent = 'Catat Transaksi Buku Kas';
  document.getElementById('trans-tanggal').value = new Date().toISOString().split('T')[0];
  document.getElementById('trans-preview-container').classList.add('hidden');
  document.getElementById('trans-preview-img').src = '';
  toggleKategoriOptions();
}

// Client-side Image Compression via Canvas to prevent exceeding LocalStorage 5MB Limit
function previewBuktiFoto(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement('canvas');
      const maxDim = 800; // max width or height in px
      let width = img.width;
      let height = img.height;

      if (width > height) {
        if (width > maxDim) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        }
      } else {
        if (height > maxDim) {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);

      // Convert to JPEG with 0.7 quality (~40-60 KB)
      const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.7);
      document.getElementById('trans-preview-container').classList.remove('hidden');
      document.getElementById('trans-preview-img').src = compressedDataUrl;
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function previewFotoBukti(imgSrc, title) {
  document.getElementById('bukti-title').textContent = title;
  document.getElementById('bukti-img').src = imgSrc;
  openModal('modal-bukti');
}

// ==================== 4. DATA WARGA ====================

function renderDataWarga() {
  const tbody = document.getElementById('table-warga-body');
  const keyword = document.getElementById('warga-search').value.toLowerCase();

  const filtered = appData.warga.filter(w => {
    return w.nama.toLowerCase().includes(keyword) || 
           w.blok.toLowerCase().includes(keyword) || 
           (w.telp && w.telp.includes(keyword));
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="px-4 py-8 text-center text-slate-400 text-xs">Belum ada data warga terdaftar.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map((w, idx) => {
    const cleanPhone = cleanWhatsAppPhone(w.telp);
    return `
      <tr class="hover:bg-slate-50 transition">
        <td class="px-4 py-3 text-center text-xs text-slate-500 font-medium">${idx + 1}</td>
        <td class="px-4 py-3 font-bold text-xs text-slate-900">${w.blok}</td>
        <td class="px-4 py-3 font-semibold text-xs text-slate-800">${w.nama}</td>
        <td class="px-4 py-3 text-xs">
          ${cleanPhone ? `
            <a href="https://wa.me/${cleanPhone}" target="_blank" class="text-emerald-600 hover:underline flex items-center gap-1 font-medium">
              <i class="fa-brands fa-whatsapp text-green-500"></i> ${w.telp}
            </a>
          ` : '<span class="text-slate-400">-</span>'}
        </td>
        <td class="px-4 py-3 text-xs">
          <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold ${
            w.status === 'Tetap' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
            w.status === 'Kontrak' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
            'bg-slate-100 text-slate-600'
          }">
            ${w.status}
          </span>
        </td>
        <td class="px-4 py-3 text-center text-xs text-slate-700 font-medium">${w.jiwa || 1} orang</td>
        <td class="px-4 py-3 text-center">
          <div class="flex items-center justify-center gap-2">
            <button onclick="editDataWarga('${w.id}')" class="text-slate-500 hover:text-blue-600 text-xs p-1" title="Edit Data Warga">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button onclick="hapusDataWarga('${w.id}')" class="text-slate-500 hover:text-rose-600 text-xs p-1" title="Hapus Warga">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function openModalTambahWarga() {
  document.getElementById('form-warga').reset();
  document.getElementById('warga-id').value = '';
  document.getElementById('modal-warga-title').textContent = 'Tambah Warga / KK Baru';
  openModal('modal-warga');
}

function simpanDataWarga(event) {
  event.preventDefault();

  const id = document.getElementById('warga-id').value;
  const blok = document.getElementById('warga-blok').value;
  const nama = document.getElementById('warga-nama').value;
  const telp = document.getElementById('warga-telp').value;
  const status = document.getElementById('warga-status').value;
  const jiwa = parseInt(document.getElementById('warga-jiwa').value, 10);

  if (id) {
    const index = appData.warga.findIndex(w => w.id === id);
    if (index >= 0) {
      appData.warga[index] = { ...appData.warga[index], blok, nama, telp, status, jiwa };
      showToast(`Data warga ${nama} berhasil diperbarui!`, 'success');
    }
  } else {
    appData.warga.push({
      id: 'w-' + Date.now(),
      blok, nama, telp, status, jiwa
    });
    showToast(`Warga baru ${nama} berhasil ditambahkan!`, 'success');
  }

  saveData();
  closeModal('modal-warga');
  renderDataWarga();
  renderIuranMatrix();
  updateDashboard();
}

function editDataWarga(id) {
  const w = appData.warga.find(item => item.id === id);
  if (!w) return;

  document.getElementById('warga-id').value = w.id;
  document.getElementById('modal-warga-title').textContent = 'Edit Data Warga';
  document.getElementById('warga-blok').value = w.blok;
  document.getElementById('warga-nama').value = w.nama;
  document.getElementById('warga-telp').value = w.telp || '';
  document.getElementById('warga-status').value = w.status;
  document.getElementById('warga-jiwa').value = w.jiwa || 1;

  openModal('modal-warga');
}

function hapusDataWarga(id) {
  const w = appData.warga.find(item => item.id === id);
  if (!w) return;

  if (confirm(`Hapus data warga ${w.nama} (${w.blok})? Catatan iuran warga ini juga akan terhapus.`)) {
    appData.warga = appData.warga.filter(item => item.id !== id);
    appData.iuran = appData.iuran.filter(i => i.wargaId !== id);
    saveData();
    renderDataWarga();
    renderIuranMatrix();
    updateDashboard();
    showToast(`Data warga ${w.nama} telah dihapus`, 'info');
  }
}

// ==================== 5. LAPORAN & CETAK ====================

function renderLaporanCetak() {
  const filterBulan = document.getElementById('laporan-filter-bulan').value;
  const filterTahun = parseInt(document.getElementById('laporan-filter-tahun').value, 10);

  // Update Kop Surat
  document.getElementById('kop-nama-rt').textContent = `RUKUN TETANGGA ${appData.profil.namaRT}`;
  document.getElementById('kop-kelurahan').textContent = `${appData.profil.kelurahan.toUpperCase()}, ${appData.profil.kecamatan.toUpperCase()}`;
  document.getElementById('kop-kontak').textContent = `Sekretariat: ${appData.profil.kontak || '-'}`;
  
  const periodeText = filterBulan === 'all' 
    ? `Tahun Penuh ${filterTahun}` 
    : `${NAMA_BULAN[parseInt(filterBulan, 10) - 1]} ${filterTahun}`;
  document.getElementById('kop-periode').textContent = `Periode: ${periodeText}`;

  // Tanda Tangan
  document.getElementById('ttd-ketua').textContent = `( ${appData.profil.ketua} )`;
  document.getElementById('ttd-bendahara').textContent = `( ${appData.profil.bendahara} )`;
  document.getElementById('ttd-tgl-cetak').textContent = `${appData.profil.kelurahan}, ${formatTanggalIndo(new Date().toISOString().split('T')[0])}`;

  // Filter Data
  const targetTrans = appData.transaksi.filter(t => {
    const d = new Date(t.tanggal);
    if (d.getFullYear() !== filterTahun) return false;
    if (filterBulan !== 'all' && (d.getMonth() + 1) !== parseInt(filterBulan, 10)) return false;
    return true;
  });

  const listMasuk = targetTrans.filter(t => t.tipe === 'masuk');
  const listKeluar = targetTrans.filter(t => t.tipe === 'keluar');

  let subtotalMasuk = 0;
  let subtotalKeluar = 0;

  // Table Masuk
  const tbodyMasuk = document.getElementById('lap-table-masuk');
  if (listMasuk.length === 0) {
    tbodyMasuk.innerHTML = `<tr><td colspan="4" class="p-2 text-center text-slate-400">Tidak ada pemasukan pada periode ini.</td></tr>`;
  } else {
    tbodyMasuk.innerHTML = listMasuk.map((t, idx) => {
      subtotalMasuk += t.jumlah;
      return `
        <tr>
          <td class="p-2 text-center">${idx + 1}</td>
          <td class="p-2">${formatTanggalIndo(t.tanggal)}</td>
          <td class="p-2 font-medium">${t.uraian} (${t.kategori})</td>
          <td class="p-2 text-right font-semibold text-emerald-700">${formatRupiah(t.jumlah)}</td>
        </tr>
      `;
    }).join('');
  }
  document.getElementById('lap-subtotal-masuk').textContent = formatRupiah(subtotalMasuk);
  document.getElementById('lap-ringkas-masuk').textContent = formatRupiah(subtotalMasuk);

  // Table Keluar
  const tbodyKeluar = document.getElementById('lap-table-keluar');
  if (listKeluar.length === 0) {
    tbodyKeluar.innerHTML = `<tr><td colspan="4" class="p-2 text-center text-slate-400">Tidak ada pengeluaran pada periode ini.</td></tr>`;
  } else {
    tbodyKeluar.innerHTML = listKeluar.map((t, idx) => {
      subtotalKeluar += t.jumlah;
      return `
        <tr>
          <td class="p-2 text-center">${idx + 1}</td>
          <td class="p-2">${formatTanggalIndo(t.tanggal)}</td>
          <td class="p-2 font-medium">${t.uraian} (${t.kategori})</td>
          <td class="p-2 text-right font-semibold text-rose-700">${formatRupiah(t.jumlah)}</td>
        </tr>
      `;
    }).join('');
  }
  document.getElementById('lap-subtotal-keluar').textContent = formatRupiah(subtotalKeluar);
  document.getElementById('lap-ringkas-keluar').textContent = formatRupiah(subtotalKeluar);

  const saldoPeriode = subtotalMasuk - subtotalKeluar;
  document.getElementById('lap-ringkas-saldo').textContent = formatRupiah(saldoPeriode);
}

// Modal Kuitansi
function tampilkanKwitansi(wargaId, tahun, bulan) {
  const warga = appData.warga.find(w => w.id === wargaId);
  if (!warga) return;

  const nominal = appData.profil.nominalIuran;
  const noKwt = `KWT-${tahun}${bulan.toString().padStart(2, '0')}-${warga.blok.replace(/[^a-zA-Z0-9]/g, '')}`;

  document.getElementById('kwt-kop-rt').textContent = `RUKUN TETANGGA ${appData.profil.namaRT}`;
  document.getElementById('kwt-kop-wilayah').textContent = `${appData.profil.kelurahan}, ${appData.profil.kecamatan}`;
  document.getElementById('kwt-nomor').textContent = `NO: ${noKwt}`;
  document.getElementById('kwt-nama').textContent = `: ${warga.nama.toUpperCase()} (${warga.blok})`;
  document.getElementById('kwt-terbilang').textContent = `: ${terbilang(nominal)} Rupiah`;
  document.getElementById('kwt-keperluan').textContent = `: Pembayaran Iuran Kas Lingkungan Bulan ${NAMA_BULAN[bulan - 1]} ${tahun}`;
  document.getElementById('kwt-nominal').textContent = formatRupiah(nominal);
  document.getElementById('kwt-tanggal').textContent = `${appData.profil.kelurahan}, ${formatTanggalIndo(new Date().toISOString().split('T')[0])}`;
  document.getElementById('kwt-bendahara').textContent = `( ${appData.profil.bendahara} )`;

  openModal('modal-kwitansi');
}

function cetakKwitansi() {
  window.print();
}

// ==================== EXPORT EXCEL (SheetJS) ====================

function exportBukuKasToExcel() {
  const data = appData.transaksi.map((t, idx) => ({
    'No': idx + 1,
    'Tanggal': t.tanggal,
    'Jenis': t.tipe === 'masuk' ? 'Pemasukan' : 'Pengeluaran',
    'Kategori': t.kategori,
    'Uraian': t.uraian,
    'Pemasukan (Rp)': t.tipe === 'masuk' ? t.jumlah : 0,
    'Pengeluaran (Rp)': t.tipe === 'keluar' ? t.jumlah : 0,
    'Pihak / Rekanan': t.pihak || '-'
  }));

  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Buku Kas RT');
  XLSX.writeFile(wb, `Buku_Kas_${appData.profil.namaRT.replace(/\s+/g, '_')}_2026.xlsx`);
  showToast('File Excel Buku Kas berhasil diunduh!', 'success');
}

function exportIuranToExcel() {
  const tahun = parseInt(document.getElementById('iuran-filter-tahun').value, 10);
  const rows = appData.warga.map((w, idx) => {
    const row = {
      'No': idx + 1,
      'No. Rumah / Blok': w.blok,
      'Nama Kepala Keluarga': w.nama,
      'Status': w.status,
      'No. WhatsApp': w.telp || '-'
    };

    let totalLunas = 0;
    for (let m = 1; m <= 12; m++) {
      const isPaid = appData.iuran.some(i => i.wargaId === w.id && i.tahun === tahun && i.bulan === m);
      row[NAMA_BULAN_SHORT[m - 1]] = isPaid ? 'Lunas' : '-';
      if (isPaid) totalLunas += appData.profil.nominalIuran;
    }
    row['Total Terbayar (Rp)'] = totalLunas;
    return row;
  });

  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, `Iuran Warga ${tahun}`);
  XLSX.writeFile(wb, `Rekap_Iuran_${appData.profil.namaRT.replace(/\s+/g, '_')}_${tahun}.xlsx`);
  showToast(`File Excel Rekap Iuran ${tahun} berhasil diunduh!`, 'success');
}

// ==================== 6. PENGATURAN & BACKUP ====================

function fillSettingForm() {
  document.getElementById('set-rt-nama').value = appData.profil.namaRT;
  document.getElementById('set-kelurahan').value = appData.profil.kelurahan;
  document.getElementById('set-kecamatan').value = appData.profil.kecamatan;
  document.getElementById('set-kontak').value = appData.profil.kontak || '';
  document.getElementById('set-ketua').value = appData.profil.ketua;
  document.getElementById('set-bendahara').value = appData.profil.bendahara;
  document.getElementById('set-nominal-iuran').value = appData.profil.nominalIuran;
}

function simpanPengaturanRT(event) {
  event.preventDefault();

  appData.profil.namaRT = document.getElementById('set-rt-nama').value;
  appData.profil.kelurahan = document.getElementById('set-kelurahan').value;
  appData.profil.kecamatan = document.getElementById('set-kecamatan').value;
  appData.profil.kontak = document.getElementById('set-kontak').value;
  appData.profil.ketua = document.getElementById('set-ketua').value;
  appData.profil.bendahara = document.getElementById('set-bendahara').value;
  appData.profil.nominalIuran = parseFloat(document.getElementById('set-nominal-iuran').value);

  saveData();
  updateHeaderInfo();
  renderIuranMatrix();
  renderLaporanCetak();
  showToast('Pengaturan profil RT berhasil disimpan!', 'success');
}

function downloadBackupJSON() {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(appData, null, 2));
  const dlAnchorElem = document.createElement('a');
  dlAnchorElem.setAttribute('href', dataStr);
  const filename = `Backup_SiKasRT_${appData.profil.namaRT.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.json`;
  dlAnchorElem.setAttribute('download', filename);
  dlAnchorElem.click();
  showToast('File backup database JSON berhasil diunduh!', 'success');
}

function handleRestoreFile(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const parsed = JSON.parse(e.target.result);
      if (parsed.profil && parsed.warga && parsed.iuran && parsed.transaksi) {
        if (confirm('Apakah Anda yakin ingin memulihkan data dari file ini? Data saat ini akan ditimpa.')) {
          appData = parsed;
          saveData();
          initApp();
          showToast('Data berhasil dipulihkan dari file backup!', 'success');
        }
      } else {
        alert('Format file JSON backup tidak valid.');
      }
    } catch (err) {
      alert('Gagal membaca file JSON: ' + err.message);
    }
  };
  reader.readAsText(file);
}

function muatDataDemo() {
  if (confirm('Muat ulang seluruh data contoh (demo data simulasi)? Data saat ini akan diganti.')) {
    appData = JSON.parse(JSON.stringify(DEFAULT_DATA));
    saveData();
    initApp();
    showToast('Data demo berhasil dimuat ulang!', 'success');
  }
}

// ==================== MODAL HELPERS & TOAST ====================

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('hidden');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('hidden');
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');

  const bgColor = type === 'success' ? 'bg-emerald-600' : type === 'info' ? 'bg-blue-600' : 'bg-rose-600';
  const icon = type === 'success' ? 'fa-circle-check' : type === 'info' ? 'fa-circle-info' : 'fa-circle-exclamation';

  toast.className = `${bgColor} text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 transform transition-all duration-300 translate-y-2 opacity-0 pointer-events-auto`;
  toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;

  container.appendChild(toast);

  // Animate in
  setTimeout(() => {
    toast.classList.remove('translate-y-2', 'opacity-0');
  }, 10);

  // Auto remove after 3.5s
  setTimeout(() => {
    toast.classList.add('translate-y-2', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Initialize on document ready
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});
