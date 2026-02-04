// src/pages/Home/Home.jsx
import React, { useEffect, useRef, useState } from "react";
import HeroHome from "./Sections/HeroHome";
import AboutHome from "./Sections/AboutHome";
import QuickServices from "./Sections/QuickServices";
import HomeBookSection from "./Sections/HomeBookSection";
// import AspirasiSection from "./Sections/AspirasiSection";
import NewsSection from "./Sections/NewsSection";
import UpdateHomeSection from "./Sections/UpdateHomeSection";



export default function Home() {
  const [isVisible, setIsVisible] = useState({});
  const sectionRefs = useRef({});

  // ✅ BOOKS carousel hover pause
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  // ✅ NEWS tabs
  const [activeTab, setActiveTab] = useState("All");
  

  // ✅ VIDEO (About Right)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const YT_ID = "TpO_8l5wBC8";

  // Reveal animation per section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
        });
      },
      { threshold: 0.12, rootMargin: "-60px" }
    );

    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const booksData = [
    {
      id: 1,
      title: "Menjaga Nadi Negeri",
      price: "Rp 150.000",
      desc: "Membangun kesadaran hukum dan demokrasi untuk Indonesia yang lebih berintegritas.",
    },
    {
      id: 2,
      title: "Menjaga Nadi Negeri",
      price: "Rp 150.000",
      desc: "Kumpulan pemikiran strategis tentang legislasi nasional.",
    },
    {
      id: 3,
      title: "Menjaga Nadi Negeri",
      price: "Rp 150.000",
      desc: "Perjuangan aspirasi rakyat melalui jalur konstitusional.",
    },
    {
      id: 4,
      title: "Menjaga Nadi Negeri",
      price: "Rp 150.000",
      desc: "Membuka wawasan tentang dinamika politik di Senayan.",
    },
  ];

  const services = [
    {
      icon: "/images/icon-pemilu.png",
      title: "PEMILU",
      desc: "Informasi terkini seputar pemilihan umum dan partisipasi demokrasi.",
      href: "/pemilu",
    },
    {
      icon: "/images/icon-publikasi.png",
      title: "PUBLIKASI",
      desc: "Kumpulan karya tulis, opini, dan publikasi resmi.",
      href: "/publikasi",
    },
    {
      icon: "/images/icon-dpr.png",
      title: "KEGIATAN DPR",
      desc: "Aktivitas dan kinerja di Dewan Perwakilan Rakyat.",
      href: "/kegiatandpr",
    },
  ];

  const newsTabs = ["All", "Opini", "Rapat", "Wawancara", "Dapil"];

  return (
    <>
      <HeroHome />

      <AboutHome
        sectionRefs={sectionRefs}
        isVisible={isVisible}
        isVideoPlaying={isVideoPlaying}
        setIsVideoPlaying={setIsVideoPlaying}
        YT_ID={YT_ID}
      />

      <QuickServices sectionRefs={sectionRefs} isVisible={isVisible} services={services} />

      {/* <UpdateHomeSection sectionRefs={sectionRefs} isVisible={isVisible} /> */}

      <HomeBookSection
        sectionRefs={sectionRefs}
        isVisible={isVisible}
        booksData={booksData}
        isCarouselPaused={isCarouselPaused}
        setIsCarouselPaused={setIsCarouselPaused}
      />

      {/* <AspirasiSection sectionRefs={sectionRefs} isVisible={isVisible} /> */}

      <NewsSection
        sectionRefs={sectionRefs}
        isVisible={isVisible}
        newsTabs={newsTabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
    </>
  );
}
