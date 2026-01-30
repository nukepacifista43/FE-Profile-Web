import React from "react";
import styles from "../MitraKerja.module.css";
import LogoBadge from "./LogoBadge";

export default function MitraKerjaCard({ item }) {
  return (
    <div className={styles.MitraKerjaCard}>
      <LogoBadge logoUrl={item.logoUrl} fallbackText={item.short} />

      <div className={styles.MitraKerjaCardContent}>
        <div className={styles.MitraKerjaCardTop}>
          <div className={styles.MitraKerjaName}>{item.nama}</div>
          {item.kategoriTag ? (
            <div className={styles.MitraKerjaTag}>{item.kategoriTag}</div>
          ) : null}
        </div>

        <div className={styles.MitraKerjaMeta}>
          <div className={styles.MitraKerjaRow}>
            <div className={styles.MitraKerjaLabel}>Alamat</div>
            <div className={styles.MitraKerjaValue}>{item.alamat || "-"}</div>
          </div>

          <div className={styles.MitraKerjaRow}>
            <div className={styles.MitraKerjaLabel}>Kontak</div>
            <div className={styles.MitraKerjaValue}>
              {item.kontak?.length ? (
                <ul className={styles.MitraKerjaContactList}>
                  {item.kontak.map((k, idx) => (
                    <li key={idx} className={styles.MitraKerjaContactItem}>
                      <span className={styles.MitraKerjaContactKey}>
                        {k.label}:
                      </span>{" "}
                      <span className={styles.MitraKerjaContactVal}>
                        {k.value}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                "-"
              )}
            </div>
          </div>

          {item.cakupan?.length ? (
            <div className={styles.MitraKerjaRow}>
              <div className={styles.MitraKerjaLabel}>Cakupan</div>
              <div className={styles.MitraKerjaValue}>
                {item.cakupan.join(", ")}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
