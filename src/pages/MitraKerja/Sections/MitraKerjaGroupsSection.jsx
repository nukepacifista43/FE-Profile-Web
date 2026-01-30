import React from "react";
import { motion, AnimatePresence } from "framer-motion"; // Tambahkan ini
import styles from "../MitraKerja.module.css";
import MitraKerjaGroup from "../components/MitraKerjaGroup";

export default function MitraKerjaGroupsSection({ filteredGroups }) {
  return (
    <section className={styles.MitraKerjaGroups}>
      {/* AnimatePresence memungkinkan komponen yang di-unmount untuk punya animasi exit */}
      <AnimatePresence mode="popLayout">
        {filteredGroups.length ? (
          filteredGroups.map((g) => (
            <motion.div
              key={g.groupName}
              layout // Ini kunci agar grup bergeser mulus saat filter berubah
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <MitraKerjaGroup
                title={g.groupName}
                subtitle="Khusus Dapil Sumut 3 (Komisi III)"
                items={g.items}
              />
            </motion.div>
          ))
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={styles.MitraKerjaEmpty}
          >
            <div className={styles.MitraKerjaEmptyTitle}>Tidak ada hasil</div>
            <div className={styles.MitraKerjaEmptySub}>
              Coba ganti kata kunci pencarian atau ubah filter grup.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}