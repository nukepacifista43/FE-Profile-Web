import React, {
  useEffect,
  useState,
  useMemo,
} from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import styles from "../Publikasi.module.css";

// Kalau kamu sudah punya motion helpers, boleh pakai punyamu.
// Kalau belum, ini aman dipakai langsung.
const sectionStagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const cardIn = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function getPageNumbers(current, total) {
  // tampilkan: 1 ... (current-1) current (current+1) ... total
  const pages = [];
  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i);
    return pages;
  }
  pages.push(1);
  if (current > 3) pages.push("...");
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (current < total - 2) pages.push("...");
  pages.push(total);
  return pages;
}

export function PublikasiTorsaSection({ items = [] }) {
  // navigasi ke halaman artikel (tanpa modal)
  const navigate = useNavigate();

  const toSlug = (s) =>
    String(s || "")
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9\-]/g, "")
      .replace(/\-+/g, "-");

  const openArticle = (item) => {
    const slug = item?.slug || toSlug(item?.judul) || item?.id;
    navigate(`/publikasi/torsa-politik/${slug}`, { state: { article: item } });
  };

  // pagination
  const PAGE_SIZE = 6; // ubah kalau mau 8/9 dll
  const [page, setPage] = useState(1);

  // Artikel-only: filter item yang “artikel”
  const artikelOnly = useMemo(() => {
    return (items || []).filter((it) => {
      const t = String(it.type || it.sumber || "").toLowerCase();
      // anggap artikel kalau bukan video/social, atau explicit "artikel"
      if (t.includes("video")) return false;
      if (t.includes("social") || t.includes("sosial") || t.includes("instagram") || t.includes("x")) return false;
      return true;
    });
  }, [items]);

  const totalPages = Math.max(1, Math.ceil(artikelOnly.length / PAGE_SIZE));

  // jaga page agar valid saat data berubah
  useEffect(() => {
    setPage((p) => clamp(p, 1, totalPages));
  }, [totalPages]);

  const pagedItems = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return artikelOnly.slice(start, start + PAGE_SIZE);
  }, [artikelOnly, page]);

  const pageNums = useMemo(() => getPageNumbers(page, totalPages), [page, totalPages]);

  return (
    <section className={styles.PublikasiTorsaSection} aria-label="">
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
        </div>

        {/* mini info */}
        <div className={styles.PublikasiTorsaMeta}>
          <div className={styles.PublikasiTorsaMetaBox}>
            <span className={styles.PublikasiTorsaMetaLabel}>Total Artikel</span>
            <span className={styles.PublikasiTorsaMetaValue}>{artikelOnly.length}</span>
          </div>
          <div className={styles.PublikasiTorsaMetaBox}>
            <span className={styles.PublikasiTorsaMetaLabel}>Halaman</span>
            <span className={styles.PublikasiTorsaMetaValue}>
              {page} / {totalPages}
            </span>
          </div>
        </div>
      </div>

      {/* grid */}
      <motion.div
        className={styles.PublikasiCardGrid}
        variants={sectionStagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
      >
        <AnimatePresence mode="popLayout">
          {pagedItems.map((a) => (
            <motion.article
              key={a.id}
              className={`${styles.PublikasiArticleCard} ${styles.PublikasiTorsaCard}`}
              variants={cardIn}
              whileHover={{ y: -4 }}
              layout
            >
              {/* TOP META (tanpa pill) */}
              <div className={styles.PublikasiTorsaTopMeta}>
                <span className={styles.PublikasiTorsaDate}>{a.tanggal}</span>
                {a.sumber ? <span className={styles.PublikasiTorsaSource}>{a.sumber}</span> : null}
              </div>

              <h3 className={styles.PublikasiCardTitle}>{a.judul}</h3>
              <p className={styles.PublikasiCardDesc}>{a.ringkas}</p>

              {Array.isArray(a.topik) && a.topik.length > 0 && (
                <div className={styles.PublikasiTorsaTopics} aria-label="Topik">
                  {a.topik.slice(0, 3).map((t) => (
                    <span key={`${a.id}-${t}`} className={styles.PublikasiTorsaTopicPill}>
                      {t}
                    </span>
                  ))}
                </div>
              )}

              <Link to={`/publikasi/torsa-politik/${a.slug || toSlug(a.judul) || a.id}`}>
                Baca Selengkapnya →
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* pagination */}
      <div className={styles.PublikasiTorsaPaginationWrap}>
        <button
          type="button"
          className={styles.PublikasiTorsaPageBtn}
          onClick={() => setPage((p) => clamp(p - 1, 1, totalPages))}
          disabled={page <= 1}
        >
          ← Sebelumnya
        </button>

        <div className={styles.PublikasiTorsaPageNumbers} role="navigation" aria-label="Pagination Torsa Politik">
          {pageNums.map((p, idx) =>
            p === "..." ? (
              <span key={`dots-${idx}`} className={styles.PublikasiTorsaDots}>
                …
              </span>
            ) : (
              <button
                key={`p-${p}`}
                type="button"
                className={`${styles.PublikasiTorsaPageNum} ${p === page ? styles.PublikasiTorsaPageNumActive : ""}`}
                onClick={() => setPage(p)}
                aria-current={p === page ? "page" : undefined}
              >
                {p}
              </button>
            )
          )}
        </div>

        <button
          type="button"
          className={styles.PublikasiTorsaPageBtn}
          onClick={() => setPage((p) => clamp(p + 1, 1, totalPages))}
          disabled={page >= totalPages}
        >
          Berikutnya →
        </button>
      </div>


    </section>
  );
}
