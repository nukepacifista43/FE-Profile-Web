// src/components/Profil/ProfilPojok/ProfilPojok.jsx
import React, { useRef, useState } from "react";
import styles from "../Profil.module.css";

const Img = ({ src, alt, className }) => (
  <img
    src={src}
    alt={alt}
    className={className}
    loading="lazy"
    onError={(e) => {
      e.currentTarget.onerror = null;
      e.currentTarget.src = "https://via.placeholder.com/600x400?text=Image";
    }}
  />
);

export default function ProfilPojok({ pojokData, batikDivider }) {
  const [activePojok, setActivePojok] = useState(0);
  const dragRef = useRef({ isDown: false, startX: 0, lastX: 0, moved: 0, pointerId: null });

  const goPrev = () => setActivePojok((p) => (p - 1 + pojokData.length) % pojokData.length);
  const goNext = () => setActivePojok((p) => (p + 1) % pojokData.length);

  return (
    <section className={styles.profilPojokSection} aria-label="Pojok Hinca">
      <div className={styles.profilPojokTopLine} aria-hidden="true" />

      <h3 data-anim className={`${styles.profilPojokTitle} ${styles.profilReveal}`} style={{ ["--d"]: "0ms" }}>
        Pojok Hinca
      </h3>

      <div className={styles.profilPojokGrid}>
        <div data-anim className={`${styles.profilPojokCarousel} ${styles.profilReveal}`} style={{ ["--d"]: "90ms" }}>
          <button className={`${styles.profilChevBtn} ${styles.profilBtnGlow}`} onClick={goPrev} aria-label="Sebelumnya">
            ‹
          </button>

          <div
            className={styles.profilPojokFrame}
            onPointerDown={(e) => {
              dragRef.current.isDown = true;
              dragRef.current.startX = e.clientX;
              dragRef.current.lastX = e.clientX;
              dragRef.current.moved = 0;
              dragRef.current.pointerId = e.pointerId;
              e.currentTarget.setPointerCapture?.(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!dragRef.current.isDown) return;
              const dx = e.clientX - dragRef.current.lastX;
              dragRef.current.lastX = e.clientX;
              dragRef.current.moved += dx;
            }}
            onPointerUp={() => {
              if (!dragRef.current.isDown) return;
              const moved = dragRef.current.moved;
              dragRef.current.isDown = false;
              dragRef.current.pointerId = null;

              if (moved > 55) goPrev();
              else if (moved < -55) goNext();
            }}
            onPointerCancel={() => {
              dragRef.current.isDown = false;
              dragRef.current.pointerId = null;
            }}
            role="group"
            aria-label="Carousel Pojok Hinca"
          >
            {pojokData.map((item, idx) => {
              const isActive = idx === activePojok;
              const offset = idx - activePojok;

              return (
                <div
                  key={idx}
                  className={`${styles.profilPojokItem} ${isActive ? styles.profilPojokItemActive : ""} ${
                    isActive ? styles.profilPojokItemCinematic : ""
                  }`}
                  style={{ transform: `translateX(${offset * 108}%)` }}
                  aria-hidden={!isActive}
                >
                  <Img src={item.img} alt={`Pojok ${idx + 1}`} className={styles.profilPojokImg} />
                </div>
              );
            })}
          </div>

          <button className={`${styles.profilChevBtn} ${styles.profilBtnGlow}`} onClick={goNext} aria-label="Berikutnya">
            ›
          </button>
        </div>

        <aside data-anim className={`${styles.profilPojokInfo} ${styles.profilReveal}`} style={{ ["--d"]: "140ms" }} aria-label="Fakta singkat">
          <div className={styles.profilPojokInfoInner}>
            <div className={styles.profilPojokInfoTitle}>{pojokData[activePojok]?.title}</div>

            <ul className={styles.profilPojokFacts}>
              {(pojokData[activePojok]?.facts || []).map((f, i) => (
                <li key={i} className={`${styles.profilPojokFactRow} ${styles.profilItemLift}`} style={{ ["--d"]: `${i * 70}ms` }}>
                  <span className={styles.profilPojokFactKey}>{f.k}</span>
                  <span className={styles.profilPojokFactVal}>{f.v}</span>
                </li>
              ))}
            </ul>

            <div className={styles.profilPojokDots} aria-label="Navigasi slide">
              {pojokData.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`${styles.profilPojokDot} ${i === activePojok ? styles.profilPojokDotActive : ""}`}
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => setActivePojok(i)}
                />
              ))}
            </div>

            <div className={styles.profilPojokHint}>Geser foto untuk melihat berikutnya</div>
          </div>
        </aside>
      </div>

      {/* {batikDivider ? <div className={styles.profilBatikDivider} style={{ backgroundImage: `url(${batikDivider})` }} /> : null} */}
    </section>
  );
}
