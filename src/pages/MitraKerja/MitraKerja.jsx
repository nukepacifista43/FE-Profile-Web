import React, { useMemo, useState } from "react";
import styles from "./MitraKerja.module.css";

import MitraKerjaHeroSection from "./Sections/MitraKerjaHeroSection";
import MitraKerjaToolsSection from "./Sections/MitraKerjaToolsSection";
import MitraKerjaGroupsSection from "./Sections/MitraKerjaGroupsSection";

export default function MitraKerja() {
  const MITRA = useMemo(
    () => [
      // POLRI
      {
        id: "polres-asahan",
        group: "POLRI (Dapil Sumut 3)",
        nama: "Polres Asahan",
        short: "POLRI",
        kategoriTag: "Kepolisian",
        alamat:
          "Jl. Jend. Ahmad Yani No.110, Kisaran Naga, Kec. Kisaran Timur, Kab. Asahan, Sumatera Utara",
        kontak: [
          { label: "Call Center Polisi", value: "110" },
          { label: "Telepon", value: "(0623) 41541" },
        ],
        cakupan: ["Kabupaten Asahan"],
        // logoUrl: "/assets/logos/polri.png",
      },
      {
        id: "polres-batubara",
        group: "POLRI (Dapil Sumut 3)",
        nama: "Polres Batu Bara",
        short: "POLRI",
        kategoriTag: "Kepolisian",
        alamat:
          "Jl. Perintis Kemerdekaan No.28, Lima Puluh Kota, Kec. Lima Puluh, Kab. Batu Bara, Sumatera Utara",
        kontak: [
          { label: "Call Center Polisi", value: "110" },
          { label: "Kontak", value: "0856-6556-798 (info publik)" },
        ],
        cakupan: ["Kabupaten Batu Bara"],
      },
      {
        id: "polres-tanjungbalai",
        group: "POLRI (Dapil Sumut 3)",
        nama: "Polres Tanjung Balai",
        short: "POLRI",
        kategoriTag: "Kepolisian",
        alamat: "Jl. Jend. Sudirman No.33, Kota Tanjung Balai, Sumatera Utara",
        kontak: [{ label: "Call Center Polisi", value: "110" }],
        cakupan: ["Kota Tanjung Balai"],
      },
      {
        id: "polres-labuhanbatu",
        group: "POLRI (Dapil Sumut 3)",
        nama: "Polres Labuhanbatu",
        short: "POLRI",
        kategoriTag: "Kepolisian",
        alamat:
          "Jl. M.H. Thamrin No.07, Rantauprapat, Kab. Labuhanbatu, Sumatera Utara",
        kontak: [{ label: "Call Center Polisi", value: "110" }],
        cakupan: ["Kabupaten Labuhanbatu"],
      },
      {
        id: "polres-labusel",
        group: "POLRI (Dapil Sumut 3)",
        nama: "Polres Labuhanbatu Selatan",
        short: "POLRI",
        kategoriTag: "Kepolisian",
        alamat:
          "Jl. Lintas Gunung Tua – Kotapinang No.5, Desa Sosopan, Kotapinang, Kab. Labuhanbatu Selatan, Sumatera Utara",
        kontak: [{ label: "Call Center Polisi", value: "110" }],
        cakupan: ["Kabupaten Labuhanbatu Selatan"],
      },
      {
        id: "polres-labura",
        group: "POLRI (Dapil Sumut 3)",
        nama: "Polres Labuhanbatu Utara (Aek Kanopan)",
        short: "POLRI",
        kategoriTag: "Kepolisian",
        alamat:
          "Jl. Lintas Sumatera, Aek Kanopan, Kab. Labuhanbatu Utara, Sumatera Utara",
        kontak: [{ label: "Call Center Polisi", value: "110" }],
        cakupan: ["Kabupaten Labuhanbatu Utara"],
      },

      // KEJAKSAAN
      {
        id: "kejari-asahan",
        group: "KEJAKSAAN (Dapil Sumut 3)",
        nama: "Kejaksaan Negeri Asahan",
        short: "KEJ",
        kategoriTag: "Kejaksaan",
        alamat: "Jl. Jend. Sudirman No.238, Kisaran, Kab. Asahan, Sumatera Utara",
        kontak: [{ label: "Telepon", value: "(0623) 41333" }],
        cakupan: ["Kabupaten Asahan"],
      },

      // ... LANJUTKAN DATA LAINNYA DARI FILE LAMAMU
    ],
    []
  );

  // grouping
  const groups = useMemo(() => {
    const map = new Map();
    MITRA.forEach((m) => {
      if (!map.has(m.group)) map.set(m.group, []);
      map.get(m.group).push(m);
    });
    return Array.from(map.entries()).map(([groupName, items]) => ({
      groupName,
      items,
    }));
  }, [MITRA]);

  // state filter
  const [q, setQ] = useState("");
  const [activeGroup, setActiveGroup] = useState("SEMUA");

  const groupOptions = useMemo(() => {
    const names = groups.map((g) => g.groupName);
    return ["SEMUA", ...names];
  }, [groups]);

  const filteredGroups = useMemo(() => {
    const keyword = q.trim().toLowerCase();
    const base =
      activeGroup === "SEMUA"
        ? groups
        : groups.filter((g) => g.groupName === activeGroup);

    if (!keyword) return base;

    return base
      .map((g) => ({
        ...g,
        items: g.items.filter((x) => {
          const blob = [
            x.nama,
            x.alamat,
            x.kategoriTag,
            (x.kontak || []).map((k) => `${k.label} ${k.value}`).join(" "),
            (x.cakupan || []).join(" "),
          ]
            .join(" ")
            .toLowerCase();
          return blob.includes(keyword);
        }),
      }))
      .filter((g) => g.items.length > 0);
  }, [groups, q, activeGroup]);

  const totalInstansi = MITRA.length;
  const totalGroups = groups.length;
  const totalResults = filteredGroups.reduce((a, g) => a + g.items.length, 0);

  return (
    <div className={styles.MitraKerjaPageWrap}>
      {/* 1) HERO */}
      <MitraKerjaHeroSection />

      {/* 2) MAIN */}
      <main className={styles.MitraKerjaMain}>
        <div className={styles.MitraKerjaContainer}>
          {/* 3) TOOLS */}
          <MitraKerjaToolsSection
            q={q}
            setQ={setQ}
            activeGroup={activeGroup}
            setActiveGroup={setActiveGroup}
            groupOptions={groupOptions}
            totalInstansi={totalInstansi}
            totalGroups={totalGroups}
            totalResults={totalResults}
          />

          {/* 4) GROUPS */}
          <MitraKerjaGroupsSection filteredGroups={filteredGroups} />
        </div>
      </main>
    </div>
  );
}
