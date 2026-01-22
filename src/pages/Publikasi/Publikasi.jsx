import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./Publikasi.module.css";

/**
 * PUBLIKASI OPSI II (PURE PAGE)
 * - Tanpa Navbar/Footer (layout diurus Layout.jsx)
 * - Animasi: reveal on scroll (stagger), hover lift, button micro-interactions
 * - Responsive: layout adaptif mobile/tablet
 */

function useRevealOnScroll(options = { threshold: 0.12 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const items = el.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add(styles.revealIn);
            io.unobserve(e.target);
          }
        });
      },
      options
    );

    items.forEach((node) => io.observe(node));
    return () => io.disconnect();
  }, [options]);

  return ref;
}

const IconCalendar = (props) => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path
      d="M7 2v2M17 2v2M3.5 9h17M5 6h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const IconDownload = (props) => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path
      d="M12 3v10m0 0 4-4m-4 4-4-4M5 17v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconArrowRight = (props) => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path
      d="M5 12h12m0 0-5-5m5 5-5 5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function HeroWaves() {
  // Wave “miring” seperti design (layer biru tua + biru muda + gradien radial)
  return (
    <div className={styles.heroWaves} aria-hidden="true">
      <svg
        className={styles.heroSvg}
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
      >
        {/* layer back (radial-ish feel) */}
        <defs>
          <radialGradient id="pubRad" cx="50%" cy="-20%" r="120%">
            <stop offset="0%" stopColor="#FEFEFF" />
            <stop offset="18%" stopColor="#FEFEFF" />
            <stop offset="38%" stopColor="#1970B8" />
            <stop offset="55%" stopColor="#1970B8" />
            <stop offset="78%" stopColor="#7BADD7" />
            <stop offset="100%" stopColor="#FEFEFF" />
          </radialGradient>
          <filter id="softShadow" x="-20%" y="-40%" width="140%" height="180%">
            <feDropShadow dx="0" dy="12" stdDeviation="16" floodOpacity="0.22" />
          </filter>
        </defs>

        {/* biru muda */}
        <path
          d="M0,0 H1440 V220
             C1320,210 1220,170 1120,140
             C980,95 820,75 680,95
             C520,120 400,170 280,195
             C170,218 90,220 0,220 Z"
          fill="#B8D3EA"
        />

        {/* biru tua */}
        <path
          d="M0,40 H1440 V260
             C1310,250 1210,205 1100,165
             C960,115 800,95 660,118
             C510,142 395,198 270,228
             C160,255 86,262 0,260 Z"
          fill="#5078B1"
          filter="url(#softShadow)"
          opacity="0.98"
        />

        {/* top highlight */}
        <rect x="0" y="0" width="1440" height="260" fill="url(#pubRad)" opacity="0.22" />

        {/* “cut” putih di tengah (membentuk area putih besar seperti gambar) */}
        <path
          d="M0,170
             C120,170 190,135 280,110
             C420,72 560,38 720,38
             C900,38 1030,75 1160,110
             C1260,138 1340,170 1440,170
             V520 H0 Z"
          fill="#F4F6FB"
        />
      </svg>
    </div>
  );
}

function BottomWaves() {
  return (
    <div className={styles.bottomWaves} aria-hidden="true">
      <svg className={styles.bottomSvg} viewBox="0 0 1440 380" preserveAspectRatio="none">
        <defs>
          <radialGradient id="pubRadBottom" cx="50%" cy="-20%" r="140%">
            <stop offset="0%" stopColor="#FEFEFF" />
            <stop offset="18%" stopColor="#FEFEFF" />
            <stop offset="40%" stopColor="#1970B8" />
            <stop offset="58%" stopColor="#1970B8" />
            <stop offset="82%" stopColor="#7BADD7" />
            <stop offset="100%" stopColor="#FEFEFF" />
          </radialGradient>
          <filter id="bottomShadow" x="-20%" y="-40%" width="140%" height="180%">
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodOpacity="0.20" />
          </filter>
        </defs>

        <path
          d="M0,0 H1440 V330
             C1260,310 1120,260 980,220
             C820,172 660,150 520,170
             C380,190 250,240 130,280
             C80,298 40,312 0,320 Z"
          fill="#B8D3EA"
          opacity="0.85"
        />
        <path
          d="M0,30 H1440 V360
             C1260,335 1120,285 980,245
             C820,198 660,178 520,198
             C380,218 250,268 130,308
             C80,325 40,340 0,350 Z"
          fill="#5078B1"
          filter="url(#bottomShadow)"
          opacity="0.95"
        />
        <rect x="0" y="0" width="1440" height="360" fill="url(#pubRadBottom)" opacity="0.18" />
      </svg>
    </div>
  );
}

export default function Publikasi() {
  const pageRef = useRevealOnScroll({ threshold: 0.14 });

  // ✅ Ganti path image sesuai folder asset kamu
  // Contoh: import cover1 from "../../assets/publikasi/menjaga-nadi-negara.jpg";
  const books = useMemo(
    () => [
      {
        id: "b1",
        title: "Menjaga Nadi Negara",
        price: "Rp. 150.000",
        cover:
          "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=900&auto=format&fit=crop&q=60",
      },
      {
        id: "b2",
        title: "SAVE KPK",
        price: "Rp. 150.000",
        cover:
          "https://images.unsplash.com/photo-1455885666463-6d4b9181c8d0?w=700&auto=format&fit=crop&q=60",
      },
      {
        id: "b3",
        title: "SAWIT DICURI NARKOBA DICARI",
        price: "Rp. 150.000",
        cover:
          "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=700&auto=format&fit=crop&q=60",
      },
      {
        id: "b4",
        title: "KEADILAN BELUM TERKUBUR",
        price: "Rp. 150.000",
        cover:
          "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=700&auto=format&fit=crop&q=60",
      },
      {
        id: "b5",
        title: "#14 TEROBOSAN",
        price: "Rp. 150.000",
        cover:
          "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=700&auto=format&fit=crop&q=60",
      },
    ],
    []
  );

  const featured = books[0];
  const miniBooks = books.slice(1, 5);

  const articlesAll = useMemo(
    () => [
      {
        id: "a1",
        title: "Makanan Hinca Selama kunjungan di Asahan dan sekitarnya",
        date: "April 16th, 2025",
        category: "Kunjungan",
        href: "#",
        downloadable: true,
      },
      {
        id: "a2",
        title: "Catatan Komisi III: Penguatan pengawasan dan transparansi",
        date: "May 02nd, 2025",
        category: "Komisi III",
        href: "#",
        downloadable: false,
      },
      {
        id: "a3",
        title: "Badan Anggaran: Arah prioritas belanja publik yang tepat sasaran",
        date: "May 18th, 2025",
        category: "Banggar",
        href: "#",
        downloadable: true,
      },
      {
        id: "a4",
        title: "Kunjungan kerja: Mendengar aspirasi dan merumuskan tindak lanjut",
        date: "June 06th, 2025",
        category: "Kunjungan",
        href: "#",
        downloadable: false,
      },
      {
        id: "a5",
        title: "Agenda legislasi: Memperkuat kepastian hukum dan perlindungan publik",
        date: "June 20th, 2025",
        category: "Legislasi",
        href: "#",
        downloadable: true,
      },
      {
        id: "a6",
        title: "Keadilan sosial: Menjaga kepercayaan dengan kerja nyata",
        date: "July 01st, 2025",
        category: "Opini",
        href: "#",
        downloadable: false,
      },
      // page 2 mock (biar pagination kepake)
      {
        id: "a7",
        title: "Komisi III: Evaluasi implementasi kebijakan penegakan hukum",
        date: "July 12th, 2025",
        category: "Komisi III",
        href: "#",
        downloadable: true,
      },
      {
        id: "a8",
        title: "Banggar: Efisiensi yang tidak mengorbankan kualitas layanan",
        date: "July 26th, 2025",
        category: "Banggar",
        href: "#",
        downloadable: false,
      },
      {
        id: "a9",
        title: "Kunjungan: Menyatukan data, aspirasi, dan langkah kebijakan",
        date: "Aug 04th, 2025",
        category: "Kunjungan",
        href: "#",
        downloadable: false,
      },
    ],
    []
  );

  const pageSize = 6;
  const totalPages = Math.max(1, Math.ceil(articlesAll.length / pageSize));
  const [page, setPage] = useState(1);

  const articles = useMemo(() => {
    const start = (page - 1) * pageSize;
    return articlesAll.slice(start, start + pageSize);
  }, [articlesAll, page]);

  const opiniQuote =
    "“Saya rasa negara harus hadir. Jika tidak, entahlah. Sebab, ketika rasa takut menjadi mekanisme penagihan, negara sedang mengizinkan ekonomi dikelola oleh intimidasi, bukan oleh kepastian hukum.”";

  return (
    <div ref={pageRef} className={styles.pubPage}>
      {/* HERO */}
      <section className={styles.hero}>
        <HeroWaves />

        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle} data-reveal style={{ "--d": "40ms" }}>
            PUBLIKASI
          </h1>
        </div>
      </section>

      {/* CONTENT */}
      <main className={styles.content}>
        {/* ===== Buku ===== */}
        <section className={styles.section} aria-labelledby="buku">
          <div className={styles.sectionHead} data-reveal style={{ "--d": "70ms" }}>
            <div className={styles.sectionTitleWrap}>
              <div className={styles.flag} aria-hidden="true">
                <span className={styles.flagBlue} />
                <span className={styles.flagGold} />
                <span className={styles.flagGray} />
              </div>
              <div>
                <h2 id="buku" className={styles.sectionTitle}>
                  Buku
                </h2>
                <p className={styles.sectionSubtitle}>Buku yang ditulis Hinca</p>
              </div>
            </div>

            <button
              className={styles.ctaButton}
              type="button"
              onClick={() => {
                // TODO: arahkan ke whatsapp / marketplace / modal
                window?.alert?.("Aksi: Pesan Sekarang (hubungkan ke WhatsApp / marketplace).");
              }}
              aria-label="Pesan sekarang buku"
            >
              Pesan Sekarang
            </button>
          </div>

          <div className={styles.booksLayout}>
            {/* Featured book card */}
            <article className={styles.featureCard} data-reveal style={{ "--d": "120ms" }}>
              <div className={styles.featureMedia}>
                <img
                  src={featured.cover}
                  alt={featured.title}
                  className={styles.featureImg}
                  loading="lazy"
                />
              </div>

              <div className={styles.featureInfo}>
                <div className={styles.featureInfoInner}>
                  <div className={styles.featureMetaLeft}>
                    <p className={styles.metaLine}>Judul Buku :</p>
                    <p className={styles.metaLine}>Nama Penulis :</p>
                    <p className={styles.metaLine}>Tahun Terbit :</p>
                    <p className={styles.metaLine}>Sinopsis :</p>
                  </div>

                  <div className={styles.featureMetaRight}>
                    <p className={styles.metaValue}>{featured.title}</p>
                    <p className={styles.metaValue}>Dr. Hinca IP Panjaitan XIII</p>
                    <p className={styles.metaValue}>2026</p>
                    <p className={styles.metaValueLong}>
                      Buku ini membahas pandangan, pengalaman, serta refleksi kebijakan publik
                      yang berangkat dari kerja-kerja advokasi dan penguatan institusi. (Mock
                      sinopsis — ganti sesuai konten asli.)
                    </p>
                  </div>
                </div>

                <div className={styles.featureBottom}>
                  <div>
                    <div className={styles.featureName}>{featured.title}</div>
                    <div className={styles.featurePrice}>{featured.price}</div>
                  </div>

                  <a className={styles.featureLink} href="#" onClick={(e) => e.preventDefault()}>
                    Lihat detail <IconArrowRight className={styles.iconInline} />
                  </a>
                </div>
              </div>
            </article>

            {/* Mini books row */}
            <div className={styles.miniGrid} data-reveal style={{ "--d": "160ms" }}>
              {miniBooks.map((b) => (
                <article key={b.id} className={styles.miniCard} tabIndex={0}>
                  <div className={styles.miniCoverWrap}>
                    <img src={b.cover} alt={b.title} className={styles.miniCover} loading="lazy" />
                  </div>
                  <div className={styles.miniText}>
                    <div className={styles.miniTitle}>{b.title}</div>
                    <div className={styles.miniPrice}>{b.price}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Artikel ===== */}
        <section className={styles.section} aria-labelledby="artikel">
          <div className={styles.sectionHead} data-reveal style={{ "--d": "90ms" }}>
            <div className={styles.sectionTitleWrap}>
              <div className={styles.flag} aria-hidden="true">
                <span className={styles.flagBlue} />
                <span className={styles.flagGold} />
                <span className={styles.flagGray} />
              </div>
              <div>
                <h2 id="artikel" className={styles.sectionTitleAlt}>
                  Artikel
                </h2>
                <p className={styles.sectionSubtitle}>Artikel yang ditulis Hinca</p>
              </div>
            </div>
          </div>

          <div className={styles.articleGrid}>
            {articles.map((a, idx) => (
              <article
                key={a.id}
                className={styles.articleCard}
                data-reveal
                style={{ "--d": `${120 + idx * 55}ms` }}
              >
                <h3 className={styles.articleTitle}>{a.title}</h3>

                <div className={styles.articleMeta}>
                  <span className={styles.metaIcon}>
                    <IconCalendar />
                  </span>
                  <span className={styles.metaText}>
                    {a.date} <span className={styles.metaMuted}>| Categories:</span>{" "}
                    <span className={styles.metaPill}>{a.category}</span>
                  </span>
                </div>

                <div className={styles.articleActions}>
                  <a className={styles.readMore} href={a.href} onClick={(e) => e.preventDefault()}>
                    Lihat selengkapnya <IconArrowRight className={styles.iconInlineGold} />
                  </a>

                  <button
                    className={styles.dlBtn}
                    type="button"
                    disabled={!a.downloadable}
                    title={a.downloadable ? "Download dokumen" : "Tidak ada dokumen"}
                    onClick={() => {
                      if (!a.downloadable) return;
                      window?.alert?.("Aksi: Download dokumen (hubungkan ke file asli).");
                    }}
                  >
                    <IconDownload />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className={styles.pagination} data-reveal style={{ "--d": "120ms" }}>
            <button
              type="button"
              className={styles.pageBtn}
              onClick={() => setPage(1)}
              disabled={page === 1}
            >
              1
            </button>

            {totalPages >= 2 && (
              <button
                type="button"
                className={styles.pageBtn}
                onClick={() => setPage(2)}
                disabled={page === 2}
              >
                2
              </button>
            )}

            <button
              type="button"
              className={styles.nextBtn}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
            >
              Next
            </button>
          </div>
        </section>

        {/* ===== Opini ===== */}
        <section className={styles.section} aria-labelledby="opini">
          <div className={styles.sectionHead} data-reveal style={{ "--d": "90ms" }}>
            <div className={styles.sectionTitleWrap}>
              <div className={styles.flag} aria-hidden="true">
                <span className={styles.flagBlue} />
                <span className={styles.flagGold} />
                <span className={styles.flagGray} />
              </div>
              <div>
                <h2 id="opini" className={styles.sectionTitleAlt}>
                  Opini
                </h2>
                <p className={styles.sectionSubtitle}>Opini yang ditulis Hinca</p>
              </div>
            </div>
          </div>

          <article className={styles.quoteCard} data-reveal style={{ "--d": "130ms" }}>
            <p className={styles.quoteText}>{opiniQuote}</p>
          </article>
        </section>
      </main>

      {/* Bottom wave */}
      <BottomWaves />
    </div>
  );
}
