import React from "react";
import { motion, AnimatePresence } from "framer-motion";

// Varians untuk Container (Daftar Berita)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Muncul satu-satu dengan jeda 0.15 detik
    }
  }
};

// Varians untuk Tiap Item Berita
const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" } 
  }
};

export default function KegiatanBerita({
  styles,
  tab,
  setTab,
  visibleNews,
  openNewsId,
  setOpenNewsId,
  canLoadMore,
  onLoadMore,
}) {
  return (
    <section className={styles.sectionNews}>
      {/* Header Section */}
      <motion.div 
        className={styles.sectionHead}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className={styles.flag} aria-hidden="true">
          <span className={styles.flagBlue} />
          <span className={styles.flagGold} />
          <span className={styles.flagGray} />
        </div>
        <div className={styles.sectionHeadText}>
          <h2 className={styles.sectionTitleAlt}>Berita &amp; Update</h2>
          <div className={styles.sectionHint}>Klik kartu untuk melihat detail berita.</div>
        </div>
      </motion.div>

      {/* Tabs Filter */}
      <div className={styles.tabs}>
        {["All", "Opini", "Rapat", "Wawancara", "Dapil"].map((t) => (
          <button 
            key={t} 
            className={[styles.tabBtn, tab === t ? styles.tabActive : ""].join(" ")} 
            onClick={() => setTab(t)} 
            type="button"
          >
            {t}
          </button>
        ))}
      </div>

      <div className={styles.newsScroller} role="region" aria-label="Daftar berita">
        {/* KEY pada motion.div ini sangat penting agar saat tab berubah, animasi di-reset */}
        <motion.div 
          key={tab} 
          className={styles.newsList}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {visibleNews.map((n) => {
            const isOpen = openNewsId === n.id;
            return (
              <motion.article 
                layout // Menghaluskan perpindahan posisi saat filter berubah
                key={n.id} 
                variants={itemVariants}
                className={[styles.newsCard, isOpen ? styles.newsOpen : ""].join(" ")}
                whileHover={{ y: -5 }}
              >
                <button
                  type="button"
                  className={styles.newsToggle}
                  onClick={() => setOpenNewsId((p) => (p === n.id ? null : n.id))}
                  aria-expanded={isOpen}
                >
                  <div className={styles.newsLeft}>
                    <div className={styles.newsImage} style={{ backgroundImage: `url(${n.image})` }} aria-hidden="true" />
                  </div>

                  <div className={styles.newsBody}>
                    <div className={styles.newsTopRow}>
                      <div className={styles.newsTag}>{n.tag}</div>
                      <div className={styles.newsDate}>📅 {n.date}</div>
                    </div>

                    <h3 className={styles.newsTitle}>{n.title}</h3>

                    <div className={styles.newsHintRow}>
                      <span className={styles.newsHint}>{isOpen ? "Tutup detail" : "Buka detail"}</span>
                      <motion.span 
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        className={styles.newsChevron}
                      >
                        ▾
                      </motion.span>
                    </div>
                  </div>
                </button>

                {/* Animasi Expand Detail */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className={styles.newsRollInner}>
                        <p className={styles.newsExcerpt}>{n.excerpt}</p>
                        <div className={styles.newsActions}>
                          <button className={styles.newsBtnGhost} type="button">Lihat Selengkapnya</button>
                          <button className={styles.newsBtn} type="button">Bagikan</button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Load More Button */}
        <motion.div 
          className={styles.newsFooterBar}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          {canLoadMore ? (
            <button className={styles.loadMoreBtn} type="button" onClick={onLoadMore}>
              Muat lebih banyak
            </button>
          ) : (
            <div className={styles.newsEnd}>Semua berita sudah ditampilkan.</div>
          )}
        </motion.div>
      </div>
    </section>
  );
}