// src/utils/styles.js

export const theme = {
  colors: {
    primaryBlue: "#003286",
    secondaryYellow: "#FFB703",
    textWhite: "#FFFFFF",
    textBlack: "#000000",
    bgGray: "#F4F4F4",
    decoGray: "#D9D9D9"
  },
  fonts: {
    main: "'Inter', sans-serif",
    heading: "'Lexend', sans-serif",
  }
};

// --- Navbar Styles ---
export const navStyles = {
  container: {
    boxSizing: "border-box",
    position: "absolute",
    height: "74px",
    left: "0px",
    right: "0px",
    top: "0px",
    backgroundColor: theme.colors.primaryBlue,
    borderBottom: `3px solid ${theme.colors.secondaryYellow}`,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 5%", 
    zIndex: 100,
  },
  logo: {
    color: theme.colors.textWhite,
    fontWeight: "800",
    fontSize: "20px",
    textTransform: "uppercase",
    letterSpacing: "1px",
    cursor: "pointer",
    fontFamily: theme.fonts.main,
  },
  menuContainer: {
    display: "flex",
    gap: "30px",
  },
  link: {
    color: theme.colors.textWhite,
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "500",
    fontFamily: theme.fonts.main,
    transition: "color 0.3s ease",
  }
};

export const homeStyles = {
  // --- 1. HERO SECTION (PARENT) ---
  heroSection: {
    position: 'relative',
    
    // KUNCI: Hapus height: 100vh / fixed height.
    // Biarkan 'auto' agar tinggi mengikuti proporsi gambar asli.
    height: 'auto', 
    width: '100%',
    
    backgroundColor: theme.colors.bgGray,
    overflow: 'visible', // Wajib visible agar SVG bisa overlap ke bawah
    zIndex: 20, 
    margin: 0,
    padding: 0,
    lineHeight: 0, // Menghapus celah putih misterius di bawah gambar
  },
  
  // --- 2. IMAGE CONTAINER ---
  imageContainer: {
    width: '100%',
    position: 'relative',
    display: 'block',
    margin: 0,
    padding: 0,
  },
  
  // --- 3. HERO IMAGE (The Anchor) ---
  heroImage: {
    // KUNCI "SATU KESATUAN":
    // Width 100% dan Height Auto membuat gambar mengecil/membesar 
    // sesuai aslinya tanpa terpotong (cropping).
    width: '100%',
    height: 'auto', 
    
    display: 'block',
    objectFit: 'contain', // Pastikan gambar utuh
  },
  
  // --- 4. SVG WRAPPER (The Lock) ---
  svgWrapper: {
    position: 'absolute',
    
    // TEMPEL DI UJUNG BAWAH GAMBAR
    bottom: 0, 
    left: 0,
    width: '100%',
    height: 'auto', // Tinggi SVG mengikuti proporsi lebarnya
    
    // LOGIKA OVERLAP RESPONSIF:
    // Kita turunkan SVG sebesar 30% dari tinggi dirinya sendiri.
    // Karena SVG mengecil/membesar seirama dengan foto, 
    // jarak tumpukan ini akan selalu terlihat presisi (tidak lari ke atas/bawah).
    transform: 'translateY(30%)', 
    
    zIndex: 30, 
    pointerEvents: 'none',
    
    // Style Shadow
    filter: 'drop-shadow(0px 10px 15px rgba(0, 50, 134, 0.3))',
  },

  // --- 5. ABOUT SECTION (Penyesuaian Bawah) ---
  aboutSection: {
    backgroundColor: '#FFFFFF',
    position: 'relative',
    zIndex: 10,
    
    // PADDING ATAS:
    // Karena Hero sekarang tingginya 'auto' (bisa pendek di HP),
    // Kita beri padding besar agar konten About tidak tertutup SVG yang "tumpah".
    // Gunakan satuan 'vw' (viewport width) agar padding juga responsif mengecil di HP.
    padding: '15vw 5% 100px 5%', 
    
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
  },
  aboutContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: '1300px',
    width: '100%',
    gap: '50px',
    flexWrap: 'wrap',
  },
  
  // Kolom Kiri
  leftColumn: {
    flex: '1 1 500px',
    maxWidth: '600px',
  },
  decoBoxContainer: {
    display: 'flex',
    gap: '8px',
    marginBottom: '20px',
  },
  decoBox: {
    borderRadius: '2px',
  },
  aboutTitle: {
    fontFamily: theme.fonts.heading,
    fontStyle: 'normal',
    fontWeight: 500,
    fontSize: '48px',
    lineHeight: '1.2',
    letterSpacing: '-0.02em',
    color: theme.colors.primaryBlue,
    margin: '0 0 30px 0',
  },
  aboutText: {
    fontFamily: theme.fonts.main,
    fontStyle: 'normal',
    fontWeight: 400,
    fontSize: '20px',
    lineHeight: '1.5',
    textAlign: 'justify',
    color: theme.colors.textBlack,
    marginBottom: '30px',
  },
  readMoreLink: {
    fontFamily: theme.fonts.main,
    fontWeight: 600,
    fontSize: '18px',
    color: theme.colors.secondaryYellow,
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
  },
  arrow: {
    fontSize: '24px',
    fontWeight: 'bold',
  },

  // Kolom Kanan
  rightColumn: {
    flex: '1 1 500px',
    display: 'flex',
    justifyContent: 'center',
    maxWidth: '694px',
  },
  videoWrapper: {
    position: 'relative',
    width: '100%',
    maxWidth: '694px',
    height: '462px',
    borderRadius: '92px 92px 92px 0px',
    border: '3px solid #B8D3EA',
    boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
    overflow: 'hidden',
    cursor: 'pointer',
  },
  videoImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '80px',
    height: '80px',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(5px)',
    transition: 'transform 0.3s ease',
  },
  playIcon: {
    color: theme.colors.primaryBlue,
    fontSize: '30px',
    marginLeft: '5px',
  },
  // ================= NEW: LAYANAN CEPAT SECTION =================
 servicesSection: {
    backgroundColor: '#F9F9F9',
    position: 'relative',
    padding: '100px 5%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    overflow: 'hidden',
    zIndex: 10,
  },
  
  serviceHeader: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    width: '100%',
    maxWidth: '1200px',
    marginBottom: '60px',
    position: 'relative',
    zIndex: 2,
  },

  serviceTitle: {
    fontFamily: theme.fonts.heading,
    fontWeight: 500,
    fontSize: '48px',
    color: theme.colors.primaryBlue,
    margin: '20px 0 0 0',
  },

  cardsContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '30px',
    flexWrap: 'wrap',
    position: 'relative',
    zIndex: 2,
    width: '100%',
  },

  // CARD BASE (Tetap dengan Gradient Border)
  cardBase: {
    width: '262px',
    height: '276px',
    border: '3px solid transparent',
    background: `
      linear-gradient(${theme.colors.primaryBlue}, ${theme.colors.primaryBlue}) padding-box,
      linear-gradient(to bottom right, #E43681, #3658BA) border-box
    `,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center', // Tetap center
    alignItems: 'center',
    color: '#FFFFFF',
    position: 'relative',
    boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s ease',
    cursor: 'pointer',
  },

  card1: { borderRadius: '0px 50px 50px 0px' },
  card2: { borderRadius: '50px' },
  card3: { borderRadius: '50px 0px 0px 50px' },

  // --- BAGIAN BARU: WADAH ICON YANG DIKUNCI ---
  // Ini menjaga agar posisi tombol tidak naik turun
  iconWrapper: {
    height: '100px', // TINGGI TETAP (FIXED HEIGHT)
    width: '100%',   // Lebar penuh
    display: 'flex',
    alignItems: 'center',     // Icon selalu di tengah vertikal wadah
    justifyContent: 'center', // Icon selalu di tengah horizontal wadah
    marginBottom: '10px',     // Jarak ke judul
    // backgroundColor: 'red', // (Opsional) Nyalakan ini untuk melihat batas kotak saat coding
  },

  // --- STYLE KHUSUS PER ICON (Bisa diubah masing-masing) ---
  iconPemilu: {
    width: '90px',  // Ubah ukuran ini sesuka hati
    height: 'auto', // Tinggi otomatis menyesuaikan lebar (proporsional)
    objectFit: 'contain',
  },

  iconPublikasi: {
    width: '90px',  // Ubah ukuran ini sesuka hati (beda dari yg lain boleh)
    height: 'auto',
    objectFit: 'contain',
  },

  iconDpr: {
    width: '120px',  // Ubah ukuran ini sesuka hati
    height: 'auto',
    objectFit: 'contain',
  },
  // --------------------------------------------------------

  cardTitle: {
    fontFamily: theme.fonts.heading,
    fontSize: '20px',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginBottom: '20px',
    marginTop: '0px', // Reset margin top karena sudah ada space dari iconWrapper
  },
  
  cardButton: {
    padding: '8px 20px',
    backgroundColor: 'rgba(255,255,255, 0.2)',
    border: '1px solid rgba(255,255,255, 0.4)',
    borderRadius: '5px',
    color: 'white',
    fontSize: '12px',
    textDecoration: 'none',
    transition: 'background 0.3s',
  },

  mapBackground: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '130%',
    opacity: 450,
    zIndex: 0,
    pointerEvents: 'none',
  },
// ================= BUKU SECTION =================
  bookSection: {
    backgroundColor: '#F0F4F8', // Background agak kebiruan muda sesuai desain
    padding: '100px 0',
    overflow: 'hidden', // Menyembunyikan buku yang keluar jalur layar
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    position: 'relative',
    zIndex: 10,
  },

 bookHeader: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    
    // UBAH DUA BARIS INI:
    // 1. Ganti width 100% jadi 90% (agar sama dengan section lain yang punya padding 5% kiri-kanan)
    width: '90%', 
    
    // 2. HAPUS PADDING INI (agar tidak double indent)
    // padding: '0 5%',  <-- HAPUS ATAU KOMENTARI BARIS INI
    
    maxWidth: '1200px',
    marginBottom: '50px',
  },

  bookTitle: {
    fontFamily: theme.fonts.heading,
    fontWeight: 700,
    fontSize: '48px',
    color: theme.colors.primaryBlue,
    marginTop: '20px',
  },

  // Container untuk jalur animasi
  bookCarouselWrapper: {
    width: '100%',
    overflow: 'hidden', // Masking agar tidak scroll horizontal browser
    padding: '40px 0', // Ruang untuk efek shadow/scale
  },

  // Style Dasar Kartu Buku
  bookCard: {
    width: '240px', // Lebar buku
    height: '360px', // Tinggi buku
    margin: '0 30px', // Jarak antar buku
    position: 'relative',
    transition: 'transform 0.4s ease, box-shadow 0.4s ease',
    borderRadius: '8px',
    cursor: 'pointer',
    flexShrink: 0, // Agar ukuran tidak mengecil
  },

  // Gambar Buku
  bookImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '8px',
    boxShadow: '0 10px 15px rgba(0,0,0,0.2)', // Shadow normal
  },

  // Popup Box (Harga & Sinopsis)
  bookPopup: {
    position: 'absolute',
    bottom: '-20px', // Muncul sedikit di bawah buku
    left: '50%',
    transform: 'translateX(-50%)',
    width: '260px',
    backgroundColor: 'white',
    padding: '15px',
    borderRadius: '10px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
    zIndex: 20,
    textAlign: 'center',
    border: `2px solid ${theme.colors.secondaryYellow}`,
    opacity: 0, // Default sembunyi
    visibility: 'hidden',
    transition: 'all 0.3s ease',
  },

  popupPrice: {
    color: theme.colors.primaryBlue,
    fontWeight: '800',
    fontSize: '18px',
    marginBottom: '5px',
  },

  popupDesc: {
    color: '#555',
    fontSize: '12px',
    lineHeight: '1.4',
    margin: 0,
  },

  // Tombol Beli Utama
  buyBtnContainer: {
    marginTop: '60px',
  },

  buyButton: {
    padding: '15px 60px',
    backgroundColor: '#2d68b0', // Biru sesuai desain tombol
    color: 'white',
    fontSize: '20px',
    fontWeight: '600',
    border: 'none',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
    cursor: 'pointer',
    transition: 'transform 0.2s, background-color 0.2s',
    textDecoration: 'none', // Jika pakai tag <a>
    display: 'inline-block',
  },
// ================= ASPIRASI SECTION =================
  aspirasiSection: {
    position: 'relative',
    width: '100%',
    // Mengganti height fix 422px menjadi min-height agar responsif jika form memanjang di HP
    minHeight: '500px', 
    backgroundColor: theme.colors.primaryBlue, // Warna #003286
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '80px 5% 120px 5%', // Padding bawah besar untuk ruang sudut lancip
    color: '#FFFFFF',
    
    // MEMBUAT BENTUK LANCIP DI BAWAH (V-Shape)
    // Polygon: Kiri-Atas, Kanan-Atas, Kanan-Bawah(85%), Tengah-Bawah(100%), Kiri-Bawah(85%)
    clipPath: 'polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%)',
    zIndex: 10,
  },

  aspirasiContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center', // Center vertikal
    width: '100%',
    maxWidth: '1200px',
    flexWrap: 'wrap', // Agar turun ke bawah di HP
    gap: '50px',
  },

  // --- KOLOM KIRI (TEKS) ---
  aspirasiLeft: {
    flex: '1 1 400px', // Lebar fleksibel min 400px
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },

  aspirasiTitle: {
    fontFamily: theme.fonts.heading,
    fontWeight: '700',
    fontSize: '48px', // Sesuai proporsi desain
    lineHeight: '1.2',
    marginBottom: '15px',
  },

  aspirasiSubtitle: {
    fontFamily: theme.fonts.main,
    fontSize: '20px',
    fontWeight: '400',
    marginBottom: '30px',
    opacity: 0.9,
  },

  aspirasiYellowBtn: {
    backgroundColor: theme.colors.secondaryYellow, // Warna Kuning #FFB703
    color: '#000000', // Teks hitam agar kontras
    padding: '12px 30px',
    borderRadius: '8px',
    fontWeight: '700',
    fontSize: '16px',
    textDecoration: 'none',
    border: 'none',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },

  // --- KOLOM KANAN (FORM) ---
  aspirasiRight: {
    flex: '1 1 400px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px', // Jarak antar input
  },

  // Style untuk Input Text biasa
  aspirasiInput: {
    width: '100%',
    padding: '15px 20px',
    borderRadius: '8px', // Rounded corner halus
    border: 'none',
    fontFamily: theme.fonts.main,
    fontSize: '16px',
    outline: 'none',
  },

  // Style untuk Text Area (Pesan)
  aspirasiTextArea: {
    width: '100%',
    height: '120px', // Tinggi kolom pesan
    padding: '15px 20px',
    borderRadius: '8px',
    border: 'none',
    fontFamily: theme.fonts.main,
    fontSize: '16px',
    outline: 'none',
    resize: 'none', // Agar user tidak merusak layout
  },

  // Tombol Kirim (Biru Terang/Gradasi sesuai gambar)
  aspirasiSubmitBtn: {
    width: '100%',
    padding: '15px',
    backgroundColor: '#305891', // Biru agak terang sesuai screenshot tombol kirim
    color: 'white',
    border: '1px solid #5a8bc9', // Border tipis biar dimensi
    borderRadius: '8px',
    fontFamily: theme.fonts.main,
    fontWeight: '600',
    fontSize: '16px',
    cursor: 'pointer',
    textDecoration: 'underline', // Sesuai desain ada garis bawah
    transition: 'background 0.3s',
  },
// ================= BERITA SECTION =================
  newsSection: {
    backgroundColor: '#F8F9FC', // Putih kebiruan sangat muda
    padding: '100px 5%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },

  newsContainer: {
    width: '100%',
    maxWidth: '1200px',
  },

  newsHeader: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginBottom: '40px',
  },

  newsTitle: {
    fontFamily: theme.fonts.heading,
    fontWeight: '700',
    fontSize: '48px',
    color: theme.colors.primaryBlue,
    marginTop: '20px',
    marginBottom: '20px',
  },

  // --- MENU TABS (All, Opini, Rapat, dst) ---
  newsTabs: {
    display: 'flex',
    gap: '40px',
    flexWrap: 'wrap',
  },

  newsTabItem: {
    fontFamily: theme.fonts.main,
    fontSize: '24px', // Ukuran font tab besar sesuai desain
    fontWeight: '500',
    cursor: 'pointer',
    color: '#999999', // Default abu-abu
    transition: 'color 0.3s',
  },

  newsTabActive: {
    color: theme.colors.secondaryYellow, // Warna Aktif (Kuning)
    fontWeight: '700',
  },

  // --- BERITA UTAMA (FEATURED - HORIZONTAL) ---
  featuredCard: {
    display: 'flex',
    flexDirection: 'row', // Kiri Gambar, Kanan Teks
    backgroundColor: 'white',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    marginBottom: '30px',
    minHeight: '350px',
    cursor: 'pointer',
    flexWrap: 'wrap', // Agar responsif di HP jadi vertikal
  },

  featuredImageContainer: {
    flex: '1 1 500px', // Lebar fleksibel
    height: 'auto',
    minHeight: '300px',
    overflow: 'hidden',
  },

  featuredContent: {
    flex: '1 1 400px',
    padding: '40px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },

  // --- GRID BERITA KECIL (3 KOLOM) ---
  newsGrid: {
    display: 'flex',
    gap: '30px',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  smallCard: {
    flex: '1 1 300px', // Min lebar 300px
    backgroundColor: 'white',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    cursor: 'pointer',
    transition: 'transform 0.3s',
  },

  smallImageContainer: {
    width: '100%',
    height: '200px',
    overflow: 'hidden',
  },

  smallContent: {
    padding: '25px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    flex: 1,
  },

  // --- ELEMEN UMUM (TAG, JUDUL, TANGGAL) ---
  newsImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.5s',
  },

  newsTag: {
    backgroundColor: '#E0E0E0', // Abu-abu muda
    color: '#333',
    padding: '4px 12px',
    fontSize: '12px',
    fontWeight: '600',
    borderRadius: '4px',
    alignSelf: 'flex-start',
    marginBottom: '15px',
    display: 'inline-block',
  },

  articleTitle: {
    fontFamily: theme.fonts.heading, // Judul artikel pakai font tebal
    fontSize: '24px',
    fontWeight: '700',
    color: '#000',
    marginBottom: 'auto', // Dorong tanggal ke bawah
    lineHeight: '1.4',
  },

  smallArticleTitle: {
    fontFamily: theme.fonts.heading,
    fontSize: '18px',
    fontWeight: '700',
    color: '#000',
    marginBottom: '20px',
    lineHeight: '1.4',
  },

  dateContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginTop: '20px',
    color: '#888',
    fontSize: '13px',
    fontFamily: theme.fonts.main,
  },
};

// ================= FOOTER STYLES =================
export const footerStyles = {
  container: {
    backgroundColor: theme.colors.primaryBlue, // Warna Biru #003286
    color: '#FFFFFF',
    padding: '60px 5% 30px 5%',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    zIndex: 20,
  },

  // Bagian Atas (Logo, Sosmed, Link Columns)
  topSection: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap', // Agar responsif di HP
    gap: '40px',
    marginBottom: '40px',
  },

  // Kolom Kiri (Logo & Sosmed)
  leftColumn: {
    flex: '1 1 300px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },

  logoText: {
    fontFamily: theme.fonts.heading,
    fontWeight: '800', // Extra Bold
    fontSize: '24px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    margin: 0,
  },

  socialContainer: {
    display: 'flex',
    gap: '15px',
  },

  socialIcon: {
    width: '32px',
    height: '32px',
    fill: '#FFFFFF', // Warna icon putih
    cursor: 'pointer',
    transition: 'opacity 0.3s',
  },

  // Kolom Kanan (Link Navigation)
  rightColumn: {
    flex: '2 1 500px',
    display: 'flex',
    justifyContent: 'space-between', // Jarak antar kolom Topic
    flexWrap: 'wrap',
    gap: '30px',
  },

  linkGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },

  topicHeader: {
    fontFamily: theme.fonts.main,
    fontWeight: '700', // Bold
    fontSize: '16px',
    color: '#FFFFFF', // Putih agar terbaca di background biru
    marginBottom: '10px',
  },

  pageLink: {
    fontFamily: theme.fonts.main,
    fontSize: '14px',
    color: theme.colors.secondaryYellow, // Kuning agar kontras & sesuai tema
    textDecoration: 'none',
    cursor: 'pointer',
    opacity: 0.9,
    transition: 'opacity 0.2s',
  },

  // Bagian Bawah (Copyright & Legal)
  bottomBar: {
    borderTop: '1px solid rgba(255, 255, 255, 0.2)', // Garis pemisah tipis
    paddingTop: '30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px',
    fontSize: '14px',
    fontFamily: theme.fonts.main,
    color: 'rgba(255, 255, 255, 0.7)', // Putih agak transparan
  },

  legalLinks: {
    display: 'flex',
    gap: '20px',
  },

  legalItem: {
    textDecoration: 'none',
    color: 'rgba(255, 255, 255, 0.7)',
    cursor: 'pointer',
  }
  };