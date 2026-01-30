// src/pages/Publikasi/sections/PublikasiSectionHead.jsx
import React from "react";
import { motion } from "framer-motion";

import styles from "../Publikasi.module.css";
import { fadeUp } from "../ui/PublikasiMotion";
import { IconArrow } from "../ui/PublikasiIcons";

export function PublikasiSectionHead({ tab }) {
  return (
    <motion.div
      className={styles.PublikasiSectionHead}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className={styles.PublikasiSectionTitleWrap}>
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
        
        <div>
          <h2 className={styles.PublikasiSectionTitle}>
            {tab === "buku" ? "Buku" : tab === "artikel" ? "Torsa Politik" : "Sibukka Pikkiran"}
          </h2>
          <p className={styles.PublikasiSectionSubtitle}>
            {tab === "buku"
              ? "Buku yang ditulis dan dipublikasikan"
              : tab === "artikel"
              ? "-"
              : "-"}
          </p>
        </div>
      </div>

      {tab === "buku" && (
        <button
          className={styles.PublikasiCtaButton}
          type="button"
          onClick={() => window?.alert?.("Aksi: Pesan Sekarang (hubungkan ke WhatsApp / marketplace).")}
          aria-label="Pesan sekarang buku"
        >
          Pesan Sekarang
          <span className={styles.PublikasiCtaIcon} aria-hidden="true">
            <IconArrow />
          </span>
        </button>
      )}
    </motion.div>
  );
}
