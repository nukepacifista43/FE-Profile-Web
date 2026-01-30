import React from "react";

export default function KegiatanHero({
  styles,
  HeroWave,
  selectedDateLabel,
  selectedISO,
  eventMap,
  onScrollToAgenda,
}) {
  const todayCount = (eventMap.get(selectedISO) || []).length;

  return (
    <header className={styles.hero}>
      <HeroWave
        className={styles.svgWrapper}
        height="560px"
        rotate={180}
        top={-40}
        opacity={0.85}
      />

      <div className={styles.heroInner}>
        <div className={styles.heroBadge} aria-hidden="true" data-anim="fadeUp">
          Agenda • Rapat • Sidang • Kunjungan
        </div>

        <h1 className={styles.heroTitle} data-anim="fadeUp">
          Kegiatan <span>DPR</span>
        </h1>

        <p className={styles.heroSubtitle} data-anim="fadeUp">
          Kalender agenda terhubung dengan rapat/sidang/kunjungan Hinca. Klik tanggal untuk melihat detail kegiatan dan dokumen.
        </p>

        <div className={styles.heroQuick} data-anim="fadeUp">
          <div className={styles.heroQuickItem}>
            <div className={styles.heroQuickLabel}>Tanggal dipilih</div>
            <div className={styles.heroQuickValue}>{selectedDateLabel}</div>
          </div>

          <div className={styles.heroQuickDivider} />

          <div className={styles.heroQuickItem}>
            <div className={styles.heroQuickLabel}>Agenda hari ini</div>
            <div className={styles.heroQuickValue}>{todayCount}</div>
          </div>

          <div className={styles.heroQuickDivider} />

          <button type="button" className={styles.heroQuickCta} onClick={onScrollToAgenda}>
            Lihat Agenda ↓
          </button>
        </div>
      </div>

      <div className={styles.heroGlow} aria-hidden="true" />
    </header>
  );
}
