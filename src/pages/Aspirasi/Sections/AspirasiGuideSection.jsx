import React from "react";
import { motion } from "framer-motion";
import styles from "../Aspirasi.module.css";

export default function AspirasiGuideSection() {
  const steps = [
    {
      t: "Isi data & pilih mitra kerja",
      d: "Lengkapi nomor telepon, identitas, alamat, lalu pilih kategori mitra kerja agar cepat dipetakan.",
    },
    {
      t: "Jelaskan inti masalah",
      d: "Tulis kronologi singkat + lokasi + dampak. Lampirkan bukti jika ada.",
    },
    {
      t: "Verifikasi & tindak lanjut",
      d: "Tim melakukan verifikasi. Jika valid, masuk antrian tindak lanjut sesuai kewenangan.",
    },
  ];

  // Varians untuk Container Utama
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3, // Jeda antar step muncul
        delayChildren: 0.2,
      },
    },
  };

  // Varians untuk Tiap Item Step
  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 0.5, ease: "easeOut" } 
    },
  };

  return (
    <section className={styles.AspirasiGuideSection}>
      <div className={styles.AspirasiTopGrid}>
        {/* Animasi Card Utama saat muncul di layar */}
        <motion.div 
          className={styles.AspirasiGuideCard}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.AspirasiSectionHead}>
            <div className={styles.AspirasiHeadBars} aria-hidden="true">
              <motion.span 
                className={styles.AspirasiBarBlue} 
                initial={{ width: 0 }} 
                whileInView={{ width: "100%" }} 
                transition={{ duration: 0.8 }}
              />
              <motion.span 
                className={styles.AspirasiBarYellow} 
                initial={{ width: 0 }} 
                whileInView={{ width: "100%" }} 
                transition={{ duration: 0.8, delay: 0.1 }}
              />
              <motion.span 
                className={styles.AspirasiBarGray} 
                initial={{ width: 0 }} 
                whileInView={{ width: "100%" }} 
                transition={{ duration: 0.8, delay: 0.2 }}
              />
            </div>
            <h2 className={styles.AspirasiSectionTitle}>Panduan Pengajuan</h2>
          </div>

          <motion.div 
            className={styles.AspirasiSteps}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {steps.map((s, i) => (
              <motion.div 
                key={s.t} 
                className={styles.AspirasiStepItem}
                variants={itemVariants}
              >
                {/* Animasi angka berdenyut halus */}
                <motion.div 
                  className={styles.AspirasiStepNo}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {i + 1}
                </motion.div>
                
                <div className={styles.AspirasiStepBody}>
                  <div className={styles.AspirasiStepTitle}>{s.t}</div>
                  <div className={styles.AspirasiStepDesc}>{s.d}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className={styles.AspirasiNoticeRow}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <motion.div 
              className={styles.AspirasiNoticeIcon} 
              aria-hidden="true"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2, repeatDelay: 3 }}
            >
              !
            </motion.div>
            <div className={styles.AspirasiNoticeText}>Gunakan bahasa sopan dan jelas.</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}