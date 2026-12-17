export const BRAND = "RapiGuru";

export const PRICE_NOW = 59000;

export function rupiah(value: number): string {
  return `Rp${value.toLocaleString("id-ID")}`;
}

export const heroPoints = [
  "Bisa diisi langsung dari HP maupun laptop",
  "Rumus dan rekap sudah terpasang otomatis",
  "Bisa dipakai di Excel atau Google Sheets",
];

export type Category = { name: string; note: string; items: string[] };

export const categories: Category[] = [
  {
    name: "Pembelajaran",
    note: "Rencana dan catatan mengajar harian",
    items: [
      "Absensi Siswa",
      "Jurnal Mengajar",
      "Jadwal Mengajar",
      "Kalender Pendidikan & Hari Efektif",
      "Program Tahunan",
      "Program Semester",
      "Tracker Tujuan Pembelajaran",
    ],
  },
  {
    name: "Penilaian",
    note: "Dari nilai harian sampai rapor",
    items: [
      "Rekap Nilai Siswa",
      "Analisis Hasil Asesmen",
      "Leger Nilai Rapor",
      "Analisis Butir Soal",
      "Kisi-kisi Soal",
      "Bank Soal",
      "Remedial & Pengayaan",
      "Rekap Tugas Siswa",
      "Deskripsi Capaian Rapor",
    ],
  },
  {
    name: "Wali Kelas",
    note: "Semua urusan kelas dalam satu tempat",
    items: [
      "Administrasi Wali Kelas",
      "Inventaris Kelas",
      "Rekap Kegiatan Kelas",
      "Jadwal Piket & Struktur Kelas",
      "Kelompok & Denah Tempat Duduk",
      "Kas Kelas",
      "Rekap Ekstrakurikuler",
    ],
  },
  {
    name: "Karier Guru",
    note: "Bukti kinerja yang tersusun rapi",
    items: [
      "Portofolio Guru",
      "Tracker Kinerja Guru",
      "Arsip Bukti Kinerja",
      "Rencana Pengembangan Diri",
      "Catatan Observasi & Refleksi",
      "Checklist Persiapan Sertifikasi",
      "Tracker Kenaikan Jabatan",
    ],
  },
];

export const templateCount = categories.reduce((sum, c) => sum + c.items.length, 0);

export type Preview = {
  title: string;
  text: string;
  stats: { label: string; value: string }[];
  bars: number[];
};

export const previews: Preview[] = [
  {
    title: "Absensi Siswa",
    text: "Hadir, izin, sakit, dan alpa terekap per bulan dan per semester, termasuk siswa yang perlu diperhatikan.",
    stats: [
      { label: "Hadir", value: "96%" },
      { label: "Izin", value: "7" },
      { label: "Alpa", value: "2" },
    ],
    bars: [92, 96, 88, 97, 94, 99],
  },
  {
    title: "Jurnal Mengajar",
    text: "Catat tiap pertemuan, lihat rekap jam pelajaran per kelas, dan cetak lembar jurnal bulanan.",
    stats: [
      { label: "Pertemuan", value: "18" },
      { label: "JP", value: "42" },
      { label: "Kelas", value: "5" },
    ],
    bars: [60, 80, 70, 90, 75, 85],
  },
  {
    title: "Rekap Nilai Siswa",
    text: "Atur komponen dan bobot sendiri. Nilai akhir, predikat, dan ketuntasan langsung terhitung.",
    stats: [
      { label: "Rata-rata", value: "82,4" },
      { label: "Tuntas", value: "29" },
      { label: "Belum", value: "3" },
    ],
    bars: [70, 85, 78, 92, 66, 88],
  },
  {
    title: "Analisis Hasil Asesmen",
    text: "Ketercapaian tiap tujuan pembelajaran serta kelompok remedial dan pengayaan tersusun sendiri.",
    stats: [
      { label: "TP tercapai", value: "7/9" },
      { label: "Remedial", value: "5" },
      { label: "Pengayaan", value: "11" },
    ],
    bars: [88, 74, 91, 55, 80, 69],
  },
  {
    title: "Analisis Butir Soal",
    text: "Tingkat kesukaran, daya pembeda, dan pengecoh tiap soal pilihan ganda.",
    stats: [
      { label: "Mudah", value: "8" },
      { label: "Sedang", value: "17" },
      { label: "Sukar", value: "5" },
    ],
    bars: [45, 72, 90, 60, 82, 38],
  },
  {
    title: "Administrasi Wali Kelas",
    text: "Data siswa, prestasi, catatan perkembangan, dan komunikasi orang tua dalam satu berkas.",
    stats: [
      { label: "Siswa", value: "32" },
      { label: "Catatan", value: "14" },
      { label: "Prestasi", value: "6" },
    ],
    bars: [65, 78, 84, 71, 90, 76],
  },
  {
    title: "Program Tahunan",
    text: "Alokasi jam pelajaran per semester langsung terlihat pas, tersisa, atau berlebih.",
    stats: [
      { label: "Ganjil", value: "72 JP" },
      { label: "Genap", value: "64 JP" },
      { label: "Sisa", value: "4 JP" },
    ],
    bars: [80, 80, 76, 84, 70, 68],
  },
  {
    title: "Program Semester",
    text: "Sebar jam pelajaran tiap tujuan pembelajaran ke minggu efektif, kapasitasnya dicek otomatis.",
    stats: [
      { label: "Minggu", value: "18" },
      { label: "TP", value: "9" },
      { label: "Terisi", value: "94%" },
    ],
    bars: [50, 70, 90, 90, 70, 60],
  },
  {
    title: "Kalender Pendidikan",
    text: "Kalender berwarna dengan hari efektif dan minggu efektif yang terhitung sendiri.",
    stats: [
      { label: "Hari efektif", value: "112" },
      { label: "Minggu", value: "19" },
      { label: "Libur", value: "21" },
    ],
    bars: [84, 92, 76, 88, 95, 60],
  },
  {
    title: "Remedial & Pengayaan",
    text: "Catat tindak lanjut asesmen dan pantau siapa yang masih perlu remedial.",
    stats: [
      { label: "Selesai", value: "9" },
      { label: "Proses", value: "4" },
      { label: "Belum", value: "2" },
    ],
    bars: [90, 62, 40, 75, 58, 83],
  },
  {
    title: "Leger Nilai Rapor",
    text: "Semua mata pelajaran satu kelas, lengkap dengan rata-rata dan penanda nilai di bawah batas.",
    stats: [
      { label: "Mapel", value: "11" },
      { label: "Rata-rata", value: "80,7" },
      { label: "Di bawah", value: "4" },
    ],
    bars: [78, 83, 74, 88, 80, 86],
  },
  {
    title: "Portofolio Guru",
    text: "Rekap pelatihan, sertifikat, dan bukti kegiatan yang tersusun per tahun.",
    stats: [
      { label: "Pelatihan", value: "12" },
      { label: "Sertifikat", value: "9" },
      { label: "Jam", value: "148" },
    ],
    bars: [40, 55, 70, 62, 85, 95],
  },
];

export const steps = [
  {
    title: "Pilih cara pakai",
    text: "Hubungkan akun Google untuk mengisi lewat RapiGuru, atau isi sendiri berkasnya di Excel maupun Google Sheets.",
  },
  {
    title: "Isi administrasinya",
    text: "Pilih yang mau dikerjakan, misalnya absensi. Jika mengisi lewat RapiGuru, tekan Simpan ke Drive setelah selesai.",
  },
  {
    title: "Lihat rekapnya",
    text: "Rekap dan dashboard terhitung otomatis. Buka di RapiGuru atau langsung di Google Sheets.",
  },
];

export const packageItems = [
  {
    title: "7 Template Administrasi Pembelajaran",
    text: "Absensi, jurnal mengajar, jadwal, kalender pendidikan, Prota, Promes, dan tracker tujuan pembelajaran.",
    value: 79000,
  },
  {
    title: "9 Template Administrasi Penilaian",
    text: "Rekap nilai dan tugas, leger, analisis asesmen dan butir soal, kisi-kisi, bank soal, remedial, dan deskripsi rapor.",
    value: 79000,
  },
  {
    title: "7 Template Administrasi Wali Kelas",
    text: "Catatan wali kelas, inventaris, kegiatan, jadwal piket, kelompok dan denah tempat duduk, kas kelas, serta ekstrakurikuler.",
    value: 39000,
  },
  {
    title: "7 Template Kinerja & Karier Guru",
    text: "Portofolio, arsip bukti dan tracker kinerja, rencana pengembangan diri, kenaikan jabatan, observasi dan refleksi, serta persiapan sertifikasi.",
    value: 29000,
  },
  {
    title: "Contoh Isian & Panduan Bergambar",
    text: "Lihat contoh yang sudah terisi, lalu ikuti langkahnya saat memakai template sendiri.",
    value: 29000,
  },
];

export const packageTotal = packageItems.reduce((sum, item) => sum + item.value, 0);

export const testimonials = [
  {
    name: "Bu Ratna",
    role: "Guru Matematika SMP",
    text: "Biasanya rekap nilai saya kerjakan malam-malam di laptop. Sekarang saya isi dari HP di sela jam kosong, predikatnya langsung keluar.",
  },
  {
    name: "Pak Dimas",
    role: "Wali Kelas V SD",
    text: "Absensi dan kas kelas jadi satu tempat. Waktu rapat orang tua tinggal buka rekapnya, tidak perlu hitung ulang.",
  },
  {
    name: "Bu Sari",
    role: "Guru Bahasa Indonesia SMA",
    text: "Analisis butir soal dulu paling saya hindari. Sekarang cukup tempel jawaban siswa, hasilnya sudah terbaca.",
  },
];

export const faqs = [
  {
    q: `${BRAND} cocok untuk guru apa saja?`,
    a: "Guru SD, SMP, SMA, SMK, dan wali kelas di semua mata pelajaran.",
  },
  {
    q: "Apakah harus mahir Excel?",
    a: "Tidak. Rumus dan rekap sudah terpasang, Bapak/Ibu cukup mengisi kolom yang tersedia.",
  },
  {
    q: "Apakah perlu memasang aplikasi?",
    a: "Tidak. Cukup buka lewat browser di HP atau laptop.",
  },
  {
    q: "Sekolah sudah punya aplikasi sendiri, masih perlu?",
    a: `${BRAND} bisa dipakai sebagai pelengkap untuk administrasi pribadi Bapak/Ibu.`,
  },
  {
    q: "Apakah ada biaya langganan?",
    a: "Tidak ada. Cukup sekali bayar.",
  },
  {
    q: "Data saya disimpan di mana?",
    a: "Saat disimpan lewat Google Drive, berkasnya berada di Drive akun Bapak/Ibu sendiri.",
  },
];
