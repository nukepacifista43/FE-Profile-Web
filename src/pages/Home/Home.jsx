// src/pages/Home.jsx
import React, { useState } from 'react'; // Import useState
// 1. IMPORT LINK DARI REACT ROUTER DOM
import { Link } from 'react-router-dom';
import { homeStyles, theme } from './HomeStyles';

const Home = () => {
  // State untuk melacak buku mana yang sedang di-hover
  const [hoveredBook, setHoveredBook] = useState(null);
  // State untuk menghentikan animasi carousel
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  // Data Buku (Bisa diduplikasi agar terlihat banyak saat scroll)
  // Saya buat 4 buku utama, lalu saya duplikasi array-nya nanti
  const booksData = [
    { id: 1, title: "Menjaga Nadi Negeri", price: "Rp 150.000", desc: "Membangun kesadaran hukum dan demokrasi untuk Indonesia yang lebih berintegritas." },
    { id: 2, title: "Menjaga Nadi Negeri", price: "Rp 150.000", desc: "Kumpulan pemikiran strategis tentang legislasi nasional." },
    { id: 3, title: "Menjaga Nadi Negeri", price: "Rp 150.000", desc: "Perjuangan aspirasi rakyat melalui jalur konstitusional." },
    { id: 4, title: "Menjaga Nadi Negeri", price: "Rp 150.000", desc: "Membuka wawasan tentang dinamika politik di Senayan." },
  ];

  // Duplikasi data agar animasi seamless (looping tanpa putus)
  const carouselItems = [...booksData, ...booksData, ...booksData]; 

  return (
    <>
      {/* ... (HERO SECTION & ABOUT SECTION -- TIDAK ADA PERUBAHAN) ... */}
      
      {/* SAYA TULIS ULANG SECTION HERO & ABOUT AGAR ANDA TIDAK BINGUNG SAAT COPY PASTE */}
      
      {/* ================= HERO SECTION ================= */}
      <section style={homeStyles.heroSection}>
         <div style={homeStyles.imageContainer}>
             <img src="/images/hero-hinca-bg.jpeg" alt="Hinca Pandjaitan" style={homeStyles.heroImage} />
        </div>
        <div style={homeStyles.svgWrapper}>
             <svg width="100%" height="auto" viewBox="0 0 1440 572" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <path d="M0 15L218.961 214.921C241.36 235.372 268.117 250.461 297.208 259.046L674.275 370.318C712.236 381.52 752.669 381.207 790.452 369.418L1140.6 260.167C1170.45 250.852 1197.7 234.667 1220.17 212.91L1440 0V447H0V15Z" fill="#5078B1"/>
                <path d="M0 156.389C0 134.117 26.1748 122.154 43.0152 136.73L214.949 285.539C217.621 287.853 220.738 289.597 224.108 290.665L669.292 431.781C709.715 444.595 753.165 444.228 793.366 430.735L1210.39 290.762C1213.76 289.63 1216.86 287.818 1219.51 285.439L1396.61 126.053C1413.34 110.995 1440 122.869 1440 145.379V454.359C1440 467.764 1429.81 478.971 1416.47 480.242L733.927 545.269C732.313 545.423 730.687 545.425 729.072 545.276L23.611 480.179C10.2341 478.944 0 467.723 0 454.289V156.389Z" fill="#B8D3EA"/>
                <g filter="url(#filter0_d_98_244)">
                <path d="M-11 279.418C-11 231.954 44.3459 206.013 80.826 236.378L202.206 337.412C207.839 342.1 214.337 345.637 221.332 347.823L712.453 501.263C723.632 504.756 735.624 504.656 746.742 500.977L1208.28 348.288C1215.8 345.799 1222.71 341.744 1228.55 336.389L1353.14 222.095C1389.06 189.151 1447 214.627 1447 263.363V488.177L735.438 563.388C731.585 563.795 727.701 563.801 723.848 563.407L-11 488.177V279.418Z" fill="url(#paint0_radial_98_244)"/>
                </g>
                <defs>
                <filter id="filter0_d_98_244" x="-15" y="207.252" width="1466" height="364.446" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset dy="4"/>
                <feGaussianBlur stdDeviation="2"/>
                <feComposite in2="hardAlpha" operator="out"/>
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_98_244"/>
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_98_244" result="shape"/>
                </filter>
                <radialGradient id="paint0_radial_98_244" cx="0" cy="0" r="1" gradientTransform="matrix(741.656 515.718 -511.111 729.249 718 -259)" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FEFEFF"/>
                <stop offset="0.146035" stopColor="#FEFEFF"/>
                <stop offset="0.336398" stopColor="#1970B8"/>
                <stop offset="0.467904" stopColor="#1970B8"/>
                <stop offset="0.696666" stopColor="#7BADD7"/>
                <stop offset="1" stopColor="#FEFEFF"/>
                </radialGradient>
                </defs>
            </svg>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section style={homeStyles.aboutSection}>
         <div style={homeStyles.aboutContainer}>
          <div style={homeStyles.leftColumn}>
            <div style={homeStyles.decoBoxContainer}>
              <div style={{...homeStyles.decoBox, width: '54px', height: '23px', backgroundColor: theme.colors.primaryBlue}}></div>
              <div style={{...homeStyles.decoBox, width: '33px', height: '23px', backgroundColor: theme.colors.secondaryYellow}}></div>
              <div style={{...homeStyles.decoBox, width: '18px', height: '23px', backgroundColor: theme.colors.decoGray}}></div>
            </div>
            <h2 style={homeStyles.aboutTitle}>Mengenal lebih dekat<br />HINCA PANDJAITAN XIII</h2>
            <p style={homeStyles.aboutText}>Hinca Panjaitan adalah politikus Indonesia, anggota DPR RI, dan pakar hukum pidana. Ia dikenal vokal dalam isu legislasi, penegakan hukum, serta demokrasi. Berpengalaman di dunia akademik dan parlemen, Hinca aktif memperjuangkan aspirasi masyarakat melalui kebijakan, dialog publik, dan kerja konstitusional dengan pendekatan rasional, tegas, berintegritas, dan berorientasi kepentingan nasional Indonesia.</p>
            
            {/* 2. GANTI <A> JADI <LINK> KE /profil */}
            <Link to="/profil" style={homeStyles.readMoreLink}>
              Lihat selengkapnya <span style={homeStyles.arrow}>→</span>
            </Link>

          </div>
          <div style={homeStyles.rightColumn}>
            <div style={homeStyles.videoWrapper}>
              <img src="/images/hero-hinca-bg.jpeg" alt="Video Thumbnail" style={homeStyles.videoImage} />
              <div style={homeStyles.playButton}><div style={homeStyles.playIcon}>▶</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= LAYANAN CEPAT SECTION ================= */}
  <section style={homeStyles.servicesSection}>
        
        {/* Background Map */}
        <img src="/images/indo-map.png" alt="Map Background" style={homeStyles.mapBackground} />

        {/* HEADER */}
        <div style={homeStyles.serviceHeader}>
          <div style={homeStyles.decoBoxContainer}>
             <div style={{...homeStyles.decoBox, width: '54px', height: '23px', backgroundColor: theme.colors.primaryBlue}}></div>
             <div style={{...homeStyles.decoBox, width: '33px', height: '23px', backgroundColor: theme.colors.secondaryYellow}}></div>
             <div style={{...homeStyles.decoBox, width: '18px', height: '23px', backgroundColor: theme.colors.decoGray}}></div>
          </div>
          <h2 style={homeStyles.serviceTitle}>Layanan Cepat</h2>
        </div>

        {/* CARDS CONTAINER */}
        <div style={homeStyles.cardsContainer}>
          
          {/* CARD 1: PEMILU */}
          <div style={{...homeStyles.cardBase, ...homeStyles.card1}}>
            {/* WADAH TETAP */}
            <div style={homeStyles.iconWrapper}>
               {/* ICON KHUSUS PEMILU */}
               <img 
                  src="/images/icon-pemilu.png"  
                  alt="Icon Pemilu" 
                  style={homeStyles.iconPemilu} // Style Khusus
               />
            </div>
            <h3 style={homeStyles.cardTitle}>PEMILU</h3>
            <a href="#pemilu" style={homeStyles.cardButton}>Selengkapnya</a>
          </div>

          {/* CARD 2: PUBLIKASI */}
          <div style={{...homeStyles.cardBase, ...homeStyles.card2}}>
             {/* WADAH TETAP */}
             <div style={homeStyles.iconWrapper}>
                {/* ICON KHUSUS PUBLIKASI */}
                <img 
                    src="/images/icon-publikasi.png" 
                    alt="Icon Publikasi" 
                    style={homeStyles.iconPublikasi} // Style Khusus
                />
             </div>
             <h3 style={homeStyles.cardTitle}>PUBLIKASI</h3>
             <a href="#publikasi" style={homeStyles.cardButton}>Selengkapnya</a>
          </div>

          {/* CARD 3: KEGIATAN DPR */}
          <div style={{...homeStyles.cardBase, ...homeStyles.card3}}>
             {/* WADAH TETAP */}
             <div style={homeStyles.iconWrapper}>
                {/* ICON KHUSUS DPR */}
                <img 
                    src="/images/icon-dpr.png" 
                    alt="Icon Kegiatan DPR" 
                    style={homeStyles.iconDpr} // Style Khusus
                />
             </div>
             <h3 style={homeStyles.cardTitle}>KEGIATAN DPR</h3>
             <a href="#dpr" style={homeStyles.cardButton}>Selengkapnya</a>
          </div>

        </div>
      </section>

{/* ================= BUKU SECTION ================= */}
      <section style={homeStyles.bookSection}>
        <style>{`
          .book-marquee {
            display: flex;
            width: max-content;
            will-change: transform;
            animation: bookMarqueeLTR 18s linear infinite;
          }

          .book-marquee.paused {
            animation-play-state: paused;
          }

          /* Dari kiri -> kanan (track bergerak ke kanan) */
          @keyframes bookMarqueeLTR {
            from { transform: translateX(-50%); }
            to   { transform: translateX(0%); }
          }

          /* Responsif: kalau layar kecil, percepat sedikit biar tetap enak dilihat */
          @media (max-width: 768px) {
            .book-marquee {
              animation-duration: 14s;
            }
          }
        `}</style>
        {/* HEADER BUKU */}
        <div style={homeStyles.bookHeader}>
          <div style={homeStyles.decoBoxContainer}>
            <div style={{ ...homeStyles.decoBox, width: "54px", height: "23px", backgroundColor: theme.colors.primaryBlue }} />
            <div style={{ ...homeStyles.decoBox, width: "33px", height: "23px", backgroundColor: theme.colors.secondaryYellow }} />
            <div style={{ ...homeStyles.decoBox, width: "18px", height: "23px", backgroundColor: theme.colors.decoGray }} />
          </div>
          <h2 style={homeStyles.bookTitle}>Buku</h2>
        </div>

        {/* CAROUSEL BUKU BERGERAK */}
        <div
          style={homeStyles.bookCarouselWrapper}
          onMouseEnter={() => setIsCarouselPaused(true)}
          onMouseLeave={() => setIsCarouselPaused(false)}
        >
          {/* Track animasi: render 2x biar seamless, tapi data aslinya tetap 4 buku */}
          <div className={`book-marquee ${isCarouselPaused ? "paused" : ""}`}>
            {[...booksData, ...booksData].map((book, index) => {
              const isHovered = hoveredBook === index;

              return (
                <div
                  key={`${book.id}-${index}`}
                  style={{
                    ...homeStyles.bookCard,
                    transform: isHovered ? "scale(1.06) translateY(-8px)" : "scale(1)",
                    zIndex: isHovered ? 50 : 1,
                  }}
                  onMouseEnter={() => setHoveredBook(index)}
                  onMouseLeave={() => setHoveredBook(null)}
                >
                  <img src="/images/buku-nadi.jpeg" alt={book.title} style={homeStyles.bookImage} />

                  {/* Popup (tetap ada seperti punyamu) */}
                  <div
                    style={{
                      ...homeStyles.bookPopup,
                      opacity: isHovered ? 1 : 0,
                      visibility: isHovered ? "visible" : "hidden",
                      bottom: isHovered ? "-60px" : "-20px",
                    }}
                  >
                    <div style={homeStyles.popupPrice}>{book.price}</div>
                    <p style={homeStyles.popupDesc}>{book.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* TOMBOL BELI */}
        <div style={homeStyles.buyBtnContainer}>
          <button 
            style={homeStyles.buyButton}
            onMouseOver={(e) => {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.backgroundColor = '#24528A'; // Biru lebih gelap
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.backgroundColor = '#2d68b0'; // Kembali ke awal
            }}
          >
            Beli
          </button>
        </div>

      </section>

{/* ================= ASPIRASI SECTION ================= */}
      <section style={homeStyles.aspirasiSection}>
        <div style={homeStyles.aspirasiContainer}>
          
          {/* KOLOM KIRI: Teks & Tombol Kuning */}
          <div style={homeStyles.aspirasiLeft}>
            <h2 style={homeStyles.aspirasiTitle}>
              Dengar, Catat, Perjuangkan
            </h2>
            <p style={homeStyles.aspirasiSubtitle}>
              Tulis aspirasi Anda hari ini.
            </p>
            <button 
               style={homeStyles.aspirasiYellowBtn}
               onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
               onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              Selengkapnya
            </button>
          </div>

          {/* KOLOM KANAN: Form Input */}
          <div style={homeStyles.aspirasiRight}>
            
            {/* Input Email */}
            <input 
              type="email" 
              placeholder="Ketikan Email Anda" 
              style={homeStyles.aspirasiInput} 
            />
            
            {/* Input Judul */}
            <input 
              type="text" 
              placeholder="Judul Aspirasi" 
              style={homeStyles.aspirasiInput} 
            />
            
            {/* Input Pesan (TextArea) */}
            <textarea 
              placeholder="Sampaikan Aspirasi anda" 
              style={homeStyles.aspirasiTextArea}
            ></textarea>

            {/* Tombol Kirim */}
            <button 
              style={homeStyles.aspirasiSubmitBtn}
              onMouseOver={(e) => e.target.style.backgroundColor = '#4a7ec2'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#305891'}
            >
              Kirim aspirasi
            </button>

          </div>

        </div>
      </section>

      {/* ================= BERITA TERKINI SECTION ================= */}
      <section style={homeStyles.newsSection}>
        <div style={homeStyles.newsContainer}>
          
          {/* HEADER: KOTAK DEKORASI + JUDUL + TABS */}
          <div style={homeStyles.newsHeader}>
            {/* Kotak Dekorasi */}
            <div style={homeStyles.decoBoxContainer}>
               <div style={{...homeStyles.decoBox, width: '54px', height: '23px', backgroundColor: theme.colors.primaryBlue}}></div>
               <div style={{...homeStyles.decoBox, width: '33px', height: '23px', backgroundColor: theme.colors.secondaryYellow}}></div>
               <div style={{...homeStyles.decoBox, width: '18px', height: '23px', backgroundColor: theme.colors.decoGray}}></div>
            </div>
            
            <h2 style={homeStyles.newsTitle}>Berita Terkini</h2>
            
            {/* Tabs Menu */}
            <div style={homeStyles.newsTabs}>
              <span style={{...homeStyles.newsTabItem, ...homeStyles.newsTabActive}}>All</span>
              <span style={homeStyles.newsTabItem}>Opini</span>
              <span style={homeStyles.newsTabItem}>Rapat</span>
              <span style={homeStyles.newsTabItem}>Wawancara</span>
              <span style={homeStyles.newsTabItem}>Dapil</span>
            </div>
          </div>

          {/* BERITA UTAMA (FEATURED) */}
          <div style={homeStyles.featuredCard}>
            <div style={homeStyles.featuredImageContainer}>
              <img 
                src="/images/hero-hinca-bg.jpeg" // Gunakan foto hero sesuai request
                alt="Berita Utama" 
                style={homeStyles.newsImage} 
              />
            </div>
            <div style={homeStyles.featuredContent}>
              <div style={homeStyles.newsTag}>Opini</div>
              <h3 style={homeStyles.articleTitle}>Makanan Hinca Selama kunjungan di Asahan dan sekitarnya</h3>
              
              {/* Tanggal dengan Icon Kalender */}
              <div style={homeStyles.dateContainer}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                15 Desember 2025
              </div>
            </div>
          </div>

          {/* GRID BERITA KECIL (3 KARTU) */}
          <div style={homeStyles.newsGrid}>
            
            {/* Kartu 1 */}
            {[1, 2, 3].map((item, index) => (
              <div 
                key={index} 
                style={homeStyles.smallCard}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={homeStyles.smallImageContainer}>
                  <img 
                    src="/images/hero-hinca-bg.jpeg" 
                    alt="Berita Kecil" 
                    style={homeStyles.newsImage} 
                  />
                </div>
                <div style={homeStyles.smallContent}>
                  <div>
                    <div style={homeStyles.newsTag}>Opini</div>
                    <h4 style={homeStyles.smallArticleTitle}>Makanan Hinca Selama kunjungan di Asahan dan sekitarnya</h4>
                  </div>
                  <div style={homeStyles.dateContainer}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    15 Desember 2025
                  </div>
                </div>
              </div>
            ))}

          </div>

        </div>
      </section>
    </>
  );
};

export default Home;