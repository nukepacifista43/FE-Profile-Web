import React from "react";
import styles from "../MitraKerja.module.css";
import MitraKerjaCard from "./MitraKerjaCard";

export default function MitraKerjaGroup({ title, subtitle, items }) {
  return (
    <section className={styles.MitraKerjaPanel}>
      <div className={styles.MitraKerjaPanelHeader}>
        <h2 className={styles.MitraKerjaPanelTitle}>{title}</h2>
        {subtitle ? (
          <p className={styles.MitraKerjaPanelSub}>{subtitle}</p>
        ) : null}
      </div>

      <div className={styles.MitraKerjaList}>
        {items.map((item) => (
          <MitraKerjaCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
