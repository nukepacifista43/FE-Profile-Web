// Fokus: Komisi III + Badan Anggaran (Banggar)
// Format mengikuti struktur yang dipakai halaman KegiatanDPR (dateISO, type, title, location, docs[])

export const MOCK_EVENTS = [
  // =========================
  // BANGGAR (Sidang / Rapat)
  // =========================
  {
    id: "ev-2026-01-06-01",
    dateISO: "2026-01-06",
    type: "Sidang Banggar",
    title: "Sidang Banggar: Penyusunan Prioritas Anggaran Program Hukum & HAM",
    location: "Kompleks DPR RI • Ruang Banggar",
    mitra: ["Kementerian Keuangan", "Bappenas", "Kemenkumham"],
    docs: [
      { kind: "Bahan Sidang", name: "Paparan Program & Indikator Kinerja.pdf", url: "#" },
      { kind: "Matriks Anggaran", name: "Matriks Pagu & Rincian Program.xlsx", url: "#" },
      { kind: "Notulensi", name: "Notulensi Sidang Banggar.docx", url: "#" },
    ],
  },
  {
    id: "ev-2026-01-14-01",
    dateISO: "2026-01-14",
    type: "Sidang Banggar",
    title: "Sidang Banggar: Evaluasi Serapan & Realisasi Anggaran (Triwulan IV)",
    location: "Kompleks DPR RI • Ruang Banggar",
    mitra: ["Kementerian Keuangan", "Bappenas"],
    docs: [
      { kind: "Bahan Sidang", name: "Laporan Realisasi Anggaran TW IV.pdf", url: "#" },
      { kind: "Bahan Pendukung", name: "Catatan Isu Strategis & Risiko.pdf", url: "#" },
      { kind: "Kesimpulan", name: "Kesimpulan Sidang Banggar.pdf", url: "#" },
    ],
  },

  // =========================
  // KOMISI III (Rapat / RDP / RDPU / Panja)
  // =========================
  {
    id: "ev-2026-01-09-01",
    dateISO: "2026-01-09",
    type: "RDP",
    title: "RDP Komisi III: Evaluasi Kinerja Program & Pelayanan Publik (Sektor Hukum)",
    location: "Gedung Nusantara II • Ruang RDP Komisi III",
    mitra: ["POLRI", "Kejaksaan Agung"],
    docs: [
      { kind: "Undangan", name: "Surat Undangan RDP.pdf", url: "#" },
      { kind: "Bahan Rapat", name: "Paparan Mitra Kerja (Ringkas).pdf", url: "#" },
      { kind: "Daftar Hadir", name: "Daftar Hadir RDP.pdf", url: "#" },
    ],
  },
  {
    id: "ev-2026-01-16-01",
    dateISO: "2026-01-16",
    type: "RDPU",
    title: "RDPU Komisi III: Masukan Publik atas Penguatan Tata Kelola Penegakan Hukum",
    location: "Gedung Nusantara II • Ruang Komisi III",
    mitra: ["Komnas HAM", "PERADI", "Akademisi"],
    docs: [
      { kind: "Bahan RDPU", name: "Policy Brief & Rekomendasi Publik.pdf", url: "#" },
      { kind: "Rangkuman", name: "Rangkuman Poin RDPU.pdf", url: "#" },
    ],
  },
  {
    id: "ev-2026-01-20-01",
    dateISO: "2026-01-20",
    type: "Rapat Panja / Pansus",
    title: "Rapat Panja: Pengawasan Implementasi Program Prioritas & Indikator Kinerja",
    location: "Gedung Nusantara II • Ruang Panja Komisi III",
    mitra: ["Kemenkumham", "PPATK"],
    docs: [
      { kind: "Bahan Panja", name: "Kerangka Acuan & Target Pengawasan.pdf", url: "#" },
      { kind: "Matriks Tindak Lanjut", name: "Matriks Tindak Lanjut (Draft).xlsx", url: "#" },
      { kind: "Notulensi", name: "Notulensi Rapat Panja.pdf", url: "#" },
    ],
  },
  {
    id: "ev-2026-01-23-01",
    dateISO: "2026-01-23",
    type: "Rapat Intern",
    title: "Rapat Intern Komisi III: Konsolidasi Agenda, Isu Strategis, dan Sikap Fraksi",
    location: "Gedung Nusantara II • Ruang Komisi III",
    mitra: ["Internal Komisi III"],
    docs: [
      { kind: "Bahan Rapat", name: "Ringkasan Isu Strategis Mingguan.pdf", url: "#" },
      { kind: "Agenda", name: "Agenda Kerja Komisi III (Mingguan).pdf", url: "#" },
    ],
  },

  // =========================
  // KOMISI III (Rapat Kerja)
  // =========================
  {
    id: "ev-2026-02-04-01",
    dateISO: "2026-02-04",
    type: "Rapat Kerja",
    title: "Rapat Kerja Komisi III: Pembahasan Target Program & Penguatan Akuntabilitas",
    location: "Gedung Nusantara II • Ruang Rapat Komisi III",
    mitra: ["Kemenkumham", "Mahkamah Agung"],
    docs: [
      { kind: "Bahan Raker", name: "Kerangka Program & Target Output.pdf", url: "#" },
      { kind: "Bahan Pendukung", name: "Evaluasi Kinerja Tahun Berjalan.pdf", url: "#" },
      { kind: "Kesimpulan", name: "Kesimpulan Rapat Kerja.pdf", url: "#" },
    ],
  },

  // =========================
  // KUNJUNGAN KERJA (Dapil / Pengawasan)
  // =========================
  {
    id: "ev-2026-02-10-01",
    dateISO: "2026-02-10",
    type: "Kunjungan Kerja",
    title: "Kunjungan Kerja Komisi III: Serap Aspirasi & Pengawasan Layanan Hukum di Daerah",
    location: "Dapil • Sumut III",
    mitra: ["POLRI", "Kejaksaan Agung", "Mahkamah Agung"],
    docs: [
      { kind: "Agenda", name: "Agenda Kunjungan Kerja.pdf", url: "#" },
      { kind: "Dokumentasi", name: "Dokumentasi Kunker (Foto).zip", url: "#" },
      { kind: "Rangkuman", name: "Rangkuman Aspirasi & Temuan Lapangan.pdf", url: "#" },
    ],
  },

  // =========================
  // BANGGAR + KOMISI III (Sinkronisasi)
  // =========================
  {
    id: "ev-2026-02-18-01",
    dateISO: "2026-02-18",
    type: "Sidang Banggar",
    title: "Banggar: Sinkronisasi Program Prioritas dengan Kerangka Anggaran (Sektor Hukum)",
    location: "Kompleks DPR RI • Ruang Banggar",
    mitra: ["Kementerian Keuangan", "Bappenas", "Kemenkumham"],
    docs: [
      { kind: "Bahan Sidang", name: "Sinkronisasi Program-Pagu (Draft).pdf", url: "#" },
      { kind: "Lampiran", name: "Lampiran Indikator & Timeline.pdf", url: "#" },
    ],
  },

  // =========================
  // Tambahan Mitra Komisi III (agar opsi filter lebih lengkap)
  // =========================
  {
    id: "ev-2026-01-28-01",
    dateISO: "2026-01-28",
    type: "RDP",
    title: "RDP Komisi III: Evaluasi Penanganan TPPU & Transparansi Pelaporan (Sektor Hukum)",
    location: "Kompleks DPR RI • Ruang Rapat Komisi III",
    mitra: ["PPATK"],
    docs: [
      { kind: "Bahan RDP", name: "RDP-PPATK-TPPU-2026.pdf", url: "#" },
      { kind: "Notula", name: "Notula-RDP-PPATK-2026.pdf", url: "#" },
    ],
  },
  {
    id: "ev-2026-02-12-01",
    dateISO: "2026-02-12",
    type: "Rapat Kerja",
    title: "Rapat Kerja Komisi III: Penguatan Pencegahan & Penindakan Korupsi",
    location: "Kompleks DPR RI • Ruang Rapat Komisi III",
    mitra: ["KPK"],
    docs: [
      { kind: "Paparan", name: "Paparan-KPK-Raker-KomisiIII-2026.pdf", url: "#" },
      { kind: "Daftar Hadir", name: "Daftar-Hadir-Raker-KPK-2026.pdf", url: "#" },
    ],
  },
  {
    id: "ev-2026-02-14-01",
    dateISO: "2026-02-14",
    type: "RDP",
    title: "RDP Komisi III: Strategi Pencegahan & Pemberantasan Narkotika",
    location: "Kompleks DPR RI • Ruang Rapat Komisi III",
    mitra: ["BNN"],
    docs: [
      { kind: "Bahan RDP", name: "RDP-BNN-Narkotika-2026.pdf", url: "#" },
      { kind: "Ringkasan", name: "Ringkasan-RDP-BNN-2026.pdf", url: "#" },
    ],
  },
  {
    id: "ev-2026-02-16-01",
    dateISO: "2026-02-16",
    type: "RDPU",
    title: "RDPU Komisi III: Perlindungan Saksi & Korban dalam Proses Peradilan",
    location: "Kompleks DPR RI • Ruang Rapat Komisi III",
    mitra: ["LPSK"],
    docs: [
      { kind: "Bahan RDPU", name: "RDPU-LPSK-PerlindunganSaksi-2026.pdf", url: "#" },
      { kind: "Notula", name: "Notula-RDPU-LPSK-2026.pdf", url: "#" },
    ],
  },
];

export const MOCK_NEWS = [
  {
    id: "n-2026-02-19-01",
    tag: "Rapat",
    date: "19 Februari 2026",
    title: "Komisi III memperkuat pengawasan berbasis data untuk peningkatan layanan publik",
    category: "Rapat",
    excerpt:
      "Rangkuman pembahasan terkait konsolidasi indikator kinerja, transparansi pelaksanaan program, dan mekanisme tindak lanjut rekomendasi rapat.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "n-2026-02-11-01",
    tag: "Dapil",
    date: "11 Februari 2026",
    title: "Serap aspirasi di Dapil: fokus pada akses layanan hukum dan penguatan pengawasan",
    category: "Dapil",
    excerpt:
      "Kegiatan lapangan menampung aspirasi warga sekaligus menginventarisasi isu layanan dan tata kelola program yang perlu ditindaklanjuti melalui rapat Komisi.",
    image:
      "https://images.unsplash.com/photo-1520975867597-0f1b69c0c95d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "n-2026-02-05-01",
    tag: "Wawancara",
    date: "05 Februari 2026",
    title: "Wawancara: arah kebijakan berbasis akuntabilitas dan evaluasi implementasi program",
    category: "Wawancara",
    excerpt:
      "Cuplikan wawancara terkait pentingnya ukuran keberhasilan yang terukur serta perbaikan proses monitoring agar hasil program terasa di masyarakat.",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "n-2026-01-24-01",
    tag: "Opini",
    date: "24 Januari 2026",
    title: "Opini: penguatan fungsi pengawasan sebagai fondasi tata kelola yang sehat",
    category: "Opini",
    excerpt:
      "Catatan singkat tentang perlunya konsistensi pengawasan, disiplin pelaporan, dan keterbukaan data agar kebijakan berjalan efektif serta akuntabel.",
    image:
      "https://images.unsplash.com/photo-1546554137-f86b9593a222?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "n-2026-01-15-01",
    tag: "Rapat",
    date: "15 Januari 2026",
    title: "Banggar membahas evaluasi serapan anggaran dan penyelarasan prioritas program",
    category: "Rapat",
    excerpt:
      "Pembahasan menekankan pada realisasi anggaran, risiko pelaksanaan, dan penyelarasan prioritas program agar tepat sasaran dan terukur.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop",
  },
];
