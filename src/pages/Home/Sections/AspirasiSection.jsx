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
        styles.section,
        styles.sectionAspiration,
        styles.sectionContainer,
        isVisible.aspiration ? styles.sectionVisible : "",
      ].join(" ")}
    >
      <div className={styles.aspirationPattern} />

      <div className={styles.container}>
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

          <form className={styles.aspirationForm}>
            <input className={styles.formInput} type="Name" placeholder="Ketikan Nama Anda" />
            <input className={styles.formInput} type="email" placeholder="Ketikan Email Anda" />
            <input className={styles.formInput} type="Asal Kota" placeholder="Ketikan Asal Kota Anda" />
            <input className={styles.formInput} type="text" placeholder="Judul Aspirasi" />
            <textarea className={styles.formTextarea} placeholder="Sampaikan Aspirasi anda" />
            <button type="button" className={`${styles.button} ${styles.buttonSubmit}`}>
              Kirim Aspirasi
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
