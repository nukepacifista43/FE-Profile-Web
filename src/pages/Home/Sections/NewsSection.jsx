// src/pages/Home/Sections/NewsSection.jsx
import React from "react";
import styles from "../Home.module.css";

export default function NewsSection({ sectionRefs, isVisible, newsTabs, activeTab, setActiveTab }) {
  return (
    <section
      id="news"
      ref={(el) => (sectionRefs.current.news = el)}
      className={[
        styles.section,
        styles.sectionNews,
        styles.sectionContainer,
        isVisible.news ? styles.sectionVisible : "",
      ].join(" ")}
    >
      <div className={styles.newsContainer}>
        <div className={styles.newsHeader}>
          <div>
            <div className={styles.decorationBoxes}>
              <span
                className={`${styles.decorationBox} ${styles.decorationBoxBlue} ${styles.animationDecoBox}`}
              />
              <span
                className={`${styles.decorationBox} ${styles.decorationBoxYellow} ${styles.animationDecoBox}`}
              />
              <span
                className={`${styles.decorationBox} ${styles.decorationBoxGray} ${styles.animationDecoBox}`}
              />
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

        <div className={`${styles.featuredNewsCard} ${styles.cardHoverLift}`}>
          <div className={styles.featuredNewsImage}>
            <img src="/images/hero-hinca-bg.jpeg" alt="Berita Utama" className={styles.newsImage} />
          </div>

          <div className={styles.featuredNewsContent}>
            <div className={styles.newsTag}>Opini</div>
            <h3 className={styles.newsTitleLarge}>Makanan Hinca Selama kunjungan di Asahan dan sekitarnya</h3>
            <div className={styles.newsDate}>
              <span>📅</span> 15 Desember 2025
            </div>
          </div>
        </div>

        <div className={styles.newsGrid}>
          {[1, 2, 3].map((n) => (
            <div key={n} className={`${styles.newsCard} ${styles.cardHoverLift}`}>
              <div className={styles.newsCardImage}>
                <img src="/images/hero-hinca-bg.jpeg" alt="Berita" className={styles.newsImage} />
              </div>

              <div className={styles.newsCardContent}>
                <div>
                  <div className={styles.newsTag}>Opini</div>
                  <h4 className={styles.newsTitleSmall}>Makanan Hinca Selama kunjungan di Asahan dan sekitarnya</h4>
                </div>

                <div className={styles.newsDate}>
                  <span>📅</span> 15 Desember 2025
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
