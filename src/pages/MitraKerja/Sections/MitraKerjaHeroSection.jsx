import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion"; // Tambahkan ini
import styles from "../MitraKerja.module.css";
import HeroWave from "../../../components/Reuseable/HeroWave/HeroWave";

export default function MitraKerjaHeroSection() {
  return (
    <section className={styles.MitraKerjaHero}>
      <HeroWave
        className={styles.MitraKerjaHeroWave}
        height="600px"
        rotate={180}
        top={-79}
        opacity={0.85}
      />

      <div className={styles.MitraKerjaHeroInner}>
        {/* Tombol kembali muncul perlahan dari arah kiri */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={styles.MitraKerjaHeroTopRow}
        >
          <Link to="/aspirasi" className={styles.MitraKerjaBackBtn}>
            ← Kembali ke Aspirasi
          </Link>
        </motion.div>

        {/* Judul utama muncul dengan efek slide up agar terlihat prestisius */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className={styles.MitraKerjaHeroTitle}
        >
          Daftar <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            MITRA KERJA
          </motion.span>
        </motion.h1>
      </div>
    </section>
  );
}