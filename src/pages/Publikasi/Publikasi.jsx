// src/pages/Publikasi/Publikasi.jsx
import React, { useMemo, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import styles from "./Publikasi.module.css";

import { getPublikasiMock } from "./PublikasiMockData";
import { PublikasiHero } from "./sections/PublikasiHero";
import { PublikasiTools } from "./sections/PublikasiTools";
import { PublikasiSectionHead } from "./sections/PublikasiSectionHead";
import { PublikasiBukuSection } from "./sections/PublikasiBukuSection";
import { PublikasiTorsaSection } from "./sections/PublikasiTorsaSection";

// Video sections (tab di bawah Torso Politik)
import { PublikasiTorsoVideoSection } from "./sections/PublikasiTorsoVideoSection";
import { SibukkaPikkiran } from "./sections/SibukkaPikkiran";

export default function Publikasi() {
  const location = useLocation();

  const { buku, artikel, dokumen } = useMemo(() => getPublikasiMock(), []);

  // Search masih 1 input, berlaku untuk buku + torso politik (artikel)
  const [PublikasiQuery, setPublikasiQuery] = useState("");

  // Tab VIDEO (setelah Torso Politik)
  const [PublikasiVideoTab, setPublikasiVideoTab] = useState("torsa"); // "torso" | "sibukka"

  // ✅ Auto set tab & scroll berdasarkan hash dari Home:
  // /publikasi#torsa-politik
  // /publikasi#video-torso
  // /publikasi#sibukka
  useEffect(() => {
    const hash = (location.hash || "").replace("#", "");

    if (hash === "video-torsa") setPublikasiVideoTab("torsa");
    if (hash === "sibukka") setPublikasiVideoTab("sibukka");

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  }, [location.hash]);

  const PublikasiFilteredBuku = useMemo(() => {
    if (!PublikasiQuery) return buku;
    const q = PublikasiQuery.toLowerCase();
    return buku.filter((x) =>
      [x.judul, x.deskripsi, x.tahun, x.penerbit, x.penulis, x.sinopsis].join(" ").toLowerCase().includes(q)
    );
  }, [buku, PublikasiQuery]);

  // Torso Politik (opini / tulisan)
  const PublikasiFilteredTorsoPolitik = useMemo(() => {
    if (!PublikasiQuery) return artikel;
    const q = PublikasiQuery.toLowerCase();
    return artikel.filter((x) => [x.judul, x.ringkas, x.tanggal, x.sumber].join(" ").toLowerCase().includes(q));
  }, [artikel, PublikasiQuery]);

  // Dokumen (masih dipakai utk stats / bisa dipakai section lain)
  const PublikasiFilteredDokumen = useMemo(() => {
    if (!PublikasiQuery) return dokumen;
    const q = PublikasiQuery.toLowerCase();
    return dokumen.filter((x) => [x.judul, x.jenis, x.tanggal, x.ukuran].join(" ").toLowerCase().includes(q));
  }, [dokumen, PublikasiQuery]);

  return (
    <div className={styles.PublikasiPage}>
      <PublikasiHero />

      {/* Tools: pencarian + stats */}
      <PublikasiTools
        query={PublikasiQuery}
        setQuery={setPublikasiQuery}
        counts={{ buku: buku.length, artikel: artikel.length, dokumen: dokumen.length }}
      />

      <main className={styles.PublikasiMain}>
        <div className={styles.PublikasiContainer}>
          <div className={styles.PublikasiContent}>
            {/* =========================
                SECTION 1: BUKU (ALWAYS ON TOP)
                ========================= */}
            <PublikasiSectionHead tab="buku" />
            <PublikasiBukuSection items={PublikasiFilteredBuku} />

            {/* =========================
                SECTION 2: TORSO POLITIK (SETELAH BUKU)
                ✅ target: /publikasi#torsa-politik
                ========================= */}
            <div id="torsa-politik" style={{ scrollMarginTop: 110 }}>
              <PublikasiTorsaSection items={PublikasiFilteredTorsoPolitik} />
            </div>

            {/* =========================
                SECTION 3: TAB VIDEO
                ========================= */}
            <div className={styles.PublikasiAfterBookTabsWrap}>
              <div className={styles.PublikasiAfterBookTabs} role="tablist" aria-label="Pilih video publikasi">
                <button
                  type="button"
                  className={`${styles.PublikasiAfterBookTabBtn} ${
                    PublikasiVideoTab === "torsa" ? styles.PublikasiAfterBookTabActive : ""
                  }`}
                  onClick={() => setPublikasiVideoTab("torsa")}
                  role="tab"
                  aria-selected={PublikasiVideoTab === "torsa"}
                >
                  Video Torsa Politik
                </button>

                <button
                  type="button"
                  className={`${styles.PublikasiAfterBookTabBtn} ${
                    PublikasiVideoTab === "sibukka" ? styles.PublikasiAfterBookTabActive : ""
                  }`}
                  onClick={() => setPublikasiVideoTab("sibukka")}
                  role="tab"
                  aria-selected={PublikasiVideoTab === "sibukka"}
                >
                  Video Sibukka Pikkiran
                </button>
              </div>
            </div>

            {/* ✅ target: /publikasi#video-torso */}
            <div id="video-torsa" style={{ scrollMarginTop: 110 }}>
              {PublikasiVideoTab === "torsa" && <PublikasiTorsoVideoSection />}
            </div>

            {/* ✅ target: /publikasi#sibukka */}
            <div id="sibukka" style={{ scrollMarginTop: 110 }}>
              {PublikasiVideoTab === "sibukka" && <SibukkaPikkiran items={PublikasiFilteredDokumen} />}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}