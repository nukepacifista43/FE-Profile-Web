// src/pages/Publikasi/sections/PublikasiArtikelSection.jsx
import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import styles from "../Publikasi.module.css";
import { sectionStagger, cardIn } from "../ui/PublikasiMotion";
import { IconCalendar, IconArrow } from "../ui/PublikasiIcons";

// ---- Tiny inline icons (self-contained) ----
function IconPlay() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 5.14v13.72a1 1 0 0 0 1.53.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14Z"
      />
    </svg>
  );
}

function IconQuote() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7.5 11H4.8c.4-2.4 2-4.1 4.7-5.1l-1-2.2C4.9 5 3 7.9 3 11.7V19h7v-8Zm13 0h-2.7c.4-2.4 2-4.1 4.7-5.1l-1-2.2c-3.6 1.3-5.5 4.2-5.5 8V19h7v-8Z"
      />
    </svg>
  );
}

const FILTERS = [
  { key: "all", label: "Semua" },
  { key: "social", label: "Sosial Media" },
  { key: "video", label: "Video" },
  { key: "artikel", label: "Artikel" },
];

function normalizeType(t) {
  const v = String(t || "").toLowerCase();
  if (v.includes("video")) return "video";
  if (v.includes("sos") || v.includes("social")) return "social";
  return "artikel";
}

function safeUrl(url) {
  const u = String(url || "").trim();
  if (!u) return "#";
  return u;
}

export function PublikasiArtikelSection({ items }) {
  const [filter, setFilter] = useState("all");

  const normalized = useMemo(() => {
    return (items || []).map((it) => ({ ...it, _type: normalizeType(it.type || it.sumber) }));
  }, [items]);

  const counts = useMemo(() => {
    const c = { all: normalized.length, social: 0, video: 0, artikel: 0 };
    for (const it of normalized) c[it._type] = (c[it._type] || 0) + 1;
    return c;
  }, [normalized]);

  const filtered = useMemo(() => {
    if (filter === "all") return normalized;
    return normalized.filter((x) => x._type === filter);
  }, [normalized, filter]);

  return (
    <section className={styles.PublikasiTorsaSection} aria-label="Torsa Politik">
      {/* header */}
      <div className={styles.PublikasiSectionHead}>
        <div>
          <div className={styles.decorationBoxes} aria-hidden="true">
            <span className={`${styles.decorationBox} ${styles.decorationBoxBlue} ${styles.animationDecoBox}`} />
            <span className={`${styles.decorationBox} ${styles.decorationBoxYellow}`} />
            <span className={`${styles.decorationBox} ${styles.decorationBoxGray}`} />
          </div>

          <div className={styles.PublikasiSectionTitleWrap}>
            <h2 className={styles.PublikasiSectionTitle}>Torsa Politik</h2>
          </div>
          <p className={styles.PublikasiSectionSubtitle}>Opini yang ditulis Hinca.</p>
        </div>

        <div className={styles.PublikasiTorsaFilters} role="tablist" aria-label="Filter Torsa Politik">
          {FILTERS.map((f) => {
            const isActive = filter === f.key;
            const badge = counts[f.key] ?? 0;
            return (
              <button
                key={f.key}
                type="button"
                className={`${styles.PublikasiTorsaFilterBtn} ${isActive ? styles.PublikasiTorsaFilterBtnActive : ""}`}
                onClick={() => setFilter(f.key)}
                role="tab"
                aria-selected={isActive}
              >
                {f.label} <span className={styles.PublikasiTorsaCount}>{badge}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* grid */}
      <motion.section
        className={styles.PublikasiCardGrid}
        variants={sectionStagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((a) => {
            const topLabel =
              a._type === "video"
                ? a.platform || "Video"
                : a._type === "social"
                ? a.platform || "Sosial"
                : a.sumber || "Artikel";

            const ctaText =
              a._type === "video" ? "Tonton Cuplikan" : a._type === "social" ? "Lihat Postingan" : "Baca Selengkapnya";

            return (
              <motion.article
                key={a.id}
                className={`${styles.PublikasiArticleCard} ${styles.PublikasiTorsaCard}`}
                variants={cardIn}
                whileHover={{ y: -4 }}
                layout
              >
                {/* media/preview */}
                {a._type === "video" && (
                  <a
                    className={styles.PublikasiTorsaMedia}
                    href={safeUrl(a.url)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Tonton: ${a.judul}`}
                  >
                    <div
                      className={styles.PublikasiTorsaThumb}
                      style={a.thumbnail ? { backgroundImage: `url(${a.thumbnail})` } : undefined}
                    >
                      <div className={styles.PublikasiTorsaThumbOverlay} />
                      <div className={styles.PublikasiTorsaPlay}>
                        <IconPlay />
                      </div>
                      {a.duration && <div className={styles.PublikasiTorsaDuration}>{a.duration}</div>}
                    </div>
                  </a>
                )}

                {a._type === "social" && (
                  <div className={styles.PublikasiTorsaQuoteWrap}>
                    <div className={styles.PublikasiTorsaQuoteIcon} aria-hidden="true">
                      <IconQuote />
                    </div>
                    <p className={styles.PublikasiTorsaQuote}>&ldquo;{a.ringkas}&rdquo;</p>
                  </div>
                )}

                <div className={styles.PublikasiArticleTop}>
                  <span className={styles.PublikasiPill}>{topLabel}</span>
                  <span className={styles.PublikasiArticleDate}>
                    <IconCalendar /> {a.tanggal}
                  </span>
                </div>

                <h3 className={styles.PublikasiCardTitle}>{a.judul}</h3>

                {a._type !== "social" && <p className={styles.PublikasiCardDesc}>{a.ringkas}</p>}

                {Array.isArray(a.topik) && a.topik.length > 0 && (
                  <div className={styles.PublikasiTorsaTopics} aria-label="Topik">
                    {a.topik.slice(0, 3).map((t) => (
                      <span key={`${a.id}-${t}`} className={styles.PublikasiTorsaTopicPill}>
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                <a className={styles.PublikasiArticleLink} href={safeUrl(a.url)} target="_blank" rel="noreferrer">
                  {ctaText} <IconArrow />
                </a>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.section>

      <div className={styles.PublikasiTorsaFootNote}>
        <span className={styles.PublikasiTorsaFootGlow} aria-hidden="true" />
        <p className={styles.PublikasiTorsaFootText}>
          Torsa Politik merangkum opini Hinca dari berbagai kanal—mulai dari cuplikan video, unggahan media sosial,
          hingga artikel yang memuat pandangan beliau.
        </p>
      </div>
    </section>
  );
}
