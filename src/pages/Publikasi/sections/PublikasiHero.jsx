// src/pages/Publikasi/sections/PublikasiHero.jsx
import React from "react";
import { motion } from "framer-motion";

// PAKAI CSS KEGIATAN (kelasnya: hero, svgWrapper, heroInner, heroGlow, dll)
import styles from "../../KegiatanDPR/KegiatanDPR.module.css"; 
// ^ sesuaikan path kalau folder kamu beda.
//   Kalau publikasi & kegiatan sejajar di /pages, biasanya:
//   "../KegiatanDPR/KegiatanDPR.module.css"

import HeroWave from "../../../components/Reuseable/HeroWave/HeroWave";

export function PublikasiHero() {
  return (
    <header className={styles.hero}>
      {/* Wave Background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ duration: 1.2 }}
      >
        <HeroWave
          className={styles.svgWrapper}
          height="600px"
          rotate={180}
          top={-95}
          opacity={0.85}
        />
      </motion.div>

      {/* Content */}
      <div className={styles.heroInner}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className={styles.heroBadge}
        >
          PUBLIKASI • BUKU • TORSA POLITIK • VIDEO
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.94, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={styles.heroTitle}
        >
          Publikasi <span>Resmi</span>
        </motion.h1>
      </div>

      {/* Glow */}
      <div className={styles.heroGlow} aria-hidden="true" />
    </header>
  );
}
