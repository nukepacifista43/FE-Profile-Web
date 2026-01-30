import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./MitraKerja.module.css";

// Samakan path import ini dengan struktur project kamu.
// Aku sengaja meniru pola di AspirasiHeroSection.jsx supaya konsisten.
import HeroWave from "../../components/Reuseable/HeroWave/HeroWave";

// ---------- helpers ----------
const DEFAULT_LOGO_BG = "rgba(255,255,255,0.14)";

function LogoBadge({ logoUrl, fallbackText }) {
  if (logoUrl) {
    return (
      <div className={styles.MitraKerjaLogoWrap}>
        <img className={styles.MitraKerjaLogoImg} src={logoUrl} alt={fallbackText || "Logo"} />
      </div>
    );
  }
  return (
    <div className={styles.MitraKerjaLogoWrap} style={{ background: DEFAULT_LOGO_BG }}>
      <div className={styles.MitraKerjaLogoFallback}>{(fallbackText || "MIT").slice(0, 4)}</div>
    </div>
  );
}

function MitraKerjaCard({ item }) {
  return (
    <div className={styles.MitraKerjaCard}>
      <LogoBadge logoUrl={item.logoUrl} fallbackText={item.short} />

      <div className={styles.MitraKerjaCardContent}>
        <div className={styles.MitraKerjaCardTop}>
          <div className={styles.MitraKerjaName}>{item.nama}</div>
          {item.kategoriTag ? <div className={styles.MitraKerjaTag}>{item.kategoriTag}</div> : null}
        </div>

        <div className={styles.MitraKerjaMeta}>
          <div className={styles.MitraKerjaRow}>
            <div className={styles.MitraKerjaLabel}>Alamat</div>
            <div className={styles.MitraKerjaValue}>{item.alamat || "-"}</div>
          </div>

          <div className={styles.MitraKerjaRow}>
            <div className={styles.MitraKerjaLabel}>Kontak</div>
            <div className={styles.MitraKerjaValue}>
              {item.kontak?.length ? (
                <ul className={styles.MitraKerjaContactList}>
                  {item.kontak.map((k, idx) => (
                    <li key={idx} className={styles.MitraKerjaContactItem}>
                      <span className={styles.MitraKerjaContactKey}>{k.label}:</span>{" "}
                      <span className={styles.MitraKerjaContactVal}>{k.value}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                "-"
              )}
            </div>
          </div>

          {item.cakupan?.length ? (
            <div className={styles.MitraKerjaRow}>
              <div className={styles.MitraKerjaLabel}>Cakupan</div>
              <div className={styles.MitraKerjaValue}>{item.cakupan.join(", ")}</div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function MitraKerjaGroup({ title, subtitle, items }) {
  return (
    <section className={styles.MitraKerjaPanel}>
      <div className={styles.MitraKerjaPanelHeader}>
        <h2 className={styles.MitraKerjaPanelTitle}>{title}</h2>
        {subtitle ? <p className={styles.MitraKerjaPanelSub}>{subtitle}</p> : null}
      </div>

      <div className={styles.MitraKerjaList}>
        {items.map((item) => (
          <MitraKerjaCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

// ---------- page ----------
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
        alamat: "Jl. M.H. Thamrin No.07, Rantauprapat, Kab. Labuhanbatu, Sumatera Utara",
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
        alamat: "Jl. Lintas Sumatera, Aek Kanopan, Kab. Labuhanbatu Utara, Sumatera Utara",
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
        alamat: "Jl. Supratman No.2, Kisaran, Kab. Asahan, Sumatera Utara",
        kontak: [{ label: "Kontak", value: "—" }],
        cakupan: ["Kabupaten Asahan"],
      },
      {
        id: "kejari-batubara",
        group: "KEJAKSAAN (Dapil Sumut 3)",
        nama: "Kejaksaan Negeri Batu Bara",
        short: "KEJ",
        kategoriTag: "Kejaksaan",
        alamat: "Jalan Kayu Ara No.30, Desa Pahang, Kab. Batu Bara, Sumatera Utara",
        kontak: [
          { label: "Telepon", value: "0813-9696-4261" },
          { label: "Email", value: "kejari.batubara@kejaksaan.go.id" },
        ],
        cakupan: ["Kabupaten Batu Bara"],
      },

      // PENGADILAN
      {
        id: "pn-kisaran",
        group: "PENGADILAN (Dapil Sumut 3)",
        nama: "Pengadilan Negeri Kisaran",
        short: "PN",
        kategoriTag: "Peradilan Umum",
        alamat: "Jl. Ahmad Yani No.33, Kisaran, Kab. Asahan, Sumatera Utara 21214",
        kontak: [
          { label: "Telp", value: "(0623) 41389" },
          { label: "Fax", value: "(0623) 41396" },
        ],
        cakupan: ["Kabupaten Asahan"],
      },

      // BNN
      {
        id: "bnnk-asahan",
        group: "BNN (Dapil Sumut 3)",
        nama: "BNN Kabupaten Asahan",
        short: "BNN",
        kategoriTag: "Narkotika",
        alamat: "Jl. Taufan Gama Simatupang, Kisaran, Kab. Asahan, Sumatera Utara",
        kontak: [
          { label: "Hotline", value: "184" },
          { label: "Telp", value: "(0623) 347833" },
          { label: "Call Center", value: "0811-9999-160" },
          { label: "Email", value: "bnnkab_asahan@bnn.go.id" },
        ],
        cakupan: ["Kabupaten Asahan"],
      },

      // IMIGRASI
      {
        id: "imigrasi-tba",
        group: "IMIGRASI (Dapil Sumut 3)",
        nama: "Kantor Imigrasi Kelas II TPI Tanjung Balai Asahan",
        short: "IMIG",
        kategoriTag: "Keimigrasian",
        alamat:
          "Jl. Jend. Sudirman Km. 4,5, Sijambi, Kec. Datuk Bandar, Kota Tanjung Balai, Sumatera Utara 21361",
        kontak: [
          { label: "Telp", value: "0623-92220" },
          { label: "Email", value: "imigrasi.tanjungbalai@gmail.com" },
          { label: "CS", value: "0811-6223-224" },
        ],
        cakupan: ["Kota Tanjung Balai", "Asahan (layanan regional)"],
      },
    ],
    []
  );

  const groups = useMemo(() => {
    const map = new Map();
    MITRA.forEach((m) => {
      if (!map.has(m.group)) map.set(m.group, []);
      map.get(m.group).push(m);
    });
    return Array.from(map.entries()).map(([groupName, items]) => ({ groupName, items }));
  }, [MITRA]);

  const [q, setQ] = useState("");
  const [activeGroup, setActiveGroup] = useState("SEMUA");

  const groupOptions = useMemo(() => {
    const names = groups.map((g) => g.groupName);
    return ["SEMUA", ...names];
  }, [groups]);

  const filteredGroups = useMemo(() => {
    const keyword = q.trim().toLowerCase();
    const base = activeGroup === "SEMUA" ? groups : groups.filter((g) => g.groupName === activeGroup);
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

  // counts
  const totalInstansi = MITRA.length;
  const totalGroups = groups.length;

  return (
    <div className={styles.MitraKerjaPageWrap}>
      {/* ================= HERO (samakan gaya dengan halaman Aspirasi) ================= */}
      <section className={styles.MitraKerjaHero}>
        <HeroWave
          className={styles.MitraKerjaHeroWave}
          height="600px"
          rotate={180}
          top={-75}
          opacity={0.85}
        />

        <div className={styles.MitraKerjaHeroInner}>
          <div className={styles.MitraKerjaHeroTopRow}>
            <Link to="/aspirasi" className={styles.MitraKerjaBackBtn}>
              ← Kembali ke Aspirasi
            </Link>
          </div>

          <h1 className={styles.MitraKerjaHeroTitle}>
            Daftar <span>MITRA KERJA</span>
          </h1>

          <div className={styles.MitraKerjaHeroTools}>
            <div className={styles.MitraKerjaSearchInputWrap}>
              <input
                className={styles.MitraKerjaSearchInput}
                type="text"
                placeholder="Cari instansi, alamat, kota/kabupaten…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>

            <div className={styles.MitraKerjaFilterRow}>
              <label className={styles.MitraKerjaFilterLabel}>
                Filter Grup
                <select
                  className={styles.MitraKerjaSelect}
                  value={activeGroup}
                  onChange={(e) => setActiveGroup(e.target.value)}
                >
                  {groupOptions.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                className={styles.MitraKerjaClearBtn}
                onClick={() => {
                  setQ("");
                  setActiveGroup("SEMUA");
                }}
              >
                Reset
              </button>
            </div>

            <div className={styles.MitraKerjaStatsRow}>
              <div className={styles.MitraKerjaStatPill}>
                <b>{totalInstansi}</b> Instansi
              </div>
              <div className={styles.MitraKerjaStatPill}>
                <b>{totalGroups}</b> Kategori
              </div>
              <div className={styles.MitraKerjaStatPill}>
                <b>{filteredGroups.reduce((a, g) => a + g.items.length, 0)}</b> Hasil
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <main className={styles.MitraKerjaMain}>
        <div className={styles.MitraKerjaContainer}>
          <div className={styles.MitraKerjaGroups}>
            {filteredGroups.length ? (
              filteredGroups.map((g) => (
                <MitraKerjaGroup
                  key={g.groupName}
                  title={g.groupName}
                  subtitle="Khusus Dapil Sumut 3 (Komisi III)"
                  items={g.items}
                />
              ))
            ) : (
              <div className={styles.MitraKerjaEmpty}>
                <div className={styles.MitraKerjaEmptyTitle}>Tidak ada hasil</div>
                <div className={styles.MitraKerjaEmptySub}>
                  Coba ganti kata kunci pencarian atau ubah filter grup.
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
