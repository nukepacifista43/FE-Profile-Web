import React from "react";
import { motion } from "framer-motion";
import styles from "../Profil.module.css";

export default function ProfilHero() {
  // Varians untuk teks (muncul dari kiri ke kanan)
  const textVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.3 + i * 0.2,
        duration: 0.8,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section className={styles.profilHeroSection}>
      <div className={styles.profilHeroInner}>
        {/* Foto Profil dengan animasi Scale & Fade */}
        <motion.div 
          className={styles.profilHeroImageWrap}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <img
            src="/images/profil-hero-bg.png"
            alt="Dr. Hinca Ikara Putra Panjaitan XIII"
            className={styles.profilHeroImage}
            loading="eager"
          />
        </motion.div>

        <div className={styles.profilHeroText}>
          {/* Judul Nama */}
          <motion.h1 
            className={styles.profilHeroName}
            custom={0}
            initial="hidden"
            animate="visible"
            variants={textVariants}
          >
            Dr. Hinca Ikara Putra
            <br />
            Panjaitan XIII
          </motion.h1>

          {/* Role Row */}
          <motion.p 
            className={styles.profilHeroRoleRow}
            custom={1}
            initial="hidden"
            animate="visible"
            variants={textVariants}
          >
            <span className={styles.profilHeroRoleAccent}>Anggota Komisi III DPR RI</span>
            <span className={styles.profilHeroRoleDash} aria-hidden="true" />
            <span className={styles.profilHeroRoleMuted}>Fraksi Partai Demokrat</span>
          </motion.p>

          {/* Deskripsi Singkat */}
          <motion.p 
            className={styles.profilHeroDesc}
            custom={2}
            initial="hidden"
            animate="visible"
            variants={textVariants}
          >
            Politikus dan akademisi hukum tata negara yang konsisten mengabdikan diri pada penguatan demokrasi,
            supremasi hukum, dan kepentingan rakyat Indonesia.
          </motion.p>
        </div>
      </div>

      {/* Wave Section dengan animasi naik perlahan */}
      <motion.div 
        className={styles.profilHeroWaveWrap}
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
      >
        <svg
          viewBox="0 0 1440 572"
          fill="none"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 15L218.961 214.921C241.36 235.372 268.117 250.461 297.208 259.046L674.275 370.318C712.236 381.52 752.669 381.207 790.452 369.418L1140.6 260.167C1170.45 250.852 1197.7 234.667 1220.17 212.91L1440 0V447H0V15Z"
            fill="#5078B1"
          />
          <path
            d="M0 156.389C0 134.117 26.1748 122.154 43.0152 136.73L214.949 285.539C217.621 287.853 220.738 289.597 224.108 290.665L669.292 431.781C709.715 444.595 753.165 444.228 793.366 430.735L1210.39 290.762C1213.76 289.63 1216.86 287.818 1219.51 285.439L1396.61 126.053C1413.34 110.995 1440 122.869 1440 145.379V454.359C1440 467.764 1429.81 478.971 1416.47 480.242L733.927 545.269C732.313 545.423 730.687 545.425 729.072 545.276L23.611 480.179C10.2341 478.944 0 467.723 0 454.289V156.389Z"
            fill="#B8D3EA"
          />
          <g filter="url(#filter0_d_98_244)">
            <path
              d="M-11 279.418C-11 231.954 44.3459 206.013 80.826 236.378L202.206 337.412C207.839 342.1 214.337 345.637 221.332 347.823L712.453 501.263C723.632 504.756 735.624 504.656 746.742 500.977L1208.28 348.288C1215.8 345.799 1222.71 341.744 1228.55 336.389L1353.14 222.095C1389.06 189.151 1447 214.627 1447 263.363V488.177L735.438 563.388C731.585 563.795 727.701 563.801 723.848 563.407L-11 488.177V279.418Z"
              fill="url(#paint0_radial_98_244)"
            />
          </g>
          <defs>
            <filter
              id="filter0_d_98_244"
              x="-15"
              y="207.252"
              width="1466"
              height="364.446"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy="4" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_98_244" />
              <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_98_244" result="shape" />
            </filter>
            <radialGradient
              id="paint0_radial_98_244"
              cx="0"
              cy="0"
              r="1"
              gradientTransform="matrix(741.656 515.718 -511.111 729.249 718 -259)"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FEFEFF" />
              <stop offset="0.146035" stopColor="#FEFEFF" />
              <stop offset="0.336398" stopColor="#1970B8" />
              <stop offset="0.467904" stopColor="#1970B8" />
              <stop offset="0.696666" stopColor="#7BADD7" />
              <stop offset="1" stopColor="#FEFEFF" />
            </radialGradient>
          </defs>
        </svg>
      </motion.div>
    </section>
  );
}