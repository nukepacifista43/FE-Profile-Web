// src/pages/Profil.jsx
import React, { useEffect, useMemo } from "react";
import styles from "./Profil.module.css";
import ProfilHero from "./Sections/ProfilHero";
import ProfilPhotoStrip from "./Sections/ProfilPhotoStrip";
import ProfilSidebar from "./Sections/ProfilSidebar";
import ProfilCareerTimeline from "./Sections/ProfilCareerTimeline";
import ProfilDprSection from "./Sections/ProfilDprSection";
import ProfilPojok from "./Sections/ProfilPojok";
import { HiShare } from "react-icons/hi2";

export default function Profil() {
  // REVEAL ON SCROLL: cari semua elemen yang punya data-anim, lalu toggle class inView
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-anim]"));
    if (!els.length) return;

    // fallback kalau browser lama
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add(styles.profilInView));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add(styles.profilInView);
            io.unobserve(e.target); // sekali muncul aja (lebih “premium”, ga kedip-kedip)
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -10% 0px" }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const ASSETS = useMemo(
    () => ({
      strip: ["/images/Hinca1.JPG", "/images/Hinca2.JPG", "/images/Hinca3.JPG"],
      oval: "/images/Hincaformal.png",
      dprBg: "/images/HincaDPR.png",
      batikDivider: "/images/footer-batik.png",
      pojok: ["/images/hinca di DPR.JPG", "/images/Hinca1.JPG", "/images/Berita1.jpeg"],
      edu: {
        nommensen: "/images/Logo-Nommensen.png",
        unpad: "/images/logo-unpad1.png",
        uph: "/images/Logo-UPH.png",
      },
      career: {
        nommensen: "/images/Logo-Nommensen.png",
        atmajaya: "/images/Logo-Atmajaya.png",
        ombud: "/images/Logo-Ombudsperson.png",
        tvri: "/images/Logo-TVRI.png",
        pers: "/images/Logo-Pers.png",
        imlpc: "/images/Logo-IMLPC.png",
        lqq: "/images/Logo-LQQ.png",
        sportiva: "/images/Logo-Sportiva.jpg",
      },
      org: {
        pssi: "/images/Logo-PSSI.png",
        fifa: "/images/Logo-FIFA.png",
        demokrat: "/images/Logo-demokrat.png",
      },
    }),
    []
  );

  const eduData = useMemo(
    () => [
      { title: "Sarjana Hukum", inst: "Universitas HKBP Nommensen", year: "1983–1987", logo: ASSETS.edu.nommensen },
      { title: "Magister Hukum Tata Negara", inst: "Universitas Padjadjaran", year: "1990–1992", logo: ASSETS.edu.unpad },
      { title: "Doktor Hukum Tata Negara", inst: "Universitas Pelita Harapan", year: "2008–2011", logo: ASSETS.edu.uph },
    ],
    [ASSETS]
  );

  const orgData = useMemo(
    () => [
      { text: "Anggota Komite\n2005–2007\nKomite Etika & Fairplay PSSI", logo: ASSETS.org.pssi },
      { text: "Ketua Komisi\nKomisi Disiplin PSSI", logo: ASSETS.org.pssi },
      { text: "Interpol\n2014–2015\nMatch Fixing (FIFA)", logo: ASSETS.org.fifa },
      { text: "Sekretaris Jenderal\nDPP Partai Demokrat", logo: ASSETS.org.demokrat },
      { text: "Plt. Ketua Umum\n2016\nPSSI", logo: ASSETS.org.pssi },
    ],
    [ASSETS]
  );

  const careerData = useMemo(
    () => [
      { side: "right", year: "1992–1993", role: "Asisten Dosen", place: "Fakultas Hukum Universitas HKBP Nommensen, Kota Medan.", logo: ASSETS.career.nommensen },
      { side: "left", year: "1993–1999", role: "Dosen", place: "Fakultas Hukum Universitas Katolik Indonesia Atma Jaya, Jakarta.", logo: ASSETS.career.atmajaya },
      { side: "right", year: "1999–2002", role: "Ombudsperson", place: "Media Law Ombudsperson (Internews Indonesia), Jakarta.", logo: ASSETS.career.ombud },
      { side: "left", year: "1999–2010", role: "TV Host", place: "Host dalam beberapa program di TVRI.", logo: ASSETS.career.tvri },
      { side: "right", year: "2000–2003", role: "Staf Ahli", place: "Komisi II Bidang Hukum — Dewan Pers Indonesia.", logo: ASSETS.career.pers },
      { side: "left", year: "2000–2006", role: "Direktur", place: "Indonesia Media Law and Policy Centre, Jakarta.", logo: ASSETS.career.imlpc },
      { side: "right", year: "2003", role: "Founder", place: "LQQ Media Law Offices", logo: ASSETS.career.lqq },
      { side: "left", year: "2005–sekarang", role: "Founder & Direktur", place: "Indonesia Lex Sportiva Instituta", logo: ASSETS.career.sportiva },
    ],
    [ASSETS]
  );

  const dprCards = useMemo(
    () => [
      { period: "2018–2019", title: "Anggota Komisi III DPR RI", sub: "Fraksi Partai Demokrat" },
      { period: "2019–2024", title: "Kapoksi Komisi III DPR RI", sub: "Fraksi Partai Demokrat" },
      { period: "2024–2029", title: "Kapoksi Komisi III DPR RI", sub: "Fraksi Partai Demokrat" },
    ],
    []
  );

  const pojokData = useMemo(
    () => [
      {
        img: ASSETS.pojok[0],
        title: "Aktivitas di DPR",
        facts: [
          { k: "Fokus", v: "Komisi III & Badan Anggaran" },
          { k: "Peran", v: "Pengawasan, legislasi, & aspirasi publik" },
          { k: "Catatan", v: "Dokumentasi rapat/sidang & kunjungan" },
        ],
      },
      {
        img: ASSETS.pojok[1],
        title: "Jejak Pengabdian",
        facts: [
          { k: "Bidang", v: "Hukum Tata Negara" },
          { k: "Pengalaman", v: "Akademisi, lembaga pers, organisasi" },
          { k: "Gaya", v: "Konsisten & berbasis data" },
        ],
      },
      {
        img: ASSETS.pojok[2],
        title: "Publikasi & Gagasan",
        facts: [
          { k: "Tema", v: "Hukum, demokrasi, & kebijakan publik" },
          { k: "Format", v: "Artikel, opini, & dokumentasi kegiatan" },
          { k: "Tujuan", v: "Mengedukasi & menyerap aspirasi" },
        ],
      },
    ],
    [ASSETS.pojok]
  );

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({ title: "Profil Hinca Pandjaitan", url: window.location.href })
        .catch(console.error);
    } else {
      alert("Salin link ini untuk membagikan: " + window.location.href);
    }
  };

  return (
    <div className={styles.profilPage}>
      <ProfilHero />

      <main className={styles.profilMainWrap}>
        <div className={styles.profilPatternBg} aria-hidden="true" />

        {/* Reveal */}
        <div data-anim className={styles.profilReveal} style={{ ["--d"]: "0ms" }}>
          <ProfilPhotoStrip stripImages={ASSETS.strip} />
        </div>

        {/* JUDUL + SHARE */}
        <div data-anim className={styles.profilReveal} style={{ ["--d"]: "80ms" }}>
          <div className={styles.profilHeaderContainer}>
            <div className={styles.profilHeaderRow}>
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
                <h1 className={styles.profilPageTitle}>TENTANG HINCA</h1>
              </div>

              <button
                className={`${styles.profilShareLink} ${styles.profilBtnGlow}`}
                onClick={handleShare}
                style={{ background: "none", border: "none", cursor: "pointer" }}
              >
                BAGIKAN <HiShare size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* GRID UTAMA */}
        <section className={styles.profilGrid}>
          <aside data-anim className={`${styles.profilLeftCol} ${styles.profilReveal}`} style={{ ["--d"]: "120ms" }}>
            <ProfilSidebar ovalImage={ASSETS.oval} eduData={eduData} orgData={orgData} />
          </aside>

          <div data-anim className={`${styles.profilReveal} ${styles.profilRightCol}`} style={{ ["--d"]: "160ms" }}>
            <ProfilCareerTimeline careerData={careerData} />
          </div>
        </section>

        {/* DPR */}
        <div data-anim className={styles.profilReveal} style={{ ["--d"]: "120ms" }}>
          <ProfilDprSection backgroundImage={ASSETS.dprBg} dprCards={dprCards} />
        </div>

        {/* POJOK */}
        <div data-anim className={styles.profilReveal} style={{ ["--d"]: "120ms" }}>
          <ProfilPojok pojokData={pojokData} batikDivider={ASSETS.batikDivider} />
        </div>
      </main>
    </div>
  );
}
