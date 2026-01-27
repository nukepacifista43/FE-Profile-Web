// src/pages/Home/Sections/QuickServices.jsx
import React from "react";
import styles from "../Home.module.css";

export default function QuickServices({ sectionRefs, isVisible, services }) {
  return (
    <section
      id="services"
      ref={(el) => (sectionRefs.current.services = el)}
      className={[
        styles.section,
        styles.sectionServices,
        styles.sectionContainer,
        isVisible.services ? styles.sectionVisible : "",
      ].join(" ")}
    >
      <img src="/images/indo-map.png" alt="Map" className={styles.servicesMapBackground} />

      <div className={styles.container}>
        <div className={styles.servicesHeader}>
          <div>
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

            <h2 className={styles.titleServices}>Layanan Cepat</h2>
            <div className={styles.titleUnderline} />
          </div>
        </div>

        <div className={styles.servicesCardsContainer}>
          {services.map((card) => (
            <div key={card.title} className={`${styles.cardService} ${styles.cardHoverEffect}`}>
              <div className={styles.cardPattern} />
              <div className={styles.cardIconContainer}>
                <img src={card.icon} alt={card.title} className={styles.cardIcon} />
              </div>

              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardDescription}>{card.desc}</p>
              </div>

              <a className={styles.cardButton} href={card.href}>
                Selengkapnya →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
