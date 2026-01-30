// src/pages/Publikasi/sections/PublikasiHero.jsx
import React from "react";
import { motion } from "framer-motion";

import styles from "../Publikasi.module.css";
import HeroWave from "../../../components/Reuseable/HeroWave/HeroWave";

import { heroWrap, heroStagger, fadeUp } from "../ui/PublikasiMotion";

export function PublikasiHero() {
  return (
    <motion.section
      className={styles.PublikasiHero}
      variants={heroWrap}
      initial="hidden"
      animate="show"
    >
      {/* Wave: samakan dengan Aspirasi */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ duration: 1.2 }}
      >
        <HeroWave
          className={styles.PublikasiHeroWave}
          height="600px"
          rotate={180}
          top={-79}
          opacity={0.85}
        />
      </motion.div>

      <div className={styles.PublikasiHeroGlow} aria-hidden="true" />

      <motion.div
        className={styles.PublikasiHeroInner}
        variants={heroStagger}
        initial="hidden"
        animate="show"
      >
        <motion.span className={styles.PublikasiHeroBadge} variants={fadeUp}>
          PUBLIKASI
        </motion.span>

        <motion.h1 className={styles.PublikasiHeroTitle} variants={fadeUp}>
          Publikasi <span>Resmi</span>
        </motion.h1>
      </motion.div>
    </motion.section>
  );
}
