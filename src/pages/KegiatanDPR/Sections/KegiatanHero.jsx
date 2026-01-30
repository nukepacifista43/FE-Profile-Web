import React from "react";
import { motion } from "framer-motion";
export default function KegiatanHero({
  styles,
  HeroWave,
  selectedDateLabel,
  selectedISO,
  eventMap,
  onScrollToAgenda,
}) {
  const todayCount = (eventMap.get(selectedISO) || []).length;

  return (
    <header className={styles.hero}>
      {/* Wave Background dengan Fade In */}
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 0.85 }} 
        transition={{ duration: 1.5 }}
      >
        <HeroWave
          className={styles.svgWrapper}
          height="560px"
          rotate={180}
          top={-80}
          opacity={0.85}
        />
      </motion.div>
      <div className={styles.heroInner}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={styles.heroBadge}
        >
          Agenda • Rapat • Sidang • Kunjungan
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={styles.heroTitle}
        >
          Kegiatan <span>DPR</span>
        </motion.h1>

        {/* <div className={styles.heroQuick} data-anim="fadeUp">
          <div className={styles.heroQuickItem}>
            <div className={styles.heroQuickLabel}>Tanggal dipilih</div>
            <div className={styles.heroQuickValue}>{selectedDateLabel}</div>
          </div>

          <div className={styles.heroQuickDivider} />

          <div className={styles.heroQuickItem}>
            <div className={styles.heroQuickLabel}>Agenda hari ini</div>
            <div className={styles.heroQuickValue}>{todayCount}</div>
          </div>

          <div className={styles.heroQuickDivider} />

          <button type="button" className={styles.heroQuickCta} onClick={onScrollToAgenda}>
            Lihat Agenda ↓
          </button>
        </div> */}
      </div>

      <div className={styles.heroGlow} aria-hidden="true" />
    </header>
  );
}
