// src/components/Profil/ProfilSidebar/ProfilSidebar.jsx
import React from "react";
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

export default function ProfilSidebar({ ovalImage, eduData, orgData }) {
  return (
    <>
      <div data-anim className={`${styles.profilCardBlue} ${styles.profilReveal} ${styles.profilCardLift}`} style={{ ["--d"]: "0ms" }}>
        <div className={styles.profilCardHeader}>
          <h3 className={styles.profilCardTitle}>PROFIL SINGKAT</h3>
          <span className={styles.profilRedLine} aria-hidden="true" />
        </div>

        <div className={styles.profilOvalWrap}>
          <Img src={ovalImage} alt="Foto Hinca" className={`${styles.profilOval} ${styles.profilImgFloat}`} />
        </div>

        <p className={styles.profilText}>
          Dr. Hinca Ikara Putra Panjaitan XIII adalah seorang politikus nasional dan akademisi hukum tata negara.
          Lahir di Aek Songsongan pada 25 September 1964, beliau dikenal konsisten memperjuangkan supremasi hukum,
          demokrasi konstitusional, serta tata kelola kelembagaan yang berkeadilan. Dengan latar pendidikan hukum
          hingga jenjang doktoral, beliau mengabdi di berbagai bidang strategis—pendidikan tinggi, lembaga pers,
          organisasi olahraga nasional, hingga parlemen Republik Indonesia.
        </p>
      </div>

      <div data-anim className={`${styles.profilCardBlue} ${styles.profilReveal} ${styles.profilCardLift}`} style={{ ["--d"]: "80ms" }}>
        <div className={styles.profilCardHeader}>
          <h3 className={styles.profilCardTitle}>PENDIDIKAN</h3>
          <span className={styles.profilWhiteLine} aria-hidden="true" />
        </div>

        <div className={styles.profilEduList}>
          {eduData.map((it, idx) => (
            <div
              key={idx}
              className={`${styles.profilEduItem} ${styles.profilItemLift}`}
              style={{ ["--d"]: `${idx * 70}ms` }}
            >
              <div className={styles.profilEduText}>
                <div className={styles.profilEduTop}>
                  <div className={styles.profilEduDegree}>{it.title}</div>
                  <div className={styles.profilEduYear}>{it.year}</div>
                </div>
                <div className={styles.profilEduInst}>{it.inst}</div>
              </div>

              <img className={styles.profilEduLogo} src={it.logo} alt={it.inst} loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      <div data-anim className={`${styles.profilCardBlue} ${styles.profilReveal} ${styles.profilCardLift}`} style={{ ["--d"]: "140ms" }}>
        <div className={styles.profilCardHeader}>
          <h3 className={styles.profilCardTitle}>ORGANISASI</h3>
          <span className={styles.profilRedLine} aria-hidden="true" />
        </div>

        <div className={styles.profilOrgList}>
          {orgData.map((it, idx) => (
            <div
              key={idx}
              className={`${styles.profilOrgItem} ${styles.profilItemLift}`}
              style={{ ["--d"]: `${idx * 70}ms` }}
            >
              <img className={styles.profilOrgLogo} src={it.logo} alt="Logo organisasi" loading="lazy" />
              <div className={styles.profilOrgText}>{it.text}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
