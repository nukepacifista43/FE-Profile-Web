// src/pages/Publikasi/PublikasiMockData.js

// NOTE:
// - Ini mock data persis seperti versi sebelumnya.
// - Nanti kalau sudah pakai API, tinggal ganti fungsi ini agar fetch dari backend.

export function getPublikasiMock() {
// Helper biar konsisten ID
const uid = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const buku = [
    {
      id: uid("Menjaga Nadi Negeri"),
      judul: "Menjaga Nadi Negeri",
      judul_buku: "Menjaga Nadi Negeri",
      penulis: "Dr. Hinca IP Pandjaitan XIII, S.H., M.H., ACCS",
      tahun: "2026", // kamu bisa ganti sesuai data final
      tahun_terbit: "2026",
      penerbit: "—", // isi kalau sudah ada
      harga: "Rp 150.000",
      cover: "/images/buku-nadi.jpeg",
      // untuk tombol CTA
      tautan: "",

      // penjelasan/sinopsis untuk section detail
      sinopsis:
        "Buku ini membahas pandangan, pengalaman, serta refleksi kebijakan publik yang berangkat dari kerja-kerja advokasi dan penguatan institusi. Fokusnya pada sikap kenegarawanan, penegakan hukum, dan arah kebijakan yang berpijak pada kepentingan rakyat.",
      deskripsi:
        "Refleksi kebijakan publik berbasis pengalaman advokasi dan penguatan institusi.",
      tags: ["kebijakan publik", "hukum", "kenegaraan"],
      badge: "Buku Pilihan",
    },

    {
      id: uid("#SAVEINDONESIA Menyulam Kolaborasi"),
      judul: "#SAVEINDONESIA — Menyulam Kolaborasi Menuju Bangsa yang Mandiri",
      judul_buku: "#SAVEINDONESIA — Menyulam Kolaborasi Menuju Bangsa yang Mandiri",
      penulis: "Dr. Hinca IP Pandjaitan XIII, S.H., M.H., ACCS",
      tahun: "2025",
      tahun_terbit: "2025",
      penerbit: "Intelegensia Media",
      harga: "Rp 150.000",
      cover: "/images/buku-kolaborasi.png",
      tautan: "",

      sinopsis:
        "Mengangkat gagasan kolaborasi sebagai strategi kebijakan: bagaimana berbagai pihak (negara, masyarakat, dan pemangku kepentingan) dapat menyulam kerja bersama untuk memperkuat kemandirian bangsa.",
      deskripsi:
        "Gagasan kolaborasi sebagai strategi kebijakan untuk membangun bangsa yang mandiri.",
      meta: {
        ukuran: "14,8 × 21 cm",
        halaman: "±250 hlm",
        cover_type: "Softcover",
      },
      tags: ["kolaborasi", "kebijakan", "bangsa"],
      badge: "Rilis 2025",
      // Referensi: halaman produk (untuk tahun/format/penulis)
      _source: "inteligensiamedia",
    },

    {
      id: uid("#14 Terobosan Atasi Indonesia Darurat Narkoba"),
      judul: "#14 Terobosan Atasi Indonesia Darurat Narkoba",
      judul_buku: "#14 Terobosan Atasi Indonesia Darurat Narkoba",
      penulis: "Dr. Hinca IP Pandjaitan XIII",
      tahun: "2024",
      tahun_terbit: "2024",
      penerbit: "—",
      harga: "Rp 150.000",
      cover: "/images/buku-terobosan14.png",
      tautan: "",

      sinopsis:
        "Berisi gagasan dan langkah yang ditawarkan untuk merespons kondisi darurat narkoba. Fokus pada pencegahan, penegakan hukum, penguatan masyarakat, dan upaya pemulihan yang lebih efektif.",
      deskripsi:
        "Gagasan dan langkah terukur untuk merespons darurat narkoba melalui pencegahan hingga penindakan.",
      tags: ["narkoba", "penegakan hukum", "kebijakan"],
      badge: "Isu Strategis",
      _source: "wacana",
    },

    {
      id: uid("Sawit Dicuri Narkoba Dicari"),
      judul: "Sawit Dicuri, Narkoba Dicari",
      judul_buku: "Sawit Dicuri, Narkoba Dicari",
      penulis: "Dr. Hinca IP Pandjaitan XIII",
      tahun: "2023",
      tahun_terbit: "2023",
      penerbit: "—",
      harga: "Rp 150.000",
      // kalau kamu punya covernya, ganti file ini
      cover: "/images/benta.png",
      tautan: "",

      sinopsis:
        "Buku bertema ketahanan kampung dan perlindungan generasi muda dari bahaya narkoba, dengan sorotan pada konteks sosial yang dekat dengan masyarakat.",
      deskripsi:
        "Tema ketahanan kampung dan penyelamatan generasi muda dari bahaya laten narkoba.",
      tags: ["ketahanan sosial", "narkoba", "kampung"],
      badge: "Edisi Lapangan",
      _source: "polres-binjai",
    },

    {
      id: uid("Investigasi Belantara Izin di Hulu Migas"),
      judul: "Investigasi Belantara Izin di Hulu Migas",
      judul_buku: "Investigasi Belantara Izin di Hulu Migas",
      penulis: "Dr. Hinca IP Pandjaitan XIII",
      tahun: "2025",
      tahun_terbit: "2025",
      penerbit: "—",
      harga: "Rp 150.000",
      // kalau nanti kamu punya cover khusus, ganti
      cover: "/images/buku-Investigasi.png",
      tautan: "",

      sinopsis:
        "Mengulas kompleksitas perizinan hulu migas dan dampaknya terhadap tata kelola energi. Didorong oleh catatan pengawasan dan investigasi untuk mendorong pembenahan regulasi dan birokrasi.",
      deskripsi:
        "Catatan pengawasan/analisis perizinan hulu migas untuk mendorong reformasi tata kelola energi.",
      tags: ["energi", "migas", "regulasi"],
      badge: "Energi & Regulasi",
      _source: "fpd-dpr/voi",
    },
  ];

  // Torsa Politik
  const artikel = [
  {
    id: "tp-1",
    type: "social",
    platform: "Instagram",
    judul: "Torsa Politik: Kepastian Hukum di Era Digital",
    ringkas:
      "Kepastian hukum harus bergerak secepat perubahan digital—tanpa mengorbankan perlindungan warga dan keadilan.",
    tanggal: "15 Jan 2026",
    sumber: "Opini",
    topik: ["hukum", "digital", "perlindungan warga"],
    url: "#",
  },
  {
    id: "tp-2",
    type: "video",
    platform: "YouTube",
    judul: "Cuplikan: Reformasi Prosedur Komisi III",
    ringkas:
      "Sorotan singkat tentang kebutuhan reformasi prosedur agar pengawasan dan legislasi lebih akuntabel.",
    tanggal: "06 Jan 2026",
    sumber: "Video",
    duration: "02:18",
    thumbnail: "/images/torsa-video-1.jpg",
    topik: ["komisi III", "reformasi", "akuntabilitas"],
    url: "#",
  },
  {
    id: "tp-3",
    type: "artikel",
    platform: "Media Online",
    judul: "Transparansi Anggaran & Kepercayaan Publik",
    ringkas:
      "Mengapa transparansi anggaran menjadi prasyarat utama untuk memperkuat trust masyarakat dan memperbaiki layanan publik.",
    tanggal: "22 Des 2025",
    sumber: "Artikel",
    topik: ["anggaran", "transparansi", "trust"],
    url: "#",
  },
  {
    id: "tp-4",
    type: "social",
    platform: "X",
    judul: "Catatan Singkat: Penegakan Hukum yang Tegas & Berkeadilan",
    ringkas:
      "Tegas itu penting, tapi berkeadilan jauh lebih penting—karena hukum harus terasa melindungi, bukan menakutkan.",
    tanggal: "28 Des 2025",
    sumber: "Opini",
    topik: ["penegakan hukum", "keadilan"],
    url: "#",
  },
  {
    id: "tp-5",
    type: "video",
    platform: "Instagram Reels",
    judul: "Cuplikan: Bahaya Narkoba & Perlindungan Generasi Muda",
    ringkas:
      "Pesan ringkas tentang pencegahan, penindakan, dan pemulihan—agar generasi muda tetap terlindungi.",
    tanggal: "10 Jan 2026",
    sumber: "Video",
    duration: "00:48",
    thumbnail: "/images/torsa-video-2.jpg",
    topik: ["narkoba", "generasi muda", "pencegahan"],
    url: "#",
  },
];


  const dokumen = [
     {
      id: "d1",
      judul: "Laporan Kinerja 2025",
      jenis: "PDF",
      tanggal: "30 Des 2025",
      ukuran: "2.8 MB",
      url: "#",
    },
    {
      id: "d2",
      judul: "Ringkasan Program 2026",
      jenis: "PDF",
      tanggal: "10 Jan 2026",
      ukuran: "1.1 MB",
      url: "#",
    },
    {
      id: "d3",
      judul: "Infografik Legislasi",
      jenis: "Dokumen",
      tanggal: "18 Jan 2026",
      ukuran: "780 KB",
      url: "#",
    },
  ];

  return { buku, artikel, dokumen };
}



