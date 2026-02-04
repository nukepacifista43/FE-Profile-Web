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
  // NOTE: ini mock untuk Torso Politik (artikel/opini saja). Video Torso Politik ditangani oleh PublikasiTorsoVideoSection.jsx
  const artikel = [
    {
      id: "tp-1",
      type: "artikel",
      platform: "Opini",
      judul: "Kepastian Hukum di Era Digital",
      ringkas:
        "Kepastian hukum harus bergerak secepat perubahan digital—tanpa mengorbankan perlindungan warga dan keadilan.",
      tanggal: "15 Jan 2026",
      sumber: "Torso Politik",
      topik: ["hukum", "digital", "perlindungan warga"],
      cover: "/images/torsa-cover-1.jpg",
      author: "Hinca Panjaitan",
      read_time: "5 menit",
      content: [
        "Perubahan digital mengubah cara masyarakat bekerja, bertransaksi, dan berinteraksi. Di saat yang sama, hukum tidak boleh tertinggal—karena ketika hukum tertinggal, ruang abu-abu akan diisi oleh praktik yang merugikan warga.",
        "Kepastian hukum bukan berarti kaku. Justru kepastian hukum yang baik memberi arah yang jelas: apa yang boleh, apa yang tidak, bagaimana mekanisme pengawasan, dan bagaimana perlindungan hak-hak warga negara dijalankan.",
        "Dalam era data, isu seperti perlindungan data pribadi, keamanan siber, dan tanggung jawab platform menjadi sangat krusial. Regulasi harus berpihak pada kepentingan publik—dengan sanksi yang tegas, namun tetap mengedepankan asas keadilan dan due process.",
        "Kita perlu memperkuat koordinasi antar lembaga, memperjelas standar pembuktian digital, dan memastikan aparat memiliki kapasitas teknologi yang memadai. Jika tidak, penegakan hukum akan selalu tertinggal satu langkah di belakang pelaku kejahatan.",
        "Pada akhirnya, yang kita kejar adalah satu hal: hukum yang hadir melindungi, bukan membuat takut; hukum yang memberi kepastian, bukan membuka celah; hukum yang adaptif, tanpa kehilangan nurani."
      ],
      url: "#",
    },
    {
      id: "tp-2",
      type: "artikel",
      platform: "Media Online",
      judul: "Transparansi Anggaran & Kepercayaan Publik",
      ringkas:
        "Mengapa transparansi anggaran menjadi prasyarat utama untuk memperkuat trust masyarakat dan memperbaiki layanan publik.",
      tanggal: "22 Des 2025",
      sumber: "Torso Politik",
      topik: ["anggaran", "transparansi", "trust"],
      cover: "/images/torsa-cover-2.jpg",
      author: "Hinca Panjaitan",
      read_time: "6 menit",
      content: [
        "Transparansi anggaran adalah fondasi kepercayaan. Ketika masyarakat bisa mengakses informasi yang jelas tentang perencanaan dan belanja publik, maka ruang spekulasi dan kecurigaan akan berkurang.",
        "Keterbukaan bukan sekadar mempublikasikan angka. Transparansi berarti informasi mudah dipahami: prioritas belanja, indikator kinerja, hingga dampaknya bagi warga. Tanpa itu, publik hanya melihat tabel yang sulit diurai.",
        "Kita perlu membangun mekanisme akuntabilitas yang tegas: audit yang kuat, pengawasan yang efektif, dan sanksi yang konsisten terhadap penyimpangan. Kepercayaan publik tumbuh bukan dari janji, tapi dari pembuktian.",
        "Dalam konteks pelayanan publik, transparansi juga mempercepat perbaikan. Data yang terbuka mendorong kolaborasi antara pemerintah, DPR, akademisi, dan masyarakat sipil untuk mengevaluasi kebijakan secara objektif.",
        "Jika transparansi dijadikan budaya, maka kita bukan hanya mencegah kebocoran anggaran—kita sedang membangun tata kelola yang beradab dan berpihak pada rakyat."
      ],
      url: "#",
    },
    {
      id: "tp-3",
      type: "artikel",
      platform: "Catatan",
      judul: "Penegakan Hukum yang Tegas & Berkeadilan",
      ringkas:
        "Tegas itu penting, tapi berkeadilan jauh lebih penting—karena hukum harus terasa melindungi, bukan menakutkan.",
      tanggal: "28 Des 2025",
      sumber: "Torso Politik",
      topik: ["penegakan hukum", "keadilan", "perlindungan"],
      cover: "/images/torsa-cover-3.jpg",
      author: "Hinca Panjaitan",
      read_time: "4 menit",
      content: [
        "Penegakan hukum tidak boleh berhenti pada angka penindakan. Ukuran keberhasilan yang lebih penting adalah rasa keadilan yang dirasakan masyarakat.",
        "Tegas berarti berani menindak tanpa pandang bulu. Namun, ketegasan yang tidak disertai prosedur yang benar akan melahirkan ketidakpercayaan. Karena itu, due process adalah penjaga marwah penegakan hukum.",
        "Keadilan juga berarti melindungi kelompok rentan. Dalam banyak kasus, mereka yang lemah justru paling mudah menjadi korban kriminalisasi atau penyalahgunaan wewenang.",
        "Reformasi kelembagaan harus fokus pada integritas, transparansi, dan kualitas layanan. Aparat yang profesional dan berintegritas adalah syarat dasar, bukan bonus.",
        "Hukum yang baik adalah hukum yang menghadirkan rasa aman. Ketika masyarakat merasa dilindungi, di situlah penegakan hukum benar-benar bekerja."
      ],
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



