import React, { useRef } from "react";
import styles from "../Home.module.css";

export default function NewsSection({ sectionRefs, isVisible, newsTabs, activeTab, setActiveTab }) {
  const scrollRef = useRef(null);

  // Fungsi untuk menggeser secara manual via tombol
  const scroll = (direction) => {
    const { current } = scrollRef;
    const scrollAmount = 350; // Jarak geser sekali klik
    if (direction === "left") {
      current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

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
        {/* Header - Tetap Sesuai Code Asli Anda */}
        <div className={styles.newsHeader}>
          <div>
            <div className={styles.decorationBoxes}>
              <span className={`${styles.decorationBox} ${styles.decorationBoxBlue} ${styles.animationDecoBox}`} />
              <span className={`${styles.decorationBox} ${styles.decorationBoxYellow} ${styles.animationDecoBox}`} />
              <span className={`${styles.decorationBox} ${styles.decorationBoxGray} ${styles.animationDecoBox}`} />
            </div>
            <h2 className={styles.titleNews}>Berita Terkini</h2>
            <div className={styles.titleUnderline} />
          </div>

          <div className={styles.newsTabs}>
            {newsTabs.map((tab) => (
              <div
                key={tab}
                className={`${styles.newsTab} ${activeTab === tab ? styles.tabActive : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </div>
            ))}
          </div>
        </div>

        {/* Featured News */}
        <div className={`${styles.featuredNewsCard} ${styles.cardHoverLift}`}>
          <div className={styles.featuredNewsImage}>
            <img src="/images/hero-hinca-bg.jpeg" alt="Berita Utama" className={styles.newsImage} />
          </div>
          <div className={styles.featuredNewsContent}>
            <div className={styles.newsTag}>Opini</div>
            <h3 className={styles.newsTitleLarge}>Makanan Hinca Selama kunjungan di Asahan dan sekitarnya</h3>
            <div className={styles.newsDate}><span>📅</span> 15 Desember 2025</div>
          </div>
        </div>

        {/* --- FITUR GESER (SLIDER) --- */}
        <div className={styles.sliderWrapper}>
          {/* Tombol Navigasi (Hanya muncul di Desktop) */}
          <button className={styles.navBtnLeft} onClick={() => scroll("left")}>&#10094;</button>
          <button className={styles.navBtnRight} onClick={() => scroll("right")}>&#10095;</button>

          <div className={styles.newsGridScroll} ref={scrollRef}>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className={`${styles.newsCard} ${styles.cardHoverLift}`}>
                <div className={styles.newsCardImage}>
                  <img src="/images/hero-hinca-bg.jpeg" alt="Berita" className={styles.newsImage} />
                </div>
                <div className={styles.newsCardContent}>
                  <div>
                    <div className={styles.newsTag}>Opini</div>
                    <h4 className={styles.newsTitleSmall}>Berita Ke-{n}: Makanan Hinca di Asahan</h4>
                  </div>
                  <div className={styles.newsDate}><span>📅</span> 15 Desember 2025</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}