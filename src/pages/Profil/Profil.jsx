// src/pages/Profil.jsx
import React, { useMemo } from "react";
import styles from "./Profil.module.css";
import ProfilHero from "./Sections/ProfilHero";
import ProfilPhotoStrip from "./Sections/ProfilPhotoStrip";
import ProfilSidebar from "./Sections/ProfilSidebar";
import ProfilCareerTimeline from "./Sections/ProfilCareerTimeline";
import ProfilDprSection from "./Sections/ProfilDprSection";
import ProfilPojok from "./Sections/ProfilPojok";
// TAMBAHAN: Import HiShare di sini agar tidak error
import { HiH1, HiShare } from "react-icons/hi2"; 

export default function Profil() {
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
      {
        title: "Sarjana Hukum",
        inst: "Universitas HKBP Nommensen",
        year: "1983–1987",
        logo: ASSETS.edu.nommensen,
      },
      {
        title: "Magister Hukum Tata Negara",
        inst: "Universitas Padjadjaran",
        year: "1990–1992",
        logo: ASSETS.edu.unpad,
      },
      {
        title: "Doktor Hukum Tata Negara",
        inst: "Universitas Pelita Harapan",
        year: "2008–2011",
        logo: ASSETS.edu.uph,
      },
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
      {
        side: "right",
        year: "1992–1993",
        role: "Asisten Dosen",
        place: "Fakultas Hukum Universitas HKBP Nommensen, Kota Medan.",
        logo: ASSETS.career.nommensen,
      },
      {
        side: "left",
        year: "1993–1999",
        role: "Dosen",
        place: "Fakultas Hukum Universitas Katolik Indonesia Atma Jaya, Jakarta.",
        logo: ASSETS.career.atmajaya,
      },
      {
        side: "right",
        year: "1999–2002",
        role: "Ombudsperson",
        place: "Media Law Ombudsperson (Internews Indonesia), Jakarta.",
        logo: ASSETS.career.ombud,
      },
      {
        side: "left",
        year: "1999–2010",
        role: "TV Host",
        place: "Host dalam beberapa program di TVRI.",
        logo: ASSETS.career.tvri,
      },
      {
        side: "right",
        year: "2000–2003",
        role: "Staf Ahli",
        place: "Komisi II Bidang Hukum — Dewan Pers Indonesia.",
        logo: ASSETS.career.pers,
      },
      {
        side: "left",
        year: "2000–2006",
        role: "Direktur",
        place: "Indonesia Media Law and Policy Centre, Jakarta.",
        logo: ASSETS.career.imlpc,
      },
      {
        side: "right",
        year: "2003",
        role: "Founder",
        place: "LQQ Media Law Offices",
        logo: ASSETS.career.lqq,
      },
      {
        side: "left",
        year: "2005–sekarang",
        role: "Founder & Direktur",
        place: "Indonesia Lex Sportiva Instituta",
        logo: ASSETS.career.sportiva,
      },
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
      navigator.share({
        title: 'Profil Hinca Pandjaitan',
        url: window.location.href,
      }).catch(console.error);
    } else {
      // Fallback jika browser tidak support native share (seperti Chrome Desktop)
      alert("Salin link ini untuk membagikan: " + window.location.href);
    }
  };

  return (
    <div className={styles.profilPage}>
      <ProfilHero />
      
      <main className={styles.profilMainWrap}>
        <div className={styles.profilPatternBg} aria-hidden="true" />
        
        <ProfilPhotoStrip stripImages={ASSETS.strip} />

        {/* --- BAGIAN BARU: JUDUL & TOMBOL SHARE --- */}
        <div className={styles.profilHeaderContainer}> 
          <div className={styles.profilHeaderRow}>
            <div>
              <div className={styles.profilDecoBoxContainer}>
                <div className={`${styles.decoBox} ${styles.boxBlue}`} />
                <div className={`${styles.decoBox} ${styles.boxYellow}`} />
                <div className={`${styles.decoBox} ${styles.boxGray}`} />
              </div>
              <h1 className={styles.profilPageTitle}>TENTANG HINCA</h1>
            </div>

            <button 
              className={styles.profilShareLink} 
              onClick={handleShare}
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            >
              BAGIKAN <HiShare size={24} />
            </button>
          </div>
        </div>
        
        <section className={styles.profilGrid}>
          <aside className={styles.profilLeftCol}>
            <ProfilSidebar 
              ovalImage={ASSETS.oval}
              eduData={eduData}
              orgData={orgData}
            />
          </aside>
          
          <ProfilCareerTimeline careerData={careerData} />
        </section>
        
        <ProfilDprSection 
          backgroundImage={ASSETS.dprBg}
          dprCards={dprCards}
        />
        
        <ProfilPojok 
          pojokData={pojokData}
        />
      </main>
    </div>
  );
}