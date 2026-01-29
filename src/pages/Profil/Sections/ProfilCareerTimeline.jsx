// src/components/Profil/ProfilCareerTimeline/ProfilCareerTimeline.jsx
import React from "react";
import styles from "../Profil.module.css";

function TimelineCard({ year, role, place, logo, side }) {
  const isLeft = side === "left";

  return (
    <article
      className={`${styles.profilKarirCard} ${isLeft ? styles.profilKarirLeft : styles.profilKarirRight}`}
    >
      <div className={styles.profilKarirYear}>{year}</div>
      <div className={styles.profilKarirRole}>{role}</div>

      <div className={styles.profilKarirLogoWrap}>
        <img className={styles.profilKarirLogo} src={logo} alt="" loading="lazy" />
      </div>

      <div className={styles.profilKarirPlace}>{place}</div>
    </article>
  );
}

export default function ProfilCareerTimeline({ careerData = [] }) {
  return (
    <section className={styles.profilCareerSection} aria-label="Perjalanan Profesional">
      <h3 className={styles.profilTimelineTitle}>Perjalanan Profesional</h3>

      <div className={styles.profilTimelineGrid}>
        {/* garis tengah */}
        <div className={styles.profilTimelineCenter} aria-hidden="true">
          <span className={styles.profilCenterLine} />
        </div>

        {careerData.map((it, idx) => {
          const isLeft = it.side === "left";
          return (
            <div
              key={idx}
              className={`${styles.profilTimelineRow} ${isLeft ? styles.profilTimelineRowLeft : styles.profilTimelineRowRight}`}
            >
              {/* kiri */}
              <div className={styles.profilCellLeft}>
                {isLeft ? <TimelineCard {...it} /> : null}
              </div>

              {/* dot tengah */}
              <div className={styles.profilCellMid} aria-hidden="true">
                <span className={styles.profilTimelineDot} />
              </div>

              {/* kanan */}
              <div className={styles.profilCellRight}>
                {!isLeft ? <TimelineCard {...it} /> : null}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
