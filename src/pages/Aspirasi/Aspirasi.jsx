// src/pages/Aspirasi.jsx
import React from "react";
import styles from "./Aspirasi.module.css";

import AspirasiHeroSection from "./Sections/AspirasiHeroSection";
import AspirasiStatsSection from "./Sections/AspirasiStatsSection";
import AspirasiGuideSection from "./Sections/AspirasiGuideSection";
import AspirasiFormSection from "./Sections/AspirasiFormSection";
import AspirasiFaqSection from "./Sections/AspirasiFaqSection";

export default function Aspirasi() {
  return (
    <div className={styles.AspirasiPage}>
      {/* SECTION 1 — HERO */}
      <AspirasiHeroSection />

      {/* SECTION 2 — STATS */}
      <AspirasiStatsSection />

      {/* MAIN */}
      <main className={styles.AspirasiMain}>
        <div className={styles.AspirasiContainer}>
          {/* SECTION 3 — PANDUAN */}
          <AspirasiGuideSection />

          {/* SECTION 4 — FORM */}
          <AspirasiFormSection />

          {/* SECTION 5 — FAQ */}
          <AspirasiFaqSection />
        </div>
      </main>
    </div>
  );
}
