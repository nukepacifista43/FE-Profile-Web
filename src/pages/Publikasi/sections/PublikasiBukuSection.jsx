// src/pages/Publikasi/sections/PublikasiBukuSection.jsx
import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";


// 3D slider (Coverflow)
// npm i swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Keyboard, Mousewheel } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";

import styles from "../Publikasi.module.css";
import { sectionStagger, fadeUp, cardIn } from "../ui/PublikasiMotion";
import { IconCalendar, IconDoc, IconExternal } from "../ui/PublikasiIcons";

function safeText(v) {
  return String(v ?? "").trim();
}

export function PublikasiBukuSection({ items }) {
  const list = useMemo(() => (items || []).filter(Boolean), [items]);
  const [activeIndex, setActiveIndex] = useState(0);

  // reset index ketika list berubah (mis. karena search)
  useEffect(() => {
    setActiveIndex(0);
  }, [list.length]);

  const selected = list[activeIndex] || list[0];

  if (!list.length) {
    return (
      <section className={styles.PublikasiEmptyState}>
        <p className={styles.PublikasiEmptyText}>Tidak ada buku yang cocok dengan pencarian.</p>
      </section>
    );
  }

  return (
    <motion.section
      className={styles.PublikasiBook3DSection}
      variants={sectionStagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      {/* =========================
          TOP: SELECTED BOOK DETAIL (seperti gambar 2)
          ========================= */}
      <motion.div className={styles.PublikasiBookShowcase} variants={fadeUp}>
        <div className={styles.PublikasiBookShowcaseCover}>
          <img
            className={styles.PublikasiBookShowcaseImg}
            src={selected?.cover}
            alt={safeText(selected?.judul) || "Cover Buku"}
            loading="lazy"
          />
          <div className={styles.PublikasiBookShowcaseGlow} aria-hidden="true" />
        </div>

        <div className={styles.PublikasiBookShowcaseDetail}>
          <div className={styles.PublikasiBookShowcaseMeta}>
            {selected?.tahun && (
              <div className={styles.PublikasiMetaLine}>
                <IconCalendar /> <span>{selected.tahun}</span>
              </div>
            )}
            {selected?.penerbit && (
              <div className={styles.PublikasiMetaLine}>
                <IconDoc /> <span>{selected.penerbit}</span>
              </div>
            )}
          </div>

          <h3 className={styles.PublikasiBookShowcaseTitle}>{selected?.judul}</h3>

          {/* Optional fields (kalau mock/backend kamu sudah punya) */}
          {selected?.harga && (
            <div className={styles.PublikasiBookShowcasePrice}>{selected.harga}</div>
          )}

          <div className={styles.PublikasiBookShowcaseGrid}>
            {selected?.judul_buku && (
              <div className={styles.PublikasiBookShowcaseRow}>
                <span className={styles.PublikasiBookShowcaseKey}>Judul Buku</span>
                <span className={styles.PublikasiBookShowcaseVal}>{selected.judul_buku}</span>
              </div>
            )}
            {selected?.penulis && (
              <div className={styles.PublikasiBookShowcaseRow}>
                <span className={styles.PublikasiBookShowcaseKey}>Nama Penulis</span>
                <span className={styles.PublikasiBookShowcaseVal}>{selected.penulis}</span>
              </div>
            )}
            {selected?.tahun_terbit && (
              <div className={styles.PublikasiBookShowcaseRow}>
                <span className={styles.PublikasiBookShowcaseKey}>Tahun Terbit</span>
                <span className={styles.PublikasiBookShowcaseVal}>{selected.tahun_terbit}</span>
              </div>
            )}
          </div>

          <p className={styles.PublikasiBookShowcaseDesc}>
            {selected?.sinopsis || selected?.deskripsi}
          </p>

          <div className={styles.PublikasiBookShowcaseActions}>
            {selected?.tautan && (
              <a
                className={styles.PublikasiPrimaryBtn}
                href={selected.tautan}
                target="_blank"
                rel="noreferrer"
              >
                Pesan / Beli Sekarang <IconExternal />
              </a>
            )}
          </div>
        </div>
      </motion.div>

      {/* =========================
          BOTTOM: 3D SLIDING BOOKS (seperti gambar 1)
          ========================= */}
      <motion.div className={styles.PublikasiBook3DCarouselWrap} variants={cardIn}>
        <Swiper
          modules={[EffectCoverflow, Keyboard, Mousewheel]}
          effect="coverflow"
          centeredSlides
          slidesPerView="auto"
          grabCursor
          keyboard={{ enabled: true }}
          mousewheel={{ forceToAxis: true }}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 170,
            modifier: 1.9,
            slideShadows: false,
          }}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          className={styles.PublikasiBook3DCarousel}
        >
          {list.map((b) => (
            <SwiperSlide key={b.id} className={styles.PublikasiBook3DSlide}>
              <button
                type="button"
                className={styles.PublikasiBook3DCard}
                aria-label={`Pilih buku ${safeText(b.judul)}`}
              >
                <img
                  className={styles.PublikasiBook3DImg}
                  src={b.cover}
                  alt={safeText(b.judul) || "Cover Buku"}
                  loading="lazy"
                />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className={styles.PublikasiBook3DHint} aria-hidden="true">
          Geser kiri/kanan • Arrow keyboard
        </div>
      </motion.div>
    </motion.section>
  );
}
