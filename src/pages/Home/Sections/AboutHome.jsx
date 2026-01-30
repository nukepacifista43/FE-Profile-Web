import React from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import styles from "../Home.module.css";

export default function AboutHome({
  sectionRefs,
  isVisible,
  isVideoPlaying,
  setIsVideoPlaying,
  YT_ID,
}) {
  // 1. Varians untuk Staggering Text (Muncul berurutan)
  const textContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const textItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    },
  };

  // 2. Varians untuk Frame Video
  const videoVariants = {
    hidden: { opacity: 0, scale: 0.95, x: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      x: 0, 
      transition: { duration: 0.8, ease: "circOut" } 
    },
  };

  return (
    <section
      id="about"
      ref={(el) => (sectionRefs.current.about = el)}
      className={[
        styles.homesection,
        styles.sectionAbout,
      ].join(" ")}
    >
      {/* Background Map dengan Fade In lambat */}
      <motion.img 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        src="./images/indo-map.png" 
        style={{
          width: '100%',
          marginTop: '0px',
          marginBottom: '0px',
          display: 'block'
        }}
      />

      <div className={styles.homecontainer}>
        <div className={styles.containerAbout}>
          
          {/* LEFT: TEXT CONTENT */}
          <motion.div 
            className={styles.aboutColumnLeft}
            variants={textContainerVariants}
            initial="hidden"
            animate={isVisible.about ? "visible" : "hidden"}
          >
            {/* Decoration Boxes dengan animasi memanjang */}
            <div className={styles.decorationBoxes}>
              {[styles.decorationBoxBlue, styles.decorationBoxYellow, styles.decorationBoxGray].map((boxStyle, i) => (
                <motion.span
                  key={i}
                  variants={{
                    hidden: { width: 0 },
                    visible: { width: "24px", transition: { duration: 0.5 } } // Sesuaikan ukuran box di CSS
                  }}
                  className={`${styles.decorationBox} ${boxStyle}`}
                />
              ))}
            </div>

            <motion.h2 className={styles.titleAbout} variants={textItemVariants}>
              Mengenal lebih dekat <br />
              <span className={styles.titleHighlight}>HINCA PANDJAITAN XIII</span>
            </motion.h2>

            <motion.p className={styles.textAbout} variants={textItemVariants}>
              Hinca Panjaitan adalah politikus Indonesia, anggota DPR RI, dan pakar hukum pidana. Ia dikenal vokal dalam
              isu legislasi, penegakan hukum, serta demokrasi. Berpengalaman di dunia akademik dan parlemen, Hinca aktif
              memperjuangkan aspirasi masyarakat melalui kebijakan, dialog publik, dan kerja konstitusional.
            </motion.p>

            <motion.div variants={textItemVariants}>
              <Link to="/profil" className={`${styles.button} ${styles.buttonYellow} ${styles.buttonWithArrow}`}>
                Lihat selengkapnya <span className={styles.buttonArrow}>→</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* RIGHT: VIDEO/COVER */}
          <motion.div 
            className={styles.aboutColumnRight}
            variants={videoVariants}
            initial="hidden"
            animate={isVisible.about ? "visible" : "hidden"}
          >
            <div className={styles.aboutImageWrap}>
              <AnimatePresence mode="wait">
                {!isVideoPlaying ? (
                  <motion.button
                    key="cover-btn"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    type="button"
                    className={styles.videoCoverBtn}
                    onClick={() => setIsVideoPlaying(true)}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img src="/images/hero-hinca-bg.jpeg" alt="Cover video Hinca" className={styles.aboutImage} />
                    <span className={styles.videoCoverOverlay} />
                    
                    {/* Pulsing Play Button */}
                    <motion.span 
                      className={styles.videoPlayBtn} 
                      aria-hidden="true"
                      animate={{ 
                        scale: [1, 1.15, 1],
                        boxShadow: [
                          "0 0 0 0px rgba(255, 204, 0, 0.4)",
                          "0 0 0 20px rgba(255, 204, 0, 0)",
                          "0 0 0 0px rgba(255, 204, 0, 0)"
                        ]
                      }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 2,
                        ease: "easeInOut"
                      }}
                    >
                      ▶
                    </motion.span>
                  </motion.button>
                ) : (
                  <motion.div 
                    key="youtube-frame"
                    initial={{ opacity: 0, filter: "blur(10px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    className={styles.videoFrameWrap}
                  >
                    <iframe
                      className={styles.videoFrame}
                      src={`https://www.youtube.com/embed/${YT_ID}?autoplay=1&mute=0&rel=0&modestbranding=1`}
                      title="Video Hinca"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      type="button"
                      className={styles.videoCloseBtn}
                      onClick={() => setIsVideoPlaying(false)}
                    >
                      ✕
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}