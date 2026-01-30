// src/pages/Publikasi/Publikasi.jsx
import React, { useMemo, useState } from "react";
import styles from "./Publikasi.module.css";

import { getPublikasiMock } from "./PublikasiMockData";
import { PublikasiHero } from "./sections/PublikasiHero";
import { PublikasiTools } from "./sections/PublikasiTools";
import { PublikasiSectionHead } from "./sections/PublikasiSectionHead";
import { PublikasiBukuSection } from "./sections/PublikasiBukuSection";
import { PublikasiArtikelSection } from "./sections/PublikasiArtikelSection";
import { PublikasiDokumenSection } from "./sections/PublikasiDokumenSection";

export default function Publikasi() {
  const { buku, artikel, dokumen } = useMemo(() => getPublikasiMock(), []);

  // Search masih 1 input, berlaku untuk buku + tab bawah (artikel/dokumen)
  const [PublikasiQuery, setPublikasiQuery] = useState("");

  // Tab bawah (setelah Buku)
  const [PublikasiTab, setPublikasiTab] = useState("artikel"); // "artikel" | "dokumen"

  const PublikasiFilteredBuku = useMemo(() => {
    if (!PublikasiQuery) return buku;
    const q = PublikasiQuery.toLowerCase();
    return buku.filter((x) =>
      [x.judul, x.deskripsi, x.tahun, x.penerbit, x.penulis, x.sinopsis]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [buku, PublikasiQuery]);

  const PublikasiFilteredArtikel = useMemo(() => {
    if (!PublikasiQuery) return artikel;
    const q = PublikasiQuery.toLowerCase();
    return artikel.filter((x) =>
      [x.judul, x.ringkas, x.tanggal, x.sumber].join(" ").toLowerCase().includes(q)
    );
  }, [artikel, PublikasiQuery]);

  const PublikasiFilteredDokumen = useMemo(() => {
    if (!PublikasiQuery) return dokumen;
    const q = PublikasiQuery.toLowerCase();
    return dokumen.filter((x) =>
      [x.judul, x.jenis, x.tanggal, x.ukuran].join(" ").toLowerCase().includes(q)
    );
  }, [dokumen, PublikasiQuery]);

  return (
    <div className={styles.PublikasiPage}>
      <PublikasiHero />

      {/* Tools sekarang fokus: pencarian + stats (tanpa tabs) */}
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
                SECTION 2: TAB (ARTIKEL / DOKUMEN) — DI BAWAH BUKU
                ========================= */}
            <div className={styles.PublikasiAfterBookTabsWrap}>
              <div className={styles.PublikasiAfterBookTabs} role="tablist" aria-label="Pilih publikasi lanjutan">
                <button
                  type="button"
                  className={`${styles.PublikasiAfterBookTabBtn} ${
                    PublikasiTab === "Torsa Politik" ? styles.PublikasiAfterBookTabActive : ""
                  }`}
                  onClick={() => setPublikasiTab("artikel")}
                  role="tab"
                  aria-selected={PublikasiTab === "artikel"}
                >
                  Torsa Politik
                </button>

                <button
                  type="button"
                  className={`${styles.PublikasiAfterBookTabBtn} ${
                    PublikasiTab === "dokumen" ? styles.PublikasiAfterBookTabActive : ""
                  }`}
                  onClick={() => setPublikasiTab("dokumen")}
                  role="tab"
                  aria-selected={PublikasiTab === "dokumen"}
                >
                  Sibukka Pikkiran
                </button>
              </div>
            </div>

            <PublikasiSectionHead tab={PublikasiTab} />

            {PublikasiTab === "artikel" && <PublikasiArtikelSection items={PublikasiFilteredArtikel} />}
            {PublikasiTab === "dokumen" && <PublikasiDokumenSection items={PublikasiFilteredDokumen} />}
          </div>
        </div>
      </main>
    </div>
  );
}
