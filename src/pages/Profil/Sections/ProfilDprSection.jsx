// src/components/Profil/ProfilDprSection/ProfilDprSection.jsx
import React from "react";
import styles from "../Profil.module.css";

export default function ProfilDprSection({ backgroundImage, dprCards }) {
  return (
    <section className={styles.profilDprSection} aria-label="Riwayat Pengabdian di DPR">
      <div className={styles.profilDprBg} style={{ backgroundImage: `url(${backgroundImage})` }} aria-hidden="true" />

      <div className={styles.profilDprInner}>
        <div className={styles.profilDprHeader}>
          <img src="/images/Logo-DPR.png" alt="" className={styles.profilDprOrnLeft} aria-hidden="true" />
          <h3 className={styles.profilDprTitle}>Riwayat Pengabdian di DPR</h3>
          <img src="/images/Logo-DPR.png" alt="" className={styles.profilDprOrnRight} aria-hidden="true" />
        </div>

        <div className={styles.profilDprLineWrap} aria-hidden="true">
          <div className={styles.profilDprLine} />
          <span className={styles.profilDprDot} />
          <span className={styles.profilDprDot} />
          <span className={styles.profilDprDot} />
        </div>

        <div className={styles.profilDprCards}>
          {dprCards.map((c, idx) => (
            <div key={idx} className={styles.profilDprCard}>
              <div className={styles.profilDprPeriod}>{c.period}</div>
              <div className={styles.profilDprCardTitle}>{c.title}</div>
              <div className={styles.profilDprCardSub}>{c.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}