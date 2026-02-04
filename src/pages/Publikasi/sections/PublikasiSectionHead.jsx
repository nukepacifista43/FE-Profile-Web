// src/pages/Publikasi/sections/PublikasiSectionHead.jsx
import React from "react";
import { motion } from "framer-motion";

import styles from "../Publikasi.module.css";
import { fadeUp } from "../ui/PublikasiMotion";
import { IconArrow } from "../ui/PublikasiIcons";

/**
 * Section head Publikasi.
 *
 * tab yang didukung:
 * - "buku"
 * - "torsa" | "artikel" | "torso" (alias)
 */
export function PublikasiSectionHead({ tab = "buku" }) {
  const normalized = String(tab || "").toLowerCase();

  const isBuku = normalized === "buku";
  const isTorsa =
    normalized === "torsa" || normalized === "artikel" ;

  const title = isBuku ? "Buku" : isTorsa ? "Torsa Politik" : "Publikasi";
  const subtitle = isBuku
    ? "Buku yang ditulis dan dipublikasikan"
    : isTorsa
    ? "Kumpulan opini, refleksi, dan gagasan Hinca."
    : "";

  return (
    <motion.div
      className={styles.PublikasiSectionHead}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className={styles.PublikasiSectionTitleWrap}>
        <div className={styles.decorationBoxes} aria-hidden="true">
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
          <h2 className={styles.PublikasiSectionTitle}>{title}</h2>
          {subtitle ? (
            <p className={styles.PublikasiSectionSubtitle}>{subtitle}</p>
          ) : null}
        </div>
      </div>

      {isBuku && (
        <button
          className={styles.PublikasiCtaButton}
          type="button"
          onClick={() =>
            window?.alert?.(
              "Aksi: Pesan Sekarang (hubungkan ke WhatsApp / marketplace)."
            )
          }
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
