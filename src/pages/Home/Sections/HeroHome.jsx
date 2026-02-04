import React from "react";
import { motion } from "framer-motion";
import styles from "../Home.module.css";
import UpdateHomeSection from "./UpdateHomeSection";

export default function HeroHome() {
  return (
    <section className={`${styles.homesection} ${styles.heroSection}`}>
      <div className={styles.heroContainer}>
        {/* Efek: Foto muncul dengan zoom-out halus */}
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src="/images/hero-hinca-bg.jpeg"
          alt="Hinca Pandjaitan"
          className={`${styles.heroImage} ${styles.imageHeroMain} fade-in`}
        />
      </div>

      <div className={styles.heroSvgWrapper}>
        {/* Efek: SVG Wave muncul perlahan dari bawah */}
        <motion.svg
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          width="100%"
          height="auto"
          viewBox="0 0 1440 572"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 15L218.961 214.921C241.36 235.372 268.117 250.461 297.208 259.046L674.275 370.318C712.236 381.52 752.669 381.207 790.452 369.418L1140.6 260.167C1170.45 250.852 1197.7 234.667 1220.17 212.91L1440 0V447H0V15Z"
            fill="#5078B1"
          />
          <path
            d="M0 156.389C0 134.117 26.1748 122.154 43.0152 136.73L214.949 285.539C217.621 287.853 220.738 289.597 224.108 290.665L669.292 431.781C709.715 444.595 753.165 444.228 793.366 430.735L1210.39 290.762C1213.76 289.63 1216.86 287.818 1219.51 285.439L1396.61 126.053C1413.34 110.995 1440 122.869 1440 145.379V454.359C1440 467.764 1429.81 478.971 1416.47 480.242L733.927 545.269C732.313 545.423 730.687 545.425 729.072 545.276L23.611 480.179C10.2341 478.944 0 467.723 0 454.289V156.389Z"
            fill="#B8D3EA"
          />
        </motion.svg>
      </div>

      {/* ✅ Floating Update Overlay (TIDAK mengubah hero image / anim) */}
      <div className={styles.HomeHeroUpdateFloat}>
        <UpdateHomeSection variant="hero" />
      </div>
    </section>
  );
}
