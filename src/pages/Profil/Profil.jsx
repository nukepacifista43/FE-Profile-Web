// src/pages/Profil.jsx
import React, { useMemo, useRef, useState } from "react";
import styles from "./Profil.module.css";
import HeroWave from "../../components/Reuseable/HeroWave/HeroWave";

// ✅ Hero kamu sudah benar, tetap pakai ini
import { profilStyles } from "./profilStyles";

export default function Profil() {
  // =============================
  // ASSET PATH (pake file yang ada di public/images kamu)
  // =============================
  const ASSETS = useMemo(
    () => ({
      // strip foto 3
      strip: ["/images/Hinca1.JPG", "/images/Hinca2.JPG", "/images/Hinca3.JPG"],

      // oval / profil (pakai formal supaya rapi)
      oval: "/images/Hincaformal.png",

      // background section DPR
      dprBg: "/images/HincaDPR.png",

      // divider batik
      batikDivider: "/images/footer-batik.png",

      // pojok hinca carousel images (gunakan yang kamu punya)
      pojok: ["/images/hinca di DPR.JPG", "/images/Hinca1.JPG", "/images/Berita1.jpeg"],

      // icons/logos pendidikan
      edu: {
        nommensen: "/images/Logo-Nommensen.png",
        unpad: "/images/logo-unpad1.png",
        uph: "/images/Logo-UPH.png",
      },

      // logos perjalanan profesional
      career: {
        nommensen: "/images/Logo-Nommensen.png",
        atmajaya: "/images/Logo-Atmajaya.png",
        ombud: "/images/Logo-Ombudsperson.png", // kalau beda nama, tinggal sesuaikan
        tvri: "/images/Logo-TVRI.png",
        pers: "/images/Logo-Pers.png",
        imlpc: "/images/Logo-IMLPC.png",
        lqq: "/images/Logo-LQQ.png",
        sportiva: "/images/Logo-Sportiva.jpg",
      },

      // logos organisasi
      org: {
        pssi: "/images/Logo-PSSI.png",
        fifa: "/images/Logo-FIFA.png",
        demokrat: "/images/Logo-demokrat.png",
      },
    }),
    []
  );

  // =============================
  // DATA
  // =============================
  const eduData = useMemo(
    () => [
      {
        title: "Sarjana Hukum",
        inst: "Universitas HKBP Nommensen",
        year: "1983–1987",
        logo: ASSETS.edu.nommensen,
      },
      {
        title: "Magister Hukum Tata Negara",
        inst: "Universitas Padjadjaran",
        year: "1990–1992",
        logo: ASSETS.edu.unpad,
      },
      {
        title: "Doktor Hukum Tata Negara",
        inst: "Universitas Pelita Harapan",
        year: "2008–2011",
        logo: ASSETS.edu.uph,
      },
    ],
    [ASSETS]
  );

  const orgData = useMemo(
    () => [
      { text: "Anggota Komite\n2005–2007\nKomite Etika & Fairplay PSSI", logo: ASSETS.org.pssi },
      { text: "Ketua Komisi\nKomisi Disiplin PSSI", logo: ASSETS.org.pssi },
      { text: "Interpol\n2014–2015\nMatch Fixing (FIFA)", logo: ASSETS.org.fifa },
      { text: "Sekretaris Jenderal\nDPP Partai Demokrat", logo: ASSETS.org.demokrat },
      { text: "Plt. Ketua Umum\n2016\nPSSI", logo: ASSETS.org.pssi },
    ],
    [ASSETS]
  );

  // ✅ Timeline dibuat rapi pakai "grid 3 kolom" (kiri | line | kanan)
  const careerData = useMemo(
    () => [
      {
        side: "right",
        year: "1992–1993",
        role: "Asisten Dosen",
        place: "Fakultas Hukum Universitas HKBP Nommensen, Kota Medan.",
        logo: ASSETS.career.nommensen,
      },
      {
        side: "left",
        year: "1993–1999",
        role: "Dosen",
        place: "Fakultas Hukum Universitas Katolik Indonesia Atma Jaya, Jakarta.",
        logo: ASSETS.career.atmajaya,
      },
      {
        side: "right",
        year: "1999–2002",
        role: "Ombudsperson",
        place: "Media Law Ombudsperson (Internews Indonesia), Jakarta.",
        logo: ASSETS.career.ombud,
      },
      {
        side: "left",
        year: "1999–2010",
        role: "TV Host",
        place: "Host dalam beberapa program di TVRI.",
        logo: ASSETS.career.tvri,
      },
      {
        side: "right",
        year: "2000–2003",
        role: "Staf Ahli",
        place: "Komisi II Bidang Hukum — Dewan Pers Indonesia.",
        logo: ASSETS.career.pers,
      },
      {
        side: "left",
        year: "2000–2006",
        role: "Direktur",
        place: "Indonesia Media Law and Policy Centre, Jakarta.",
        logo: ASSETS.career.imlpc,
      },
      {
        side: "right",
        year: "2003",
        role: "Founder",
        place: "LQQ Media Law Offices",
        logo: ASSETS.career.lqq,
      },
      {
        side: "left",
        year: "2005–sekarang",
        role: "Founder & Direktur",
        place: "Indonesia Lex Sportiva Instituta",
        logo: ASSETS.career.sportiva,
      },
    ],
    [ASSETS]
  );

  const dprCards = useMemo(
    () => [
      { period: "2018–2019", title: "Anggota Komisi III DPR RI", sub: "Fraksi Partai Demokrat" },
      { period: "2019–2024", title: "Kapoksi Komisi III DPR RI", sub: "Fraksi Partai Demokrat" },
      { period: "2024–2029", title: "Kapoksi Komisi III DPR RI", sub: "Fraksi Partai Demokrat" },
    ],
    []
  );

  // pojok
  const [activePojok, setActivePojok] = useState(0);
  const pojokData = useMemo(
    () => [
      {
        img: ASSETS.pojok[0],
        title: "Aktivitas di DPR",
        facts: [
          { k: "Fokus", v: "Komisi III & Badan Anggaran" },
          { k: "Peran", v: "Pengawasan, legislasi, & aspirasi publik" },
          { k: "Catatan", v: "Dokumentasi rapat/sidang & kunjungan" },
        ],
      },
      {
        img: ASSETS.pojok[1],
        title: "Jejak Pengabdian",
        facts: [
          { k: "Bidang", v: "Hukum Tata Negara" },
          { k: "Pengalaman", v: "Akademisi, lembaga pers, organisasi" },
          { k: "Gaya", v: "Konsisten & berbasis data" },
        ],
      },
      {
        img: ASSETS.pojok[2],
        title: "Publikasi & Gagasan",
        facts: [
          { k: "Tema", v: "Hukum, demokrasi, & kebijakan publik" },
          { k: "Format", v: "Artikel, opini, & dokumentasi kegiatan" },
          { k: "Tujuan", v: "Mengedukasi & menyerap aspirasi" },
        ],
      },
    ],
    [ASSETS.pojok]
  );

  const dragRef = useRef({
    isDown: false,
    startX: 0,
    lastX: 0,
    moved: 0,
    pointerId: null,
  });

  const goPrev = () => setActivePojok((p) => (p - 1 + pojokData.length) % pojokData.length);
  const goNext = () => setActivePojok((p) => (p + 1) % pojokData.length);

  const Img = ({ src, alt, className }) => (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = "https://via.placeholder.com/600x400?text=Image";
      }}
    />
  );


  // =============================
  // HERO OVERRIDES (biar atas tidak terlalu kosong, foto lebih besar)
  // Aman: hanya override di halaman ini, tidak ubah profilStyles.js
  // =============================
  const heroSectionStyle = {
    ...profilStyles.heroSection,
    minHeight: "520px",
  };

  const heroImageContainerStyle = {
    ...profilStyles.imageContainer,
    height: "78%",
    paddingTop: "10px",
  };

  const heroImageStyle = {
    ...profilStyles.heroImage,
    width: "clamp(260px, 34vw, 460px)",
    marginTop: "0px",
  };

  const heroSvgWrapperStyle = {
    ...profilStyles.svgWrapper,
    transform: "translateY(18%)",
  };

  return (
    <div className={styles.page}>
      {/* ================= HERO (SUDAH BENAR - TETAP) ================= */}
      <section className={styles.heroSection}>
        <div className={styles.heroInner}>
          {/* LEFT: foto */}
          <div className={styles.heroImageWrap}>
            {/* pakai aset yang kamu sudah pakai sebelumnya supaya tidak ganggu halaman lain */}
            <img
              src="/images/profil-hero-bg.png"
              alt="Dr. Hinca Ikara Putra Panjaitan XIII"
              className={styles.heroImage}
              loading="eager"
            />
          </div>

          {/* RIGHT: teks */}
          <div className={styles.heroText}>
            <h1 className={styles.heroName}>
              Dr. Hinca Ikara Putra
              <br />
              Panjaitan XIII
            </h1>

            <p className={styles.heroRoleRow}>
              <span className={styles.heroRoleAccent}>Anggota Komisi III DPR RI</span>
              <span className={styles.heroRoleDash} aria-hidden="true" />
              <span className={styles.heroRoleMuted}>Fraksi Partai Demokrat</span>
            </p>

            <p className={styles.heroDesc}>
              Politikus dan akademisi hukum tata negara yang konsisten mengabdikan diri pada penguatan demokrasi,
              supremasi hukum, dan kepentingan rakyat Indonesia.
            </p>
          </div>
        </div>
        <div style={heroSvgWrapperStyle}>
          {/* SVG wave kamu tetap */}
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

      {/* ================= CONTENT WRAP ================= */}
      <main className={styles.mainWrap}>
        {/* background pattern besar */}
        <div className={styles.patternBg} style={{ backgroundImage: `url(${ASSETS.pattern})` }} aria-hidden="true" />

        {/* ===== Strip 3 foto ===== */}
        <section className={styles.photoStrip} aria-label="Galeri singkat">
          {ASSETS.strip.map((src, idx) => (
            <div key={idx} className={styles.photoCard}>
              <Img src={src} alt={`Foto ${idx + 1}`} className={styles.photoImg} />
            </div>
          ))}
        </section>

        {/* ===== Grid Utama ===== */}
        <section className={styles.grid}>
          {/* LEFT */}
          <aside className={styles.leftCol}>
            {/* Profil singkat */}
            <div className={styles.cardBlue}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>PROFIL SINGKAT</h3>
                <span className={styles.redLine} aria-hidden="true" />
              </div>

              <div className={styles.profileOvalWrap}>
                <Img src={ASSETS.oval} alt="Foto Hinca" className={styles.profileOval} />
              </div>

              <p className={styles.profileText}>
                Dr. Hinca Ikara Putra Panjaitan XIII adalah seorang politikus nasional dan akademisi hukum tata negara.
                Lahir di Aek Songsongan pada 25 September 1964, beliau dikenal konsisten memperjuangkan supremasi hukum,
                demokrasi konstitusional, serta tata kelola kelembagaan yang berkeadilan. Dengan latar pendidikan hukum
                hingga jenjang doktoral, beliau mengabdi di berbagai bidang strategis—pendidikan tinggi, lembaga pers,
                organisasi olahraga nasional, hingga parlemen Republik Indonesia.
              </p>
            </div>

            {/* Pendidikan */}
            <div className={styles.cardBlue}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>PENDIDIKAN</h3>
                <span className={styles.whiteLine} aria-hidden="true" />
              </div>

              <div className={styles.eduList}>
                {eduData.map((it, idx) => (
                  <div key={idx} className={styles.eduItem}>
                    <div className={styles.eduText}>
                      <div className={styles.eduTop}>
                        <div className={styles.eduDegree}>{it.title}</div>
                        <div className={styles.eduYear}>{it.year}</div>
                      </div>
                      <div className={styles.eduInst}>{it.inst}</div>
                    </div>

                    <img className={styles.eduLogo} src={it.logo} alt={it.inst} loading="lazy" />
                  </div>
                ))}
              </div>
            </div>

            {/* Organisasi */}
            <div className={styles.cardBlue}>
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>ORGANISASI</h3>
                <span className={styles.redLine} aria-hidden="true" />
              </div>

              <div className={styles.orgList}>
                {orgData.map((it, idx) => (
                  <div key={idx} className={styles.orgItem}>
                    <img className={styles.orgLogo} src={it.logo} alt="Logo organisasi" loading="lazy" />
                    <div className={styles.orgText}>{it.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* RIGHT: Timeline */}
            <section className={styles.careerSection} aria-label="Perjalanan Profesional">
              <h3 className={styles.timelineTitle}>Perjalanan Profesional</h3>

              <div className={styles.timelineGrid}>
                {/* garis tengah */}
                <div className={styles.timelineCenter} aria-hidden="true">
                  <span className={styles.centerLine} />
                </div>

                {careerData.map((it, idx) => (
                  <div key={idx} className={styles.timelineRow}>
                    {/* kiri */}
                    <div className={styles.cellLeft}>
                      {it.side === "left" ? <TimelineCard {...it} /> : null}
                    </div>

                    {/* dot tengah */}
                    <div className={styles.cellMid} aria-hidden="true">
                      <span className={styles.dot} />
                    </div>

                    {/* kanan */}
                    <div className={styles.cellRight}>
                      {it.side === "right" ? <TimelineCard {...it} /> : null}
                    </div>
                  </div>
                ))}
              </div>
            </section>

        </section>

        {/* ===== DPR ===== */}
        <section className={styles.dprSection} aria-label="Riwayat Pengabdian di DPR">
          <div className={styles.dprBg} style={{ backgroundImage: `url(${ASSETS.dprBg})` }} aria-hidden="true" />

          <div className={styles.dprInner}>
            <div className={styles.dprHeader}>
              <img src="/images/icon-dpr.png" alt="" className={styles.dprOrnLeft} aria-hidden="true" />
              <h3 className={styles.dprTitle}>Riwayat Pengabdian di DPR</h3>
              <img src="/images/icon-dpr.png" alt="" className={styles.dprOrnRight} aria-hidden="true" />
            </div>

            <div className={styles.dprLineWrap} aria-hidden="true">
              <div className={styles.dprLine} />
              <span className={styles.dprDot} />
              <span className={styles.dprDot} />
              <span className={styles.dprDot} />
            </div>

            <div className={styles.dprCards}>
              {dprCards.map((c, idx) => (
                <div key={idx} className={styles.dprCard}>
                  <div className={styles.dprPeriod}>{c.period}</div>
                  <div className={styles.dprCardTitle}>{c.title}</div>
                  <div className={styles.dprCardSub}>{c.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== POJOK HINCA ===== */}
        <section className={styles.pojokSection} aria-label="Pojok Hinca">
          <div className={styles.pojokTopLine} aria-hidden="true" />
          <h3 className={styles.pojokTitle}>Pojok Hinca</h3>

          <div className={styles.pojokGrid}>
            <div className={styles.pojokCarousel}>
              <button className={styles.chevBtn} onClick={goPrev} aria-label="Sebelumnya">
                ‹
              </button>

              <div
                className={styles.pojokFrame}
                onPointerDown={(e) => {
                  // drag/swipe: desktop & mobile
                  dragRef.current.isDown = true;
                  dragRef.current.startX = e.clientX;
                  dragRef.current.lastX = e.clientX;
                  dragRef.current.moved = 0;
                  dragRef.current.pointerId = e.pointerId;
                  e.currentTarget.setPointerCapture?.(e.pointerId);
                }}
                onPointerMove={(e) => {
                  if (!dragRef.current.isDown) return;
                  const dx = e.clientX - dragRef.current.lastX;
                  dragRef.current.lastX = e.clientX;
                  dragRef.current.moved += dx;
                }}
                onPointerUp={() => {
                  if (!dragRef.current.isDown) return;
                  const moved = dragRef.current.moved;
                  dragRef.current.isDown = false;
                  dragRef.current.pointerId = null;

                  // threshold swipe
                  if (moved > 55) goPrev();
                  else if (moved < -55) goNext();
                }}
                onPointerCancel={() => {
                  dragRef.current.isDown = false;
                  dragRef.current.pointerId = null;
                }}
                role="group"
                aria-label="Carousel Pojok Hinca"
              >
                {pojokData.map((item, idx) => {
                  const isActive = idx === activePojok;
                  const offset = idx - activePojok;

                  return (
                    <div
                      key={idx}
                      className={`${styles.pojokItem} ${isActive ? styles.active : ""}`}
                      style={{ transform: `translateX(${offset * 108}%)` }}
                      aria-hidden={!isActive}
                    >
                      <Img src={item.img} alt={`Pojok ${idx + 1}`} className={styles.pojokImg} />
                    </div>
                  );
                })}
              </div>

              <button className={styles.chevBtn} onClick={goNext} aria-label="Berikutnya">
                ›
              </button>
            </div>

            <aside className={styles.pojokInfo} aria-label="Fakta singkat">
              <div className={styles.pojokInfoInner}>
                <div className={styles.pojokInfoTitle}>{pojokData[activePojok]?.title}</div>

                <ul className={styles.pojokFacts}>
                  {(pojokData[activePojok]?.facts || []).map((f, i) => (
                    <li key={i} className={styles.pojokFactRow}>
                      <span className={styles.pojokFactKey}>{f.k}</span>
                      <span className={styles.pojokFactVal}>{f.v}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.pojokDots} aria-label="Navigasi slide">
                  {pojokData.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`${styles.pojokDot} ${i === activePojok ? styles.pojokDotActive : ""}`}
                      aria-label={`Slide ${i + 1}`}
                      onClick={() => setActivePojok(i)}
                    />
                  ))}
                </div>

                <div className={styles.pojokHint}>Geser foto untuk melihat berikutnya</div>
              </div>
            </aside>
          </div>

          <div className={styles.batikDivider} style={{ backgroundImage: `url(${ASSETS.batikDivider})` }} aria-hidden="true" />
        </section>
      </main>
    </div>
  );
}

function TimelineCard({ year, role, place, logo, side }) {
  const isLeft = side === "left";

  return (
    <article className={`${styles.karirCard} ${isLeft ? styles.karirLeft : styles.karirRight}`}>
      <div className={styles.karirYear}>{year}</div>
      <div className={styles.karirRole}>{role}</div>

      <div className={styles.karirLogoWrap}>
        <img className={styles.karirLogo} src={logo} alt="" loading="lazy" />
      </div>

      <div className={styles.karirPlace}>{place}</div>
    </article>
  );
}

