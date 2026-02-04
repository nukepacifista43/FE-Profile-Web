// src/pages/Home/Sections/UpdateHomeSection.jsx
import React, { useEffect, useMemo, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import styles from "../Home.module.css";

const safeText = (v, fallback = "-") => (v == null || v === "" ? fallback : String(v));

const toDateText = (v) => {
  try {
    if (!v) return "";
    const d = new Date(v);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });
  } catch {
    return "";
  }
};

export default function UpdateHomeSection({ sectionRefs, isVisible, variant = "page" }) {
  const [loading, setLoading] = useState(true);

  // fallback aman kalau dipanggil dari hero
  const safeRefs = sectionRefs || { current: {} };
  const safeVisible = isVisible || {};

  const [data, setData] = useState({
    agenda: [],
    buku: [],
    torsaArtikel: [],
    torsaVideo: [],
    sibukkaVideo: [],
  });

  // ✅ MOCK (lebih dari 1, biar hero bisa rotate)
  const mock = useMemo(
    () => ({
      agenda: [
        {
          id: "a1",
          title: "Rapat Kerja Komisi III DPR RI",
          date: "2026-01-31",
          subtitle: "Pembahasan agenda strategis dan isu penegakan hukum nasional.",
        },
        {
          id: "a2",
          title: "RDP Komisi III DPR RI",
          date: "2026-01-29",
          subtitle: "Evaluasi kebijakan dan penyerapan aspirasi publik.",
        },
        {
          id: "a3",
          title: "Kunjungan Kerja Komisi III",
          date: "2026-01-26",
          subtitle: "Dialog langsung dengan pemangku kepentingan daerah.",
        },
      ],
      buku: [
        {
          id: "b1",
          title: "Menjaga Nadi Negeri",
          date: "2026-01-25",
          subtitle: "Rilisan terbaru — sorotan demokrasi, hukum, dan kepentingan rakyat.",
        },
        {
          id: "b2",
          title: "Catatan Parlemen & Hukum",
          date: "2026-01-20",
          subtitle: "Kompilasi pemikiran dan pengalaman di ruang legislasi.",
        },
      ],
      torsaArtikel: [
        {
          id: "t1",
          title: "Torsa Politik: Demokrasi & Supremasi Hukum",
          date: "2026-01-27",
          subtitle: "Opini terbaru dari perspektif kerja konstitusional.",
        },
        {
          id: "t2",
          title: "Torsa Politik: Kepastian Hukum untuk Rakyat",
          date: "2026-01-22",
          subtitle: "Ringkasan sikap dan analisis terhadap isu aktual.",
        },
      ],
      torsaVideo: [
        {
          id: "tv1",
          title: "Video Torsa: Isu Hukum Terkini",
          date: "2026-01-29",
          subtitle: "Cuplikan opini — disampaikan ringkas dan tegas.",
        },
        {
          id: "tv2",
          title: "Video Torsa: Reformasi Penegakan Hukum",
          date: "2026-01-24",
          subtitle: "Pandangan strategis untuk penguatan institusi.",
        },
      ],
      sibukkaVideo: [
        {
          id: "s1",
          title: "Sibukka Pikkiran — Episode 1",
          date: "2026-01-26",
          subtitle: "Playlist update terbaru untuk publik.",
        },
        {
          id: "s2",
          title: "Sibukka Pikkiran — Episode 2",
          date: "2026-01-21",
          subtitle: "Pembahasan topik hangat dengan gaya ringan.",
        },
      ],
    }),
    []
  );

  // ✅ Fetch tetap ada (kalau endpoint belum ada, dia fallback ke mock)
  useEffect(() => {
    let mounted = true;

    async function run() {
      try {
        setLoading(true);

        const base = import.meta?.env?.VITE_API_URL || "http://localhost:3000/v1/api";

        const reqs = await Promise.allSettled([
          fetch(`${base}/guest/agenda?limit=6`).then((r) => r.json()),
          fetch(`${base}/guest/publikasi/buku?limit=6`).then((r) => r.json()),
          fetch(`${base}/guest/publikasi/torsa-artikel?limit=6`).then((r) => r.json()),
          fetch(`${base}/guest/publikasi/torsa-video?limit=6`).then((r) => r.json()),
          fetch(`${base}/guest/publikasi/sibukka-video?limit=6`).then((r) => r.json()),
        ]);

        if (!mounted) return;

        const pick = (i, key) => {
          const res = reqs[i];
          if (res.status !== "fulfilled") return mock[key];
          const payload = res.value;
          const rows = Array.isArray(payload?.data) ? payload.data : null;
          return rows && rows.length ? rows : mock[key];
        };

        setData({
          agenda: pick(0, "agenda"),
          buku: pick(1, "buku"),
          torsaArtikel: pick(2, "torsaArtikel"),
          torsaVideo: pick(3, "torsaVideo"),
          sibukkaVideo: pick(4, "sibukkaVideo"),
        });
      } catch {
        if (!mounted) return;
        setData(mock);
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    }

    run();
    return () => {
      mounted = false;
    };
  }, [mock]);

  // ======================================================
  // HERO: gabungkan semua kategori jadi list carousel
  // ======================================================
  const heroItems = useMemo(() => {
    const make = (category, label, to, image, items) =>
      (items || []).map((it) => ({
        _id: `${category}-${it.id || it.title}`,
        category,
        label,
        to,
        image,
        title: it.title || it.judul || it.name,
        subtitle: it.subtitle || it.ringkasan || it.keterangan,
        date: it.date || it.tanggal || it.updated_at || it.created_at,
      }));

    const all = [
      ...make("agenda", "AGENDA DPR", "/kegiatandpr", "/images/Hinca-rapat.jfif", data.agenda),
      ...make("buku", "BUKU TERBARU", "/publikasi#buku", "/images/HincaDPR.png", data.buku),
      ...make("torsaArtikel", "TORSA POLITIK", "/publikasi#torsapolitik", "/images/Berita1.jpeg", data.torsaArtikel),
      ...make("torsaVideo", "VIDEO TORSA", "/publikasi#videotorsa", "/images/Hinca1.JPG", data.torsaVideo),
      ...make("sibukka", "SIBUKKA PIKKIRAN", "/publikasi#sibukka", "/images/Hinca2.JPG", data.sibukkaVideo),
    ];

    // urutkan dari yang paling baru
    const getTime = (x) => {
      const t = x?.date ? new Date(x.date).getTime() : 0;
      return Number.isFinite(t) ? t : 0;
    };

    return all.sort((a, b) => getTime(b) - getTime(a));
  }, [data]);

  const [active, setActive] = useState(0);

  // reset index kalau data berubah
  useEffect(() => {
    if (!heroItems.length) return;
    setActive(0);
  }, [heroItems.length]);

  // auto-rotate
  useEffect(() => {
    if (variant !== "hero") return;
    if (!heroItems.length) return;

    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % heroItems.length);
    }, 4200);

    return () => clearInterval(id);
  }, [variant, heroItems.length]);

  const goPrev = useCallback(() => {
    if (!heroItems.length) return;
    setActive((p) => (p - 1 + heroItems.length) % heroItems.length);
  }, [heroItems.length]);

  const goNext = useCallback(() => {
    if (!heroItems.length) return;
    setActive((p) => (p + 1) % heroItems.length);
  }, [heroItems.length]);

  if (variant === "hero") {
    if (!heroItems.length) return null;

    const it = heroItems[active];

    return (
      <div className={styles.UpdateHeroFloatWrap}>
        <Link to={it.to} className={styles.UpdateHeroFloatCard} aria-label="Lihat update terbaru">
          <div className={styles.UpdateHeroFloatLeft}>
            <img src={it.image} alt={safeText(it.title, "Update")} className={styles.UpdateHeroFloatImg} />
          </div>

          <div className={styles.UpdateHeroFloatRight}>
            <div className={styles.UpdateHeroFloatTop}>
              <span className={styles.UpdateHeroFloatLabel}>{it.label}</span>
              <span className={styles.UpdateHeroFloatDate}>{toDateText(it.date)}</span>
            </div>

            <div className={styles.UpdateHeroFloatTitle}>{safeText(it.title, "Update terbaru")}</div>
            <div className={styles.UpdateHeroFloatSub}>{safeText(it.subtitle, "")}</div>

            <div className={styles.UpdateHeroFloatBottom}>
              <span className={styles.UpdateHeroFloatHint}>
                {loading ? "Memuat update..." : `Update ${active + 1} dari ${heroItems.length}`}
              </span>

              <div className={styles.UpdateHeroFloatControls}>
                <button type="button" className={styles.UpdateHeroBtn} onClick={goPrev} aria-label="Sebelumnya">
                  ‹
                </button>

                <div className={styles.UpdateHeroDots} aria-label="Indikator update">
                  {heroItems.slice(0, 6).map((d, idx) => (
                    <button
                      key={d._id}
                      type="button"
                      className={`${styles.UpdateHeroDot} ${idx === active ? styles.UpdateHeroDotActive : ""}`}
                      onClick={() => setActive(idx)}
                      aria-label={`Ke update ${idx + 1}`}
                    />
                  ))}
                </div>

                <button type="button" className={styles.UpdateHeroBtn} onClick={goNext} aria-label="Berikutnya">
                  ›
                </button>
              </div>
            </div>
          </div>
        </Link>
      </div>
    );
  }

  // ======================================================
  // PAGE SECTION: tetap layout kamu, tapi link typo dibenerin
  // ======================================================
  const top = (arr) => (Array.isArray(arr) && arr.length ? arr[0] : null);
  const agendaTop = top(data.agenda);
  const bukuTop = top(data.buku);
  const torsaArtikelTop = top(data.torsaArtikel);
  const torsaVideoTop = top(data.torsaVideo);
  const sibukkaTop = top(data.sibukkaVideo);

  return (
    <section
      id="update-terbaru"
      ref={(el) => (safeRefs.current["update-terbaru"] = el)}
      className={[
        styles.UpdateSection,
        styles.sectionContainer,
        safeVisible["update-terbaru"] ? styles.sectionVisible : "",
      ].join(" ")}
    >
      <div className={styles.UpdateInner}>
        <div className={styles.UpdateHeader}>
          <div className={styles.decorationBoxes}>
            <span className={`${styles.decorationBox} ${styles.decorationBoxBlue} ${styles.animationDecoBox}`} />
            <span className={`${styles.decorationBox} ${styles.decorationBoxYellow} ${styles.animationDecoBox}`} />
            <span className={`${styles.decorationBox} ${styles.decorationBoxGray} ${styles.animationDecoBox}`} />
          </div>

          <h2 className={`${styles.UpdateTitle} ${styles.luxFadeUp}`}>Update Terbaru</h2>
          <div className={styles.titleUnderline} />
        </div>

        <div className={styles.UpdateGrid}>
          <div className={`${styles.UpdateCard} ${styles.luxHoverLift}`}>
            <div className={styles.UpdateCardTop}>
              <div>
                <div className={styles.UpdateBadge}>Kegiatan DPR</div>
                <h3 className={styles.UpdateCardTitle}>Agenda Terbaru</h3>
              </div>

              <Link className={styles.UpdateActionLink} to="/kegiatandpr">
                Lihat semua →
              </Link>
            </div>

            <div className={styles.UpdateList}>
              {(data.agenda || []).slice(0, 4).map((it, idx) => (
                <div key={it.id || idx} className={styles.UpdateRow}>
                  <div className={styles.UpdateRowDate}>{toDateText(it.date || it.tanggal || it.updated_at)}</div>
                  <div className={styles.UpdateRowMain}>
                    <div className={styles.UpdateRowTitle}>{safeText(it.title || it.name || it.judul)}</div>
                    <div className={styles.UpdateRowSub}>{safeText(it.subtitle || it.ringkasan || it.keterangan, "")}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.UpdateHint}>
              {loading ? "Memuat update..." : agendaTop ? "Terakhir diperbarui berdasarkan agenda terbaru." : "Belum ada agenda."}
            </div>
          </div>

          <div className={`${styles.UpdateCard} ${styles.luxHoverLift}`}>
            <div className={styles.UpdateCardTop}>
              <div>
                <div className={styles.UpdateBadgeAlt}>Publikasi</div>
                <h3 className={styles.UpdateCardTitle}>Update Konten</h3>
              </div>

              <Link className={styles.UpdateActionLink} to="/publikasi">
                Buka publikasi →
              </Link>
            </div>

            <div className={styles.UpdateMiniGrid}>
              <Mini
                label="Buku"
                date={toDateText(bukuTop?.date || bukuTop?.updated_at)}
                title={safeText(bukuTop?.title || bukuTop?.judul, "Belum ada update buku")}
                subtitle={safeText(bukuTop?.subtitle || bukuTop?.ringkasan, "")}
                to="/publikasi#buku"
              />
              <Mini
                label="Torsa Politik (Artikel)"
                date={toDateText(torsaArtikelTop?.date || torsaArtikelTop?.updated_at)}
                title={safeText(torsaArtikelTop?.title || torsaArtikelTop?.judul, "Belum ada update artikel")}
                subtitle={safeText(torsaArtikelTop?.subtitle || torsaArtikelTop?.ringkasan, "")}
                to="/publikasi#torsapolitik"
              />
              <Mini
                label="Torsa Politik (Video)"
                date={toDateText(torsaVideoTop?.date || torsaVideoTop?.updated_at)}
                title={safeText(torsaVideoTop?.title || torsaVideoTop?.judul, "Belum ada update video")}
                subtitle={safeText(torsaVideoTop?.subtitle || torsaVideoTop?.ringkasan, "")}
                to="/publikasi#videotorsa"
              />
              <Mini
                label="Sibukka Pikkiran"
                date={toDateText(sibukkaTop?.date || sibukkaTop?.updated_at)}
                title={safeText(sibukkaTop?.title || sibukkaTop?.judul, "Belum ada update Sibukka")}
                subtitle={safeText(sibukkaTop?.subtitle || sibukkaTop?.ringkasan, "")}
                to="/publikasi#sibukka"
              />
            </div>

            <div className={styles.UpdateHint}>
              {loading ? "Memuat update..." : "Ringkasan per kategori (buku, artikel, video, playlist)."}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Mini({ label, date, title, subtitle, to }) {
  return (
    <Link to={to} className={styles.UpdateMini}>
      <div className={styles.UpdateMiniTop}>
        <span className={styles.UpdateMiniLabel}>{label}</span>
        {date ? <span className={styles.UpdateMiniDate}>{date}</span> : null}
      </div>
      <div className={styles.UpdateMiniTitle}>{title}</div>
      {subtitle ? <div className={styles.UpdateMiniSub}>{subtitle}</div> : null}
    </Link>
  );
}
