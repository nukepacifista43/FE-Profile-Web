// src/pages/Publikasi/sections/PublikasiDokumenSection.jsx
import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import styles from "../Publikasi.module.css";
import { sectionStagger, cardIn } from "../ui/PublikasiMotion";
import { IconExternal } from "../ui/PublikasiIcons";

/**
 * Sibukka Pikkiran
 * - Render semua video dari playlist (kalau ada API key)
 * - Fallback: embed playlist player (tanpa API key)
 *
 * Playlist: https://www.youtube.com/playlist?list=PLNJU0lsyw5Yq1QOAoL3RM5kDYRCQ8IePo
 */
const PLAYLIST_ID = "PLNJU0lsyw5Yq1QOAoL3RM5kDYRCQ8IePo";
const FALLBACK_VIDEO_ID = "-HYcsNMFu1s";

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

async function fetchAllPlaylistItems({ apiKey, playlistId }) {
  const base = "https://www.googleapis.com/youtube/v3/playlistItems";
  let pageToken = "";
  const all = [];

  // pagination sampai habis
  while (true) {
    const params = new URLSearchParams({
      part: "snippet,contentDetails",
      maxResults: "50",
      playlistId,
      key: apiKey,
    });
    if (pageToken) params.set("pageToken", pageToken);

    const res = await fetch(`${base}?${params.toString()}`);
    if (!res.ok) {
      const txt = await res.text().catch(() => "");
      throw new Error(`YouTube API error (${res.status}): ${txt || res.statusText}`);
    }
    const json = await res.json();
    const items = (json.items || []).map((it) => {
      const sn = it.snippet || {};
      const cd = it.contentDetails || {};
      const videoId =
        cd.videoId || sn?.resourceId?.videoId || sn?.resourceId?.video_id;

      const thumb =
        sn?.thumbnails?.maxres?.url ||
        sn?.thumbnails?.standard?.url ||
        sn?.thumbnails?.high?.url ||
        sn?.thumbnails?.medium?.url ||
        sn?.thumbnails?.default?.url ||
        "";

      return {
        id: it.id,
        videoId,
        title: sn.title || "Untitled",
        publishedAt: sn.publishedAt || "",
        channelTitle: sn.videoOwnerChannelTitle || sn.channelTitle || "",
        thumbnail: thumb,
      };
    });

    // filter videoId null (kadang item playlist bisa private/deleted)
    all.push(...items.filter((x) => x.videoId));

    pageToken = json.nextPageToken || "";
    if (!pageToken) break;
  }

  return all;
}

export function PublikasiDokumenSection() {
  // pakai env Vite: VITE_YT_API_KEY
  // kalau CRA: ganti ke process.env.REACT_APP_YT_API_KEY
  const apiKey = useMemo(() => {
    // Vite
    if (typeof import.meta !== "undefined" && import.meta.env) {
      return import.meta.env.VITE_YT_API_KEY;
    }
    return undefined;
  }, []);

  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(Boolean(apiKey));
  const [error, setError] = useState("");
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    let mounted = true;

    async function run() {
      if (!apiKey) return;

      setLoading(true);
      setError("");
      try {
        const data = await fetchAllPlaylistItems({
          apiKey,
          playlistId: PLAYLIST_ID,
        });
        if (!mounted) return;
        setVideos(data);
      } catch (e) {
        if (!mounted) return;
        setError(String(e?.message || e));
      } finally {
        if (mounted) setLoading(false);
      }
    }

    run();
    return () => {
      mounted = false;
    };
  }, [apiKey]);

  const hasApiData = videos && videos.length > 0;

  return (
    <motion.section
      className={styles.PublikasiSibukkaSection}
      variants={sectionStagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      {/* Header */}
      <motion.div className={styles.PublikasiSibukkaHeader} variants={cardIn}>
        <div className={styles.PublikasiSibukkaTitleWrap}>
          <div className={styles.PublikasiSibukkaEyebrow}>Segmen Video</div>
          <h2 className={styles.PublikasiSibukkaTitle}>Sibukka Pikkiran</h2>
          <p className={styles.PublikasiSibukkaSubtitle}>
            Kumpulan video dari playlist YouTube — tampil rapi, enak dipilih, dan
            bisa diputar langsung tanpa keluar dari halaman.
          </p>
        </div>

        <a
          className={styles.PublikasiSibukkaOpenLink}
          href={`https://www.youtube.com/playlist?list=${PLAYLIST_ID}`}
          target="_blank"
          rel="noreferrer"
        >
          Buka Playlist <IconExternal />
        </a>
      </motion.div>

      {/* Info state */}
      {apiKey && loading && (
        <motion.div className={styles.PublikasiSibukkaInfo} variants={cardIn}>
          Memuat daftar video…
        </motion.div>
      )}
      {apiKey && error && (
        <motion.div className={styles.PublikasiSibukkaError} variants={cardIn}>
          Gagal memuat dari YouTube API: {error}
          <div className={styles.PublikasiSibukkaHint}>
            (Fallback embed tetap bisa dipakai walau tanpa API key)
          </div>
        </motion.div>
      )}

      {/* GRID / FALLBACK */}
      {hasApiData ? (
        <div className={styles.PublikasiSibukkaGrid}>
          {videos.map((v, idx) => (
            <motion.button
              key={v.id || `${v.videoId}-${idx}`}
              type="button"
              className={styles.PublikasiSibukkaCard}
              variants={cardIn}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveVideo(v)}
            >
              <div className={styles.PublikasiSibukkaThumbWrap}>
                <img
                  className={styles.PublikasiSibukkaThumb}
                  src={v.thumbnail}
                  alt={v.title}
                  loading="lazy"
                />
                <div className={styles.PublikasiSibukkaPlayBadge}>
                  <span className={styles.PublikasiSibukkaPlayTriangle} />
                </div>
                <div className={styles.PublikasiSibukkaGlow} />
              </div>

              <div className={styles.PublikasiSibukkaCardBody}>
                <div className={styles.PublikasiSibukkaCardTitle}>{v.title}</div>
                <div className={styles.PublikasiSibukkaMeta}>
                  <span>{v.channelTitle || "YouTube"}</span>
                  <span className={styles.PublikasiDot}>•</span>
                  <span>{formatDate(v.publishedAt)}</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      ) : (
        <motion.div className={styles.PublikasiSibukkaFallback} variants={cardIn}>
          <div className={styles.PublikasiSibukkaPlayerWrap}>
            <iframe
              className={styles.PublikasiSibukkaIframe}
              src={`https://www.youtube.com/embed/videoseries?list=${PLAYLIST_ID}&rel=0&modestbranding=1`}
              title="Sibukka Pikkiran - Playlist Player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          <div className={styles.PublikasiSibukkaFallbackNote}>
            <div className={styles.PublikasiSibukkaFallbackTitle}>
              Mode Embed Playlist (tanpa API key)
            </div>
            <div className={styles.PublikasiSibukkaFallbackText}>
              Kalau kamu ingin semua video tampil sebagai grid card (seperti Netflix),
              tambahkan API key YouTube Data API (lihat instruksi instalasi di bawah).
            </div>

            <a
              className={styles.PublikasiSibukkaCta}
              href={`https://www.youtube.com/watch?v=${FALLBACK_VIDEO_ID}&list=${PLAYLIST_ID}`}
              target="_blank"
              rel="noreferrer"
            >
              Putar dari YouTube <IconExternal />
            </a>
          </div>
        </motion.div>
      )}

      {/* MODAL PLAYER */}
      <AnimatePresence>
        {activeVideo?.videoId && (
          <motion.div
            className={styles.PublikasiSibukkaModalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              className={styles.PublikasiSibukkaModal}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.PublikasiSibukkaModalTop}>
                <div className={styles.PublikasiSibukkaModalTitle}>
                  {activeVideo.title}
                </div>
                <button
                  type="button"
                  className={styles.PublikasiSibukkaModalClose}
                  onClick={() => setActiveVideo(null)}
                >
                  ✕
                </button>
              </div>

              <div className={styles.PublikasiSibukkaModalPlayerWrap}>
                <iframe
                  className={styles.PublikasiSibukkaIframe}
                  src={`https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1&rel=0&modestbranding=1`}
                  title={activeVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div className={styles.PublikasiSibukkaModalBottom}>
                <a
                  className={styles.PublikasiSibukkaOpenLink}
                  href={`https://www.youtube.com/watch?v=${activeVideo.videoId}&list=${PLAYLIST_ID}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Buka di YouTube <IconExternal />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
