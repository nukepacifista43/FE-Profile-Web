// src/pages/Publikasi/sections/PublikasiTorsoVideoSection.jsx
import React, { useMemo, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

import styles from "../Publikasi.module.css";
import { sectionStagger, cardIn } from "../ui/PublikasiMotion";
import { IconExternal } from "../ui/PublikasiIcons";

/**
 * Video Torsa Politik (compact)
 * - Konten: video opini / pernyataan Hinca.
 *
 * Cara pakai playlist:
 * - Kalau kamu punya playlist YouTube khusus "Torsa Politik", ganti PLAYLIST_ID_TORSA.
 * - Kalau belum ada playlist, component ini tetap jalan pakai fallback videoId.
 */
const PLAYLIST_ID_TORSA = "REPLACE_WITH_TORSA_PLAYLIST_ID";
const FALLBACK_VIDEO_ID = "-HYcsNMFu1s"; // fallback aman (bisa diganti)

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export function PublikasiTorsoVideoSection() {
  const [active, setActive] = useState(null);
  const closeBtnRef = useRef(null);

  // lock scroll + ESC close
  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    // fokus ke tombol close biar aksesibel
    setTimeout(() => closeBtnRef.current?.focus?.(), 0);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);


  const videos = useMemo(
    () => [
      {
        id: "torsa-1",
        videoId: FALLBACK_VIDEO_ID,
        title: "DPR Sepakat: Polri Tetap di Bawah Presiden",
        publishedAt: "2025-10-10T08:00:00Z",
        description:
          "Cuplikan opini Hinca terkait tata kelola kelembagaan dan posisi Polri dalam sistem ketatanegaraan.",
      },
      {
        id: "torsa-2",
        videoId: FALLBACK_VIDEO_ID,
        title: "Transparansi, Akuntabilitas, dan Kepercayaan Publik",
        publishedAt: "2025-09-18T08:00:00Z",
        description:
          "Pentingnya transparansi lembaga dan dampaknya terhadap trust publik serta kualitas layanan.",
      },
      {
        id: "torsa-3",
        videoId: FALLBACK_VIDEO_ID,
        title: "Penguatan Institusi: Integritas & Kepastian Hukum",
        publishedAt: "2025-08-22T08:00:00Z",
        description:
          "Pandangan mengenai budaya integritas sebagai fondasi kebijakan dan perlindungan warga.",
      },
    ],
    []
  );

  const onOpen = (v) => setActive(v);
  const youtubeHref = PLAYLIST_ID_TORSA.startsWith("REPLACE")
    ? `https://www.youtube.com/watch?v=${FALLBACK_VIDEO_ID}`
    : `https://www.youtube.com/playlist?list=${PLAYLIST_ID_TORSA}`;

  return (
    <section className={styles.PublikasiTorsoVideoSection}>
      {/* Compact title w/ decoration boxes */}
      <div className={styles.PublikasiTorsoVideoCompactHeader}>
        <div>
          {/* <div className={styles.PublikasiTorsoVideoCompactTitleWrap}> */}
            {/* <div className={styles.decorationBoxes} aria-hidden="true">
              <span
                className={`${styles.decorationBox} ${styles.decorationBoxBlue} ${styles.animationDecoBox}`}
              />
              <span
                className={`${styles.decorationBox} ${styles.decorationBoxYellow} ${styles.animationDecoBox}`}
              />
              <span
                className={`${styles.decorationBox} ${styles.decorationBoxGray} ${styles.animationDecoBox}`}
              />
            </div> */}

            {/* <h3 className={styles.PublikasiTorsoVideoCompactTitle}>
              Video Torsa Politik
            </h3>
          </div>

          <p className={styles.PublikasiTorsoVideoCompactHint}>
            Video opini dan pandangan Hinca dalam format ringkas.
          </p> */}
        </div>

        <a
          className={styles.PublikasiTorsoVideoOpenLink}
          href={youtubeHref}
          target="_blank"
          rel="noreferrer"
        >
          Buka di YouTube <IconExternal />
        </a>
      </div>

      <motion.div
        className={styles.PublikasiTorsoVideoList}
        variants={sectionStagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
      >
        {videos.map((v) => (
          <motion.button
            key={v.id}
            type="button"
            className={styles.PublikasiTorsoVideoRow}
            onClick={() => onOpen(v)}
            variants={cardIn}
            aria-label={`Putar: ${v.title}`}
          >
            <div className={styles.PublikasiTorsoVideoRowThumb}>
              <img
                src={`https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`}
                alt={v.title}
                loading="lazy"
              />
              <div className={styles.PublikasiTorsoVideoRowPlay} aria-hidden="true">
                <span className={styles.PublikasiTorsoVideoRowPlayTriangle} />
              </div>
            </div>

            <div className={styles.PublikasiTorsoVideoRowBody}>
              <div>
                <div className={styles.PublikasiTorsoVideoRowMeta}>
                  <span>{formatDate(v.publishedAt)}</span>
                  <span className={styles.PublikasiDot} />
                  <span>Opini</span>
                </div>

                <div className={styles.PublikasiTorsoVideoRowTitle}>{v.title}</div>
                <div className={styles.PublikasiTorsoVideoRowDesc}>
                  {v.description || "—"}
                </div>
              </div>

              <div className={styles.PublikasiTorsoVideoRowCta}>Putar</div>
            </div>
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence>
        {active && (
          <motion.div
            className={styles.PublikasiTorsoVideoLightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Pemutar video"
          >
            <motion.div
              className={styles.PublikasiTorsoVideoModal}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.22 }}
            >
              <div className={styles.PublikasiTorsoVideoModalTop}>
                <div className={styles.PublikasiTorsoVideoModalTitle}>{active.title}</div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className={styles.PublikasiTorsoVideoModalClose}
                  onClick={onClose}
                  aria-label="Tutup"
                >
                  ✕
                </button>
              </div>

              <div className={styles.PublikasiTorsoVideoModalPlayerWrap}>
                <iframe
                  className={styles.PublikasiTorsoVideoIframe}
                  src={`https://www.youtube.com/embed/${active.videoId}?autoplay=1&rel=0`}
                  title={active.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div className={styles.PublikasiTorsoVideoModalBottom}>
                <a
                  className={styles.PublikasiTorsoVideoOpenLink}
                  href={`https://www.youtube.com/watch?v=${active.videoId}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Tonton di YouTube <IconExternal />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
