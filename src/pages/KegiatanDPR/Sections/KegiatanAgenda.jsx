import React, { useMemo, useState } from "react";

export default function KegiatanAgenda({
  styles,
  MONTHS_ID,
  now,

  // calendar state
  rows,
  month,
  year,
  activeDay,
  setMonth,
  setYear,
  setActiveDay,

  // agenda state
  selectedISO,
  selectedDateLabel,
  eventMap,
  agendaForSelectedDay,
  agendaLatest,

  // donut filter
  chartSegments,
  activeType,
  setActiveType,

  // actions
  openDocs,

  // components
  DonutChart,
}) {
  // ===== Mitra Filter (local state, aman karena di dalam component) =====
  const [activeMitra, setActiveMitra] = useState("ALL");

  // Ambil semua mitra yang ada di dataset (unique)
  const mitraOptions = useMemo(() => {
    const allEvents = Array.from(eventMap.values()).flat();
    const set = new Set();

    allEvents.forEach((ev) => {
      const m = ev?.mitra;
      if (!m) return;
      if (Array.isArray(m)) m.forEach((x) => x && set.add(String(x).trim()));
      else set.add(String(m).trim());
    });

    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [eventMap]);

  const normalizeMitra = (mitra) => {
    if (!mitra) return [];
    if (Array.isArray(mitra)) return mitra.map((x) => String(x).trim()).filter(Boolean);
    return [String(mitra).trim()].filter(Boolean);
  };

  const matchMitra = (ev) => {
    if (activeMitra === "ALL") return true;
    const list = normalizeMitra(ev?.mitra);
    return list.includes(activeMitra);
  };

  const agendaDayFiltered = useMemo(() => {
    return agendaForSelectedDay.filter(matchMitra);
  }, [agendaForSelectedDay, activeMitra]);

  const agendaLatestFiltered = useMemo(() => {
    return agendaLatest.filter(matchMitra);
  }, [agendaLatest, activeMitra]);

  // Reset mitra ketika type (donut) berubah biar UX enak (opsional)
  // Kalau kamu mau mitra tetap, hapus baris ini.
  const onPickType = (label) => {
    setActiveType(label);
    // setActiveMitra("ALL"); // uncomment kalau mau reset mitra saat ganti tipe
  };

  const renderMitraBadges = (ev) => {
    const list = normalizeMitra(ev?.mitra);
    if (!list.length) return <span className={styles.mitraEmpty}>—</span>;

    return (
      <div className={styles.mitraBadges}>
        {list.map((m) => (
          <span key={m} className={styles.mitraBadge} title={`Mitra: ${m}`}>
            {m}
          </span>
        ))}
      </div>
    );
  };

  return (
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
            <DonutChart segments={chartSegments} activeLabel={activeType} onPick={onPickType} />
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

                const iso = cell.inMonth ? `${year}-${String(month + 1).padStart(2, "0")}-${String(cell.day).padStart(2, "0")}` : null;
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

                <div className={styles.filtersInline}>
                  {/* Filter Mitra */}
                  <div className={styles.filterItem}>
                    <span className={styles.filterLabel}>Mitra:</span>
                    <select
                      className={styles.filterSelect}
                      value={activeMitra}
                      onChange={(e) => setActiveMitra(e.target.value)}
                      aria-label="Filter mitra rapat"
                    >
                      <option value="ALL">Semua Mitra</option>
                      {mitraOptions.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Reset type filter */}
                  {activeType ? (
                    <button className={styles.clearFilter} type="button" onClick={() => setActiveType(null)}>
                      Reset tipe
                    </button>
                  ) : null}
                </div>
              </div>

              {agendaDayFiltered.length ? (
                <div className={styles.dayAgendaList}>
                  {agendaDayFiltered.map((ev) => (
                    <button key={ev.id} className={styles.dayAgendaItem} type="button" onClick={() => openDocs(ev)}>
                      <div className={styles.dayAgendaType}>{ev.type}</div>

                      <div className={styles.dayAgendaText}>
                        <div className={styles.dayAgendaTtl}>{ev.title}</div>
                        <div className={styles.dayAgendaLoc}>{ev.location}</div>

                        {/* Mitra Highlight */}
                        <div className={styles.mitraRow}>
                          <span className={styles.mitraLabel}>Mitra:</span>
                          {renderMitraBadges(ev)}
                        </div>
                      </div>

                      <div className={styles.dayAgendaCta}>Dokumen →</div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className={styles.dayAgendaEmpty}>
                  Tidak ada agenda pada tanggal ini{activeMitra !== "ALL" ? ` untuk mitra "${activeMitra}".` : "."}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right column agenda list */}
        <div className={styles.rightCol}>
          {/* Header filter untuk list kanan (biar konsisten) */}
          <div className={styles.rightHead} data-anim="fadeUp">
            <div className={styles.rightHeadTitle}>Agenda Terkini</div>

            <div className={styles.filterItem}>
              <span className={styles.filterLabel}>Mitra:</span>
              <select className={styles.filterSelect} value={activeMitra} onChange={(e) => setActiveMitra(e.target.value)} aria-label="Filter mitra rapat (terkini)">
                <option value="ALL">Semua Mitra</option>
                {mitraOptions.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.agendaList} data-anim="fadeUp">
            {agendaLatestFiltered.map((ev, i) => (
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

                {/* Mitra Highlight */}
                <div className={styles.mitraRowTight}>
                  <span className={styles.mitraLabel}>Mitra:</span>
                  {renderMitraBadges(ev)}
                </div>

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
                  Menampilkan agenda dengan filter <b>{activeType}</b>.
                  {activeMitra !== "ALL" ? (
                    <>
                      {" "}
                      Mitra: <b>{activeMitra}</b>.
                    </>
                  ) : null}{" "}
                  <button type="button" className={styles.moreReset} onClick={() => setActiveType(null)}>
                    Reset
                  </button>
                </>
              ) : (
                <>
                  Menampilkan agenda terkini.
                  {activeMitra !== "ALL" ? (
                    <>
                      {" "}
                      Mitra: <b>{activeMitra}</b>.
                    </>
                  ) : null}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
