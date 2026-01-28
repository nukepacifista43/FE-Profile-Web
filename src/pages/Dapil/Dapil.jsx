import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./Dapil.module.css";
import mapSvgRaw from "../../assets/sumut3.svg?raw";

const LS_MAP_KEY = "sumut3_path_to_region_v1";

// 10 wilayah dapil Sumut III
const REGION_CHOICES = [
  { key: "langkat", label: "Kabupaten Langkat" },
  { key: "karo", label: "Kabupaten Karo" },
  { key: "simalungun", label: "Kabupaten Simalungun" },
  { key: "asahan", label: "Kabupaten Asahan" },
  { key: "dairi", label: "Kabupaten Dairi" },
  { key: "pakpak_bharat", label: "Kabupaten Pakpak Bharat" },
  { key: "batubara", label: "Kabupaten Batubara" },
  { key: "pematangsiantar", label: "Kota Pematangsiantar" },
  { key: "tanjungbalai", label: "Kota Tanjungbalai" },
  { key: "binjai", label: "Kota Binjai" },
];

// MOCK data kecamatan & desa (contoh). Nanti kamu ganti / fetch dari API.
const SUBDIV = {
  langkat: [
    { kecamatan: "Stabat", desa: ["Kwala Begumit", "Ara Condong", "Stabat Lama (contoh)"] },
    { kecamatan: "Tanjung Pura", desa: ["Pekan Tanjung Pura", "Pematang Serai (contoh)"] },
  ],
  karo: [
    { kecamatan: "Kabanjahe", desa: ["Lau Cimba", "Gung Negeri (contoh)"] },
    { kecamatan: "Berastagi", desa: ["Tambak Lau Mulgap", "Gundaling (contoh)"] },
  ],
  simalungun: [
    { kecamatan: "Siantar", desa: ["Marihat", "Sitalasari (contoh)"] },
    { kecamatan: "Raya", desa: ["Raya", "Sarabau (contoh)"] },
  ],
  asahan: [
    { kecamatan: "Kisaran Barat", desa: ["Kisaran", "Sentang (contoh)"] },
    { kecamatan: "Air Joman", desa: ["Air Joman", "Punggulan (contoh)"] },
  ],
  dairi: [
    { kecamatan: "Sidikalang", desa: ["Bintang Hulu", "Batang Beruh (contoh)"] },
    { kecamatan: "Parbuluan", desa: ["Parbuluan I", "Parbuluan II (contoh)"] },
  ],
  pakpak_bharat: [
    { kecamatan: "Salak", desa: ["Salak", "Boangmanalu (contoh)"] },
    { kecamatan: "Sitelu Tali Urang Jehe", desa: ["Silima Kuta", "Traju (contoh)"] },
  ],
  batubara: [
    { kecamatan: "Lima Puluh", desa: ["Lima Puluh", "Sumber Padi (contoh)"] },
    { kecamatan: "Tanjung Tiram", desa: ["Tanjung Tiram", "Bunga Tanjung (contoh)"] },
  ],
  pematangsiantar: [
    { kecamatan: "Siantar Barat", desa: ["Simpang Dua", "Dwikora (contoh)"] },
    { kecamatan: "Siantar Timur", desa: ["Tomuan", "Asuhan (contoh)"] },
  ],
  tanjungbalai: [
    { kecamatan: "Tanjungbalai Selatan", desa: ["Karya", "Indra Sakti (contoh)"] },
    { kecamatan: "Tanjungbalai Utara", desa: ["Sei Raja", "Pahang (contoh)"] },
  ],
  binjai: [
    { kecamatan: "Binjai Kota", desa: ["Kartini", "Setia (contoh)"] },
    { kecamatan: "Binjai Barat", desa: ["Limau Sundai", "Suka Ramai (contoh)"] },
  ],
};

function loadMapping() {
  try {
    const raw = localStorage.getItem(LS_MAP_KEY);
    if (!raw) return {};
    const obj = JSON.parse(raw);
    return obj && typeof obj === "object" ? obj : {};
  } catch {
    return {};
  }
}

function saveMapping(map) {
  localStorage.setItem(LS_MAP_KEY, JSON.stringify(map));
}

function findRegionLabelByKey(key) {
  return REGION_CHOICES.find((x) => x.key === key)?.label || key;
}

export default function Dapil() {
  const stageRef = useRef(null);
  const svgHostRef = useRef(null);

  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [selectedPathId, setSelectedPathId] = useState(null);

  // pathId -> regionKey (langkat/karo/...)
  const [pathToRegion, setPathToRegion] = useState(() => loadMapping());

  const selectedRegionKey = selectedPathId ? pathToRegion[selectedPathId] : null;
  const selectedRegionLabel = selectedRegionKey ? findRegionLabelByKey(selectedRegionKey) : null;

  const rows = useMemo(() => {
    if (!selectedRegionKey) return [];
    return SUBDIV[selectedRegionKey] || [];
  }, [selectedRegionKey]);

  // inject svg (raw)
  useEffect(() => {
    if (!svgHostRef.current) return;
    svgHostRef.current.innerHTML = mapSvgRaw;
    const svg = svgHostRef.current.querySelector("svg");
    if (svg) {
      svg.classList.add(styles.mapSvgInner);
      // bikin semua path bisa diklik (yang ada stroke putih)
      svg.querySelectorAll("path").forEach((p) => {
        p.classList.add(styles.regionPath);
      });
    }
  }, []);

  // active highlight (tambah/remove class DOM)
  useEffect(() => {
    const host = svgHostRef.current;
    if (!host) return;

    host.querySelectorAll("path").forEach((p) => p.classList.remove(styles.activePath));

    if (selectedPathId) {
      const el = host.querySelector(`#${CSS.escape(selectedPathId)}`);
      if (el) el.classList.add(styles.activePath);
    }
  }, [selectedPathId]);

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1
    const ry = (px - 0.5) * 14;
    const rx = (0.5 - py) * 10;
    setTilt({ rx, ry });
  };

  const onLeave = () => setTilt({ rx: 0, ry: 0 });

  const onClickMap = (e) => {
    const t = e.target;
    if (!t) return;

    // klik cuma kalau path
    if (t.tagName?.toLowerCase() === "path") {
      const id = t.getAttribute("id");
      if (id) setSelectedPathId(id);
      return;
    }

    // klik area kosong -> unselect
    setSelectedPathId(null);
  };

  const onAssignRegion = (regionKey) => {
    if (!selectedPathId) return;
    setPathToRegion((prev) => {
      const next = { ...prev, [selectedPathId]: regionKey };
      saveMapping(next);
      return next;
    });
  };

  const onClearAssign = () => {
    if (!selectedPathId) return;
    setPathToRegion((prev) => {
      const next = { ...prev };
      delete next[selectedPathId];
      saveMapping(next);
      return next;
    });
  };

  const onResetAllMapping = () => {
    setPathToRegion({});
    saveMapping({});
    setSelectedPathId(null);
  };

  return (
    <div className={styles.wrap}>
      {/* Title */}
      <div className={styles.sectionTitleWrap}>
        <div className={styles.flag} aria-hidden="true">
          <span className={styles.flagBlue} />
          <span className={styles.flagGold} />
          <span className={styles.flagGray} />
        </div>
        <div>
          <h2 className={styles.sectionTitle}>Dapil Sumut III</h2>
          <p className={styles.sectionSubtitle}>
            Klik kab/kota pada peta → tampil kecamatan & kelurahan/desa.
          </p>
        </div>
      </div>

      <div className={styles.grid}>
        {/* MAP */}
        <div
          ref={stageRef}
          className={styles.mapStage}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          onClick={onClickMap}
          style={{
            "--rx": `${tilt.rx}deg`,
            "--ry": `${tilt.ry}deg`,
          }}
        >
          <div className={styles.mapTop}>
            <div className={styles.mapTopLeft}>
              <div className={styles.mapTitle}>Peta Interaktif</div>
              <div className={styles.mapSub}>
                {selectedPathId ? (
                  <>
                    Dipilih:{" "}
                    <b>{selectedRegionLabel || `Wilayah (${selectedPathId})`}</b>
                    {!selectedRegionKey ? (
                      <span className={styles.warn}>
                        {" "}
                        • belum di-mapping (pilih nama kab/kota di kanan)
                      </span>
                    ) : null}
                  </>
                ) : (
                  <>Klik salah satu wilayah (warna merah/abu) yang ingin kamu atur.</>
                )}
              </div>
            </div>

            <div className={styles.mapTopRight}>
              <button
                type="button"
                className={styles.smallBtn}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPathId(null);
                }}
              >
                Unselect
              </button>
              <button
                type="button"
                className={`${styles.smallBtn} ${styles.dangerBtn}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onResetAllMapping();
                }}
              >
                Reset Mapping
              </button>
            </div>
          </div>

          <div className={styles.glare} />

          <div className={styles.mapCard}>
            {/* svg injected here */}
            <div ref={svgHostRef} className={styles.svgHost} />
          </div>

          <div className={styles.legend}>
            <span className={styles.dot} /> Wilayah
            <span className={`${styles.dot} ${styles.dotActive}`} /> Dipilih
          </div>
        </div>

        {/* PANEL */}
        <div className={styles.panel}>
          <div className={styles.panelTitle}>Data Wilayah</div>

          {!selectedPathId ? (
            <div className={styles.empty}>Klik wilayah pada peta terlebih dulu.</div>
          ) : (
            <>
              <div className={styles.kv}>
                <div className={styles.k}>Path ID</div>
                <div className={styles.v}>{selectedPathId}</div>
              </div>

              <div className={styles.kv}>
                <div className={styles.k}>Kab/Kota</div>
                <div className={styles.v}>{selectedRegionLabel || "-"}</div>
              </div>

              <div className={styles.assignWrap}>
                <div className={styles.assignLabel}>Mapping kab/kota untuk path ini</div>
                <select
                  className={styles.select}
                  value={selectedRegionKey || ""}
                  onChange={(e) => onAssignRegion(e.target.value)}
                >
                  <option value="" disabled>
                    Pilih kab/kota...
                  </option>
                  {REGION_CHOICES.map((r) => (
                    <option key={r.key} value={r.key}>
                      {r.label}
                    </option>
                  ))}
                </select>

                <div className={styles.assignBtns}>
                  <button
                    type="button"
                    className={styles.smallBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      onClearAssign();
                    }}
                    disabled={!selectedRegionKey}
                  >
                    Clear
                  </button>
                </div>

                <div className={styles.hint}>
                  Mapping ini tersimpan otomatis (LocalStorage). Sekali mapping, klik berikutnya langsung tampil data.
                </div>
              </div>

              <div className={styles.sep} />

              <div className={styles.panelSubTitle}>Kecamatan & Kelurahan/Desa</div>

              {!selectedRegionKey ? (
                <div className={styles.empty}>
                  Path ini belum punya kab/kota. Pilih dulu di dropdown mapping.
                </div>
              ) : rows.length === 0 ? (
                <div className={styles.empty}>
                  Data kecamatan/desa untuk <b>{selectedRegionLabel}</b> belum diisi.
                </div>
              ) : (
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th style={{ width: 180 }}>Kecamatan</th>
                        <th>Kelurahan/Desa</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((x) => (
                        <tr key={x.kecamatan}>
                          <td className={styles.tdKec}>{x.kecamatan}</td>
                          <td>
                            <div className={styles.tags}>
                              {x.desa.map((d) => (
                                <span key={d} className={styles.tag}>
                                  {d}
                                </span>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className={styles.hint}>
                    Nanti kamu tinggal ganti isi <code>SUBDIV</code> pakai data asli (JSON/API).
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
