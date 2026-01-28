// src/pages/Publikasi.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./Publikasi.module.css";
import HeroWave from "../../components/Reuseable/HeroWave/HeroWave";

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


/* Bottom wave section (sudah ada di file kamu, dipertahankan) */
function BottomWaves() {
  return (
    <div className={styles.bottomWaves} aria-hidden="true">
      <svg width="100%" height="auto" padding-bottom="0px" viewBox="0 0 1440 572" opacity="80%" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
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
  );
}

export default function Publikasi() {
  const pageRef = useRevealOnScroll({ threshold: 0.14 });

  // Mock Books
  const books = useMemo(
    () => [
      {
        id: "b1",
        title: "Menjaga Nadi Negara",
        price: "Rp. 150.000",
        cover: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=900&auto=format&fit=crop&q=60",
      },
      {
        id: "b2",
        title: "SAVE KPK",
        price: "Rp. 150.000",
        cover: "https://images.unsplash.com/photo-1455885666463-6d4b9181c8d0?w=700&auto=format&fit=crop&q=60",
      },
      {
        id: "b3",
        title: "SAWIT DICURI NARKOBA DICARI",
        price: "Rp. 150.000",
        cover: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=700&auto=format&fit=crop&q=60",
      },
      {
        id: "b4",
        title: "KEADILAN BELUM TERKUBUR",
        price: "Rp. 150.000",
        cover: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=700&auto=format&fit=crop&q=60",
      },
      {
        id: "b5",
        title: "#14 TEROBOSAN",
        price: "Rp. 150.000",
        cover: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=700&auto=format&fit=crop&q=60",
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
        {/* ✅ sekarang pakai 2 svgwrap (atas + bawah) */}
        <HeroWave height="560px" rotate={180} top={-40} opacity={0.85} />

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
                      Buku ini membahas pandangan, pengalaman, serta refleksi kebijakan publik yang
                      berangkat dari kerja-kerja advokasi dan penguatan institusi. (Mock sinopsis —
                      ganti sesuai konten asli.)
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

      {/* Bottom wave section bawah halaman (tetap) */}
      <BottomWaves />
    </div>
  );
}
