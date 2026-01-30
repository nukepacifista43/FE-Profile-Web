// src/pages/RumahAspirasi.jsx
import React from "react";
import { Link } from "react-router-dom";
import styles from "./Aspirasi.module.css";
import HeroWave from "../../components/Reuseable/HeroWave/HeroWave";

export default function RumahAspirasi() {
  // TODO: ganti data & foto sesuai dapil (bisa nanti tarik dari API)
  const rumahList = [
    {
      id: "ra-1",
      nama: "Rumah Aspirasi Hinca - Kisaran",
      alamat: "Jl. Contoh No. 12, Kisaran Timur, Kab. Asahan, Sumatera Utara",
      kontak: "08xxxxxxxxxx",
      pengurus: "Nama Pengurus / Tim Rumah Aspirasi",
      fotoRumah: "", // isi URL jika ada
      fotoKomandan: "", // isi URL jika ada
    },
    {
      id: "ra-2",
      nama: "Rumah Aspirasi Hinca - Rantau Prapat",
      alamat: "Jl. Contoh No. 8, Rantau Prapat, Kab. Labuhanbatu, Sumatera Utara",
      kontak: "08xxxxxxxxxx",
      pengurus: "Nama Pengurus / Tim Rumah Aspirasi",
      fotoRumah: "",
      fotoKomandan: "",
    },
  ];

  return (
    <div className={styles.AspirasiPage}>
      <section className={styles.AspirasiHero}>
        <HeroWave
          className={styles.AspirasiHeroWave}
          height="560px"
          rotate={180}
          top={-75}
          opacity={0.85}
        />
        <div className={styles.AspirasiHeroInner}>
          <div className={styles.AspirasiHeroBadge} aria-hidden="true">
            Aspirasi
          </div>

          <h1 className={styles.AspirasiHeroTitle}>
            Rumah <span>Aspirasi</span> Hinca
          </h1>

          <div className={styles.AspirasiDetailTopActions}>
            <Link to="/aspirasi" className={styles.AspirasiBackLink}>
              ← Kembali ke Aspirasi
            </Link>
          </div>
        </div>
      </section>

      <main className={styles.AspirasiMain}>
        <div className={styles.AspirasiContainer}>
          <section className={styles.AspirasiDetailGrid}>
            {rumahList.map((r) => (
              <article key={r.id} className={styles.AspirasiDetailCard}>
                <div className={styles.AspirasiDetailMedia}>
                  <div className={styles.AspirasiDetailMediaCol}>
                    {r.fotoRumah ? (
                      <img className={styles.AspirasiDetailImg} src={r.fotoRumah} alt={`Foto ${r.nama}`} />
                    ) : (
                      <div className={styles.AspirasiDetailImgPlaceholder}>Foto Rumah Aspirasi</div>
                    )}
                    <div className={styles.AspirasiDetailImgCaption}>Foto Rumah Aspirasi</div>
                  </div>

                  <div className={styles.AspirasiDetailMediaCol}>
                    {r.fotoKomandan ? (
                      <img className={styles.AspirasiDetailImg} src={r.fotoKomandan} alt={`Foto Komandan - ${r.nama}`} />
                    ) : (
                      <div className={styles.AspirasiDetailImgPlaceholder}>Foto Komandan</div>
                    )}
                    <div className={styles.AspirasiDetailImgCaption}>Foto Komandan</div>
                  </div>
                </div>

                <div className={styles.AspirasiDetailBody}>
                  <h2 className={styles.AspirasiDetailTitle}>{r.nama}</h2>

                  <div className={styles.AspirasiDetailInfo}>
                    <div className={styles.AspirasiDetailRow}>
                      <span className={styles.AspirasiDetailLabel}>Alamat</span>
                      <span className={styles.AspirasiDetailValue}>{r.alamat}</span>
                    </div>

                    <div className={styles.AspirasiDetailRow}>
                      <span className={styles.AspirasiDetailLabel}>Kontak</span>
                      <span className={styles.AspirasiDetailValue}>{r.kontak}</span>
                    </div>

                    <div className={styles.AspirasiDetailRow}>
                      <span className={styles.AspirasiDetailLabel}>Pengurus</span>
                      <span className={styles.AspirasiDetailValue}>{r.pengurus}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}
