import React from "react";
import { motion } from "framer-motion";
import styles from "../Aspirasi.module.css";
import HeroWave from "../../../components/Reuseable/HeroWave/HeroWave";

export default function AspirasiHeroSection() {
  return (
    <section className={styles.AspirasiHero}>
      {/* Animasi Wave Background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ duration: 1.2 }}
      >
        <HeroWave
          className={styles.AspirasiHeroWave}
          height="600px"
          rotate={180}
          top={-79}
          opacity={0.85}
        />
      </motion.div>

      <div className={styles.AspirasiHeroInner}>
        {/* Badge: Muncul dari atas ke bawah */}
        <motion.div 
          className={styles.AspirasiHeroBadge} 
          aria-hidden="true"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Aspirasi & Pengaduan
        </motion.div>

        {/* Title: Muncul dengan efek reveal ke atas */}
        <motion.h1 
          className={styles.AspirasiHeroTitle}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        >
          Suarakan{" "}
          <motion.span
            initial={{ color: "#fff" }}
            animate={{ color: "#ffd700" }} // Sorotan warna emas pada kata ASPIRASI
            transition={{ delay: 1.2, duration: 1 }}
          >
            ASPIRASI
          </motion.span>{" "}
          mu
        </motion.h1>
      </div>
    </section>
  );
}