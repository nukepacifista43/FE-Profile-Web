// src/pages/KegiatanDPR/KegiatanDPR.jsx
import React, { useMemo, useState, useEffect, useCallback } from "react";
import styles from "./KegiatanDPR.module.css";
import HeroWave from "../../components/Reuseable/HeroWave/HeroWave";

import KegiatanHero from "./Sections/KegiatanHero";
import KegiatanAgenda from "./Sections/KegiatanAgenda";
import KegiatanBerita from "./Sections/KegiatanBerita";

import { MOCK_EVENTS, MOCK_NEWS } from "./mocks/Kegiatan.mock";

/* =========================================================
   MOCK DATA (Fokus: Komisi III & Badan Anggaran)
   NOTE: Data langsung pakai MOCK_EVENTS / MOCK_NEWS (tanpa state),
   supaya tidak ada hook dipanggil di luar component.
========================================================= */

/* =========================================================
   HELPERS (tetap sama)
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
    if (dayNum < 1) cells.push({ day: prevDays + dayNum, inMonth: false });
    else if (dayNum > daysInMonth) cells.push({ day: dayNum - daysInMonth, inMonth: false });
    else cells.push({ day: dayNum, inMonth: true });
  }
  return Array.from({ length: 6 }).map((_, r) => cells.slice(r * 7, r * 7 + 7));
}
const MONTHS_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

// Donut helpers (tetap sama)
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
   HOOK: reveal on scroll (tetap sama)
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
   UI: Modal Dokumen (tetap sama)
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
    <div className={styles.modalOverlay} role="dialog" aria-modal="true">
      <button className={styles.modalBackdrop} onClick={onClose} aria-label="Tutup modal" type="button" />
      <div className={styles.modalCard}>
        <div className={styles.modalHead}>
          <div className={styles.modalTitleWrap}>
            <div className={styles.modalBadge}>Dokumen</div>
            <h3 className={styles.modalTitle}>{title}</h3>
            <div className={styles.modalMeta}>{meta}</div>
          </div>
          <button className={styles.modalClose} onClick={onClose} type="button" aria-label="Tutup">
            ✕
          </button>
        </div>

        <div className={styles.modalBody}>
          {docs?.length ? (
            <div className={styles.docList}>
              {docs.map((d, idx) => (
                <div key={idx} className={styles.docRow}>
                  <div className={styles.docLeft}>
                    <div className={styles.docKind}>{d.kind}</div>
                    <div className={styles.docName}>{d.name}</div>
                  </div>
                  <div className={styles.docActions}>
                    <a className={styles.docBtn} href={d.url} target="_blank" rel="noreferrer">
                      Buka
                    </a>
                    <a className={styles.docBtnGhost} href={d.url} download>
                      Unduh
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.modalEmpty}>Tidak ada dokumen.</div>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   UI: DonutChart (tetap sama)
========================================================= */
function DonutChart({ segments = [], activeLabel = null, onPick }) {
  const cx = 76;
  const cy = 76;
  const r = 60;
  const total = segments.reduce((a, b) => a + b.value, 0) || 1;

  let acc = 0;
  const arcs = segments.map((s) => {
    const start = (acc / total) * 360;
    acc += s.value;
    const end = (acc / total) * 360;
    return { ...s, start, end };
  });

  return (
    <div className={styles.donutWrap} data-anim="fadeUp">
      <div className={styles.donutStage}>
        <svg className={styles.donut} viewBox="0 0 152 152" aria-label="Ringkasan agenda">
          <circle className={styles.donutTrack} cx={cx} cy={cy} r={r} />
          {arcs.map((s) => {
            const d = describeArc(cx, cy, r, s.start, s.end);
            const isActive = activeLabel === s.label;
            return (
              <path
                key={s.label}
                d={d}
                fill="none"
                stroke={`var(${s.cssVar})`}
                strokeWidth="14"
                strokeLinecap="round"
                className={[styles.donutSeg, isActive ? styles.donutSegActive : ""].join(" ")}
                onClick={() => onPick?.(isActive ? null : s.label)}
                aria-label={`Filter ${s.label}`}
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

  const [activeType, setActiveType] = useState(null);
  const [modal, setModal] = useState({ open: false, title: "", meta: "", docs: [] });

  const [tab, setTab] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);
  const [openNewsId, setOpenNewsId] = useState(null);

  const rows = useMemo(() => buildCalendarMatrix(year, month), [year, month]);

  const selectedISO = useMemo(() => isoFromYMD(year, month, activeDay), [year, month, activeDay]);
  const selectedDateLabel = useMemo(() => formatDateID(new Date(year, month, activeDay)), [year, month, activeDay]);

  const eventMap = useMemo(() => {
    const m = new Map();
    MOCK_EVENTS.forEach((ev) => {
      m.set(ev.dateISO, (m.get(ev.dateISO) || []).concat(ev));
    });
    return m;
  }, []);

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

  const agendaForSelectedDay = useMemo(() => {
    const items = (eventMap.get(selectedISO) || []).slice();
    if (!activeType) return items;
    return items.filter((x) => x.type === activeType);
  }, [eventMap, selectedISO, activeType]);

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

  useRevealOnScroll(`${month}-${year}-${activeType}-${tab}-${visibleCount}`);

  return (
    <div className={styles.page}>
      <KegiatanHero
        styles={styles}
        HeroWave={HeroWave}
        selectedDateLabel={selectedDateLabel}
        selectedISO={selectedISO}
        eventMap={eventMap}
        onScrollToAgenda={() => document.getElementById("agenda-section")?.scrollIntoView({ behavior: "smooth", block: "start" })}
      />

      <main className={styles.main}>
        <KegiatanAgenda
          styles={styles}
          MONTHS_ID={MONTHS_ID}
          now={now}
          rows={rows}
          month={month}
          year={year}
          activeDay={activeDay}
          setMonth={setMonth}
          setYear={setYear}
          setActiveDay={setActiveDay}
          selectedISO={selectedISO}
          selectedDateLabel={selectedDateLabel}
          eventMap={eventMap}
          agendaForSelectedDay={agendaForSelectedDay}
          agendaLatest={agendaLatest}
          chartSegments={chartSegments}
          activeType={activeType}
          setActiveType={setActiveType}
          openDocs={openDocs}
          DonutChart={DonutChart}
        />

        <KegiatanBerita
          styles={styles}
          tab={tab}
          setTab={setTab}
          visibleNews={visibleNews}
          openNewsId={openNewsId}
          setOpenNewsId={setOpenNewsId}
          canLoadMore={canLoadMore}
          onLoadMore={() => setVisibleCount((p) => p + 4)}
        />
      </main>

      <DocumentModal open={modal.open} onClose={closeModal} title={modal.title} meta={modal.meta} docs={modal.docs} />
    </div>
  );
}
