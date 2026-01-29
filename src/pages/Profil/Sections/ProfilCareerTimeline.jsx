// src/components/Profil/ProfilCareerTimeline/ProfilCareerTimeline.jsx
import React from "react";
import styles from "../Profil.module.css";

function TimelineCard({ year, role, place, logo, side, delay = 0 }) {
  const isLeft = side === "left";

  return (
    <article
      data-anim
      className={`${styles.profilKarirCard} ${styles.profilReveal} ${styles.profilItemLift} ${
        isLeft ? styles.profilKarirLeft : styles.profilKarirRight
      }`}
      style={{ ["--d"]: `${delay}ms` }}
    >
      <div className={styles.profilKarirYear}>{year}</div>
      <div className={styles.profilKarirRole}>{role}</div>

      <div className={styles.profilKarirLogoWrap}>
        <img className={`${styles.profilKarirLogo} ${styles.profilLogoPop}`} src={logo} alt="" loading="lazy" />
      </div>

      <div className={styles.profilKarirPlace}>{place}</div>
    </article>
  );
}

export default function ProfilCareerTimeline({ careerData = [] }) {
  return (
    <section className={styles.profilCareerSection} aria-label="Perjalanan Profesional">
      <h3 data-anim className={`${styles.profilTimelineTitle} ${styles.profilReveal}`} style={{ ["--d"]: "0ms" }}>
        Perjalanan Profesional
      </h3>

      <div className={styles.profilTimelineGrid}>
        <div className={styles.profilTimelineCenter} aria-hidden="true">
          <span className={styles.profilCenterLine} />
        </div>

        {careerData.map((it, idx) => {
          const isLeft = it.side === "left";
          const delay = 120 + idx * 90;

          return (
            <div
              key={idx}
              className={`${styles.profilTimelineRow} ${isLeft ? styles.profilTimelineRowLeft : styles.profilTimelineRowRight}`}
            >
              <div className={styles.profilCellLeft}>
                {isLeft ? <TimelineCard {...it} delay={delay} /> : null}
              </div>

              <div className={styles.profilCellMid} aria-hidden="true">
                <span data-anim className={`${styles.profilTimelineDot} ${styles.profilReveal}`} style={{ ["--d"]: `${delay + 60}ms` }} />
              </div>

              <div className={styles.profilCellRight}>
                {!isLeft ? <TimelineCard {...it} delay={delay} /> : null}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
