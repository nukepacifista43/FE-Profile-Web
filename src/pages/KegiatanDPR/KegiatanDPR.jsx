// src/pages/KegiatanDPR/KegiatanDPR.jsx
import React, { useMemo, useState, useEffect, useCallback } from "react";
import styles from "./KegiatanDPR.module.css";
import HeroWave from "../../components/Reuseable/HeroWave/HeroWave";

/* =========================================================
   MOCK DATA (Fokus: Komisi III & Badan Anggaran)
========================================================= */
const MOCK_EVENTS = [
  {
    id: "ev-2025-12-05-01",
    dateISO: "2025-12-05",
    type: "Sidang Banggar",
    title: "Sidang Badan Anggaran: Pembahasan Postur Anggaran",
    location: "Kompleks DPR RI",
    docs: [
      { kind: "Bahan Sidang", name: "Bahan Sidang Postur Anggaran.pdf", url: "#" },
      { kind: "Hasil Sidang", name: "Ringkasan Hasil Sidang.docx", url: "#" },
    ],
  },
  {
    id: "ev-2025-12-06-01",
    dateISO: "2025-12-06",
    type: "Rapat Panja / Pansus",
    title: "Rapat Panja/Pansus: Pengawasan & Rekomendasi Kebijakan",
    location: "Ruang Rapat Komisi III",
    docs: [
      { kind: "Bahan Rapat", name: "Bahan Panja Pengawasan.pdf", url: "#" },
      { kind: "Hasil Rapat", name: "Notulensi Rapat Panja.pdf", url: "#" },
    ],
  },
  {
    id: "ev-2025-12-08-01",
    dateISO: "2025-12-08",
    type: "Rapat Intern",
    title: "Rapat Intern Komisi III: Laporan Panja PNBP",
    location: "Ruang Komisi III",
    docs: [
      { kind: "Bahan Rapat", name: "Laporan Panja PNBP.pdf", url: "#" },
      { kind: "Hasil Rapat", name: "Ringkasan Kesimpulan Rapat.pdf", url: "#" },
    ],
  },
  {
    id: "ev-2025-12-08-02",
    dateISO: "2025-12-08",
    type: "RDP",
    title: "RDP Komisi III dengan Kemenkumham: Evaluasi Pelaksanaan Program",
    location: "Ruang RDP Komisi III",
    docs: [{ kind: "Bahan Diskusi", name: "Bahan Evaluasi Program.pdf", url: "#" }],
  },
  {
    id: "ev-2025-12-11-01",
    dateISO: "2025-12-11",
    type: "Kunjungan Kerja",
    title: "Kunjungan kerja: Serap aspirasi & konsolidasi program di dapil",
    location: "Dapil Sumut III",
    docs: [
      { kind: "Bahan Kunjungan", name: "Agenda Kunjungan.pdf", url: "#" },
      { kind: "Dokumentasi", name: "Dokumentasi Kegiatan.zip", url: "#" },
    ],
  },
];

const MOCK_NEWS = [
  {
    id: "n-1",
    tag: "Opini",
    date: "15 Desember 2025",
    title: "Opini: kolaborasi lintas lembaga untuk layanan publik yang lebih baik",
    category: "Opini",
    excerpt:
      "Sorotan singkat tentang pentingnya koordinasi lintas lembaga untuk mempercepat layanan publik dan penguatan akuntabilitas.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "n-2",
    tag: "Rapat",
    date: "14 Desember 2025",
    title: "Komisi III membahas penguatan sistem penegakan hukum berbasis data",
    category: "Rapat",
    excerpt:
      "Rangkuman pembahasan terkait penguatan tata kelola data, transparansi, dan efektivitas penegakan hukum.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "n-3",
    tag: "Wawancara",
    date: "12 Desember 2025",
    title: "Wawancara: arah pembaruan kebijakan dan evaluasi implementasi",
    category: "Wawancara",
    excerpt:
      "Cuplikan wawancara mengenai evaluasi implementasi kebijakan dan arah pembaruan yang lebih berdampak bagi masyarakat.",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "n-4",
    tag: "Dapil",
    date: "11 Desember 2025",
    title: "Serap aspirasi dan konsolidasi program kerja di Dapil",
    category: "Dapil",
    excerpt:
      "Kegiatan lapangan fokus menampung aspirasi warga dan merapikan prioritas program kerja berbasis kebutuhan daerah.",
    image: "https://images.unsplash.com/photo-1520975867597-0f1b69c0c95d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "n-5",
    tag: "Opini",
    date: "10 Desember 2025",
    title: "Catatan publik: penguatan fungsi pengawasan demi tata kelola yang sehat",
    category: "Opini",
    excerpt:
      "Catatan singkat tentang perlunya penguatan fungsi pengawasan untuk meningkatkan mutu kebijakan dan pelaksanaan.",
    image: "https://images.unsplash.com/photo-1546554137-f86b9593a222?q=80&w=1200&auto=format&fit=crop",
  },
];

/* =========================================================
   HELPERS
========================================================= */
function isoFromYMD(year, monthIndex, day) {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

function formatDateID(dateObj) {
  const d = dateObj.getDate().toString().padStart(2, "0");
  const m = (dateObj.getMonth() + 1).toString().padStart(2, "0");
  const y = dateObj.getFullYear();
  return `${d}-${m}-${y}`;
}

function buildCalendarMatrix(year, monthIndex) {
  const first = new Date(year, monthIndex, 1);
  const startDay = (first.getDay() + 6) % 7; // Senin=0
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const prevDays = new Date(year, monthIndex, 0).getDate();

  const cells = [];
  for (let i = 0; i < 42; i++) {
    const dayNum = i - startDay + 1;
    if (dayNum < 1) {
      cells.push({ day: prevDays + dayNum, inMonth: false });
    } else if (dayNum > daysInMonth) {
      cells.push({ day: dayNum - daysInMonth, inMonth: false });
    } else {
      cells.push({ day: dayNum, inMonth: true });
    }
  }
  return Array.from({ length: 6 }).map((_, r) => cells.slice(r * 7, r * 7 + 7));
}

const MONTHS_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

// Donut helpers
function polarToCartesian(cx, cy, r, angleDeg) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180.0;
  return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) };
}
function describeArc(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return ["M", start.x, start.y, "A", r, r, 0, largeArcFlag, 0, end.x, end.y].join(" ");
}

/* =========================================================
   HOOK: reveal on scroll
========================================================= */
function useRevealOnScroll(depsKey = "") {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-anim]"));
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add(styles.in);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "80px 0px -40px 0px" }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [depsKey]);
}

/* =========================================================
   UI: Modal Dokumen
========================================================= */
function DocumentModal({ open, onClose, title, meta, docs = [] }) {
  useEffect(() => {
    if (!open) return;
    const onEsc = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className={styles.modalOverlay} role="dialog" aria-modal="true" aria-label="Dokumen kegiatan">
      <button className={styles.modalBackdrop} onClick={onClose} aria-label="Tutup modal" />
      <div className={styles.modalCard}>
        <div className={styles.modalHead}>
          <div className={styles.modalTitleWrap}>
            <div className={styles.modalBadge}>Dokumen</div>
            <h3 className={styles.modalTitle}>{title}</h3>
            {meta ? <div className={styles.modalMeta}>{meta}</div> : null}
          </div>
          <button className={styles.modalClose} onClick={onClose} aria-label="Tutup">
            ✕
          </button>
        </div>

        <div className={styles.modalBody}>
          {docs.length ? (
            <div className={styles.docList}>
              {docs.map((d, idx) => (
                <div key={`${d.name}-${idx}`} className={styles.docRow}>
                  <div className={styles.docLeft}>
                    <div className={styles.docKind}>{d.kind}</div>
                    <div className={styles.docName}>{d.name}</div>
                  </div>
                  <div className={styles.docActions}>
                    <a className={styles.docBtnGhost} href={d.url} target="_blank" rel="noreferrer">
                      Lihat
                    </a>
                    <a className={styles.docBtn} href={d.url} download>
                      Download
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.modalEmpty}>Dokumen belum tersedia.</div>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   UI: Donut interaktif (click segment = filter type)
========================================================= */
function DonutChart({ segments, activeLabel, onPick }) {
  const total = segments.reduce((a, b) => a + b.value, 0);
  const cx = 76;
  const cy = 76;
  const r = 58;
  let current = 0;

  return (
    <div className={styles.donutWrap} data-anim="fadeUp">
      <div className={styles.donutStage}>
        <svg className={styles.donut} width="152" height="152" viewBox="0 0 152 152" role="img" aria-label="Statistik agenda">
          <circle className={styles.donutTrack} cx={cx} cy={cy} r={r} />
          {segments.map((s) => {
            const start = (current / total) * 360;
            const end = ((current + s.value) / total) * 360;
            current += s.value;

            const isActive = activeLabel === s.label;
            return (
              <path
                key={s.label}
                d={describeArc(cx, cy, r, start, end)}
                className={[styles.donutSeg, isActive ? styles.donutSegActive : ""].join(" ")}
                style={{ stroke: `var(${s.cssVar})` }}
                strokeWidth="14"
                fill="none"
                strokeLinecap="round"
                onClick={() => onPick?.(isActive ? null : s.label)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onPick?.(isActive ? null : s.label)}
                aria-label={`Filter: ${s.label}`}
              />
            );
          })}
          <circle className={styles.donutHole} cx={cx} cy={cy} r="44" />
        </svg>

        <div className={styles.donutCenter}>
          <div className={styles.donutCenterTitle}>Total</div>
          <div className={styles.donutCenterValue}>{total}</div>
          <div className={styles.donutCenterHint}>{activeLabel ? `Filter: ${activeLabel}` : "Klik segmen untuk filter"}</div>
        </div>
      </div>

      <div className={styles.legend}>
        {segments.map((s) => {
          const isActive = activeLabel === s.label;
          return (
            <button
              key={s.label}
              className={[styles.legendRow, isActive ? styles.legendRowActive : ""].join(" ")}
              onClick={() => onPick?.(isActive ? null : s.label)}
              type="button"
            >
              <span className={styles.legendDot} style={{ background: `var(${s.cssVar})` }} />
              <span className={styles.legendLabel}>{s.label}</span>
              <span className={styles.legendValue}>{s.value}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   PAGE
========================================================= */
export default function KegiatanDPR() {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth());
  const [year, setYear] = useState(now.getFullYear());
  const [activeDay, setActiveDay] = useState(now.getDate());

  // Interaksi donut -> filter type
  const [activeType, setActiveType] = useState(null);

  // Modal dokumen
  const [modal, setModal] = useState({ open: false, title: "", meta: "", docs: [] });

  // News -> rolldown/scroll
  const [tab, setTab] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);
  const [openNewsId, setOpenNewsId] = useState(null);

  const rows = useMemo(() => buildCalendarMatrix(year, month), [year, month]);

  const selectedISO = useMemo(() => isoFromYMD(year, month, activeDay), [year, month, activeDay]);
  const selectedDateLabel = useMemo(() => formatDateID(new Date(year, month, activeDay)), [year, month, activeDay]);

  // Event map by ISO date (untuk dot kalender)
  const eventMap = useMemo(() => {
    const m = new Map();
    MOCK_EVENTS.forEach((ev) => {
      m.set(ev.dateISO, (m.get(ev.dateISO) || []).concat(ev));
    });
    return m;
  }, []);

  // Segments from events
  const chartSegments = useMemo(() => {
    const counts = {};
    MOCK_EVENTS.forEach((e) => {
      counts[e.type] = (counts[e.type] || 0) + 1;
    });

    const colorMap = {
      "Rapat Kerja": "--seg1",
      RDP: "--seg2",
      "Rapat Panja / Pansus": "--seg3",
      "Sidang Banggar": "--seg4",
      "Rapat Intern": "--seg5",
      "Kunjungan Kerja": "--seg6",
    };

    const fallbackVars = ["--seg1", "--seg2", "--seg3", "--seg4", "--seg5", "--seg6"];
    const keys = Object.keys(counts);
    return keys.map((k, i) => ({
      label: k,
      value: counts[k],
      cssVar: colorMap[k] || fallbackVars[i % fallbackVars.length],
    }));
  }, []);

  // agenda untuk tanggal dipilih (+ filter tipe donut)
  const agendaForSelectedDay = useMemo(() => {
    const items = (eventMap.get(selectedISO) || []).slice();
    if (!activeType) return items;
    return items.filter((x) => x.type === activeType);
  }, [eventMap, selectedISO, activeType]);

  // agenda list "terkini" (right column) = gabungan (sort desc date) + filter donut
  const agendaLatest = useMemo(() => {
    const arr = MOCK_EVENTS.slice().sort((a, b) => b.dateISO.localeCompare(a.dateISO));
    const filtered = activeType ? arr.filter((x) => x.type === activeType) : arr;
    return filtered.slice(0, 6);
  }, [activeType]);

  const openDocs = useCallback((ev) => {
    setModal({
      open: true,
      title: ev.title,
      meta: `${ev.type} • ${ev.location || "-"} • ${ev.dateISO}`,
      docs: ev.docs || [],
    });
  }, []);

  const closeModal = useCallback(() => setModal((p) => ({ ...p, open: false })), []);

  // News filter & rolldown (no pagination)
  const filteredNews = useMemo(() => {
    if (tab === "All") return MOCK_NEWS;
    return MOCK_NEWS.filter((n) => n.category === tab);
  }, [tab]);

  useEffect(() => {
    setVisibleCount(6);
    setOpenNewsId(null);
  }, [tab]);

  const visibleNews = filteredNews.slice(0, visibleCount);
  const canLoadMore = visibleCount < filteredNews.length;

  // Reveal on scroll
  useRevealOnScroll(`${month}-${year}-${activeType}-${tab}-${visibleCount}`);

  return (
    <div className={styles.page}>
      {/* =========================
          HERO (pakai HeroWave component)
         ========================= */}
      <header className={styles.hero}>
        <HeroWave height="560px" rotate={180} top={-40} opacity={0.85} />

        <div className={styles.heroInner}>
          <div className={styles.heroBadge} aria-hidden="true" data-anim="fadeUp">
            Agenda • Rapat • Sidang • Kunjungan
          </div>

          <h1 className={styles.heroTitle} data-anim="fadeUp">
            Kegiatan <span>DPR</span>
          </h1>

          <p className={styles.heroSubtitle} data-anim="fadeUp">
            Kalender agenda terhubung dengan rapat/sidang/kunjungan Hinca (mock). Klik tanggal untuk melihat detail kegiatan dan dokumen.
          </p>

          <div className={styles.heroQuick} data-anim="fadeUp">
            <div className={styles.heroQuickItem}>
              <div className={styles.heroQuickLabel}>Tanggal dipilih</div>
              <div className={styles.heroQuickValue}>{selectedDateLabel}</div>
            </div>

            <div className={styles.heroQuickDivider} />

            <div className={styles.heroQuickItem}>
              <div className={styles.heroQuickLabel}>Agenda hari ini</div>
              <div className={styles.heroQuickValue}>{(eventMap.get(selectedISO) || []).length}</div>
            </div>

            <div className={styles.heroQuickDivider} />

            <button
              type="button"
              className={styles.heroQuickCta}
              onClick={() => document.getElementById("agenda-section")?.scrollIntoView({ behavior: "smooth", block: "start" })}
            >
              Lihat Agenda ↓
            </button>
          </div>
        </div>

        <div className={styles.heroGlow} aria-hidden="true" />
      </header>

      {/* =========================
          BODY
         ========================= */}
      <main className={styles.main}>
        {/* SECTION: Agenda */}
        <section id="agenda-section" className={styles.section}>
          <div className={styles.sectionHead} data-anim="fadeUp">
            <div className={styles.flag} aria-hidden="true">
              <span className={styles.flagBlue} />
              <span className={styles.flagGold} />
              <span className={styles.flagGray} />
            </div>
            <div className={styles.sectionHeadText}>
              <h2 className={styles.sectionTitle}>Agenda Rapat &amp; Sidang</h2>
              <div className={styles.sectionHint}>
                Interaktif: klik segmen donut untuk filter tipe agenda, klik tanggal untuk melihat agenda harian.
              </div>
            </div>
          </div>

          <div className={styles.agendaGrid}>
            {/* Left column */}
            <div className={styles.leftCol}>
              <div className={styles.cardLift}>
                <DonutChart segments={chartSegments} activeLabel={activeType} onPick={setActiveType} />
              </div>

              {/* Calendar */}
              <div className={styles.calendarCard} data-anim="fadeUp">
                <div className={styles.calendarTop}>
                  <button
                    className={styles.calBtn}
                    onClick={() => {
                      const d = new Date(year, month - 1, 1);
                      setMonth(d.getMonth());
                      setYear(d.getFullYear());
                    }}
                    aria-label="Bulan sebelumnya"
                    type="button"
                  >
                    ‹
                  </button>

                  <div className={styles.calSelects}>
                    <select className={styles.select} value={month} onChange={(e) => setMonth(Number(e.target.value))} aria-label="Pilih bulan">
                      {MONTHS_ID.map((m, i) => (
                        <option key={m} value={i}>
                          {m}
                        </option>
                      ))}
                    </select>

                    <select className={styles.select} value={year} onChange={(e) => setYear(Number(e.target.value))} aria-label="Pilih tahun">
                      {Array.from({ length: 7 }).map((_, i) => {
                        const y = now.getFullYear() - 3 + i;
                        return (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  <button
                    className={styles.calBtn}
                    onClick={() => {
                      const d = new Date(year, month + 1, 1);
                      setMonth(d.getMonth());
                      setYear(d.getFullYear());
                    }}
                    aria-label="Bulan berikutnya"
                    type="button"
                  >
                    ›
                  </button>
                </div>

                <div className={styles.calendarGrid}>
                  {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                    <div key={d} className={styles.calDow}>
                      {d}
                    </div>
                  ))}

                  {rows.flat().map((cell, idx) => {
                    const isActive = cell.inMonth && cell.day === activeDay;
                    const iso = cell.inMonth ? isoFromYMD(year, month, cell.day) : null;
                    const count = iso ? (eventMap.get(iso) || []).length : 0;
                    const hasEvents = cell.inMonth && count > 0;

                    return (
                      <button
                        key={idx}
                        className={[
                          styles.dayBtn,
                          cell.inMonth ? styles.inMonth : styles.outMonth,
                          isActive ? styles.dayActive : "",
                          hasEvents ? styles.dayHasEvents : "",
                        ].join(" ")}
                        onClick={() => {
                          if (!cell.inMonth) return;
                          setActiveDay(cell.day);
                        }}
                        aria-label={`Tanggal ${cell.day}`}
                        type="button"
                      >
                        <span className={styles.dayNum}>{cell.day}</span>
                        {hasEvents ? <span className={styles.dayDot} aria-hidden="true" /> : null}
                      </button>
                    );
                  })}
                </div>

                <div className={styles.calendarHint}>
                  <div className={styles.hintLeft}>
                    <span className={styles.hintLabel}>Tanggal dipilih:</span>
                    <span className={styles.hintValue}>{selectedDateLabel}</span>
                  </div>
                  <div className={styles.hintRight}>
                    <span className={styles.hintChip}>{(eventMap.get(selectedISO) || []).length} agenda</span>
                  </div>
                </div>

                {/* List agenda untuk hari dipilih */}
                <div className={styles.dayAgenda} data-anim="fadeUp">
                  <div className={styles.dayAgendaHead}>
                    <div className={styles.dayAgendaTitle}>Agenda pada {selectedDateLabel}</div>
                    {activeType ? (
                      <button className={styles.clearFilter} type="button" onClick={() => setActiveType(null)}>
                        Reset filter
                      </button>
                    ) : null}
                  </div>

                  {agendaForSelectedDay.length ? (
                    <div className={styles.dayAgendaList}>
                      {agendaForSelectedDay.map((ev) => (
                        <button key={ev.id} className={styles.dayAgendaItem} type="button" onClick={() => openDocs(ev)}>
                          <div className={styles.dayAgendaType}>{ev.type}</div>
                          <div className={styles.dayAgendaText}>
                            <div className={styles.dayAgendaTtl}>{ev.title}</div>
                            <div className={styles.dayAgendaLoc}>{ev.location}</div>
                          </div>
                          <div className={styles.dayAgendaCta}>Dokumen →</div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className={styles.dayAgendaEmpty}>Tidak ada agenda pada tanggal ini.</div>
                  )}
                </div>
              </div>
            </div>

            {/* Right column agenda list */}
            <div className={styles.rightCol}>
              <div className={styles.agendaList} data-anim="fadeUp">
                {agendaLatest.map((ev, i) => (
                  <article key={ev.id} className={styles.agendaItem} style={{ transitionDelay: `${90 + i * 70}ms` }} data-anim="fadeUp">
                    <div className={styles.agendaMeta}>
                      <span className={styles.clock} aria-hidden="true">
                        ⏱
                      </span>
                      <span className={styles.updated}>
                        {ev.dateISO} • {ev.type}
                      </span>
                    </div>

                    <h3 className={styles.agendaTitle}>{ev.title}</h3>

                    <button className={styles.docLinkBtn} type="button" onClick={() => openDocs(ev)}>
                      <span className={styles.dlIcon} aria-hidden="true">
                        ⤓
                      </span>
                      Lihat Dokumen
                    </button>
                  </article>
                ))}
              </div>

              <div className={styles.moreWrap} data-anim="fadeUp">
                <div className={styles.moreHint}>
                  {activeType ? (
                    <>
                      Menampilkan agenda dengan filter <b>{activeType}</b>.{" "}
                      <button type="button" className={styles.moreReset} onClick={() => setActiveType(null)}>
                        Reset
                      </button>
                    </>
                  ) : (
                    "Menampilkan agenda terkini (mock)."
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: Berita (roll-down + scroll) */}
        <section className={styles.sectionNews}>
          <div className={styles.sectionHead} data-anim="fadeUp">
            <div className={styles.flag} aria-hidden="true">
              <span className={styles.flagBlue} />
              <span className={styles.flagGold} />
              <span className={styles.flagGray} />
            </div>
            <div className={styles.sectionHeadText}>
              <h2 className={styles.sectionTitleAlt}>Berita &amp; Update</h2>
              <div className={styles.sectionHint}>Mode rolldown: klik card untuk membuka detail (tanpa pindah page).</div>
            </div>
          </div>

          {/* Tabs */}
          <div className={styles.tabs} data-anim="fadeUp">
            {["All", "Opini", "Rapat", "Wawancara", "Dapil"].map((t) => (
              <button key={t} className={[styles.tabBtn, tab === t ? styles.tabActive : ""].join(" ")} onClick={() => setTab(t)} type="button">
                {t}
              </button>
            ))}
          </div>

          {/* News list (scroll container) */}
          <div className={styles.newsScroller} data-anim="fadeUp" role="region" aria-label="Daftar berita">
            <div className={styles.newsList}>
              {visibleNews.map((n, i) => {
                const isOpen = openNewsId === n.id;
                return (
                  <article key={n.id} className={[styles.newsCard, isOpen ? styles.newsOpen : ""].join(" ")} style={{ transitionDelay: `${60 + i * 50}ms` }}>
                    <button
                      type="button"
                      className={styles.newsToggle}
                      onClick={() => setOpenNewsId((p) => (p === n.id ? null : n.id))}
                      aria-expanded={isOpen}
                    >
                      <div className={styles.newsLeft}>
                        <div className={styles.newsImage} style={{ backgroundImage: `url(${n.image})` }} aria-hidden="true" />
                      </div>

                      <div className={styles.newsBody}>
                        <div className={styles.newsTopRow}>
                          <div className={styles.newsTag}>{n.tag}</div>
                          <div className={styles.newsDate}>
                            <span className={styles.calIcon} aria-hidden="true">
                              📅
                            </span>
                            {n.date}
                          </div>
                        </div>

                        <h3 className={styles.newsTitle}>{n.title}</h3>

                        <div className={styles.newsHintRow}>
                          <span className={styles.newsHint}>{isOpen ? "Tutup detail" : "Buka detail"}</span>
                          <span className={styles.newsChevron} aria-hidden="true">
                            {isOpen ? "▴" : "▾"}
                          </span>
                        </div>
                      </div>
                    </button>

                    <div className={styles.newsRoll} aria-hidden={!isOpen}>
                      <div className={styles.newsRollInner}>
                        <p className={styles.newsExcerpt}>{n.excerpt}</p>

                        <div className={styles.newsActions}>
                          <button className={styles.newsBtnGhost} type="button">
                            Lihat Selengkapnya
                          </button>
                          <button className={styles.newsBtn} type="button">
                            Bagikan
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className={styles.newsFooterBar}>
              {canLoadMore ? (
                <button className={styles.loadMoreBtn} type="button" onClick={() => setVisibleCount((p) => p + 4)}>
                  Muat lebih banyak
                </button>
              ) : (
                <div className={styles.newsEnd}>Semua berita sudah ditampilkan.</div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Modal */}
      <DocumentModal open={modal.open} onClose={closeModal} title={modal.title} meta={modal.meta} docs={modal.docs} />
    </div>
  );
}
