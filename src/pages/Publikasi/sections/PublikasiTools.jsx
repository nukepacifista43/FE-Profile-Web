// src/pages/Publikasi/sections/PublikasiTools.jsx
import React from "react";
import { motion } from "framer-motion";

import styles from "../Publikasi.module.css";
import { fadeUp } from "../ui/PublikasiMotion";

/**
 * Tools: Pencarian + Stats (tabs dipindah ke bawah section Buku)
 */
export function PublikasiTools({ query, setQuery, counts }) {
  return (
    <section className={styles.PublikasiToolsSection}>
      <motion.div
        className={styles.PublikasiToolsInner}
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className={styles.PublikasiToolsTop}>
          <div className={styles.PublikasiSearchWrap}>
            <input
              className={styles.PublikasiSearchInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari judul / kata kunci..."
              aria-label="Cari publikasi"
            />

            {query?.length > 0 && (
              <button
                className={styles.PublikasiClearBtn}
                onClick={() => setQuery("")}
                type="button"
                aria-label="Hapus pencarian"
              >
                ×
              </button>
            )}
          </div>
        </div>

        <div className={styles.PublikasiToolsStats}>
          <div className={styles.PublikasiStatCard}>
            <div className={styles.PublikasiStatNum}>{counts?.buku ?? 0}</div>
            <div className={styles.PublikasiStatLabel}>Buku</div>
          </div>
          <div className={styles.PublikasiStatCard}>
            <div className={styles.PublikasiStatNum}>{counts?.artikel ?? 0}</div>
            <div className={styles.PublikasiStatLabel}>Artikel</div>
          </div>
          <div className={styles.PublikasiStatCard}>
            <div className={styles.PublikasiStatNum}>{counts?.dokumen ?? 0}</div>
            <div className={styles.PublikasiStatLabel}>Dokumen</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
