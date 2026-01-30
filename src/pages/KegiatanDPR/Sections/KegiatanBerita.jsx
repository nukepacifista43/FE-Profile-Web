import React from "react";

export default function KegiatanBerita({
  styles,
  tab,
  setTab,
  visibleNews,
  openNewsId,
  setOpenNewsId,
  canLoadMore,
  onLoadMore,
}) {
  return (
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
            <button className={styles.loadMoreBtn} type="button" onClick={onLoadMore}>
              Muat lebih banyak
            </button>
          ) : (
            <div className={styles.newsEnd}>Semua berita sudah ditampilkan.</div>
          )}
        </div>
      </div>
    </section>
  );
}
