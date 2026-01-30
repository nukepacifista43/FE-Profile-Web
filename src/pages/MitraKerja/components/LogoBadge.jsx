import React from "react";
import styles from "../MitraKerja.module.css";

const DEFAULT_LOGO_BG = "rgba(255,255,255,0.14)";

export default function LogoBadge({ logoUrl, fallbackText }) {
  if (logoUrl) {
    return (
      <div className={styles.MitraKerjaLogoWrap}>
        <img
          className={styles.MitraKerjaLogoImg}
          src={logoUrl}
          alt={fallbackText || "Logo"}
        />
      </div>
    );
  }

  return (
    <div
      className={styles.MitraKerjaLogoWrap}
      style={{ background: DEFAULT_LOGO_BG }}
    >
      <div className={styles.MitraKerjaLogoFallback}>
        {(fallbackText || "MIT").slice(0, 4)}
      </div>
    </div>
  );
}
