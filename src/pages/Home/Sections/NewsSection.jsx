import React, { useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import styles from "../Home.module.css";

export default function NewsSection({ sectionRefs, isVisible, newsTabs, activeTab, setActiveTab }) {
  const scrollRef = useRef(null);

  // Fungsi untuk menggeser secara manual via tombol
  const scroll = (direction) => {
    const { current } = scrollRef;
    const scrollAmount = 350; // Jarak geser sekali klik
    if (!current) return;

    if (direction === "left") {
      current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // ✅ Data sneakpeek (sementara pakai mock seperti gaya file kamu)
  // Nanti kalau sudah ada API, tinggal ganti list ini dari fetch.
  const items = useMemo(
    () => [
      // ARTIKEL
      {
        id: "art-1",
        type: "Artikel",
        tag: "Torsa Politik",
        title: "Opini: Supremasi Hukum dan Kepastian bagi Warga",
        date: "31 Januari 2026",
        image: "/images/hero-hinca-bg.jpeg",
        to: "/publikasi#torsa-politik",
      },
      {
        id: "art-2",
        type: "Artikel",
        tag: "Torsa Politik",
        title: "Catatan Legislasi: Menguatkan Integritas Institusi",
        date: "28 Januari 2026",
        image: "/images/hero-hinca-bg.jpeg",
        to: "/publikasi#torsa-politik",
      },

      // VIDEO TORSA
      {
        id: "vt-1",
        type: "Video Torsa",
        tag: "Video Opini",
        title: "Pernyataan: Isu Hukum Terkini dan Arah Reformasi",
        date: "29 Januari 2026",
        image: "/images/hero-hinca-bg.jpeg",
        to: "/publikasi#video-torso",
      },
      {
        id: "vt-2",
        type: "Video Torsa",
        tag: "Video Opini",
        title: "Transparansi & Akuntabilitas dalam Penegakan Hukum",
        date: "25 Januari 2026",
        image: "/images/hero-hinca-bg.jpeg",
        to: "/publikasi#video-torso",
      },

      // SIBUKKA
      {
        id: "sb-1",
        type: "Sibukka",
        tag: "Sibukka Pikkiran",
        title: "Episode: Membaca Situasi Politik dari Perspektif Hukum",
        date: "26 Januari 2026",
        image: "/images/hero-hinca-bg.jpeg",
        to: "/publikasi#sibukka",
      },
      {
        id: "sb-2",
        type: "Sibukka",
        tag: "Sibukka Pikkiran",
        title: "Episode: Demokrasi, Rule of Law, dan Aspirasi Publik",
        date: "20 Januari 2026",
        image: "/images/hero-hinca-bg.jpeg",
        to: "/publikasi#sibukka",
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    if (!activeTab || activeTab === "All") return items;
    return items.filter((x) => x.type === activeTab);
  }, [items, activeTab]);

  const featured = filtered[0] || items[0];
  const list = (filtered.length > 1 ? filtered.slice(1) : items.slice(1));

  return (
    <section
      id="news"
      ref={(el) => (sectionRefs.current.news = el)}
      className={[
        styles.homesection,
        styles.sectionNews,
        isVisible.news ? styles.sectionVisible : "",
      ].join(" ")}
    >
      <div className={`${styles.newsContainer} ${styles.luxFadeUp}`}>
        {/* Header - tetap gaya kamu */}
        <div className={styles.newsHeader}>
          <div>
            <div className={styles.decorationBoxes}>
              <span className={`${styles.decorationBox} ${styles.decorationBoxBlue} ${styles.animationDecoBox}`} />
              <span className={`${styles.decorationBox} ${styles.decorationBoxYellow} ${styles.animationDecoBox}`} />
              <span className={`${styles.decorationBox} ${styles.decorationBoxGray} ${styles.animationDecoBox}`} />
            </div>

            {/* ✅ ganti judul */}
            <h2 className={styles.titleNews}>Torsa Politik</h2>
            <div className={styles.titleUnderline} />
          </div>

          {/* <div className={styles.newsTabs}>
            {newsTabs.map((tab) => (
              <div
                key={tab}
                className={`${styles.newsTab} ${activeTab === tab ? styles.tabActive : ""}`}
                onClick={() => setActiveTab(tab)}
                role="button"
                tabIndex={0}
              >
                {tab}
              </div>
            ))}
          </div> */}
        </div>

        {/* ✅ Featured Sneakpeek (klik -> Publikasi + hash section) */}
        {featured && (
          <Link to={featured.to} className={`${styles.featuredNewsCard} ${styles.cardHoverLift}`}>
            <div className={styles.featuredNewsImage}>
              <img src={featured.image} alt={featured.title} className={styles.newsImage} />
            </div>
            <div className={styles.featuredNewsContent}>
              <div className={styles.newsTag}>{featured.tag}</div>
              <h3 className={styles.newsTitleLarge}>{featured.title}</h3>
              <div className={styles.newsDate}>
                <span>📅</span> {featured.date}
              </div>
            </div>
          </Link>
        )}

        {/* --- FITUR GESER (SLIDER) --- */}
        <div className={styles.sliderWrapper}>
          <button className={styles.navBtnLeft} onClick={() => scroll("left")} aria-label="Geser kiri">
            &#10094;
          </button>
          <button className={styles.navBtnRight} onClick={() => scroll("right")} aria-label="Geser kanan">
            &#10095;
          </button>

          <div className={styles.newsGridScroll} ref={scrollRef}>
            {list.map((n) => (
              <Link key={n.id} to={n.to} className={`${styles.newsCard} ${styles.cardHoverLift}`}>
                <div className={styles.newsCardImage}>
                  <img src={n.image} alt={n.title} className={styles.newsImage} />
                </div>
                <div className={styles.newsCardContent}>
                  <div>
                    <div className={styles.newsTag}>{n.tag}</div>
                    <h4 className={styles.newsTitleSmall}>{n.title}</h4>
                  </div>
                  <div className={styles.newsDate}>
                    <span>📅</span> {n.date}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
