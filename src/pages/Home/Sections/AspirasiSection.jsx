// src/pages/Home/Sections/AspirasiSection.jsx
import React from "react";
import { Link } from "react-router-dom";
import styles from "../Home.module.css";

export default function AspirasiSection({ sectionRefs, isVisible }) {
  return (
    <section
      id="aspiration"
      ref={(el) => (sectionRefs.current.aspiration = el)}
      className={[
        styles.sectionAspiration, 
        isVisible.aspiration ? styles.sectionVisible : "",
      ].join(" ")}
    >
      <div className={styles.aspirationPattern} />

      {/* Container ini sekarang akan benar-benar berada di tengah */}
      <div className={styles.aspirationContainer}>
        <div className={styles.aspirationColumnLeft}>
          <h2 className={styles.titleAspiration}>
            Dengar, <br />
            <span className={styles.titleHighlightYellow}>Catat,</span>
            <br />
            <span className={styles.titleBold}>Perjuangkan</span>
          </h2>

          <p className={styles.textAspiration}>Tulis aspirasi Anda hari ini. Suara Anda penting untuk kemajuan bersama.</p>

          <Link to="/aspirasi" className={`${styles.button} ${styles.buttonYellow}`}>
            Selengkapnya →
          </Link>
        </div>
      </div>
    </section>
  );
}