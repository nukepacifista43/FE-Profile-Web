import React from "react";
import { motion, AnimatePresence } from "framer-motion"; // Tambahkan ini
import styles from "../MitraKerja.module.css";

export default function MitraKerjaToolsSection({
  q,
  setQ,
  activeGroup,
  setActiveGroup,
  groupOptions,
  totalInstansi,
  totalGroups,
  totalResults,
}) {
  return (
    // Membungkus seluruh section dengan animasi fade-in & scale halus
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }} // Delay agar muncul setelah Hero
      className={styles.MitraKerjaHeroTools}
    >
      <div className={styles.MitraKerjaSearchInputWrap}>
        <input
          className={styles.MitraKerjaSearchInput}
          type="text"
          placeholder="Cari instansi, alamat, kota/kabupaten…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <div className={styles.MitraKerjaFilterRow}>
        <label className={styles.MitraKerjaFilterLabel}>
          Filter Grup
          <select
            className={styles.MitraKerjaSelect}
            value={activeGroup}
            onChange={(e) => setActiveGroup(e.target.value)}
          >
            {groupOptions.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>

        {/* Button reset dengan efek scale saat ditekan */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          className={styles.MitraKerjaClearBtn}
          onClick={() => {
            setQ("");
            setActiveGroup("SEMUA");
          }}
        >
          Reset
        </motion.button>
      </div>

      <div className={styles.MitraKerjaStatsRow}>
        {/* Stat Pill dengan AnimatePresence agar angka terasa 'berdetak' saat berubah */}
        {[
          { label: "Instansi", value: totalInstansi },
          { label: "Kategori", value: totalGroups },
          { label: "Hasil", value: totalResults },
        ].map((stat, idx) => (
          <div key={idx} className={styles.MitraKerjaStatPill}>
            <AnimatePresence mode="wait">
              <motion.b
                key={stat.value}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
              >
                {stat.value}
              </motion.b>
            </AnimatePresence>{" "}
            {stat.label}
          </div>
        ))}
      </div>
    </motion.section>
  );
}