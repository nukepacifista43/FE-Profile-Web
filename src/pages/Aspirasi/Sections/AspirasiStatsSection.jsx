import React from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import styles from "../Aspirasi.module.css";

// Komponen Helper untuk animasi angka menghitung naik
const Counter = ({ value }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value);
      const duration = 1.5; // durasi dalam detik
      let startTime = null;

      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        setCount(Math.floor(progress * (end - start) + start));
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, value]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};

export default function AspirasiStatsSection() {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    },
  };

  return (
    <section className={styles.AspirasiStatsSection}>
      <motion.div 
        className={styles.AspirasiStatsContainer}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className={styles.AspirasiStatsGrid}>
          {/* Item 1: Static Number (Non-Clickable) */}
          <motion.div className={styles.AspirasiStatItem} variants={itemVariants}>
            <div className={styles.AspirasiStatTitle}>TOTAL ASPIRASI</div>
            <div className={styles.AspirasiStatNumber}>
              <Counter value="1200" />
            </div>
            <div className={styles.AspirasiStatSubtitle}>Masuk & terverifikasi</div>
          </motion.div>

          {/* Item 2: Link */}
          <Link
            to="/aspirasi/rumah-aspirasi"
            className={styles.AspirasiStatLink}
            aria-label="Buka halaman Rumah Aspirasi Hinca"
          >
            <motion.div 
              className={`${styles.AspirasiStatItem} ${styles.AspirasiStatItemClickable}`}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.98 }}
            >
              <div className={styles.AspirasiStatTitle}>RUMAH ASPIRASI HINCA</div>
              <div className={styles.AspirasiStatNumber}>
                <Counter value="10" />
              </div>
              <div className={styles.AspirasiStatSubtitle}>
                <h2>Lokasi</h2>
                <p>Lihat selengkapnya</p>
              </div>
            </motion.div>
          </Link>

          {/* Item 3: Link */}
          <Link
            to="/mitrakerja/mitra-kerja"
            className={styles.AspirasiStatLink}
            aria-label="Buka halaman Mitra Kerja Dapil Sumut 3"
          >
            <motion.div 
              className={`${styles.AspirasiStatItem} ${styles.AspirasiStatItemClickable}`}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.98 }}
            >
              <div className={styles.AspirasiStatTitle}>MITRA KERJA DAPIL SUMUT 3</div>
              <div className={styles.AspirasiStatNumber}>
                <Counter value="7" />
              </div>
              <div className={styles.AspirasiStatSubtitle}>
                <h2>Instansi</h2>
                <p>Lihat selengkapnya</p>
              </div>

            </motion.div>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}