// src/pages/Home/Sections/AboutHome.jsx
import React from "react";
import { Link } from "react-router-dom";
import styles from "../Home.module.css";

export default function AboutHome({
  sectionRefs,
  isVisible,
  isVideoPlaying,
  setIsVideoPlaying,
  YT_ID,
}) {
  return (
    <section
      id="about"
      ref={(el) => (sectionRefs.current.about = el)}
      className={[
        styles.homesection,
        styles.sectionAbout,
        // styles.sectionContainer,
        isVisible.about ? styles.sectionVisible : "",
      ].join(" ")}
    >
      <img 
        src="./images/indo-map.png" 
        style={{
        width: '100%',
        marginTop: '0px',
        marginBottom: '0px',
        display: 'block' //
        }}
      />
      <div className={styles.homecontainer}>
        <div className={styles.containerAbout}>
          <div className={`${styles.aboutColumnLeft} ${styles.luxFadeUp}`}>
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

            <h2 className={styles.titleAbout}>
              Mengenal lebih dekat <br />
              <span className={styles.titleHighlight}>HINCA PANDJAITAN XIII</span>
            </h2>

            <p className={styles.textAbout}>
              Hinca Panjaitan adalah politikus Indonesia, anggota DPR RI, dan pakar hukum pidana. Ia dikenal vokal dalam
              isu legislasi, penegakan hukum, serta demokrasi. Berpengalaman di dunia akademik dan parlemen, Hinca aktif
              memperjuangkan aspirasi masyarakat melalui kebijakan, dialog publik, dan kerja konstitusional dengan
              pendekatan rasional, tegas, berintegritas, dan berorientasi kepentingan nasional Indonesia.
            </p>

            <Link to="/profil" className={`${styles.button} ${styles.buttonYellow} ${styles.buttonWithArrow}`}>
              Lihat selengkapnya <span className={styles.buttonArrow}>→</span>
            </Link>
          </div>

          {/* ✅ RIGHT: Cover -> YouTube Play */}
          <div className={`${styles.aboutColumnRight} ${styles.luxFadeUp}`}>
            <div className={styles.aboutImageWrap}>
              {!isVideoPlaying ? (
                <button
                  type="button"
                  className={styles.videoCoverBtn}
                  onClick={() => setIsVideoPlaying(true)}
                  aria-label="Play video"
                >
                  <img src="/images/hero-hinca-bg.jpeg" alt="Cover video Hinca" className={styles.aboutImage} />
                  <span className={styles.videoCoverOverlay} />
                  <span className={styles.videoPlayBtn} aria-hidden="true">
                    ▶
                  </span>
                </button>
              ) : (
                <div className={styles.videoFrameWrap}>
                  <iframe
                    className={styles.videoFrame}
                    src={`https://www.youtube.com/embed/${YT_ID}?autoplay=1&mute=0&rel=0&modestbranding=1`}
                    title="Video Hinca"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                  <button
                    type="button"
                    className={styles.videoCloseBtn}
                    onClick={() => setIsVideoPlaying(false)}
                    aria-label="Close video"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
